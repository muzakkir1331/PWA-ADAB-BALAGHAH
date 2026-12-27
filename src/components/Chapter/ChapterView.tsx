import { useState, useEffect, useMemo } from 'react'
import {
  Eye,
  Headphones,
  Layers,
  CheckSquare,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Volume2,
  EyeOff,
  StickyNote,
} from 'lucide-react'
import type { Chapter, LanguageMode, SyllabusModule, VakTab } from '../../types/syllabus'
import type { LearningStyle, LeitnerCardState } from '../../hooks/useProgress'
import { getChapterFlashcards, getChapterMindMaps } from '../../data'
import { MindMapInteractive } from '../Visual/MindMapInteractive'
import { ColorCodedBreakdown } from '../Visual/ColorCodedBreakdown'
import { NususViewer } from '../Visual/NususViewer'
import { AudioStudyBar } from '../Audio/AudioStudyBar'
import { FlashcardDeck } from '../Kinesthetic/FlashcardDeck'
import { ChapterQuiz } from '../Kinesthetic/ChapterQuiz'
import type { SpeechItem } from '../../hooks/useSpeech'

interface ChapterViewProps {
  chapter: Chapter
  module: SyllabusModule
  learningStyle: LearningStyle
  isCompleted: boolean
  isBookmarked: boolean
  masteredFlashcards: string[]
  flashcardBoxes: Record<string, LeitnerCardState>
  chapterNote: string
  bestQuizScore?: { score: number; total: number }
  onToggleComplete: () => void
  onToggleBookmark: () => void
  onToggleFlashcardMastered: (cardId: string, mastered: boolean) => void
  onRecordQuizScore: (chapterId: string, score: number, total: number) => void
  onChangeNote: (note: string) => void
  onNavigateChapter: (chapterId: string) => void
  prevChapter?: Chapter
  nextChapter?: Chapter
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

function getDefaultTabForStyle(style: LearningStyle): VakTab {
  if (style === 'audio') return 'audio'
  if (style === 'kinesthetic') return 'flashcards'
  return 'visual'
}

export function ChapterView({
  chapter,
  module,
  learningStyle,
  isCompleted,
  isBookmarked,
  masteredFlashcards,
  flashcardBoxes,
  chapterNote,
  bestQuizScore,
  onToggleComplete,
  onToggleBookmark,
  onToggleFlashcardMastered,
  onRecordQuizScore,
  onChangeNote,
  onNavigateChapter,
  prevChapter,
  nextChapter,
  speech,
}: ChapterViewProps) {
  const [activeTab, setActiveTab] = useState<VakTab>(() => getDefaultTabForStyle(learningStyle))
  const [languageMode, setLanguageMode] = useState<LanguageMode>('both')
  const [clozeMode, setClozeMode] = useState(false)
  const [revealedCells, setRevealedCells] = useState<Record<string, boolean>>({})

  const chapterMindMaps = useMemo(() => getChapterMindMaps(chapter), [chapter])
  const chapterFlashcards = useMemo(() => getChapterFlashcards(chapter), [chapter])

  useEffect(() => {
    setActiveTab(getDefaultTabForStyle(learningStyle))
    setClozeMode(false)
    setRevealedCells({})
    speech.stop()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [chapter.id, learningStyle])

  const toggleCellReveal = (key: string) => {
    setRevealedCells((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const tabs: { id: VakTab; label: string; styleTag: string; icon: typeof Eye }[] = [
    { id: 'visual', label: 'Nota Visual', styleTag: 'V', icon: Eye },
    { id: 'audio', label: 'Studio Audio', styleTag: 'A', icon: Headphones },
    { id: 'flashcards', label: `Kad Imbas (${chapterFlashcards.length})`, styleTag: 'K', icon: Layers },
    { id: 'quiz', label: `Kuiz SPM (${chapter.quiz.length})`, styleTag: 'K', icon: CheckSquare },
  ]

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      {/* Chapter Hero Banner */}
      <header className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className={`${module.accentBgClass} px-5 py-6 text-white sm:px-7`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-white/85 uppercase">
                {module.titleMs} · {chapter.unitLabelMs} · Rujukan Buku Teks: {chapter.textbookRef}
              </p>
              <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {chapter.titleMs}
              </h1>
              <p className="font-arabic-lg mt-1 font-bold text-white/95">{chapter.titleAr}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleBookmark}
                aria-pressed={isBookmarked}
                className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  isBookmarked
                    ? 'border-white bg-white text-stone-900'
                    : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                {isBookmarked ? 'Ditanda Buku' : 'Tanda Buku'}
              </button>
              <button
                type="button"
                onClick={onToggleComplete}
                aria-pressed={isCompleted}
                className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  isCompleted
                    ? 'border-emerald-200 bg-emerald-100 text-emerald-950'
                    : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {isCompleted ? 'Bab Selesai' : 'Tanda Selesai'}
              </button>
            </div>
          </div>
        </div>

        {/* V-A-K Mode Tabs + Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
          <div role="tablist" aria-label="Gaya Pembelajaran V-A-K" className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                    isSelected
                      ? `${module.accentBgClass} text-white shadow-sm`
                      : 'bg-[var(--bg-page)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    {tab.styleTag}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Language & Cloze Toggles (visible in Visual tab) */}
          {activeTab === 'visual' && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5">
                {(
                  [
                    { id: 'both', label: 'Dwibahasa' },
                    { id: 'ar', label: 'Arab' },
                    { id: 'ms', label: 'Melayu' },
                  ] as { id: LanguageMode; label: string }[]
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setLanguageMode(mode.id)}
                    className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      languageMode === mode.id
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setClozeMode((c) => !c)
                  setRevealedCells({})
                }}
                aria-pressed={clozeMode}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  clozeMode
                    ? 'border-amber-500 bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {clozeMode ? (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {clozeMode ? 'Mod Uji Hafalan: AKTIF' : 'Mod Uji Hafalan'}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* TAB 1: VISUAL */}
      {activeTab === 'visual' && (
        <div className="space-y-6">
          {/* Interactive Mind Maps */}
          {chapterMindMaps.map((mm, mmIdx) => (
            <MindMapInteractive
              key={`${chapter.id}-mm-${mmIdx}`}
              mindMap={mm}
              accentBgClass={module.accentBgClass}
              accentBorderClass={module.accentBorderClass}
              languageMode={languageMode}
              clozeMode={clozeMode}
              onSpeak={speech.speak}
              activeAudioId={speech.activeId}
            />
          ))}

          {/* Interactive Color-Coded Rukun Breakdown (renders automatically for matching Balaghah chapters) */}
          <ColorCodedBreakdown chapterId={chapter.id} onSpeak={speech.speak} />

          {/* Nusus Viewer (for the 6 Nusus chapters containing 24 texts) */}
          {chapter.nususList && chapter.nususList.length > 0 && (
            <NususViewer
              nususList={chapter.nususList}
              accentBgClass={module.accentBgClass}
              accentTextClass={module.accentTextClass}
              accentSoftBgClass={module.accentSoftBgClass}
              accentBorderClass={module.accentBorderClass}
              languageMode={languageMode}
              clozeMode={clozeMode}
              onSpeak={speech.speak}
              activeAudioId={speech.activeId}
              masteredFlashcards={masteredFlashcards}
              onToggleFlashcardMastered={onToggleFlashcardMastered}
            />
          )}

          {/* Formula Cards */}
          {chapter.formulaCards && chapter.formulaCards.length > 0 && (
            <section aria-label="Kad Formula Utama" className="space-y-3">
              <h2 className="text-sm font-bold tracking-wide text-[var(--text-muted)] uppercase">
                Kad Formula & Kaedah Utama
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {chapter.formulaCards.map((card, idx) => {
                  const fKey = `fm-${idx}`
                  const isRevealed = !clozeMode || Boolean(revealedCells[fKey])
                  return (
                    <div
                      key={fKey}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            {languageMode !== 'ar' && (
                              <h3 className={`text-sm font-bold ${module.accentTextClass}`}>
                                {card.titleMs}
                              </h3>
                            )}
                            {languageMode !== 'ms' && (
                              <p className="font-arabic font-bold text-[var(--text-primary)]">
                                {card.titleAr}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speech.speak(card.formulaAr, 'ar', `fm-aud-${idx}`)}
                            aria-label={`Dengar formula ${card.titleMs}`}
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition ${
                              speech.activeId === `fm-aud-${idx}`
                                ? `${module.accentBgClass} border-transparent text-white`
                                : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div
                          onClick={() => clozeMode && toggleCellReveal(fKey)}
                          className={`mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 ${
                            !isRevealed ? 'cloze-hidden cursor-pointer' : ''
                          }`}
                        >
                          {languageMode !== 'ms' && (
                            <p className="font-arabic font-bold text-[var(--text-primary)]">
                              {card.formulaAr}
                            </p>
                          )}
                          {languageMode !== 'ar' && (
                            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                              {card.formulaMs}
                            </p>
                          )}
                        </div>
                      </div>

                      {(card.exampleAr || card.exampleMs) && (
                        <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                          {languageMode !== 'ms' && card.exampleAr && (
                            <p className="font-arabic-sm text-[var(--text-primary)]">
                              {card.exampleAr}
                            </p>
                          )}
                          {languageMode !== 'ar' && card.exampleMs && (
                            <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                              {card.exampleMs}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Bilingual Comparison Tables */}
          {chapter.tables &&
            chapter.tables.map((table, tIdx) => (
              <section
                key={tIdx}
                className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <div className={`flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] ${module.accentSoftBgClass} px-5 py-3.5`}>
                  <h2 className={`text-sm font-bold ${module.accentTextClass}`}>
                    {table.titleMs}
                  </h2>
                  <span className={`font-arabic-sm font-bold ${module.accentTextClass}`}>
                    {table.titleAr}
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-subtle)]">
                  {table.rows.map((row, rIdx) => {
                    const rKey = `tbl-${tIdx}-${rIdx}`
                    const isRevealed = !clozeMode || Boolean(revealedCells[rKey])
                    return (
                      <div
                        key={rKey}
                        className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-2"
                      >
                        {/* Malay Column */}
                        {languageMode !== 'ar' && (
                          <div className="space-y-1.5">
                            <p className="text-sm font-bold text-[var(--text-primary)]">
                              {row.col1Ms}
                            </p>
                            <div
                              onClick={() => clozeMode && toggleCellReveal(rKey)}
                              className={!isRevealed ? 'cloze-hidden cursor-pointer rounded' : ''}
                            >
                              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                                {row.col2Ms}
                              </p>
                              {row.col3Ms && (
                                <p className="mt-1.5 rounded-lg bg-[var(--bg-page)] px-3 py-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                                  <strong className="text-[var(--text-primary)]">Contoh: </strong>
                                  {row.col3Ms}
                                </p>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Arabic Column */}
                        {languageMode !== 'ms' && (
                          <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  speech.speak(
                                    `${row.col1Ar}. ${row.col2Ar}. ${row.col3Ar ?? ''}`,
                                    'ar',
                                    `tbl-aud-${rKey}`
                                  )
                                }
                                aria-label={`Dengar baris Arab ${row.col1Ms}`}
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              >
                                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <p className="font-arabic font-bold text-[var(--text-primary)]">
                                {row.col1Ar}
                              </p>
                            </div>
                            <div
                              onClick={() => clozeMode && toggleCellReveal(rKey)}
                              className={!isRevealed ? 'cloze-hidden cursor-pointer rounded' : ''}
                            >
                              <p className="font-arabic-sm text-[var(--text-secondary)]">
                                {row.col2Ar}
                              </p>
                              {row.col3Ar && (
                                <p className="font-arabic-sm mt-1 rounded-lg bg-[var(--bg-page)] px-3 py-2 text-[var(--text-primary)]">
                                  {row.col3Ar}
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            ))}

          {/* Key Exam Points */}
          {chapter.keyPoints && chapter.keyPoints.length > 0 && (
            <section aria-label="Poin Penting Wajib Hafal" className="space-y-3">
              <h2 className="text-sm font-bold tracking-wide text-[var(--text-muted)] uppercase">
                Poin Penting Wajib Hafal (نقاط امتحانية مهمة)
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {chapter.keyPoints.map((kp, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 lg:grid-cols-2"
                  >
                    {languageMode !== 'ar' && (
                      <div>
                        <span className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-bold ${module.accentSoftBgClass} ${module.accentTextClass}`}>
                          {kp.badgeMs}
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {kp.contentMs}
                        </p>
                      </div>
                    )}
                    {languageMode !== 'ms' && (
                      <div className="border-t border-[var(--border-subtle)] pt-3 text-right lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                        <span className={`font-arabic-sm inline-block rounded-md px-2.5 py-0.5 font-bold ${module.accentSoftBgClass} ${module.accentTextClass}`}>
                          {kp.badgeAr}
                        </span>
                        <p className="font-arabic mt-1 text-[var(--text-primary)]">
                          {kp.contentAr}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exam Tip Box */}
          <aside
            aria-label="Kotak Hafal Cepat dan Tip Peperiksaan"
            className="rounded-2xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-800/80 dark:bg-amber-950/35"
          >
            <div className="flex items-start gap-3">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-extrabold tracking-wide text-amber-900 uppercase dark:text-amber-300">
                    Kotak Hafal Cepat · Tip Peperiksaan SPM
                  </h3>
                  <button
                    type="button"
                    onClick={() => speech.speak(chapter.examTip, 'ms', `tip-${chapter.id}`)}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-400/60 bg-white/70 px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-white dark:bg-amber-900/40 dark:text-amber-200"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Dengar Tip
                  </button>
                </div>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-amber-950 dark:text-amber-100">
                  {chapter.examTip}
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: AUDIO */}
      {activeTab === 'audio' && (
        <AudioStudyBar
          chapter={chapter}
          accentBgClass={module.accentBgClass}
          accentTextClass={module.accentTextClass}
          accentSoftBgClass={module.accentSoftBgClass}
          speech={speech}
        />
      )}

      {/* TAB 3: FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <FlashcardDeck
          cards={chapterFlashcards}
          masteredIds={masteredFlashcards}
          flashcardBoxes={flashcardBoxes}
          onToggleMastered={onToggleFlashcardMastered}
          onSpeak={speech.speak}
          accentBgClass={module.accentBgClass}
          accentTextClass={module.accentTextClass}
          accentSoftBgClass={module.accentSoftBgClass}
        />
      )}

      {/* TAB 4: QUIZ */}
      {activeTab === 'quiz' && (
        <ChapterQuiz
          chapterId={chapter.id}
          questions={chapter.quiz}
          bestScore={bestQuizScore}
          onComplete={onRecordQuizScore}
          accentBgClass={module.accentBgClass}
          accentTextClass={module.accentTextClass}
          accentSoftBgClass={module.accentSoftBgClass}
        />
      )}

      {/* Personal Notes & Mnemonics (Kinesthetic / Self-Study) */}
      <section
        aria-label="Nota Conteng dan Mnemonik Peribadi"
        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <StickyNote className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <h2 className="text-xs font-extrabold tracking-wide text-[var(--text-primary)] uppercase">
              Nota Conteng &amp; Mnemonik Peribadi
            </h2>
          </div>
          <span className="text-[11px] font-medium text-[var(--text-muted)]">
            {chapterNote.trim().length > 0
              ? `Disimpan automatik (${chapterNote.length} aksara)`
              : 'Disimpan secara automatik di peranti anda'}
          </span>
        </div>
        <textarea
          value={chapterNote}
          onChange={(e) => onChangeNote(e.target.value)}
          rows={3}
          placeholder="Tulis akronim hafalan, kata kunci syawahid, atau peringatan peperiksaan anda bagi bab ini..."
          aria-label="Ruangan nota conteng dan mnemonik peribadi bagi bab ini"
          className="mt-3 w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-teal-600 focus:outline-none"
        />
      </section>

      {/* Prev / Next Chapter Footer Navigation */}
      <nav
        aria-label="Navigasi Bab"
        className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6"
      >
        {prevChapter ? (
          <button
            type="button"
            onClick={() => onNavigateChapter(prevChapter.id)}
            className="inline-flex min-h-[48px] max-w-xs items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-left transition hover:bg-[var(--bg-subtle)]"
          >
            <ChevronLeft className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[var(--text-muted)] uppercase">Bab Sebelum</p>
              <p className="truncate text-sm font-bold text-[var(--text-primary)]">{prevChapter.titleMs}</p>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextChapter && (
          <button
            type="button"
            onClick={() => onNavigateChapter(nextChapter.id)}
            className={`inline-flex min-h-[48px] max-w-xs items-center gap-2 rounded-xl ${module.accentBgClass} px-4 py-2.5 text-right text-white transition hover:opacity-90`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-white/80 uppercase">Bab Seterusnya</p>
              <p className="truncate text-sm font-bold">{nextChapter.titleMs}</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </nav>
    </div>
  )
}
