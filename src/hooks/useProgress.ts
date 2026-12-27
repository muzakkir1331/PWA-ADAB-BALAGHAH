import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { supabase } from '../lib/supabase'

export type ArabicScale = 'sm' | 'md' | 'lg'
export type LearningStyle = 'balanced' | 'visual' | 'audio' | 'kinesthetic'
export type SyncStatus = 'local' | 'syncing' | 'synced' | 'offline' | 'error'

export interface LeitnerCardState {
  box: 1 | 2 | 3
  lastReviewed: number
  reviewCount: number
}

export interface UserProgress {
  completedChapters: string[]
  bookmarkedChapters: string[]
  masteredFlashcards: string[]
  flashcardBoxes: Record<string, LeitnerCardState>
  quizBestScores: Record<string, { score: number; total: number }>
  chapterNotes: Record<string, string>
  learningStyle: LearningStyle
  theme: 'light' | 'dark'
  arabicScale: ArabicScale
}

export interface ProgressMetrics {
  totalPoints: number
  completedChaptersCount: number
  masteredFlashcardsCount: number
  quizTotalScore: number
}

const STORAGE_KEY = 'talkhis-spm-adab-balaghah-v1'

const DEFAULT_PROGRESS: UserProgress = {
  completedChapters: [],
  bookmarkedChapters: [],
  masteredFlashcards: [],
  flashcardBoxes: {},
  quizBestScores: {},
  chapterNotes: {},
  learningStyle: 'balanced',
  theme: 'light',
  arabicScale: 'md',
}

function sanitizeProgress(raw: unknown): UserProgress {
  if (!raw || typeof raw !== 'object') return DEFAULT_PROGRESS
  const parsed = raw as Partial<UserProgress>
  const style: LearningStyle =
    parsed.learningStyle === 'visual' ||
    parsed.learningStyle === 'audio' ||
    parsed.learningStyle === 'kinesthetic'
      ? parsed.learningStyle
      : 'balanced'

  return {
    completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
    bookmarkedChapters: Array.isArray(parsed.bookmarkedChapters) ? parsed.bookmarkedChapters : [],
    masteredFlashcards: Array.isArray(parsed.masteredFlashcards) ? parsed.masteredFlashcards : [],
    flashcardBoxes:
      parsed.flashcardBoxes && typeof parsed.flashcardBoxes === 'object'
        ? parsed.flashcardBoxes
        : {},
    quizBestScores:
      parsed.quizBestScores && typeof parsed.quizBestScores === 'object'
        ? parsed.quizBestScores
        : {},
    chapterNotes:
      parsed.chapterNotes && typeof parsed.chapterNotes === 'object' ? parsed.chapterNotes : {},
    learningStyle: style,
    theme: parsed.theme === 'dark' ? 'dark' : 'light',
    arabicScale:
      parsed.arabicScale === 'sm' || parsed.arabicScale === 'lg' ? parsed.arabicScale : 'md',
  }
}

function loadInitialProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    return sanitizeProgress(JSON.parse(raw))
  } catch {
    return DEFAULT_PROGRESS
  }
}

function mergeProgress(local: UserProgress, cloud: UserProgress): UserProgress {
  const completedChapters = Array.from(
    new Set([...cloud.completedChapters, ...local.completedChapters])
  )
  const bookmarkedChapters = Array.from(
    new Set([...cloud.bookmarkedChapters, ...local.bookmarkedChapters])
  )
  const masteredFlashcards = Array.from(
    new Set([...cloud.masteredFlashcards, ...local.masteredFlashcards])
  )

  const flashcardBoxes: Record<string, LeitnerCardState> = { ...cloud.flashcardBoxes }
  for (const [cardId, localBox] of Object.entries(local.flashcardBoxes)) {
    const cloudBox = flashcardBoxes[cardId]
    if (!cloudBox || localBox.lastReviewed > cloudBox.lastReviewed) {
      flashcardBoxes[cardId] = localBox
    }
  }

  const quizBestScores: Record<string, { score: number; total: number }> = {
    ...cloud.quizBestScores,
  }
  for (const [chId, localRec] of Object.entries(local.quizBestScores)) {
    const cloudRec = quizBestScores[chId]
    if (!cloudRec || localRec.score > cloudRec.score) {
      quizBestScores[chId] = localRec
    }
  }

  const chapterNotes: Record<string, string> = { ...cloud.chapterNotes }
  for (const [chId, localNote] of Object.entries(local.chapterNotes)) {
    const cloudNote = chapterNotes[chId] ?? ''
    if (localNote.trim().length > 0 && cloudNote.trim().length === 0) {
      chapterNotes[chId] = localNote
    } else if (localNote.trim().length > cloudNote.trim().length) {
      chapterNotes[chId] = localNote
    }
  }

  return {
    completedChapters,
    bookmarkedChapters,
    masteredFlashcards,
    flashcardBoxes,
    quizBestScores,
    chapterNotes,
    learningStyle:
      local.learningStyle !== 'balanced' ? local.learningStyle : cloud.learningStyle,
    theme: local.theme,
    arabicScale: local.arabicScale,
  }
}

export function computeProgressMetrics(progress: UserProgress): ProgressMetrics {
  const completedChaptersCount = progress.completedChapters.length
  const masteredFlashcardsCount = progress.masteredFlashcards.length
  const quizTotalScore = Object.values(progress.quizBestScores).reduce(
    (sum, rec) => sum + (Number.isFinite(rec.score) ? rec.score : 0),
    0
  )
  // Formula mata telus: 100 mata/bab selesai + 10 mata/kad imbas + 25 mata/markah kuiz
  const totalPoints =
    completedChaptersCount * 100 + masteredFlashcardsCount * 10 + quizTotalScore * 25

  return {
    totalPoints,
    completedChaptersCount,
    masteredFlashcardsCount,
    quizTotalScore,
  }
}

export function useProgress(userId: string | null = null) {
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress)
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(userId && supabase ? 'syncing' : 'local')

  const isHydratedRef = useRef(false)
  const skipNextPushRef = useRef(false)
  const lastSerializedRef = useRef<string>('')
  const progressRef = useRef<UserProgress>(progress)
  progressRef.current = progress

  const metrics = useMemo(() => computeProgressMetrics(progress), [progress])

  // Persist to localStorage immediately (offline-first)
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore storage quota errors
    }
  }, [progress])

  useEffect(() => {
    const root = document.documentElement
    if (progress.theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [progress.theme])

  useEffect(() => {
    const scaleMap: Record<ArabicScale, string> = {
      sm: '0.92',
      md: '1.05',
      lg: '1.22',
    }
    document.documentElement.style.setProperty('--arabic-scale', scaleMap[progress.arabicScale])
  }, [progress.arabicScale])

  const pushToCloud = useCallback(async (uid: string, data: UserProgress) => {
    if (!supabase) return
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus('offline')
      return
    }
    setSyncStatus('syncing')
    const m = computeProgressMetrics(data)
    const serialized = JSON.stringify(data)
    lastSerializedRef.current = serialized

    const { error } = await supabase.from('student_progress').upsert(
      {
        user_id: uid,
        progress_json: data,
        total_points: m.totalPoints,
        completed_chapters_count: m.completedChaptersCount,
        mastered_flashcards_count: m.masteredFlashcardsCount,
        quiz_total_score: m.quizTotalScore,
      },
      { onConflict: 'user_id' }
    )

    if (error) {
      setSyncStatus('error')
    } else {
      setSyncStatus('synced')
    }
  }, [])

  // Initial cloud hydrate + merge + Realtime subscription when signed in
  useEffect(() => {
    const client = supabase
    if (!userId || !client) {
      isHydratedRef.current = false
      setSyncStatus('local')
      return
    }

    let cancelled = false
    isHydratedRef.current = false
    setSyncStatus('syncing')

    const hydrate = async () => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        if (!cancelled) {
          isHydratedRef.current = true
          setSyncStatus('offline')
        }
        return
      }

      const { data, error } = await client
        .from('student_progress')
        .select('progress_json')
        .eq('user_id', userId)
        .maybeSingle()

      if (cancelled) return

      if (error) {
        isHydratedRef.current = true
        setSyncStatus('error')
        return
      }

      const localNow = progressRef.current
      if (data?.progress_json) {
        const cloud = sanitizeProgress(data.progress_json)
        const merged = mergeProgress(localNow, cloud)
        skipNextPushRef.current = true
        setProgress(merged)
        await pushToCloud(userId, merged)
      } else {
        await pushToCloud(userId, localNow)
      }

      if (!cancelled) {
        isHydratedRef.current = true
      }
    }

    hydrate()

    // Real-time cross-device sync listener
    const channel = client
      .channel(`student-progress-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'student_progress',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          const row = payload.new as { progress_json?: unknown } | undefined
          if (!row?.progress_json) return
          const incoming = sanitizeProgress(row.progress_json)
          const serialized = JSON.stringify(incoming)
          if (serialized === lastSerializedRef.current) return
          lastSerializedRef.current = serialized
          skipNextPushRef.current = true
          setProgress(incoming)
          setSyncStatus('synced')
        }
      )
      .subscribe()

    const handleOnline = () => {
      if (isHydratedRef.current) {
        pushToCloud(userId, progressRef.current)
      }
    }
    const handleOffline = () => setSyncStatus('offline')

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      cancelled = true
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      client.removeChannel(channel)
    }
  }, [userId, pushToCloud])

  // Debounced real-time push on every local change
  useEffect(() => {
    if (!userId || !supabase || !isHydratedRef.current) return
    if (skipNextPushRef.current) {
      skipNextPushRef.current = false
      return
    }

    const timer = window.setTimeout(() => {
      pushToCloud(userId, progress)
    }, 550)

    return () => window.clearTimeout(timer)
  }, [progress, userId, pushToCloud])

  const toggleChapterComplete = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterId)
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId],
      }
    })
  }, [])

  const toggleBookmark = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedChapters.includes(chapterId)
      return {
        ...prev,
        bookmarkedChapters: exists
          ? prev.bookmarkedChapters.filter((id) => id !== chapterId)
          : [...prev.bookmarkedChapters, chapterId],
      }
    })
  }, [])

  // Spaced Repetition (Leitner Box 1 -> 2 -> 3)
  const toggleFlashcardMastered = useCallback((cardId: string, mastered: boolean) => {
    setProgress((prev) => {
      const currentBox = prev.flashcardBoxes[cardId]?.box ?? 1
      const nextBox: 1 | 2 | 3 = mastered ? (currentBox === 1 ? 2 : 3) : 1

      const updatedBoxes: Record<string, LeitnerCardState> = {
        ...prev.flashcardBoxes,
        [cardId]: {
          box: nextBox,
          lastReviewed: Date.now(),
          reviewCount: (prev.flashcardBoxes[cardId]?.reviewCount ?? 0) + 1,
        },
      }

      const exists = prev.masteredFlashcards.includes(cardId)
      const masteredFlashcards =
        mastered && !exists
          ? [...prev.masteredFlashcards, cardId]
          : !mastered && exists
            ? prev.masteredFlashcards.filter((id) => id !== cardId)
            : prev.masteredFlashcards

      return {
        ...prev,
        masteredFlashcards,
        flashcardBoxes: updatedBoxes,
      }
    })
  }, [])

  const recordQuizScore = useCallback((chapterId: string, score: number, total: number) => {
    setProgress((prev) => {
      const current = prev.quizBestScores[chapterId]
      if (current && current.score >= score && current.total === total) {
        return prev
      }
      return {
        ...prev,
        quizBestScores: {
          ...prev.quizBestScores,
          [chapterId]: { score, total },
        },
      }
    })
  }, [])

  const setChapterNote = useCallback((chapterId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      chapterNotes: {
        ...prev.chapterNotes,
        [chapterId]: note,
      },
    }))
  }, [])

  const setLearningStyle = useCallback((learningStyle: LearningStyle) => {
    setProgress((prev) => ({ ...prev, learningStyle }))
  }, [])

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }))
  }, [])

  const setArabicScale = useCallback((scale: ArabicScale) => {
    setProgress((prev) => ({ ...prev, arabicScale: scale }))
  }, [])

  return {
    progress,
    metrics,
    syncStatus,
    toggleChapterComplete,
    toggleBookmark,
    toggleFlashcardMastered,
    recordQuizScore,
    setChapterNote,
    setLearningStyle,
    toggleTheme,
    setArabicScale,
  }
}
