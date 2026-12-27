import { useState, useMemo } from 'react'
import { RotateCcw, CheckCircle2, XCircle, Volume2, ArrowUp, ArrowDown } from 'lucide-react'
import { SCRAMBLE_EXERCISES } from '../../data/interactiveActivities'

interface VerseScrambleProps {
  onSpeak: (text: string, lang: 'ar' | 'ms', id?: string) => void
}

function deterministicShuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  if (copy.length <= 1) return copy
  // Rotate & swap deterministically so it is never already solved
  return [copy[2], copy[0], copy[4], copy[1], copy[3]].filter(Boolean) as T[]
}

export function VerseScramble({ onSpeak }: VerseScrambleProps) {
  const [exIdx, setExIdx] = useState(0)
  const current = SCRAMBLE_EXERCISES[exIdx] ?? SCRAMBLE_EXERCISES[0]

  const initialOrder = useMemo(() => deterministicShuffle(current.lines), [current])
  const [ordered, setOrdered] = useState(initialOrder)
  const [checked, setChecked] = useState(false)

  const handleSwitch = (idx: number) => {
    setExIdx(idx)
    setOrdered(deterministicShuffle(SCRAMBLE_EXERCISES[idx].lines))
    setChecked(false)
  }

  const moveItem = (index: number, direction: -1 | 1) => {
    if (checked) return
    const target = index + direction
    if (target < 0 || target >= ordered.length) return
    const next = [...ordered]
    const temp = next[index]
    next[index] = next[target]
    next[target] = temp
    setOrdered(next)
  }

  const correctPositions = ordered.filter(
    (line, i) => line.id === current.lines[i].id
  ).length

  return (
    <section aria-label="Susun Semula Teks Hafalan Wajib" className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {SCRAMBLE_EXERCISES.map((ex, i) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => handleSwitch(i)}
            className={`min-h-[42px] rounded-xl border px-4 py-2 text-xs font-bold transition ${
              i === exIdx
                ? 'border-transparent bg-amber-700 text-white shadow-xs'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {ex.titleMs}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
              {current.badge}
            </span>
            <h3 className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
              Susun Semula Baris Mengikut Urutan Tepat
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrdered(deterministicShuffle(current.lines))
              setChecked(false)
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Kocok Semula
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {ordered.map((line, i) => {
            const isCorrect = line.id === current.lines[i].id
            return (
              <div
                key={line.id}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition ${
                  checked
                    ? isCorrect
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-page)]'
                }`}
              >
                <div className="flex shrink-0 items-center gap-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-xs font-extrabold text-[var(--text-primary)]">
                    {i + 1}
                  </span>
                  <button
                    type="button"
                    disabled={checked || i === 0}
                    onClick={() => moveItem(i, -1)}
                    aria-label="Naikkan baris ke atas"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={checked || i === ordered.length - 1}
                    onClick={() => moveItem(i, 1)}
                    aria-label="Turunkan baris ke bawah"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="min-w-0 flex-1 text-right">
                  <p className="font-arabic-lg font-bold text-[var(--text-primary)]">{line.ar}</p>
                  {checked && (
                    <p className="mt-1 text-left text-xs text-[var(--text-secondary)]">
                      {line.ms}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSpeak(line.ar, 'ar', `scr-${line.id}`)}
                    aria-label="Dengar baris ini"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {checked && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                  )}
                  {checked && !isCorrect && (
                    <XCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          {checked ? (
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              Urutan tepat: {correctPositions} / {ordered.length} baris
            </p>
          ) : (
            <p className="text-xs text-[var(--text-muted)]">
              Gunakan butang anak panah atas/bawah untuk menyusun semula baris mengikut urutan teks asal.
            </p>
          )}
          <button
            type="button"
            disabled={checked}
            onClick={() => setChecked(true)}
            className="min-h-[44px] rounded-xl bg-amber-700 px-5 py-2 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-40"
          >
            Semak Susunan
          </button>
        </div>
      </div>
    </section>
  )
}
