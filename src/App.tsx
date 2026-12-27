import { useState, useMemo } from 'react'
import { ALL_CHAPTERS, getChapterById } from './data'
import { useProgress } from './hooks/useProgress'
import { useSpeech } from './hooks/useSpeech'
import { AppShell, type AppView } from './components/Layout/AppShell'
import { DashboardView } from './components/Home/DashboardView'
import { ChapterView } from './components/Chapter/ChapterView'
import { VisualLabView } from './components/Visual/VisualLabView'
import { AudioLabView } from './components/Audio/AudioLabView'
import { KinestheticLabView } from './components/Kinesthetic/KinestheticLabView'
import { GlobalSearchModal } from './components/Search/GlobalSearchModal'

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home')
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)

  const {
    progress,
    toggleChapterComplete,
    toggleBookmark,
    toggleFlashcardMastered,
    recordQuizScore,
    setChapterNote,
    setLearningStyle,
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

  const handleSelectView = (view: Exclude<AppView, 'chapter'>) => {
    speech.stop()
    setActiveView(view)
    setActiveChapterId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectChapter = (id: string) => {
    setActiveChapterId(id)
    setActiveView('chapter')
  }

  return (
    <>
      <AppShell
        activeView={activeView}
        activeChapterId={activeChapterId}
        progress={progress}
        onSelectView={handleSelectView}
        onSelectChapter={handleSelectChapter}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleTheme={toggleTheme}
        onSetArabicScale={setArabicScale}
      >
        {activeView === 'chapter' && activeData ? (
          <ChapterView
            chapter={activeData.chapter}
            module={activeData.module}
            learningStyle={progress.learningStyle}
            isCompleted={progress.completedChapters.includes(activeData.chapter.id)}
            isBookmarked={progress.bookmarkedChapters.includes(activeData.chapter.id)}
            masteredFlashcards={progress.masteredFlashcards}
            flashcardBoxes={progress.flashcardBoxes}
            chapterNote={progress.chapterNotes[activeData.chapter.id] ?? ''}
            bestQuizScore={progress.quizBestScores[activeData.chapter.id]}
            onToggleComplete={() => toggleChapterComplete(activeData.chapter.id)}
            onToggleBookmark={() => toggleBookmark(activeData.chapter.id)}
            onToggleFlashcardMastered={toggleFlashcardMastered}
            onRecordQuizScore={recordQuizScore}
            onChangeNote={(note) => setChapterNote(activeData.chapter.id, note)}
            onNavigateChapter={handleSelectChapter}
            prevChapter={prevChapter}
            nextChapter={nextChapter}
            speech={speech}
          />
        ) : activeView === 'visual-lab' ? (
          <VisualLabView onSelectChapter={handleSelectChapter} onSpeak={speech.speak} />
        ) : activeView === 'audio-lab' ? (
          <AudioLabView speech={speech} />
        ) : activeView === 'kinesthetic-lab' ? (
          <KinestheticLabView onSelectChapter={handleSelectChapter} onSpeak={speech.speak} />
        ) : (
          <DashboardView
            progress={progress}
            onSelectChapter={handleSelectChapter}
            onOpenSearch={() => setSearchOpen(true)}
            onSetLearningStyle={setLearningStyle}
            onOpenLab={handleSelectView}
          />
        )}
      </AppShell>

      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectChapter={handleSelectChapter}
      />
    </>
  )
}
