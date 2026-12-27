import { useState, useMemo } from 'react'
import { Volume2, CheckCircle2, XCircle, RotateCcw, Eye } from 'lucide-react'
import { ALL_MODULES } from '../../data'

interface ListenAndIdentifyProps {
  onSpeak: (text: string, lang: 'ar' | 'ms', id?: string) => void
}

interface AudioChallenge {
  id: string
  category: 'Mufradat' | 'Tokoh Nusus' | 'Balaghah'
  audioAr: string
  promptMs: string
  options: string[]
  correctIndex: number
  revealNoteMs: string
}

export function ListenAndIdentify({ onSpeak }: ListenAndIdentifyProps) {
  const challenges = useMemo<AudioChallenge[]>(() => {
    const allNusus = ALL_MODULES.flatMap((m) =>
      m.chapters.flatMap((c) => c.nususList ?? [])
    )

    const items: AudioChallenge[] = [
      {
        id: 'li-1',
        category: 'Balaghah',
        audioAr: 'إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ',
        promptMs: 'Dengar ayat ini tanpa melihat teks. Apakah uslub Balaghah utamanya?',
        options: ['Uslub Al-Qasr (Jalan Innama)', 'Al-Iltifat', 'Majaz \'Aqli', 'Al-Tawsyi\''],
        correctIndex: 0,
        revealNoteMs: 'Qasr Sifah \'ala Mawsuf melalui jalan «إِنَّمَا» (Maqsur \'Alaih: العلماء).',
      },
      {
        id: 'li-2',
        category: 'Balaghah',
        audioAr: 'لَا وَشَفَاهُ اللَّهُ',
        promptMs: 'Dengar ungkapan ini. Mengapakah ia wajib menggunakan huruf Waw (Al-Wasl)?',
        options: [
          'Kamal al-Ittisal',
          'Kamal al-Inqita\' ma\'a al-Iham (elak sangkaan doa buruk)',
          'Tasybih Baligh',
          'Ijaz al-Qisar',
        ],
        correctIndex: 1,
        revealNoteMs: 'Jika dibuang Waw menjadi «لا شفاه الله», pendengar menyangka doa agar tidak sembuh.',
      },
      {
        id: 'li-3',
        category: 'Balaghah',
        audioAr: 'وَلَكُمْ فِي الْقِصَاصِ حَيَاةٌ',
        promptMs: 'Dengar firman Allah ini. Apakah jenis Al-Ijaz yang terkandung di dalamnya?',
        options: ['Ijaz al-Qisar (tanpa buang kata)', 'Ijaz al-Hazaf (buang huruf)', 'Al-Itnab bi al-Takrir', 'Al-Hasywu'],
        correctIndex: 0,
        revealNoteMs: 'Ijaz al-Qisar: lafaz pendek sarat makna mendalam tanpa pembuangan perkataan.',
      },
    ]

    // Add Nusus author & Mufradat audio challenges from real syllabus data
    const sampleNusus = allNusus.slice(0, 6)
    sampleNusus.forEach((n, idx) => {
      const distractors = allNusus
        .filter((other) => other.id !== n.id)
        .slice(0, 3)
        .map((o) => o.authorMs)
      const opts = [n.authorMs, ...distractors]
      const shift = idx % opts.length
      const rotated = [...opts.slice(shift), ...opts.slice(0, shift)]
      const correctIdx = rotated.indexOf(n.authorMs)

      items.push({
        id: `li-nusus-${n.id}`,
        category: 'Tokoh Nusus',
        audioAr: n.versesAr[0],
        promptMs: 'Dengar petikan syair/prosa Arab ini. Siapakah tokoh pengarangnya?',
        options: rotated,
        correctIndex: correctIdx,
        revealNoteMs: `${n.titleMs} oleh ${n.authorMs}.`,
      })

      if (n.mufradat[0]) {
        const m = n.mufradat[0]
        const otherMeanings = allNusus
          .filter((o) => o.id !== n.id && o.mufradat[0])
          .slice(0, 3)
          .map((o) => o.mufradat[0].meaningMs)
        const mOpts = [m.meaningMs, ...otherMeanings]
        const mShift = (idx + 1) % mOpts.length
        const mRot = [...mOpts.slice(mShift), ...mOpts.slice(0, mShift)]
        items.push({
          id: `li-muf-${n.id}`,
          category: 'Mufradat',
          audioAr: m.wordAr,
          promptMs: 'Dengar perkataan Mufradat Arab ini. Apakah maksudnya dalam Bahasa Melayu?',
          options: mRot,
          correctIndex: mRot.indexOf(m.meaningMs),
          revealNoteMs: `${m.wordAr} = ${m.meaningMs} (${n.titleMs}).`,
        })
      }
    })

    return items
  }, [])

  const [idx, setIdx] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [showText, setShowText] = useState(false)

  const current = challenges[idx]
  const answered = chosen !== null

  const handleChoose = (optIdx: number) => {
    if (answered) return
    setChosen(optIdx)
    setShowText(true)
    if (optIdx === current.correctIndex) setScore((s) => s + 1)
  }

  const handleNext = () => {
    setChosen(null)
    setShowText(false)
    setIdx((prev) => (prev + 1) % challenges.length)
  }

  const handleReset = () => {
    setIdx(0)
    setChosen(null)
    setScore(0)
    setShowText(false)
  }

  return (
    <section aria-label="Latihan Pengecaman Audio" className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
        <span className="text-xs font-bold text-[var(--text-muted)] uppercase">
          Cabaran {idx + 1} / {challenges.length} · {current.category}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-xs font-extrabold text-violet-700 dark:text-violet-400">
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

        {/* Audio Play Area (Text hidden until answered or explicitly peeked) */}
        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-violet-400/70 bg-violet-50/50 p-6 text-center dark:border-violet-700 dark:bg-violet-950/25">
          <button
            type="button"
            onClick={() => onSpeak(current.audioAr, 'ar', `li-play-${current.id}`)}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet-700 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:opacity-90"
          >
            <Volume2 className="h-5 w-5" aria-hidden="true" />
            Dengar Audio Arab Sekarang
          </button>

          {showText ? (
            <p className="font-arabic-lg mt-4 font-bold text-[var(--text-primary)]">
              {current.audioAr}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowText(true)}
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Intai teks Arab (jika perlu)
            </button>
          )}
        </div>

        <div className="mt-5 space-y-2.5">
          {current.options.map((opt, oIdx) => {
            const isCorrect = oIdx === current.correctIndex
            const isChosen = oIdx === chosen
            let cls =
              'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--text-muted)]'
            if (answered) {
              if (isCorrect) {
                cls = 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
              } else if (isChosen) {
                cls = 'border-rose-600 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100'
              } else {
                cls = 'border-[var(--border-subtle)] bg-[var(--bg-page)] opacity-60'
              }
            }
            return (
              <button
                key={oIdx}
                type="button"
                disabled={answered}
                onClick={() => handleChoose(oIdx)}
                className={`flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition ${cls}`}
              >
                <span>{opt}</span>
                {answered && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />}
                {answered && isChosen && !isCorrect && <XCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />}
              </button>
            )
          })}
        </div>

        {answered && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--bg-subtle)] p-4">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {current.revealNoteMs}
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[40px] rounded-xl bg-violet-700 px-4 py-2 text-xs font-bold text-white hover:opacity-90"
            >
              Cabaran Seterusnya
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
