import { useState, useMemo } from 'react'
import { Volume2, Eye, EyeOff, BookOpen, Sparkles, User, ScrollText, Layers, Heart, Star } from 'lucide-react'
import type { LanguageMode, NususText } from '../../types/syllabus'
import { buildNususFlashcards } from '../../data'
import { FlashcardDeck } from '../Kinesthetic/FlashcardDeck'

interface NususViewerProps {
  nususList: NususText[]
  accentBgClass: string
  accentTextClass: string
  accentSoftBgClass: string
  accentBorderClass: string
  languageMode: LanguageMode
  clozeMode: boolean
  onSpeak: (text: string, lang: 'ar' | 'ms', id?: string) => void
  activeAudioId: string | null
  masteredFlashcards: string[]
  onToggleFlashcardMastered: (cardId: string, mastered: boolean) => void
}

export function NususViewer({
  nususList,
  accentBgClass,
  accentTextClass,
  accentSoftBgClass,
  accentBorderClass,
  languageMode,
  clozeMode,
  onSpeak,
  activeAudioId,
  masteredFlashcards,
  onToggleFlashcardMastered,
}: NususViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [revealedMufradat, setRevealedMufradat] = useState<Record<string, boolean>>({})
  const [revealedVerses, setRevealedVerses] = useState<Record<string, boolean>>({})
  const [showTextFlashcards, setShowTextFlashcards] = useState(false)

  const current = nususList[selectedIndex] ?? nususList[0]
  const currentNususCards = useMemo(
    () => (current ? buildNususFlashcards(current) : []),
    [current]
  )
  if (!current) return null

  const toggleMuf = (key: string) => {
    setRevealedMufradat((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleVerse = (key: string) => {
    setRevealedVerses((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="space-y-6">
      {/* Selector Tabs for each Nusus text in this chapter */}
      <div
        role="tablist"
        aria-label="Senarai Teks Pilihan Nusus"
        className="flex flex-wrap gap-2"
      >
        {nususList.map((item, idx) => {
          const isSelected = idx === selectedIndex
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIndex(idx)}
              className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-left text-sm font-semibold transition ${
                isSelected
                  ? `${accentBgClass} border-transparent text-white shadow-sm`
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <span className="mr-1.5 opacity-80">Teks {item.number}:</span>
              <span>{item.titleMs}</span>
              {item.isWajibHafal && (
                <span
                  className={`ml-2 inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                  }`}
                >
                  Wajib Hafal
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Main Nusus Card */}
      <article className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        {/* Header */}
        <div className={`${accentBgClass} px-5 py-5 text-white sm:px-6`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold tracking-wide text-white/85 uppercase">
                  Teks {current.number} · {current.category}
                </p>
                {current.isWajibHafal && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-300 px-2 py-0.5 text-[11px] font-extrabold text-stone-950">
                    <Star className="h-3 w-3" aria-hidden="true" />
                    WAJIB HAFAL (LAMPIRAN BPI KPM)
                  </span>
                )}
              </div>
              <h3 className="mt-1 text-xl font-bold">{current.titleMs}</h3>
              <p className="mt-0.5 text-sm text-white/90">{current.authorMs}</p>
              {current.lampiranNote && (
                <p className="mt-1.5 text-xs font-medium text-white/90">
                  {current.lampiranNote}
                </p>
              )}
            </div>
            <div className="text-right">
              <p className="font-arabic-lg font-bold text-white">{current.titleAr}</p>
              <p className="font-arabic-sm text-white/90">{current.authorAr}</p>
            </div>
          </div>
        </div>

        {/* Biodata & Munasabah */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
              <User className="h-4 w-4" aria-hidden="true" />
              Biodata Tokoh (نبذة عن الأديب)
            </div>
            {languageMode !== 'ms' && (
              <p className="font-arabic mt-2 text-[var(--text-primary)]">{current.biodataAr}</p>
            )}
            {languageMode !== 'ar' && (
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {current.biodataMs}
              </p>
            )}
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
              <ScrollText className="h-4 w-4" aria-hidden="true" />
              Munasabah Teks (مناسبة النص)
            </div>
            {languageMode !== 'ms' && (
              <p className="font-arabic mt-2 text-[var(--text-primary)]">{current.munasabahAr}</p>
            )}
            {languageMode !== 'ar' && (
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {current.munasabahMs}
              </p>
            )}
          </div>
        </div>

        {/* Verses / Prose Section */}
        <div className="border-b border-[var(--border-subtle)] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold tracking-wide text-[var(--text-primary)] uppercase">
                Petikan Teks Hafalan & Terjemahan (المختار من النص للحفظ)
              </h4>
              <p className="text-xs text-[var(--text-muted)]">
                Klik ikon pembesar suara pada mana-mana baris untuk mendengar bacaan Arab.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onSpeak(current.versesAr.join(' . '), 'ar', `nusus-full-${current.id}`)
              }
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeAudioId === `nusus-full-${current.id}`
                  ? `${accentBgClass} text-white`
                  : `${accentSoftBgClass} ${accentTextClass} border ${accentBorderClass}`
              }`}
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              Dengar Seluruh Petikan (Arab)
            </button>
          </div>

          <div className="space-y-3">
            {current.versesAr.map((verse, vIdx) => {
              const trans = current.translationMs[vIdx] ?? ''
              const vKey = `${current.id}-v-${vIdx}`
              const isRevealed = !clozeMode || Boolean(revealedVerses[vKey])
              const audioId = `verse-${vKey}`

              return (
                <div
                  key={vKey}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
                >
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    {languageMode !== 'ar' && (
                      <div className="order-2 flex-1 lg:order-1">
                        {clozeMode && (
                          <button
                            type="button"
                            onClick={() => toggleVerse(vKey)}
                            className="mb-1.5 inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {isRevealed ? (
                              <EyeOff className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <Eye className="h-3 w-3" aria-hidden="true" />
                            )}
                            {isRevealed ? 'Sembunyi Terjemahan' : 'Dedah Terjemahan'}
                          </button>
                        )}
                        <p
                          onClick={() => clozeMode && !isRevealed && toggleVerse(vKey)}
                          className={`text-sm leading-relaxed text-[var(--text-secondary)] ${
                            !isRevealed ? 'cloze-hidden cursor-pointer' : ''
                          }`}
                        >
                          {trans}
                        </p>
                      </div>
                    )}

                    {languageMode !== 'ms' && (
                      <div className="order-1 flex flex-1 items-start justify-end gap-3 lg:order-2">
                        <p className="font-arabic-lg flex-1 text-right font-bold text-[var(--text-primary)]">
                          {verse}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSpeak(verse, 'ar', audioId)}
                          aria-label={`Dengar baris ${vIdx + 1}`}
                          className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition ${
                            activeAudioId === audioId
                              ? `${accentBgClass} border-transparent text-white`
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mufradat Interaktif */}
        <div className="border-b border-[var(--border-subtle)] p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className={`h-4 w-4 ${accentTextClass}`} aria-hidden="true" />
            <h4 className="text-sm font-bold tracking-wide text-[var(--text-primary)] uppercase">
              Mufradat Penting (معاني المفردات)
            </h4>
            {clozeMode && (
              <span className="text-xs text-[var(--text-muted)]">
                (Klik kad untuk dedah makna)
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {current.mufradat.map((muf, mIdx) => {
              const mKey = `${current.id}-m-${mIdx}`
              const isRevealed = !clozeMode || Boolean(revealedMufradat[mKey])
              return (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => {
                    if (clozeMode) {
                      toggleMuf(mKey)
                    } else {
                      onSpeak(muf.wordAr, 'ar', `muf-${mKey}`)
                    }
                  }}
                  className="flex flex-col items-stretch rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 text-left transition hover:border-[var(--text-muted)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {clozeMode ? (isRevealed ? 'Tutup' : 'Klik Dedah') : 'Klik Dengar'}
                    </span>
                    <span className={`font-arabic font-bold ${accentTextClass}`}>
                      {muf.wordAr}
                    </span>
                  </div>
                  <div className={`mt-1.5 border-t border-[var(--border-subtle)] pt-1.5 ${!isRevealed ? 'cloze-hidden' : ''}`}>
                    {languageMode !== 'ms' && (
                      <p className="font-arabic-sm text-right text-[var(--text-secondary)]">
                        {muf.meaningAr}
                      </p>
                    )}
                    {languageMode !== 'ar' && (
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {muf.meaningMs}
                      </p>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Idea Utama & Gaya Bahasa */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="p-5 sm:p-6">
            <h4 className="mb-3 text-sm font-bold tracking-wide text-[var(--text-primary)] uppercase">
              Idea Utama (الأفكار الرئيسة)
            </h4>
            <ul className="space-y-3">
              {current.ideas.map((idea, iIdx) => (
                <li
                  key={iIdx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5"
                >
                  {languageMode !== 'ms' && (
                    <p className="font-arabic text-[var(--text-primary)]">{idea.ar}</p>
                  )}
                  {languageMode !== 'ar' && (
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{idea.ms}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className={`h-4 w-4 ${accentTextClass}`} aria-hidden="true" />
              <h4 className="text-sm font-bold tracking-wide text-[var(--text-primary)] uppercase">
                Gaya Bahasa (مواطن الجمال)
              </h4>
            </div>
            <div className="space-y-3">
              {current.gayaBahasa.map((gb, gIdx) => (
                <div
                  key={gIdx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${accentSoftBgClass} ${accentTextClass}`}>
                      {gb.typeAr}
                    </span>
                    <span className="font-arabic font-bold text-[var(--text-primary)]">
                      «{gb.quoteAr}»
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{gb.explanationMs}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nilai Murni (القيم النبيلة المستمدة من النص) */}
        {current.nilaiMurni && current.nilaiMurni.length > 0 && (
          <div className="border-t border-[var(--border-subtle)] p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <h4 className="text-sm font-bold tracking-wide text-[var(--text-primary)] uppercase">
                  Nilai Murni (القيم النبيلة المستمدة من النص)
                </h4>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSpeak(
                    current.nilaiMurni!.map((v) => v.ms).join('. '),
                    'ms',
                    `nm-aud-${current.id}`
                  )
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                Dengar Nilai Murni
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {current.nilaiMurni.map((val, vIdx) => (
                <div
                  key={vIdx}
                  className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-900/70 dark:bg-emerald-950/25"
                >
                  {languageMode !== 'ms' && (
                    <p className="font-arabic-sm font-bold text-emerald-950 dark:text-emerald-100">
                      {val.ar}
                    </p>
                  )}
                  {languageMode !== 'ar' && (
                    <p className="mt-1 text-xs font-medium leading-relaxed text-emerald-900 dark:text-emerald-200">
                      {val.ms}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dedicated Per-Nusus Flashcards Section (Every Mufradat + Gaya Bahasa + Info) */}
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)]/60 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${accentSoftBgClass} ${accentTextClass}`}>
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[var(--text-primary)]">
                  Kad Imbas Khusus Teks {current.number} ({currentNususCards.length} Kad: Semua Mufradat &amp; Gaya Bahasa)
                </h4>
                <p className="text-xs text-[var(--text-muted)]">
                  Uji hafalan setiap mufradat ({current.mufradat.length} perkataan) dan gaya bahasa teks ini secara langsung.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowTextFlashcards((prev) => !prev)}
              aria-expanded={showTextFlashcards}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                showTextFlashcards
                  ? 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  : `${accentBgClass} text-white hover:opacity-90`
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {showTextFlashcards ? 'Tutup Kad Imbas Teks' : 'Buka Kad Imbas Teks Ini'}
            </button>
          </div>

          {showTextFlashcards && (
            <div className="mt-5">
              <FlashcardDeck
                cards={currentNususCards}
                masteredIds={masteredFlashcards}
                onToggleMastered={onToggleFlashcardMastered}
                onSpeak={onSpeak}
                accentBgClass={accentBgClass}
                accentTextClass={accentTextClass}
                accentSoftBgClass={accentSoftBgClass}
                compact
              />
            </div>
          )}
        </div>
      </article>
    </div>
  )
}
