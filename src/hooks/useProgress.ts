import { useState, useEffect, useCallback } from 'react'

export type ArabicScale = 'sm' | 'md' | 'lg'
export type LearningStyle = 'balanced' | 'visual' | 'audio' | 'kinesthetic'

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

function loadInitialProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    const style =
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
      arabicScale: parsed.arabicScale === 'sm' || parsed.arabicScale === 'lg' ? parsed.arabicScale : 'md',
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress)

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
      const nextBox: 1 | 2 | 3 = mastered
        ? currentBox === 1
          ? 2
          : 3
        : 1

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
