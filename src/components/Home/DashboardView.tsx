import { useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  Bookmark,
  Eye,
  Headphones,
  Layers,
  ChevronRight,
  ScrollText,
} from 'lucide-react'
import { ALL_MODULES, ALL_CHAPTERS, getChapterById } from '../../data'
import type { UserProgress } from '../../hooks/useProgress'

interface DashboardViewProps {
  progress: UserProgress
  onSelectChapter: (chapterId: string) => void
  onOpenSearch: () => void
}

export function DashboardView({
  progress,
  onSelectChapter,
  onOpenSearch,
}: DashboardViewProps) {
  const [formFilter, setFormFilter] = useState<'all' | 4 | 5>('all')

  const totalChapters = ALL_CHAPTERS.length
  const completedCount = progress.completedChapters.length
  const percentComplete = Math.round((completedCount / totalChapters) * 100)

  const filteredModules = ALL_MODULES.filter((mod) =>
    formFilter === 'all' ? true : mod.form === formFilter
  )

  const bookmarkedItems = progress.bookmarkedChapters
    .map((id) => getChapterById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-16">
      {/* Editorial Header & Real Progress Summary */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <p className="text-xs font-bold tracking-wide text-teal-700 uppercase dark:text-teal-400">
              Kurikulum Bersepadu Dini (Al-Azhar KPM) · Rujukan SPM
            </p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Talkhis Interaktif Al-Adab wa al-Balaghah (Tingkatan 4 &amp; 5)
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Rujukan lengkap 26 bab (14 bab Ilmu Balaghah, 6 bab Tarikh al-Adab, dan 24 teks Nusus pilihan peperiksaan) disusun mengikut gaya pembelajaran Visual, Auditori, dan Kinestetik.
            </p>

            {/* V-A-K Pillar Legend */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Eye className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                Visual: Peta Minda, Formula &amp; Nusus Dwibahasa
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Headphones className="h-3.5 w-3.5 text-violet-700 dark:text-violet-400" aria-hidden="true" />
                Auditori: Audio Arab &amp; Melayu Terbina
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Layers className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                Kinestetik: Kad Imbas, Kuiz &amp; Uji Hafalan
              </span>
            </div>
          </div>

          {/* Student Real Progress Box */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
                Kemajuan Ulang Kaji Anda
              </span>
              <span className="text-lg font-extrabold text-[var(--text-primary)]">
                {percentComplete}%
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div
                className="h-full bg-teal-700 transition-all dark:bg-teal-500"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[var(--bg-surface)] p-3 border border-[var(--border-subtle)]">
                <dt className="text-[var(--text-muted)]">Bab Selesai</dt>
                <dd className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
                  {completedCount} / {totalChapters}
                </dd>
              </div>
              <div className="rounded-xl bg-[var(--bg-surface)] p-3 border border-[var(--border-subtle)]">
                <dt className="text-[var(--text-muted)]">Kad Imbas Hafal</dt>
                <dd className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
                  {progress.masteredFlashcards.length}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={onOpenSearch}
              className="mt-4 w-full min-h-[42px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
            >
              Cari Istilah / Tokoh / Nusus Pantas
            </button>
          </div>
        </div>
      </section>

      {/* Bookmarks Section (only if user has bookmarks) */}
      {bookmarkedItems.length > 0 && (
        <section aria-label="Bab Ditanda Buku" className="space-y-3">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <h2 className="text-sm font-bold tracking-wide text-[var(--text-primary)] uppercase">
              Penanda Buku Anda ({bookmarkedItems.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarkedItems.map(({ chapter, module }) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-left transition hover:border-[var(--text-muted)]"
              >
                <div className="min-w-0">
                  <p className={`text-xs font-bold ${module.accentTextClass}`}>{module.titleMs}</p>
                  <p className="mt-0.5 truncate text-sm font-bold text-[var(--text-primary)]">
                    {chapter.titleMs}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
          4 Modul Utama Sukatan SPM
        </h2>
        <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          {(
            [
              { id: 'all', label: 'Semua (T4 & T5)' },
              { id: 4, label: 'Tingkatan 4' },
              { id: 5, label: 'Tingkatan 5' },
            ] as const
          ).map((f) => (
            <button
              key={String(f.id)}
              type="button"
              onClick={() => setFormFilter(f.id)}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                formFilter === f.id
                  ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Modules Grid with Direct Chapter Access */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredModules.map((mod) => {
          const modCompleted = mod.chapters.filter((c) =>
            progress.completedChapters.includes(c.id)
          ).length
          return (
            <section
              key={mod.id}
              className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              <div className={`${mod.accentBgClass} px-5 py-4 text-white`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white/85 uppercase">
                      Tingkatan {mod.form} · {mod.chapters.length} Bab
                    </p>
                    <h3 className="mt-0.5 text-lg font-extrabold">{mod.titleMs}</h3>
                    <p className="font-arabic-sm text-white/95">{mod.titleAr}</p>
                  </div>
                  <span className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-bold">
                    {modCompleted}/{mod.chapters.length} Selesai
                  </span>
                </div>
              </div>

              <div className="divide-y divide-[var(--border-subtle)]">
                {mod.chapters.map((ch) => {
                  const done = progress.completedChapters.includes(ch.id)
                  const quizRec = progress.quizBestScores[ch.id]
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onSelectChapter(ch.id)}
                      className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition hover:bg-[var(--bg-page)]"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                            done
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : `${mod.accentSoftBgClass} ${mod.accentTextClass}`
                          }`}
                        >
                          {done ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : ch.number}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="text-sm font-bold text-[var(--text-primary)]">
                              {ch.titleMs}
                            </p>
                            {ch.isNusus && (
                              <span className="inline-flex items-center gap-1 rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-secondary)]">
                                <ScrollText className="h-3 w-3" aria-hidden="true" />
                                {ch.nususList?.length} Teks
                              </span>
                            )}
                          </div>
                          <p className="font-arabic-sm mt-0.5 truncate text-right text-[var(--text-muted)]">
                            {ch.titleAr}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {quizRec && (
                          <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
                            Kuiz {quizRec.score}/{quizRec.total}
                          </span>
                        )}
                        <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] pt-6 text-center text-xs text-[var(--text-muted)]">
        <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          Portal Talkhis Visual Al-Adab wa al-Balaghah · Kurikulum Bersepadu Dini (Al-Azhar KPM)
        </div>
        <p className="mt-1">
          Disusun daripada 4 modul Talkhis Tingkatan 4 &amp; 5 (26 bab, 24 teks Nusus pilihan peperiksaan). Kemajuan anda disimpan secara automatik di pelayar ini.
        </p>
      </footer>
    </div>
  )
}
