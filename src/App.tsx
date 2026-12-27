import { useState, useMemo } from 'react'
import { ALL_CHAPTERS, getChapterById } from './data'
import { useProgress } from './hooks/useProgress'
import { useSpeech } from './hooks/useSpeech'
import { AppShell } from './components/Layout/AppShell'
import { DashboardView } from './components/Home/DashboardView'
import { ChapterView } from './components/Chapter/ChapterView'
import { GlobalSearchModal } from './components/Search/GlobalSearchModal'

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)

  const {
    progress,
    toggleChapterComplete,
    toggleBookmark,
    toggleFlashcardMastered,
    recordQuizScore,
    toggleTheme,
    setArabicScale,
  } = useProgress()

  const speech = useSpeech()

  const activeData = useMemo(
    () => (activeChapterId ? getChapterById(activeChapterId) : undefined),
    [activeChapterId]
  )

  const { prevChapter, nextChapter } = useMemo(() => {
    if (!activeChapterId) return { prevChapter: undefined, nextChapter: undefined }
    const idx = ALL_CHAPTERS.findIndex((c) => c.id === activeChapterId)
    return {
      prevChapter: idx > 0 ? ALL_CHAPTERS[idx - 1] : undefined,
      nextChapter: idx >= 0 && idx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[idx + 1] : undefined,
    }
  }, [activeChapterId])

  const handleSelectHome = () => {
    speech.stop()
    setActiveChapterId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <AppShell
        activeChapterId={activeChapterId}
        progress={progress}
        onSelectHome={handleSelectHome}
        onSelectChapter={(id) => setActiveChapterId(id)}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleTheme={toggleTheme}
        onSetArabicScale={setArabicScale}
      >
        {activeData ? (
          <ChapterView
            chapter={activeData.chapter}
            module={activeData.module}
            isCompleted={progress.completedChapters.includes(activeData.chapter.id)}
            isBookmarked={progress.bookmarkedChapters.includes(activeData.chapter.id)}
            masteredFlashcards={progress.masteredFlashcards}
            bestQuizScore={progress.quizBestScores[activeData.chapter.id]}
            onToggleComplete={() => toggleChapterComplete(activeData.chapter.id)}
            onToggleBookmark={() => toggleBookmark(activeData.chapter.id)}
            onToggleFlashcardMastered={toggleFlashcardMastered}
            onRecordQuizScore={recordQuizScore}
            onNavigateChapter={(id) => setActiveChapterId(id)}
            prevChapter={prevChapter}
            nextChapter={nextChapter}
            speech={speech}
          />
        ) : (
          <DashboardView
            progress={progress}
            onSelectChapter={(id) => setActiveChapterId(id)}
            onOpenSearch={() => setSearchOpen(true)}
          />
        )}
      </AppShell>

      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectChapter={(id) => setActiveChapterId(id)}
      />
    </>
  )
}
