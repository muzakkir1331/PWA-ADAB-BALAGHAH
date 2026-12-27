import { useState, useEffect, useMemo } from 'react'
import { Timer, Play, Award, ChevronRight, RotateCcw, AlertTriangle } from 'lucide-react'
import { ALL_CHAPTERS } from '../../data'
import type { QuizQuestion } from '../../types/syllabus'

interface TimedSpmExamProps {
  onSelectChapter: (chapterId: string) => void
}

interface ExamItem {
  chapterId: string
  chapterTitleMs: string
  question: QuizQuestion
}

export function TimedSpmExam({ onSelectChapter }: TimedSpmExamProps) {
  const [durationMins, setDurationMins] = useState<10 | 15>(10)
  const [questionCount, setQuestionCount] = useState<10 | 15 | 20>(15)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(600)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [examQuestions, setExamQuestions] = useState<ExamItem[]>([])

  const questionBank = useMemo<ExamItem[]>(() => {
    return ALL_CHAPTERS.flatMap((ch) =>
      ch.quiz.map((q) => ({
        chapterId: ch.id,
        chapterTitleMs: ch.titleMs,
        question: q,
      }))
    )
  }, [])

  useEffect(() => {
    if (!started || finished) return
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setFinished(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(interval)
  }, [started, finished])

  const startExam = () => {
    const shuffled = [...questionBank].sort(() => Math.random() - 0.5)
    setExamQuestions(shuffled.slice(0, questionCount))
    setAnswers({})
    setCurrentIdx(0)
    setSecondsLeft(durationMins * 60)
    setFinished(false)
    setStarted(true)
  }

  const formatClock = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  if (!started) {
    return (
      <section aria-label="Simulasi Ujian SPM Bermasa" className="mx-auto max-w-2xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
            <Timer className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
              Simulasi Ujian Bermasa SPM (Merentas 26 Bab)
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Bank soalan: {questionBank.length} soalan Balaghah &amp; Adab/Nusus Tingkatan 4 &amp; 5.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase">Tempoh Masa</p>
            <div className="mt-2 flex gap-2">
              {([10, 15] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setDurationMins(m)}
                  className={`min-h-[40px] flex-1 rounded-lg text-xs font-bold ${
                    durationMins === m
                      ? 'bg-amber-700 text-white'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  }`}
                >
                  {m} Minit
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase">Bilangan Soalan</p>
            <div className="mt-2 flex gap-2">
              {([10, 15, 20] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQuestionCount(n)}
                  className={`min-h-[40px] flex-1 rounded-lg text-xs font-bold ${
                    questionCount === n
                      ? 'bg-amber-700 text-white'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  }`}
                >
                  {n} Soalan
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={startExam}
          className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-amber-700 px-6 py-3 text-sm font-bold text-white hover:opacity-90"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          Mula Simulasi SPM Sekarang
        </button>
      </section>
    )
  }

  if (finished) {
    const total = examQuestions.length
    const correct = examQuestions.filter(
      (item, i) => answers[i] === item.question.correctIndex
    ).length
    const pct = Math.round((correct / total) * 100)

    // Group weak chapters
    const weakMap = new Map<string, { title: string; wrong: number }>()
    examQuestions.forEach((item, i) => {
      if (answers[i] !== item.question.correctIndex) {
        const cur = weakMap.get(item.chapterId)
        weakMap.set(item.chapterId, {
          title: item.chapterTitleMs,
          wrong: (cur?.wrong ?? 0) + 1,
        })
      }
    })
    const weakChapters = Array.from(weakMap.entries())

    return (
      <section aria-label="Analisis Keputusan Simulasi SPM" className="mx-auto max-w-2xl space-y-5">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
            <Award className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-xl font-extrabold text-[var(--text-primary)]">
            Keputusan Simulasi SPM
          </h2>
          <p className="mt-1 text-3xl font-extrabold text-[var(--text-primary)]">
            {correct} / {total} ({pct}%)
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Baki masa: {formatClock(secondsLeft)}
          </p>

          <button
            type="button"
            onClick={() => setStarted(false)}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-700 px-5 py-2.5 text-sm font-bold text-white hover:opacity-90"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Ulang Simulasi Baharu
          </button>
        </div>

        {/* Weak Chapters Diagnostic */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[var(--text-primary)]">
            <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            Analisis Bab Yang Perlu Diulang Kaji ({weakChapters.length} Bab)
          </div>
          {weakChapters.length === 0 ? (
            <p className="mt-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Tahniah! Anda menjawab semua soalan dengan tepat merentas semua bab yang diuji.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {weakChapters.map(([chId, info]) => (
                <div
                  key={chId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">{info.title}</p>
                    <p className="text-xs text-rose-700 dark:text-rose-400">
                      {info.wrong} soalan kurang tepat dalam bab ini
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectChapter(chId)}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-bold text-white hover:opacity-90"
                  >
                    Ulang Kaji Bab Ini
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    )
  }

  const current = examQuestions[currentIdx]
  const chosen = answers[currentIdx]

  return (
    <section aria-label="Soalan Simulasi SPM" className="mx-auto max-w-2xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
        <span className="text-xs font-bold text-[var(--text-muted)] uppercase">
          Soalan {currentIdx + 1} / {examQuestions.length} · {current.chapterTitleMs}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
            secondsLeft <= 60
              ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
              : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
          }`}
        >
          <Timer className="h-3.5 w-3.5" aria-hidden="true" />
          {formatClock(secondsLeft)}
        </span>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <h3 className="text-base font-bold leading-relaxed text-[var(--text-primary)]">
          {current.question.questionMs}
        </h3>
        {current.question.questionAr && (
          <p className="font-arabic mt-2 text-right font-bold text-[var(--text-secondary)]">
            {current.question.questionAr}
          </p>
        )}

        <div className="mt-5 space-y-2.5">
          {current.question.options.map((opt, oIdx) => {
            const isSelected = chosen === oIdx
            return (
              <button
                key={oIdx}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: oIdx }))}
                className={`flex min-h-[46px] w-full items-center rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition ${
                  isSelected
                    ? 'border-amber-600 bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-100'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--text-muted)]'
                }`}
              >
                {opt}
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="min-h-[42px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] disabled:opacity-40"
          >
            Sebelum
          </button>

          {currentIdx + 1 < examQuestions.length ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="min-h-[42px] rounded-xl bg-amber-700 px-5 py-2 text-xs font-bold text-white hover:opacity-90"
            >
              Seterusnya
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFinished(true)}
              className="min-h-[42px] rounded-xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white hover:opacity-90"
            >
              Hantar &amp; Lihat Analisis
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
