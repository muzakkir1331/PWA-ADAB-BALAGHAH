import { useState, useEffect, useMemo } from 'react'
import { RotateCw, ChevronLeft, ChevronRight, CheckCircle2, RotateCcw, Volume2, Sparkles } from 'lucide-react'
import type { FlashcardItem } from '../../types/syllabus'
import type { LeitnerCardState } from '../../hooks/useProgress'

interface FlashcardDeckProps {
  cards: FlashcardItem[]
  masteredIds: string[]
  flashcardBoxes?: Record<string, LeitnerCardState>
  onToggleMastered: (cardId: string, mastered: boolean) => void
  onSpeak: (text: string, lang: 'ar' | 'ms', id?: string) => void
  accentBgClass: string
  accentTextClass: string
  accentSoftBgClass: string
  compact?: boolean
}

export function FlashcardDeck({
  cards,
  masteredIds,
  flashcardBoxes = {},
  onToggleMastered,
  onSpeak,
  accentBgClass,
  accentTextClass,
  accentSoftBgClass,
  compact = false,
}: FlashcardDeckProps) {
  const [selectedTag, setSelectedTag] = useState<string>('ALL')
  const [leitnerMode, setLeitnerMode] = useState(true)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const uniqueTags = useMemo(() => {
    const set = new Set<string>()
    cards.forEach((c) => {
      if (c.tag) set.add(c.tag)
    })
    return Array.from(set)
  }, [cards])

  const filteredCards = useMemo(() => {
    const base = selectedTag === 'ALL' ? [...cards] : cards.filter((c) => c.tag === selectedTag)
    if (!leitnerMode) return base

    const getPriority = (cardId: string): number => {
      const state = flashcardBoxes[cardId]
      if (state?.box === 1) return 0
      if (!state && !masteredIds.includes(cardId)) return 1
      if (state?.box === 2) return 2
      return 3
    }

    return base.sort((a, b) => {
      const diff = getPriority(a.id) - getPriority(b.id)
      if (diff !== 0) return diff
      const aTime = flashcardBoxes[a.id]?.lastReviewed ?? 0
      const bTime = flashcardBoxes[b.id]?.lastReviewed ?? 0
      return aTime - bTime
    })
  }, [cards, selectedTag, leitnerMode, flashcardBoxes, masteredIds])

  useEffect(() => {
    setSelectedTag('ALL')
    setIndex(0)
    setFlipped(false)
  }, [cards])

  useEffect(() => {
    setIndex(0)
    setFlipped(false)
  }, [selectedTag, leitnerMode])

  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
        <p className="text-sm text-[var(--text-secondary)]">Tiada kad imbas bagi bab ini.</p>
      </div>
    )
  }

  const safeIndex = Math.min(index, Math.max(0, filteredCards.length - 1))
  const current = filteredCards[safeIndex] ?? filteredCards[0]
  if (!current) return null

  const isMastered = masteredIds.includes(current.id)
  const currentBox = flashcardBoxes[current.id]?.box
  const masteredCount = filteredCards.filter((c) => masteredIds.includes(c.id)).length
  const box1Count = filteredCards.filter((c) => flashcardBoxes[c.id]?.box === 1).length

  const goPrev = () => {
    setFlipped(false)
    setIndex((prev) => (prev <= 0 ? filteredCards.length - 1 : prev - 1))
  }

  const goNext = () => {
    setFlipped(false)
    setIndex((prev) => (prev >= filteredCards.length - 1 ? 0 : prev + 1))
  }

  const boxBadge =
    currentBox === 1
      ? {
          label: 'Kotak 1: Ulang Kerap',
          cls: 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300',
        }
      : currentBox === 2
        ? {
            label: 'Kotak 2: Sederhana',
            cls: 'bg-blue-100 text-blue-900 dark:bg-blue-950/60 dark:text-blue-300',
          }
        : currentBox === 3 || isMastered
          ? {
              label: 'Kotak 3: Mantap',
              cls: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300',
            }
          : null

  return (
    <section
      aria-label="Kad Imbas Interaktif"
      className={compact ? 'space-y-4' : 'mx-auto max-w-2xl space-y-5'}
    >
      {/* Category Filter Pills & Leitner Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {uniqueTags.length > 1 ? (
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Tapis kategori kad imbas">
            <button
              type="button"
              onClick={() => setSelectedTag('ALL')}
              className={`min-h-[36px] rounded-lg border px-3 py-1 text-xs font-bold transition ${
                selectedTag === 'ALL'
                  ? `${accentBgClass} border-transparent text-white`
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Semua ({cards.length})
            </button>
            {uniqueTags.map((tag) => {
              const count = cards.filter((c) => c.tag === tag).length
              const isActive = selectedTag === tag
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`min-h-[36px] rounded-lg border px-3 py-1 text-xs font-bold transition ${
                    isActive
                      ? `${accentBgClass} border-transparent text-white`
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tag} ({count})
                </button>
              )
            })}
          </div>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={() => setLeitnerMode((m) => !m)}
          aria-pressed={leitnerMode}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-bold transition ${
            leitnerMode
              ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {leitnerMode ? 'Ulangan Berjarak (Leitner): AKTIF' : 'Susunan Biasa'}
        </button>
      </div>

      {/* Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
        <div>
          <p className="text-xs font-semibold text-[var(--text-muted)] uppercase">
            Kad {safeIndex + 1} daripada {filteredCards.length}
            {box1Count > 0 ? ` · ${box1Count} perlu ulang kerap` : ''}
          </p>
          <p className="text-sm font-bold text-[var(--text-primary)]">
            Dikuasai: {masteredCount} / {filteredCards.length} kad
          </p>
        </div>
        <div className="h-2.5 w-36 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
          <div
            className={`h-full ${accentBgClass} transition-all`}
            style={{ width: `${Math.round((masteredCount / filteredCards.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-pressed={flipped}
          aria-label={flipped ? 'Kad dibuka, klik untuk pusing ke hadapan' : 'Klik untuk melihat jawapan'}
          className="relative block min-h-[260px] w-full text-left focus-visible:rounded-2xl"
        >
          <div
            className={`transform-style-3d relative min-h-[260px] w-full transition-transform duration-500 ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front Face */}
            <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`rounded-md px-2.5 py-1 text-xs font-bold ${accentSoftBgClass} ${accentTextClass}`}>
                  {current.tag ?? 'Soalan Hafalan'}
                </span>
                <div className="flex items-center gap-2">
                  {boxBadge && (
                    <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${boxBadge.cls}`}>
                      {boxBadge.label}
                    </span>
                  )}
                  {isMastered && !boxBadge && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Sudah Hafal
                    </span>
                  )}
                </div>
              </div>

              <div className="my-4 text-center">
                <p className="font-arabic-lg font-bold text-[var(--text-primary)]">
                  {current.frontAr}
                </p>
                {current.frontMs && (
                  <p className="mt-3 text-sm font-medium text-[var(--text-secondary)]">
                    {current.frontMs}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                Klik kad untuk lihat jawapan
              </div>
            </div>

            {/* Back Face */}
            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-bold text-[var(--text-secondary)]">
                  Jawapan &amp; Huraian
                </span>
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  Klik untuk pusing semula
                </span>
              </div>

              <div className="my-4 space-y-3 text-center">
                <p className="text-base font-bold leading-relaxed text-[var(--text-primary)]">
                  {current.backMs}
                </p>
                {current.backAr && (
                  <p className="font-arabic text-[var(--text-secondary)]">{current.backAr}</p>
                )}
              </div>

              <div className="text-center text-xs font-medium text-[var(--text-muted)]">
                Nilai penguasaan anda menggunakan butang di bawah
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Action Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Kad sebelumnya"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Sebelum
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Kad seterusnya"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            Seterus
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSpeak(current.frontAr, 'ar', `fc-${current.id}`)}
            aria-label="Dengar sebutan Arab kad ini"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            Dengar
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onToggleMastered(current.id, false)
              goNext()
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Ulang Semula
          </button>
          <button
            type="button"
            onClick={() => {
              onToggleMastered(current.id, true)
              goNext()
            }}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl ${accentBgClass} px-4 py-2 text-sm font-bold text-white hover:opacity-90`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Sudah Hafal
          </button>
        </div>
      </div>
    </section>
  )
}
