import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  Trophy,
  Medal,
  RefreshCw,
  LogIn,
  Radio,
  BookOpen,
  Layers,
  CheckSquare,
  AlertCircle,
} from 'lucide-react'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import type { ProgressMetrics } from '../../hooks/useProgress'

export interface LeaderboardEntry {
  user_id: string
  display_name: string
  school_name: string
  form_level: number
  total_points: number
  completed_chapters_count: number
  mastered_flashcards_count: number
  quiz_total_score: number
  updated_at: string
}

interface LeaderboardViewProps {
  currentUserId: string | null
  currentMetrics: ProgressMetrics
  onOpenAuth: () => void
}

export function LeaderboardView({
  currentUserId,
  currentMetrics,
  onOpenAuth,
}: LeaderboardViewProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [formFilter, setFormFilter] = useState<'all' | 4 | 5>('all')
  const [isLive, setIsLive] = useState(false)

  const fetchLeaderboard = useCallback(async () => {
    if (!supabase) {
      setLoading(false)
      return
    }
    setLoading(true)
    setErrorMsg(null)
    const { data, error } = await supabase.rpc('get_leaderboard', { limit_rows: 50 })
    if (error) {
      setErrorMsg(
        'Gagal memuatkan Papan Pendahulu. Pastikan skrip supabase/schema.sql telah dijalankan di Supabase SQL Editor.'
      )
    } else {
      setEntries((data ?? []) as LeaderboardEntry[])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchLeaderboard()
    const client = supabase
    if (!client) return

    const channel = client
      .channel('public-leaderboard-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'student_progress' },
        () => {
          fetchLeaderboard()
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'student_profiles' },
        () => {
          fetchLeaderboard()
        }
      )
      .subscribe((status) => {
        setIsLive(status === 'SUBSCRIBED')
      })

    return () => {
      client.removeChannel(channel)
    }
  }, [fetchLeaderboard])

  const filteredEntries = useMemo(() => {
    if (formFilter === 'all') return entries
    return entries.filter((e) => e.form_level === formFilter)
  }, [entries, formFilter])

  const myRank = useMemo(() => {
    if (!currentUserId) return null
    const idx = filteredEntries.findIndex((e) => e.user_id === currentUserId)
    return idx >= 0 ? idx + 1 : null
  }, [filteredEntries, currentUserId])

  const topThree = filteredEntries.slice(0, 3)

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      {/* Header */}
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-400">
                Papan Pendahulu SPM (Supabase Realtime)
              </span>
              {isLive && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Radio className="h-3 w-3 animate-pulse" aria-hidden="true" />
                  LANGSUNG
                </span>
              )}
            </div>
            <h1 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
              Carta Penguasaan Pelajar
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Mata dikira secara langsung daripada kemajuan sebenar: <strong>100 mata</strong> setiap bab selesai, <strong>10 mata</strong> setiap kad imbas dihafal, dan <strong>25 mata</strong> bagi setiap markah kuiz terbaik.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={fetchLeaderboard}
              disabled={!isSupabaseConfigured || loading}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              Muat Semula
            </button>
            {!currentUserId && (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-800"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                Log Masuk untuk Sertai Carta
              </button>
            )}
          </div>
        </div>

        {/* Personal Status Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-bold text-[var(--text-primary)]">
              Mata Semasa Anda:{' '}
              <strong className="text-teal-700 dark:text-teal-400">
                {currentMetrics.totalPoints} mata
              </strong>
            </span>
            <span className="text-[var(--text-secondary)]">
              {currentMetrics.completedChaptersCount} bab · {currentMetrics.masteredFlashcardsCount} kad imbas · {currentMetrics.quizTotalScore} skor kuiz
            </span>
          </div>
          {myRank !== null ? (
            <span className="rounded-lg bg-amber-100 px-2.5 py-1 font-extrabold text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
              Kedudukan Anda: #{myRank}
            </span>
          ) : (
            <span className="text-[var(--text-muted)]">
              {currentUserId ? 'Lengkapkan bab untuk naik carta' : 'Mod tetamu (belum log masuk)'}
            </span>
          )}
        </div>
      </header>

      {/* Not Configured Notice */}
      {!isSupabaseConfigured && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
            <div className="space-y-2">
              <p className="font-extrabold">Supabase Belum Disambungkan</p>
              <p className="text-xs leading-relaxed">
                Sila jalankan fail <code>supabase/schema.sql</code> di projek Supabase anda dan tetapkan{' '}
                <code>VITE_SUPABASE_URL</code> serta <code>VITE_SUPABASE_ANON_KEY</code> dalam fail{' '}
                <code>.env.local</code> untuk mengaktifkan Papan Pendahulu secara langsung.
              </p>
            </div>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 p-4 text-xs font-semibold text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {/* Filter Bar */}
      {isSupabaseConfigured && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-bold tracking-wide text-[var(--text-muted)] uppercase">
            Senarai Kedudukan ({filteredEntries.length} Pelajar)
          </h2>
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 4, label: 'Tingkatan 4' },
                { id: 5, label: 'Tingkatan 5' },
              ] as const
            ).map((f) => (
              <button
                key={String(f.id)}
                type="button"
                onClick={() => setFormFilter(f.id)}
                className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-bold transition ${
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
      )}

      {/* Top 3 Podium */}
      {isSupabaseConfigured && topThree.length > 0 && (
        <section aria-label="3 Pelajar Teratas" className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {topThree.map((entry, idx) => {
            const rank = idx + 1
            const isMe = entry.user_id === currentUserId
            const styles =
              rank === 1
                ? 'border-amber-400 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/30'
                : rank === 2
                  ? 'border-stone-300 bg-stone-50/70 dark:border-stone-700 dark:bg-stone-900/50'
                  : 'border-orange-300 bg-orange-50/60 dark:border-orange-800 dark:bg-orange-950/25'
            const medalColor =
              rank === 1
                ? 'text-amber-600 dark:text-amber-400'
                : rank === 2
                  ? 'text-stone-500 dark:text-stone-300'
                  : 'text-orange-700 dark:text-orange-400'

            return (
              <div
                key={entry.user_id}
                className={`rounded-2xl border p-5 ${styles} ${isMe ? 'ring-2 ring-teal-600' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${medalColor}`}>
                    {rank === 1 ? (
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Medal className="h-4 w-4" aria-hidden="true" />
                    )}
                    Tempat Ke-{rank}
                  </span>
                  <span className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
                    T{entry.form_level}
                  </span>
                </div>
                <p className="mt-2 truncate text-base font-extrabold text-[var(--text-primary)]">
                  {entry.display_name} {isMe && '(Anda)'}
                </p>
                {entry.school_name && (
                  <p className="truncate text-xs text-[var(--text-muted)]">{entry.school_name}</p>
                )}
                <p className="mt-3 text-2xl font-black text-[var(--text-primary)]">
                  {entry.total_points}{' '}
                  <span className="text-xs font-semibold text-[var(--text-muted)]">mata</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-[var(--text-secondary)]">
                  <span>{entry.completed_chapters_count} bab</span>
                  <span>·</span>
                  <span>{entry.mastered_flashcards_count} kad</span>
                  <span>·</span>
                  <span>{entry.quiz_total_score} kuiz</span>
                </div>
              </div>
            )
          })}
        </section>
      )}

      {/* Full Ranking Table */}
      {isSupabaseConfigured && (
        <section
          aria-label="Jadual Penuh Papan Pendahulu"
          className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          {loading && entries.length === 0 ? (
            <div className="p-8 text-center text-sm text-[var(--text-muted)]">
              Memuatkan carta pelajar...
            </div>
          ) : filteredEntries.length === 0 ? (
            <div className="p-8 text-center text-sm text-[var(--text-secondary)]">
              Belum ada pelajar dalam kategori ini. Jadilah yang pertama mendaftar dan mengumpul mata!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] text-[11px] font-extrabold tracking-wide text-[var(--text-muted)] uppercase">
                  <tr>
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">Pelajar</th>
                    <th className="px-4 py-3">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        Bab
                      </span>
                    </th>
                    <th className="px-4 py-3">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        Kad Imbas
                      </span>
                    </th>
                    <th className="px-4 py-3">
                      <span className="inline-flex items-center gap-1">
                        <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        Kuiz
                      </span>
                    </th>
                    <th className="px-4 py-3 text-right">Jumlah Mata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {filteredEntries.map((entry, idx) => {
                    const isMe = entry.user_id === currentUserId
                    return (
                      <tr
                        key={entry.user_id}
                        className={
                          isMe
                            ? 'bg-teal-50/70 font-semibold dark:bg-teal-950/30'
                            : 'hover:bg-[var(--bg-page)]'
                        }
                      >
                        <td className="px-4 py-3 font-extrabold text-[var(--text-muted)]">
                          {idx + 1}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[var(--text-primary)]">
                              {entry.display_name}
                            </span>
                            <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-secondary)]">
                              T{entry.form_level}
                            </span>
                            {isMe && (
                              <span className="rounded bg-teal-700 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                Anda
                              </span>
                            )}
                          </div>
                          {entry.school_name && (
                            <p className="text-xs text-[var(--text-muted)]">{entry.school_name}</p>
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-[var(--text-secondary)]">
                          {entry.completed_chapters_count}/26
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-[var(--text-secondary)]">
                          {entry.mastered_flashcards_count}
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-[var(--text-secondary)]">
                          {entry.quiz_total_score}
                        </td>
                        <td className="px-4 py-3 text-right font-extrabold text-teal-700 dark:text-teal-400">
                          {entry.total_points}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
