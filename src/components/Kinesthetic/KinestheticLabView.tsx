import { useState } from 'react'
import { Move, ListOrdered, Crosshair, Timer } from 'lucide-react'
import { DragDropClassify } from './DragDropClassify'
import { VerseScramble } from './VerseScramble'
import { TapTheTarget } from './TapTheTarget'
import { TimedSpmExam } from './TimedSpmExam'

interface KinestheticLabViewProps {
  onSelectChapter: (chapterId: string) => void
  onSpeak: (text: string, lang: 'ar' | 'ms', id?: string) => void
}

type KinestheticTool = 'dragdrop' | 'scramble' | 'tap' | 'exam'

export function KinestheticLabView({ onSelectChapter, onSpeak }: KinestheticLabViewProps) {
  const [tool, setTool] = useState<KinestheticTool>('dragdrop')

  const tools: { id: KinestheticTool; label: string; icon: typeof Move }[] = [
    { id: 'dragdrop', label: 'Seret & Lepas', icon: Move },
    { id: 'scramble', label: 'Susun Teks Hafalan', icon: ListOrdered },
    { id: 'tap', label: 'Klik Tepat Pada Ayat', icon: Crosshair },
    { id: 'exam', label: 'Simulasi SPM Bermasa', icon: Timer },
  ]

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <p className="text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-400">
          Gaya Pembelajaran Kinestetik (K)
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
          Arena Latihan Interaktif &amp; Simulasi SPM
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
          Belajar sambil bertindak: kelaskan syawahid secara seret &amp; lepas, susun semula teks wajib hafal, klik tepat pada rukun ayat, dan uji diri dengan simulasi bermasa.
        </p>

        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Alat Arena Latihan Kinestetik">
          {tools.map((t) => {
            const Icon = t.icon
            const active = tool === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTool(t.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {t.label}
              </button>
            )
          })}
        </div>
      </header>

      {tool === 'dragdrop' && <DragDropClassify />}
      {tool === 'scramble' && <VerseScramble onSpeak={onSpeak} />}
      {tool === 'tap' && <TapTheTarget />}
      {tool === 'exam' && <TimedSpmExam onSelectChapter={onSelectChapter} />}
    </div>
  )
}
