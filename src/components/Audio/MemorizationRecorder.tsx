import { useState, useRef, useEffect } from 'react'
import { Mic, Square, Eye, EyeOff, Trash2, AlertCircle, Volume2 } from 'lucide-react'
import { SCRAMBLE_EXERCISES } from '../../data/interactiveActivities'

interface MemorizationRecorderProps {
  onSpeak: (text: string, lang: 'ar' | 'ms', id?: string) => void
}

export function MemorizationRecorder({ onSpeak }: MemorizationRecorderProps) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [hideText, setHideText] = useState(true)
  const [isRecording, setIsRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [seconds, setSeconds] = useState(0)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<number | null>(null)

  const current = SCRAMBLE_EXERCISES[selectedIdx] ?? SCRAMBLE_EXERCISES[0]
  const isSupported =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
      if (audioUrl) URL.revokeObjectURL(audioUrl)
    }
  }, [audioUrl])

  const startRecording = async () => {
    setErrorMsg(null)
    if (!isSupported) {
      setErrorMsg('Pelayar anda tidak menyokong MediaRecorder API untuk rakaman mikrofon.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        if (audioUrl) URL.revokeObjectURL(audioUrl)
        setAudioUrl(URL.createObjectURL(blob))
        stream.getTracks().forEach((t) => t.stop())
      }

      recorder.start()
      mediaRecorderRef.current = recorder
      setIsRecording(true)
      setSeconds(0)
      timerRef.current = window.setInterval(() => {
        setSeconds((s) => s + 1)
      }, 1000)
    } catch {
      setErrorMsg('Akses mikrofon ditolak atau tidak ditemui. Sila benarkan izin mikrofon di pelayar anda.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      if (timerRef.current) {
        window.clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }

  const clearRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl)
    setAudioUrl(null)
    setSeconds(0)
  }

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60)
    const secs = s % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  return (
    <section aria-label="Perakam Hafalan Kendiri" className="space-y-5">
      <div>
        <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
          Perakam Hafalan Kendiri (2 Teks Wajib Hafal LAMPIRAN BPI KPM)
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Rakam bacaan hafalan anda sendiri, kemudian mainkan semula sambil mendedahkan teks rujukan untuk menyemak ketepatan baris dan baris harakat.
        </p>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-2">
        {SCRAMBLE_EXERCISES.map((ex, i) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => {
              stopRecording()
              clearRecording()
              setSelectedIdx(i)
            }}
            className={`min-h-[44px] rounded-xl border px-4 py-2 text-left text-xs font-bold transition sm:text-sm ${
              i === selectedIdx
                ? 'border-transparent bg-violet-700 text-white shadow-xs'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {ex.titleMs}
          </button>
        ))}
      </div>

      {/* Recorder Card */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
              {current.badge}
            </span>
            <h3 className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
              {current.titleMs}
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              onSpeak(current.lines.map((l) => l.ar).join(' . '), 'ar', `rec-ref-${current.id}`)
            }
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
          >
            <Volume2 className="h-4 w-4 text-violet-700 dark:text-violet-400" aria-hidden="true" />
            Dengar Contoh Rujukan
          </button>
        </div>

        {/* Recording Controls */}
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
          {!isRecording ? (
            <button
              type="button"
              onClick={startRecording}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-700"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              Mula Rakam Hafalan
            </button>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white dark:bg-stone-100 dark:text-stone-950"
            >
              <Square className="h-4 w-4" aria-hidden="true" />
              Henti Rakaman ({formatTime(seconds)})
            </button>
          )}

          <button
            type="button"
            onClick={() => setHideText((h) => !h)}
            aria-pressed={hideText}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--text-primary)]"
          >
            {hideText ? <Eye className="h-4 w-4" aria-hidden="true" /> : <EyeOff className="h-4 w-4" aria-hidden="true" />}
            {hideText ? 'Dedahkan Teks Rujukan (Semak)' : 'Sembunyikan Teks (Mod Hafal)'}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs font-medium text-rose-900 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Playback of User's Recording */}
        {audioUrl && (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
            <div className="flex-1">
              <p className="mb-1.5 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                Rakaman Hafalan Anda ({formatTime(seconds)}) — Mainkan sambil menyemak teks di bawah:
              </p>
              <audio controls src={audioUrl} className="w-full" />
            </div>
            <button
              type="button"
              onClick={clearRecording}
              aria-label="Padam rakaman"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-300 bg-white text-rose-600 hover:bg-rose-50 dark:border-rose-800 dark:bg-stone-900"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Reference Text */}
        <div className="mt-5 space-y-2.5">
          {current.lines.map((line, i) => (
            <div
              key={line.id}
              className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 ${
                hideText ? 'cloze-hidden' : ''
              }`}
            >
              <p className="font-arabic-lg text-right font-bold text-[var(--text-primary)]">
                {line.ar}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {i + 1}. {line.ms}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
