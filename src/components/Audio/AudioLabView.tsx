import { useState } from 'react'
import { Radio, Headphones, Mic } from 'lucide-react'
import { PodcastRevisionMode } from './PodcastRevisionMode'
import { ListenAndIdentify } from './ListenAndIdentify'
import { MemorizationRecorder } from './MemorizationRecorder'
import type { SpeechItem } from '../../hooks/useSpeech'

interface AudioLabViewProps {
  speech: {
    isSupported: boolean
    isSpeaking: boolean
    isPaused: boolean
    activeId: string | null
    rate: number
    setRate: (rate: number) => void
    loop: boolean
    setLoop: (loop: boolean) => void
    sequenceIndex: number
    speak: (text: string, lang: 'ar' | 'ms', id?: string) => void
    speakSequence: (items: SpeechItem[], startIndex?: number) => void
    togglePause: () => void
    stop: () => void
  }
}

type AudioTool = 'podcast' | 'identify' | 'recorder'

export function AudioLabView({ speech }: AudioLabViewProps) {
  const [tool, setTool] = useState<AudioTool>('podcast')

  const tools: { id: AudioTool; label: string; icon: typeof Radio }[] = [
    { id: 'podcast', label: 'Podcast Ulang Kaji (Loop)', icon: Radio },
    { id: 'identify', label: 'Pengecaman Audio', icon: Headphones },
    { id: 'recorder', label: 'Perakam Hafalan Wajib', icon: Mic },
  ]

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <p className="text-xs font-bold tracking-wide text-violet-700 uppercase dark:text-violet-400">
          Gaya Pembelajaran Auditori (A)
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
          Studio Auditori &amp; Hafalan Suara
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
          Ulang kaji sambil mendengar senarai main merentas bab, uji pendengaran tanpa melihat teks, dan rakam bacaan hafalan wajib anda sendiri.
        </p>

        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Alat Studio Auditori">
          {tools.map((t) => {
            const Icon = t.icon
            const active = tool === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  speech.stop()
                  setTool(t.id)
                }}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-violet-700 text-white shadow-xs'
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

      {tool === 'podcast' && <PodcastRevisionMode speech={speech} />}
      {tool === 'identify' && <ListenAndIdentify onSpeak={speech.speak} />}
      {tool === 'recorder' && <MemorizationRecorder onSpeak={speech.speak} />}
    </div>
  )
}
