import { useState, useEffect, type ReactNode } from 'react'
import {
  BookOpen,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Home,
  CheckCircle2,
  PanelLeftClose,
  PanelLeftOpen,
  Eye,
  Headphones,
  Layers,
  Download,
  WifiOff,
  Trophy,
  User,
  Cloud,
} from 'lucide-react'
import { ALL_MODULES } from '../../data'
import type { ArabicScale, SyncStatus, UserProgress } from '../../hooks/useProgress'

export type AppView =
  | 'home'
  | 'visual-lab'
  | 'audio-lab'
  | 'kinesthetic-lab'
  | 'leaderboard'
  | 'chapter'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

interface AppShellProps {
  activeView: AppView
  activeChapterId: string | null
  progress: UserProgress
  userDisplayName: string | null
  syncStatus: SyncStatus
  onSelectView: (view: Exclude<AppView, 'chapter'>) => void
  onSelectChapter: (chapterId: string) => void
  onOpenSearch: () => void
  onOpenAuth: () => void
  onToggleTheme: () => void
  onSetArabicScale: (scale: ArabicScale) => void
  children: ReactNode
}

export function AppShell({
  activeView,
  activeChapterId,
  progress,
  userDisplayName,
  syncStatus,
  onSelectView,
  onSelectChapter,
  onOpenSearch,
  onOpenAuth,
  onToggleTheme,
  onSetArabicScale,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenSearch()
      }
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileMenuOpen, onOpenSearch])

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e as BeforeInstallPromptEvent)
    }
    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const handleInstallPwa = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    const choice = await installPrompt.userChoice
    if (choice.outcome === 'accepted') {
      setInstallPrompt(null)
    }
  }

  const renderSidebarNav = (closeAfterSelect: boolean) => (
    <nav aria-label="Navigasi Sukatan 26 Bab" className="space-y-5 p-4">
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => {
            onSelectView('home')
            if (closeAfterSelect) setMobileMenuOpen(false)
          }}
          className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-bold transition ${
            activeView === 'home'
              ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
              : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
          }`}
        >
          <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
          Halaman Utama (4 Modul)
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectView('leaderboard')
            if (closeAfterSelect) setMobileMenuOpen(false)
          }}
          className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
            activeView === 'leaderboard'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
          Papan Pendahulu (Live)
        </button>

        <p className="px-3 pt-2 text-[11px] font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
          Makmal V-A-K Interaktif
        </p>
        <button
          type="button"
          onClick={() => {
            onSelectView('visual-lab')
            if (closeAfterSelect) setMobileMenuOpen(false)
          }}
          className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
            activeView === 'visual-lab'
              ? 'bg-teal-700 text-white shadow-xs'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
          Makmal Visual (V)
        </button>
        <button
          type="button"
          onClick={() => {
            onSelectView('audio-lab')
            if (closeAfterSelect) setMobileMenuOpen(false)
          }}
          className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
            activeView === 'audio-lab'
              ? 'bg-violet-700 text-white shadow-xs'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
          Studio Auditori (A)
        </button>
        <button
          type="button"
          onClick={() => {
            onSelectView('kinesthetic-lab')
            if (closeAfterSelect) setMobileMenuOpen(false)
          }}
          className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
            activeView === 'kinesthetic-lab'
              ? 'bg-amber-700 text-white shadow-xs'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
          Arena Latihan (K)
        </button>
      </div>

      {ALL_MODULES.map((mod) => (
        <div key={mod.id} className="space-y-1">
          <p className={`px-3 text-[11px] font-extrabold tracking-wide uppercase ${mod.accentTextClass}`}>
            {mod.titleMs}
          </p>
          <ul className="space-y-0.5">
            {mod.chapters.map((ch) => {
              const isCurrent = activeView === 'chapter' && activeChapterId === ch.id
              const isDone = progress.completedChapters.includes(ch.id)
              return (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.id)
                      if (closeAfterSelect) setMobileMenuOpen(false)
                    }}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                      isCurrent
                        ? `${mod.accentBgClass} text-white shadow-xs`
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold ${
                          isCurrent
                            ? 'bg-white/20 text-white'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                        }`}
                      >
                        {ch.number}
                      </span>
                      <span className="truncate">{ch.titleMs}</span>
                    </span>
                    {isDone && (
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isCurrent ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-sm">
        <div className="flex h-16 items-center justify-between gap-2 px-3 sm:px-5">
          <div className="flex items-center gap-2">
            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka senarai bab"
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Desktop sidebar collapse trigger */}
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label={sidebarOpen ? 'Sembunyikan bar sisi' : 'Papar bar sisi'}
              aria-expanded={sidebarOpen}
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] lg:flex"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onSelectView('home')}
              className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-left hover:bg-[var(--bg-subtle)]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="hidden sm:block">
                <p className="text-sm font-extrabold leading-tight text-[var(--text-primary)]">
                  Talkhis SPM
                </p>
                <p className="text-[11px] font-medium text-[var(--text-muted)]">
                  Al-Adab wa al-Balaghah (T4 &amp; T5)
                </p>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Offline Status Badge */}
            {isOffline && (
              <span
                role="status"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-2.5 text-xs font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
              >
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Mod Luar Talian</span>
              </span>
            )}

            {/* PWA Install Button */}
            {installPrompt && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-teal-700 px-3 text-xs font-bold text-white transition hover:bg-teal-800"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Pasang Aplikasi</span>
              </button>
            )}

            {/* Global Search Button */}
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Cari bab atau istilah"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Cari istilah / bab...</span>
              <kbd className="hidden rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-muted)] sm:inline">
                ⌘K
              </kbd>
            </button>

            {/* Arabic Font Size Selector */}
            <div
              role="group"
              aria-label="Saiz tulisan Arab"
              className="hidden items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5 sm:inline-flex"
            >
              {(
                [
                  { id: 'sm', label: 'ع-' },
                  { id: 'md', label: 'ع' },
                  { id: 'lg', label: 'ع+' },
                ] as { id: ArabicScale; label: string }[]
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSetArabicScale(s.id)}
                  aria-label={`Saiz fon Arab ${s.id}`}
                  aria-pressed={progress.arabicScale === s.id}
                  className={`min-h-[34px] rounded-lg px-2 text-xs font-bold transition ${
                    progress.arabicScale === s.id
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={progress.theme === 'dark' ? 'Tukar ke Mod Cerah' : 'Tukar ke Mod Gelap'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
            >
              {progress.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-stone-700" aria-hidden="true" />
              )}
            </button>

            {/* Student Account & Cloud Sync Button */}
            <button
              type="button"
              onClick={onOpenAuth}
              aria-label={userDisplayName ? `Akaun ${userDisplayName}` : 'Log Masuk Akaun Pelajar'}
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition ${
                userDisplayName
                  ? 'border-teal-600/50 bg-teal-50 text-teal-900 hover:bg-teal-100 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-200'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {userDisplayName ? (
                <>
                  <Cloud
                    className={`h-3.5 w-3.5 shrink-0 ${
                      syncStatus === 'syncing'
                        ? 'animate-pulse text-amber-600'
                        : syncStatus === 'synced'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-[var(--text-muted)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="hidden max-w-[96px] truncate sm:inline">{userDisplayName}</span>
                </>
              ) : (
                <>
                  <User className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Log Masuk</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi Mudah Alih"
          className="fixed inset-0 z-40 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-[var(--bg-surface)] shadow-xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3.5">
              <span className="text-sm font-extrabold text-[var(--text-primary)]">
                Senarai 26 Bab SPM
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Tutup menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderSidebarNav(true)}</div>
          </div>
        </div>
      )}

      {/* Body Layout */}
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        {sidebarOpen && (
          <aside className="hidden w-72 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:block">
            <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {renderSidebarNav(false)}
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  )
}
