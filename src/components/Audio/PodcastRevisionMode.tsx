import { useState, useMemo } from 'react'
import { Play, Pause, Square, Repeat, Radio, Volume2 } from 'lucide-react'
import { ALL_MODULES } from '../../data'
import type { SpeechItem } from '../../hooks/useSpeech'

interface PodcastRevisionModeProps {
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
    speakSequence: (items: SpeechItem[], startIndex?: number) => void
    togglePause: () => void
    stop: () => void
  }
}

type PlaylistId = 'tips-t4' | 'tips-t5' | 'mufradat-all' | 'qasr-balaghah5' | 'nusus-arabic'

export function PodcastRevisionMode({ speech }: PodcastRevisionModeProps) {
  const [selectedPlaylist, setSelectedPlaylist] = useState<PlaylistId>('tips-t4')

  const playlists = useMemo(() => {
    const t4Chapters = ALL_MODULES.filter((m) => m.form === 4).flatMap((m) => m.chapters)
    const t5Chapters = ALL_MODULES.filter((m) => m.form === 5).flatMap((m) => m.chapters)
    const allNusus = ALL_MODULES.flatMap((m) =>
      m.chapters.flatMap((c) => c.nususList ?? [])
    )
    const balaghah5 = ALL_MODULES.find((m) => m.id === 'balaghah-t5')?.chapters ?? []

    const tipsT4: SpeechItem[] = t4Chapters.map((c) => ({
      id: `pod-t4-${c.id}`,
      lang: 'ms',
      label: `T4 · ${c.titleMs}`,
      text: `${c.titleMs}. Tip peperiksaan: ${c.examTip}`,
    }))

    const tipsT5: SpeechItem[] = t5Chapters.map((c) => ({
      id: `pod-t5-${c.id}`,
      lang: 'ms',
      label: `T5 · ${c.titleMs}`,
      text: `${c.titleMs}. Tip peperiksaan: ${c.examTip}`,
    }))

    const mufradatAll: SpeechItem[] = allNusus.flatMap((n) =>
      n.mufradat.flatMap((m, idx) => [
        {
          id: `pod-muf-ar-${n.id}-${idx}`,
          lang: 'ar' as const,
          label: `Mufradat (${n.titleMs}): ${m.wordAr}`,
          text: m.wordAr,
        },
        {
          id: `pod-muf-ms-${n.id}-${idx}`,
          lang: 'ms' as const,
          label: `Makna: ${m.meaningMs}`,
          text: m.meaningMs,
        },
      ])
    )

    const qasrBalaghah5: SpeechItem[] = balaghah5.flatMap((c) =>
      (c.formulaCards ?? []).map((f, idx) => ({
        id: `pod-b5-${c.id}-${idx}`,
        lang: 'ar' as const,
        label: `${c.titleMs}: ${f.titleMs}`,
        text: `${f.titleAr}. ${f.formulaAr}. ${f.exampleAr ?? ''}`,
      }))
    )

    const nususArabic: SpeechItem[] = allNusus.map((n) => ({
      id: `pod-nusus-${n.id}`,
      lang: 'ar' as const,
      label: `${n.titleMs} (${n.authorMs})`,
      text: `${n.titleAr}. ${n.versesAr.join(' . ')}`,
    }))

    return {
      'tips-t4': {
        title: 'Semua Tip Peperiksaan Tingkatan 4 (14 Bab)',
        desc: 'Dengar semua akronim dan rumus emas Balaghah & Adab T4 secara berturutan.',
        items: tipsT4,
      },
      'tips-t5': {
        title: 'Semua Tip Peperiksaan Tingkatan 5 (12 Bab)',
        desc: 'Dengar semua rumus penting Balaghah & Adab T5 untuk ulang kaji pantas.',
        items: tipsT5,
      },
      'mufradat-all': {
        title: `Semua Mufradat Nusus T4 & T5 (${Math.round(mufradatAll.length / 2)} Perkataan)`,
        desc: 'Bacaan berpasangan perkataan Arab diikuti makna Bahasa Melayu.',
        items: mufradatAll,
      },
      'qasr-balaghah5': {
        title: 'Semua Formula & Syawahid Balaghah T5 (Iltifat, Qasr, Fasl/Wasl, Tasybih)',
        desc: 'Fokus sebutan syawahid Arab dan kaedah Balaghah Tingkatan 5.',
        items: qasrBalaghah5,
      },
      'nusus-arabic': {
        title: '24 Teks Nusus: Bacaan Petikan Hafalan Arab',
        desc: 'Dengar bacaan syair, khutbah, risalah dan wasiat Arab secara berterusan.',
        items: nususArabic,
      },
    }
  }, [])

  const current = playlists[selectedPlaylist]

  return (
    <section aria-label="Mod Podcast Ulang Kaji" className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(playlists) as PlaylistId[]).map((pid) => {
          const pl = playlists[pid]
          const isSelected = pid === selectedPlaylist
          return (
            <button
              key={pid}
              type="button"
              onClick={() => {
                speech.stop()
                setSelectedPlaylist(pid)
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? 'border-violet-700 bg-violet-700 text-white shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase opacity-80">
                <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                {pl.items.length} Segmen Audio
              </div>
              <p className="mt-1.5 text-sm font-extrabold leading-snug">{pl.title}</p>
              <p className={`mt-1 text-xs ${isSelected ? 'text-white/85' : 'text-[var(--text-muted)]'}`}>
                {pl.desc}
              </p>
            </button>
          )
        })}
      </div>

      {/* Player Controls */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {!speech.isSpeaking ? (
              <button
                type="button"
                onClick={() => speech.speakSequence(current.items, 0)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-bold text-white hover:opacity-90"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Mula Podcast ({current.items.length} Trek)
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={speech.togglePause}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-bold text-white hover:opacity-90"
                >
                  {speech.isPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
                  {speech.isPaused ? 'Sambung' : 'Jeda'}
                </button>
                <button
                  type="button"
                  onClick={speech.stop}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm font-bold text-[var(--text-primary)]"
                >
                  <Square className="h-4 w-4" aria-hidden="true" />
                  Henti
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => speech.setLoop(!speech.loop)}
              aria-pressed={speech.loop}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                speech.loop
                  ? 'border-violet-600 bg-violet-100 text-violet-950 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
              }`}
            >
              <Repeat className="h-4 w-4" aria-hidden="true" />
              Ulang (Loop): {speech.loop ? 'AKTIF' : 'MATI'}
            </button>
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-1">
            {[0.75, 1, 1.25].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => speech.setRate(r)}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-bold ${
                  speech.rate === r
                    ? 'bg-violet-700 text-white'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>

        {/* Track List */}
        <div className="mt-5 max-h-[360px] divide-y divide-[var(--border-subtle)] overflow-y-auto pr-1">
          {current.items.map((item, idx) => {
            const isActive = speech.activeId === item.id
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 py-2.5 ${
                  isActive ? 'rounded-xl bg-violet-50 px-3 dark:bg-violet-950/40' : ''
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-[var(--text-primary)]">
                    {idx + 1}. {item.label}
                  </p>
                  <p className={`mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)] ${item.lang === 'ar' ? 'font-arabic-sm text-right' : ''}`}>
                    {item.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speech.speakSequence(current.items, idx)}
                  aria-label={`Main trek ${idx + 1}`}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isActive
                      ? 'border-transparent bg-violet-700 text-white'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
