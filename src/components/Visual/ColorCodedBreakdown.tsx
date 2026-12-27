import { useState } from 'react'
import { Eye, EyeOff, Volume2 } from 'lucide-react'
import { COLOR_CODED_SENTENCES, type ColorCodedSentence, type RukunToken } from '../../data/interactiveActivities'

interface ColorCodedBreakdownProps {
  chapterId?: string
  onSpeak?: (text: string, lang: 'ar' | 'ms', id?: string) => void
}

const ROLE_STYLES: Record<NonNullable<RukunToken['role']>, string> = {
  musnadIlaih: 'bg-teal-100 text-teal-950 border-teal-400 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-600',
  musnad: 'bg-amber-100 text-amber-950 border-amber-400 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-600',
  taukid: 'bg-rose-100 text-rose-950 border-rose-400 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-600',
  maqsur: 'bg-blue-100 text-blue-950 border-blue-400 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-600',
  maqsurAlaih: 'bg-emerald-100 text-emerald-950 border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-600',
  tariq: 'bg-violet-100 text-violet-950 border-violet-400 dark:bg-violet-950/70 dark:text-violet-200 dark:border-violet-600',
  musyabbah: 'bg-blue-100 text-blue-950 border-blue-400 dark:bg-blue-950/70 dark:text-blue-200 dark:border-blue-600',
  musyabbahBih: 'bg-emerald-100 text-emerald-950 border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-600',
  adah: 'bg-amber-100 text-amber-950 border-amber-400 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-600',
  wajh: 'bg-violet-100 text-violet-950 border-violet-400 dark:bg-violet-950/70 dark:text-violet-200 dark:border-violet-600',
}

export function ColorCodedBreakdown({ chapterId, onSpeak }: ColorCodedBreakdownProps) {
  const [showRukun, setShowRukun] = useState(true)
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ColorCodedSentence['category']>('ALL')

  const sentences = chapterId
    ? COLOR_CODED_SENTENCES.filter((s) => s.chapterId === chapterId)
    : COLOR_CODED_SENTENCES.filter((s) =>
        categoryFilter === 'ALL' ? true : s.category === categoryFilter
      )

  if (sentences.length === 0) return null

  return (
    <section
      aria-label="Sorotan Warna Rukun Ayat Balaghah"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="text-xs font-bold tracking-wide text-teal-700 uppercase dark:text-teal-400">
            Sorotan Warna Rukun Ayat (Visual Breakdown)
          </p>
          <h3 className="mt-0.5 text-base font-extrabold text-[var(--text-primary)]">
            Struktur Rukun Balaghah Berkod Warna
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setShowRukun((s) => !s)}
          aria-pressed={showRukun}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
            showRukun
              ? 'border-teal-700 bg-teal-700 text-white'
              : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)]'
          }`}
        >
          {showRukun ? (
            <Eye className="h-4 w-4" aria-hidden="true" />
          ) : (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          )}
          {showRukun ? 'Tunjuk Rukun: AKTIF' : 'Tunjuk Rukun: TUTUP'}
        </button>
      </div>

      {!chapterId && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(['ALL', 'Musnad', 'Taukid', 'Qasr', 'Tasybih'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`min-h-[36px] rounded-lg border px-3 py-1 text-xs font-bold transition ${
                categoryFilter === cat
                  ? 'border-transparent bg-[var(--text-primary)] text-[var(--bg-page)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
              }`}
            >
              {cat === 'ALL' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 space-y-4">
        {sentences.map((item) => {
          const fullArabic = item.tokens.map((t) => t.textAr).join(' ')
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--text-muted)]">
                  {item.topicMs}
                </span>
                {onSpeak && (
                  <button
                    type="button"
                    onClick={() => onSpeak(fullArabic, 'ar', `cc-${item.id}`)}
                    aria-label={`Dengar contoh ${item.topicMs}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Color-coded RTL tokens */}
              <div className="mt-3 flex flex-wrap items-start justify-end gap-2.5" dir="rtl">
                {item.tokens.map((tok, idx) => {
                  const styleClass =
                    showRukun && tok.role
                      ? ROLE_STYLES[tok.role]
                      : 'border-transparent bg-transparent text-[var(--text-primary)]'
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <span
                        className={`font-arabic-lg rounded-xl border px-3 py-1 font-bold transition ${styleClass}`}
                      >
                        {tok.textAr}
                      </span>
                      {showRukun && tok.labelMs && (
                        <span
                          dir="ltr"
                          className="mt-1 text-[11px] font-bold text-[var(--text-secondary)]"
                        >
                          {tok.labelMs}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                <p className="font-semibold text-[var(--text-primary)]">{item.translationMs}</p>
                <p className="mt-0.5">{item.explanationMs}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
