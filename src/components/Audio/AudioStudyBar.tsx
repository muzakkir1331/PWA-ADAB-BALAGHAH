import { useMemo } from 'react'
import { Play, Pause, Square, Volume2, AlertCircle, Headphones } from 'lucide-react'
import type { Chapter } from '../../types/syllabus'
import type { SpeechItem } from '../../hooks/useSpeech'
import { getChapterMindMaps } from '../../data'

interface AudioStudyBarProps {
  chapter: Chapter
  accentBgClass: string
  accentTextClass: string
  accentSoftBgClass: string
  speech: {
    isSupported: boolean
    hasArabicVoice: boolean
    isSpeaking: boolean
    isPaused: boolean
    activeId: string | null
    rate: number
    setRate: (rate: number) => void
    sequenceIndex: number
    speak: (text: string, lang: 'ar' | 'ms', id?: string) => void
    speakSequence: (items: SpeechItem[], startIndex?: number) => void
    togglePause: () => void
    stop: () => void
  }
}

export function AudioStudyBar({
  chapter,
  accentBgClass,
  accentTextClass,
  accentSoftBgClass,
  speech,
}: AudioStudyBarProps) {
  const playlist = useMemo<SpeechItem[]>(() => {
    const items: SpeechItem[] = [
      {
        id: 'intro-ms',
        lang: 'ms',
        label: `Pengenalan: ${chapter.titleMs}`,
        text: `${chapter.unitLabelMs}. ${chapter.titleMs}.`,
      },
      {
        id: 'intro-ar',
        lang: 'ar',
        label: chapter.titleAr,
        text: chapter.titleAr,
      },
    ]

    const allMindMaps = getChapterMindMaps(chapter)
    allMindMaps.forEach((mm, mmIdx) => {
      mm.branches.forEach((b, idx) => {
        items.push({
          id: `pl-mm-${mmIdx}-ar-${idx}`,
          lang: 'ar',
          label: `Peta Minda (Arab): ${b.titleMs}`,
          text: `${b.titleAr}. ${b.detailAr ?? ''}`,
        })
        if (b.detailMs) {
          items.push({
            id: `pl-mm-${mmIdx}-ms-${idx}`,
            lang: 'ms',
            label: `Penerangan: ${b.titleMs}`,
            text: `${b.titleMs}. ${b.detailMs}`,
          })
        }
      })
    })

    if (chapter.formulaCards) {
      chapter.formulaCards.forEach((f, idx) => {
        items.push({
          id: `pl-fm-ar-${idx}`,
          lang: 'ar',
          label: `Formula (Arab): ${f.titleMs}`,
          text: `${f.titleAr}. ${f.formulaAr}. ${f.exampleAr ?? ''}`,
        })
        items.push({
          id: `pl-fm-ms-${idx}`,
          lang: 'ms',
          label: `Formula (Melayu): ${f.titleMs}`,
          text: `${f.titleMs}. ${f.formulaMs}`,
        })
      })
    }

    if (chapter.nususList) {
      chapter.nususList.forEach((n) => {
        items.push({
          id: `pl-nusus-title-${n.id}`,
          lang: 'ms',
          label: `Teks ${n.number}: ${n.titleMs} oleh ${n.authorMs}`,
          text: `Teks ${n.number}, ${n.titleMs}, oleh ${n.authorMs}. ${n.munasabahMs}`,
        })
        items.push({
          id: `pl-nusus-ar-${n.id}`,
          lang: 'ar',
          label: `Bacaan Petikan Arab: ${n.titleAr}`,
          text: n.versesAr.join(' . '),
        })
        if (n.nilaiMurni && n.nilaiMurni.length > 0) {
          items.push({
            id: `pl-nusus-nm-${n.id}`,
            lang: 'ms',
            label: `Nilai Murni: ${n.titleMs}`,
            text: `Nilai murni daripada ${n.titleMs}: ${n.nilaiMurni.map((v) => v.ms).join(' ')}`,
          })
        }
      })
    }

    items.push({
      id: 'pl-tip',
      lang: 'ms',
      label: 'Kotak Hafal Cepat & Tip Peperiksaan',
      text: `Tip peperiksaan: ${chapter.examTip}`,
    })

    return items
  }, [chapter])

  if (!speech.isSupported) {
    return (
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <h3 className="font-bold">Web Speech API Tidak Disokong</h3>
            <p className="mt-1 text-sm">
              Pelayar anda tidak menyokong sintesis suara terbina. Sila buka aplikasi ini menggunakan Chrome, Safari, atau Edge terkini untuk menggunakan mod pembelajaran Auditori.
            </p>
          </div>
        </div>
      </div>
    )
  }

  const rates = [0.75, 1, 1.25]

  return (
    <section
      aria-label="Mod Pembelajaran Auditori"
      className="space-y-5"
    >
      {/* Controls Banner */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentSoftBgClass} ${accentTextClass}`}>
              <Headphones className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Studio Audio Bab (Dwibahasa Arab & Melayu)
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Dengar keseluruhan ringkasan bab secara berurutan atau pilih segmen tertentu di bawah.
              </p>
            </div>
          </div>

          {/* Speed Control */}
          <div className="flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-1">
            <span className="px-2 text-xs font-semibold text-[var(--text-muted)]">Kelajuan:</span>
            {rates.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => speech.setRate(r)}
                className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  speech.rate === r
                    ? `${accentBgClass} text-white`
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>

        {/* Playback Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {!speech.isSpeaking ? (
            <button
              type="button"
              onClick={() => speech.speakSequence(playlist, 0)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl ${accentBgClass} px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90`}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Mainkan Ringkasan Bab ({playlist.length} Segmen)
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={speech.togglePause}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl ${accentBgClass} px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90`}
              >
                {speech.isPaused ? (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Sambung Bacaan
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    Jeda
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={speech.stop}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:opacity-85"
              >
                <Square className="h-4 w-4" aria-hidden="true" />
                Henti
              </button>
            </>
          )}
        </div>

        {!speech.hasArabicVoice && (
          <p className="mt-4 rounded-xl border border-amber-300/70 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            Nota suara: Pelayar anda belum mengesan pek suara Arab (ar-SA) terpasang. Segmen Bahasa Melayu tetap berfungsi, dan anda boleh memasang suara Arab dalam tetapan sistem peranti (Settings &gt; Accessibility / Speech) untuk sebutan Arab terbaik.
          </p>
        )}
      </div>

      {/* Playlist Segments */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h4 className="mb-3 text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
          Senarai Segmen Audio Bab Ini
        </h4>
        <div className="divide-y divide-[var(--border-subtle)]">
          {playlist.map((item, idx) => {
            const isActive = speech.activeId === item.id
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 py-3 transition ${
                  isActive ? `${accentSoftBgClass} -mx-3 rounded-xl px-3` : ''
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--text-secondary)] uppercase">
                      {item.lang === 'ar' ? 'Arab' : 'Melayu'}
                    </span>
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {item.label}
                    </p>
                  </div>
                  <p
                    className={`mt-1 line-clamp-1 text-xs text-[var(--text-muted)] ${
                      item.lang === 'ar' ? 'font-arabic-sm text-right' : ''
                    }`}
                  >
                    {item.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speech.speakSequence(playlist, idx)}
                  aria-label={`Main segmen ${item.label}`}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                    isActive
                      ? `${accentBgClass} border-transparent text-white`
                      : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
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
