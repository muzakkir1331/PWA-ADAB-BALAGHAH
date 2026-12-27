import { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Crosshair } from 'lucide-react'
import { TAP_TARGET_QUESTIONS } from '../../data/interactiveActivities'

export function TapTheTarget() {
  const [idx, setIdx] = useState(0)
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  const current = TAP_TARGET_QUESTIONS[idx]
  const answered = selectedIdx !== null

  const handleTap = (tokIdx: number) => {
    if (answered) return
    setSelectedIdx(tokIdx)
    if (tokIdx === current.correctIndex) setScore((s) => s + 1)
  }

  const handleNext = () => {
    setSelectedIdx(null)
    setIdx((prev) => (prev + 1) % TAP_TARGET_QUESTIONS.length)
  }

  const handleReset = () => {
    setIdx(0)
    setSelectedIdx(null)
    setScore(0)
  }

  return (
    <section aria-label="Latihan Klik Terus Pada Ayat" className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] uppercase">
          <Crosshair className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
          Soalan {idx + 1} / {TAP_TARGET_QUESTIONS.length} · {current.topicTag}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
            Skor: {score}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Mula Semula
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <p className="text-base font-bold text-[var(--text-primary)]">{current.promptMs}</p>

        {/* Clickable Arabic word tokens */}
        <div
          dir="rtl"
          className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-6"
        >
          {current.tokens.map((tok, tIdx) => {
            const isCorrect = tIdx === current.correctIndex
            const isPicked = tIdx === selectedIdx
            let cls =
              'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/40'
            if (answered) {
              if (isCorrect) {
                cls =
                  'border-emerald-600 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
              } else if (isPicked) {
                cls =
                  'border-rose-600 bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
              } else {
                cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)] opacity-55'
              }
            }

            return (
              <button
                key={tIdx}
                type="button"
                disabled={answered}
                onClick={() => handleTap(tIdx)}
                className={`font-arabic-lg min-h-[52px] rounded-xl border-2 px-4 py-1.5 font-bold transition ${cls}`}
              >
                {tok}
              </button>
            )
          })}
        </div>

        {answered && (
          <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              {selectedIdx === current.correctIndex ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-800 dark:text-emerald-300">Tepat sekali!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />
                  <span className="text-rose-800 dark:text-rose-300">
                    Kurang tepat. Jawapan ialah «{current.tokens[current.correctIndex]}».
                  </span>
                </>
              )}
            </div>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {current.explanationMs}
            </p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[42px] rounded-xl bg-amber-700 px-5 py-2 text-xs font-bold text-white hover:opacity-90"
              >
                Soalan Seterusnya
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
