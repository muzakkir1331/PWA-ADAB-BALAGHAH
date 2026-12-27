import { useState } from 'react'
import { ChevronRight, Sparkles, Users, BookOpen } from 'lucide-react'
import { LITERARY_TIMELINE } from '../../data/interactiveActivities'

interface InteractiveTimelineProps {
  onSelectChapter: (chapterId: string) => void
}

export function InteractiveTimeline({ onSelectChapter }: InteractiveTimelineProps) {
  const [selectedId, setSelectedId] = useState(LITERARY_TIMELINE[0].id)
  const activeEra = LITERARY_TIMELINE.find((e) => e.id === selectedId) ?? LITERARY_TIMELINE[0]

  return (
    <section aria-label="Garis Masa Interaktif 7 Zaman Sastera Arab" className="space-y-5">
      <div>
        <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
          Garis Masa Interaktif 7 Zaman Sastera Arab
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Klik mana-mana zaman untuk melihat evolusi makna <strong>Adab</strong>, kemunculan tema baharu, dan tokoh utama peperiksaan.
        </p>
      </div>

      {/* Clickable Horizontal Timeline Strip */}
      <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Senarai 7 Zaman">
        {LITERARY_TIMELINE.map((era) => {
          const isSelected = era.id === activeEra.id
          return (
            <button
              key={era.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(era.id)}
              className={`min-h-[68px] min-w-[155px] shrink-0 rounded-xl border p-3 text-left transition ${
                isSelected
                  ? `${era.colorClass} border-transparent text-white shadow-sm`
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <p className={`text-[11px] font-bold ${isSelected ? 'text-white/85' : 'text-[var(--text-muted)]'}`}>
                {era.period}
              </p>
              <p className="mt-0.5 text-sm font-extrabold">{era.titleMs}</p>
              <p className={`font-arabic-sm mt-0.5 text-right ${isSelected ? 'text-white/95' : 'text-[var(--text-secondary)]'}`}>
                {era.titleAr}
              </p>
            </button>
          )
        })}
      </div>

      {/* Selected Era Detail Card */}
      <article className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className={`${activeEra.colorClass} px-5 py-5 text-white sm:px-6`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-white/85 uppercase">{activeEra.period}</p>
              <h3 className="mt-1 text-xl font-extrabold">{activeEra.titleMs}</h3>
            </div>
            <p className="font-arabic-lg font-bold text-white">{activeEra.titleAr}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 sm:p-6 md:grid-cols-2">
          {/* Evolusi Makna Adab */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] uppercase">
              <BookOpen className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              Evolusi Makna &ldquo;Adab&rdquo;
            </div>
            <p className="font-arabic mt-2 font-bold text-[var(--text-primary)]">
              {activeEra.adabMeaningAr}
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
              {activeEra.adabMeaningMs}
            </p>
          </div>

          {/* Fakta Kunci Peperiksaan */}
          <div className="rounded-xl border border-amber-300/70 bg-amber-50/70 p-4 dark:border-amber-800 dark:bg-amber-950/30">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase dark:text-amber-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Fakta Kunci Zaman Ini
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-amber-950 dark:text-amber-100">
              {activeEra.highlightFactMs}
            </p>
          </div>

          {/* Tema Baharu / Utama */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase">
              Tema &amp; Seni Utama Zaman Ini
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeEra.newThemesMs.map((t, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Tokoh Utama */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] uppercase">
              <Users className="h-4 w-4 text-violet-700 dark:text-violet-400" aria-hidden="true" />
              Tokoh Utama Peperiksaan
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeEra.keyFigures.map((f, i) => (
                <span
                  key={i}
                  className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-bold text-[var(--text-primary)]"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {activeEra.chapterId && (
          <div className="flex justify-end border-t border-[var(--border-subtle)] bg-[var(--bg-page)]/60 px-5 py-3.5 sm:px-6">
            <button
              type="button"
              onClick={() => onSelectChapter(activeEra.chapterId!)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl ${activeEra.colorClass} px-4 py-2 text-xs font-bold text-white transition hover:opacity-90`}
            >
              Buka Nota Lengkap Bab Ini
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </article>
    </section>
  )
}
