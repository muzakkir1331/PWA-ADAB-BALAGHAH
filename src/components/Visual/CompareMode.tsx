import { AlertTriangle, ChevronRight } from 'lucide-react'
import { COMPARE_PAIRS } from '../../data/interactiveActivities'

interface CompareModeProps {
  onSelectChapter: (chapterId: string) => void
}

export function CompareMode({ onSelectChapter }: CompareModeProps) {
  return (
    <section aria-label="Mod Perbandingan Pantas SPM" className="space-y-5">
      <div>
        <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
          Mod Perbandingan Pantas (Pasangan Kerap Mengelirukan SPM)
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Kad sebelah-menyebelah untuk membezakan konsep yang sering tertukar dalam peperiksaan.
        </p>
      </div>

      <div className="space-y-5">
        {COMPARE_PAIRS.map((pair) => (
          <article
            key={pair.id}
            className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3.5">
              <div>
                <p className="text-[11px] font-bold text-[var(--text-muted)] uppercase">
                  {pair.moduleLabel}
                </p>
                <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                  {pair.titleMs}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectChapter(pair.chapterId)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--bg-page)]"
              >
                Lihat Bab
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
              {/* Left Concept */}
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-teal-700 dark:text-teal-400">
                    {pair.leftTitleMs}
                  </h4>
                  <span className="font-arabic-sm font-bold text-[var(--text-primary)]">
                    {pair.leftTitleAr}
                  </span>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                  {pair.leftPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
                <p className="font-arabic mt-3 rounded-xl bg-[var(--bg-page)] px-3.5 py-2 text-right font-bold text-[var(--text-primary)]">
                  {pair.leftExampleAr}
                </p>
              </div>

              {/* Right Concept */}
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-violet-700 dark:text-violet-400">
                    {pair.rightTitleMs}
                  </h4>
                  <span className="font-arabic-sm font-bold text-[var(--text-primary)]">
                    {pair.rightTitleAr}
                  </span>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                  {pair.rightPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
                <p className="font-arabic mt-3 rounded-xl bg-[var(--bg-page)] px-3.5 py-2 text-right font-bold text-[var(--text-primary)]">
                  {pair.rightExampleAr}
                </p>
              </div>
            </div>

            {/* SPM Tip Strip */}
            <div className="flex items-start gap-2.5 border-t border-amber-300/60 bg-amber-50/70 px-5 py-3 text-xs font-medium text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>
                <strong>Tip Beza Pantas SPM:</strong> {pair.spmTrapMs}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
