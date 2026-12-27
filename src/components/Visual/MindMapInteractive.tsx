import { useState } from 'react'
import { ChevronDown, ChevronUp, Volume2, Eye, EyeOff } from 'lucide-react'
import type { LanguageMode, MindMapSection } from '../../types/syllabus'

interface MindMapInteractiveProps {
  mindMap: MindMapSection
  accentBgClass: string
  accentBorderClass: string
  languageMode: LanguageMode
  clozeMode: boolean
  onSpeak: (text: string, lang: 'ar' | 'ms', id?: string) => void
  activeAudioId: string | null
}

export function MindMapInteractive({
  mindMap,
  accentBgClass,
  accentBorderClass,
  languageMode,
  clozeMode,
  onSpeak,
  activeAudioId,
}: MindMapInteractiveProps) {
  const [expandedIndices, setExpandedIndices] = useState<number[]>(
    mindMap.branches.map((_, idx) => idx)
  )
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({})

  const toggleIndex = (idx: number) => {
    setExpandedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  const allExpanded = expandedIndices.length === mindMap.branches.length

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIndices([])
    } else {
      setExpandedIndices(mindMap.branches.map((_, idx) => idx))
    }
  }

  const toggleReveal = (idx: number) => {
    setRevealedIds((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  return (
    <section
      aria-label="Peta Minda Interaktif"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
            Peta Minda Interaktif
          </p>
          <h3 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
            {mindMap.rootMs}
          </h3>
        </div>
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:opacity-85"
        >
          {allExpanded ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
          {allExpanded ? 'Tutup Semua Nod' : 'Kembang Semua Nod'}
        </button>
      </div>

      {/* Central Root Node */}
      <div className="mt-5 flex justify-center">
        <div className={`${accentBgClass} rounded-xl px-5 py-3 text-center text-white shadow-sm`}>
          {languageMode !== 'ms' && (
            <p className="font-arabic text-lg font-bold leading-relaxed">{mindMap.rootAr}</p>
          )}
          {languageMode !== 'ar' && (
            <p className="text-sm font-medium text-white/95">{mindMap.rootMs}</p>
          )}
        </div>
      </div>

      {/* Vertical connector */}
      <div className="mx-auto h-5 w-0.5 bg-[var(--border-subtle)]" aria-hidden="true" />

      {/* Branches Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {mindMap.branches.map((branch, idx) => {
          const isOpen = expandedIndices.includes(idx)
          const isRevealed = !clozeMode || Boolean(revealedIds[idx])
          const audioId = `mm-${idx}`
          const isPlayingThis = activeAudioId === audioId

          return (
            <div
              key={idx}
              className={`rounded-xl border ${accentBorderClass} bg-[var(--bg-page)] transition`}
            >
              <div className="flex items-start justify-between gap-2 p-4">
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="flex flex-1 flex-col items-start text-left"
                >
                  {languageMode !== 'ms' && (
                    <span className="font-arabic w-full text-right font-bold text-[var(--text-primary)]">
                      {branch.titleAr}
                    </span>
                  )}
                  {languageMode !== 'ar' && (
                    <span className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
                      {branch.titleMs}
                    </span>
                  )}
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      onSpeak(
                        languageMode === 'ms'
                          ? `${branch.titleMs}. ${branch.detailMs ?? ''}`
                          : `${branch.titleAr}. ${branch.detailAr ?? ''}`,
                        languageMode === 'ms' ? 'ms' : 'ar',
                        audioId
                      )
                    }
                    aria-label={`Dengar audio bagi ${branch.titleMs}`}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border transition ${
                      isPlayingThis
                        ? `${accentBgClass} border-transparent text-white`
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleIndex(idx)}
                    aria-label={isOpen ? 'Tutup cabang' : 'Kembang cabang'}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {isOpen && (branch.detailAr || branch.detailMs) && (
                <div className="border-t border-[var(--border-subtle)] px-4 py-3">
                  {clozeMode && (
                    <div className="mb-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => toggleReveal(idx)}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        {isRevealed ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                        {isRevealed ? 'Kaburkan Semula' : 'Dedahkan Jawapan'}
                      </button>
                    </div>
                  )}
                  <div
                    onClick={() => clozeMode && !isRevealed && toggleReveal(idx)}
                    className={!isRevealed ? 'cloze-hidden cursor-pointer rounded-lg p-1' : ''}
                  >
                    {languageMode !== 'ms' && branch.detailAr && (
                      <p className="font-arabic text-[var(--text-primary)]">{branch.detailAr}</p>
                    )}
                    {languageMode !== 'ar' && branch.detailMs && (
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {branch.detailMs}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
