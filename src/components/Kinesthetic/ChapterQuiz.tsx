import { useState, useEffect } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react'
import type { QuizQuestion } from '../../types/syllabus'

interface ChapterQuizProps {
  chapterId: string
  questions: QuizQuestion[]
  bestScore?: { score: number; total: number }
  onComplete: (chapterId: string, score: number, total: number) => void
  accentBgClass: string
  accentTextClass: string
  accentSoftBgClass: string
}

export function ChapterQuiz({
  chapterId,
  questions,
  bestScore,
  onComplete,
  accentBgClass,
  accentTextClass,
  accentSoftBgClass,
}: ChapterQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    setCurrentIdx(0)
    setSelectedOption(null)
    setScore(0)
    setFinished(false)
  }, [chapterId])

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
        <p className="text-sm text-[var(--text-secondary)]">Tiada soalan kuiz bagi bab ini.</p>
      </div>
    )
  }

  const current = questions[currentIdx]
  const hasAnswered = selectedOption !== null

  const handleSelect = (optIdx: number) => {
    if (hasAnswered) return
    setSelectedOption(optIdx)
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1)
    }
  }

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      const finalScore = score
      setFinished(true)
      onComplete(chapterId, finalScore, questions.length)
    } else {
      setCurrentIdx((i) => i + 1)
      setSelectedOption(null)
    }
  }

  const handleRestart = () => {
    setCurrentIdx(0)
    setSelectedOption(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <section
        aria-label="Keputusan Kuiz"
        className="mx-auto max-w-2xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center sm:p-8"
      >
        <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${accentSoftBgClass} ${accentTextClass}`}>
          <Award className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
          Kuiz Bab Selesai
        </h3>
        <p className="mt-2 text-3xl font-extrabold text-[var(--text-primary)]">
          {score} / {questions.length} ({percentage}%)
        </p>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {percentage >= 80
            ? 'Cemerlang! Penguasaan anda bagi bab ini sangat mantap.'
            : percentage >= 50
            ? 'Bagus! Ulang semula kad imbas atau nota visual untuk mencapai 100%.'
            : 'Jangan putus asa. Semak semula Peta Minda dan Kotak Hafal Cepat kemudian cuba lagi.'}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className={`mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl ${accentBgClass} px-5 py-2.5 text-sm font-bold text-white hover:opacity-90`}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Jawab Kuiz Semula
        </button>
      </section>
    )
  }

  return (
    <section aria-label="Kuiz Interaktif Bab" className="mx-auto max-w-2xl space-y-5">
      {/* Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
        <span className="text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
          Soalan {currentIdx + 1} daripada {questions.length}
        </span>
        {bestScore && (
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            Skor Terbaik: {bestScore.score}/{bestScore.total}
          </span>
        )}
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <h3 className="text-base font-bold leading-relaxed text-[var(--text-primary)] sm:text-lg">
          {current.questionMs}
        </h3>
        {current.questionAr && (
          <p className="font-arabic mt-2 text-right font-bold text-[var(--text-secondary)]">
            {current.questionAr}
          </p>
        )}

        <div className="mt-5 space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isCorrect = optIdx === current.correctIndex
            const isChosen = optIdx === selectedOption

            let style =
              'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--text-muted)]'
            if (hasAnswered) {
              if (isCorrect) {
                style =
                  'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100'
              } else if (isChosen && !isCorrect) {
                style =
                  'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-100'
              } else {
                style = 'border-[var(--border-subtle)] bg-[var(--bg-page)] opacity-60'
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelect(optIdx)}
                className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${style}`}
              >
                <span>{opt}</span>
                {hasAnswered && isCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                )}
                {hasAnswered && isChosen && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                )}
              </button>
            )
          })}
        </div>

        {/* Instant Explanation */}
        {hasAnswered && (
          <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
            <p className="text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
              Penjelasan Jawapan
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
              {current.explanationMs}
            </p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className={`min-h-[44px] rounded-xl ${accentBgClass} px-5 py-2 text-sm font-bold text-white hover:opacity-90`}
              >
                {currentIdx + 1 >= questions.length ? 'Lihat Keputusan' : 'Soalan Seterusnya'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
