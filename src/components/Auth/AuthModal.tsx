import { useState, useEffect, type FormEvent } from 'react'
import { X, LogIn, UserPlus, LogOut, User, Cloud, AlertCircle, CheckCircle2 } from 'lucide-react'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import type { AuthActionResult, StudentProfile } from '../../hooks/useAuth'
import type { ProgressMetrics, SyncStatus } from '../../hooks/useProgress'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  isConfigured: boolean
  user: SupabaseUser | null
  profile: StudentProfile | null
  syncStatus: SyncStatus
  metrics: ProgressMetrics
  onSignIn: (email: string, password: string) => Promise<AuthActionResult>
  onSignUp: (params: {
    email: string
    password: string
    displayName: string
    schoolName: string
    formLevel: 4 | 5
  }) => Promise<AuthActionResult>
  onUpdateProfile: (params: {
    displayName: string
    schoolName: string
    formLevel: 4 | 5
  }) => Promise<AuthActionResult>
  onSignOut: () => Promise<void>
}

export function AuthModal({
  isOpen,
  onClose,
  isConfigured,
  user,
  profile,
  syncStatus,
  metrics,
  onSignIn,
  onSignUp,
  onUpdateProfile,
  onSignOut,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [schoolName, setSchoolName] = useState('')
  const [formLevel, setFormLevel] = useState<4 | 5>(5)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [infoMsg, setInfoMsg] = useState<string | null>(null)

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name)
      setSchoolName(profile.school_name)
      setFormLevel(profile.form_level)
    }
  }, [profile])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    setInfoMsg(null)
    setSubmitting(true)

    try {
      if (mode === 'login') {
        const res = await onSignIn(email, password)
        if (res.error) {
          setErrorMsg(res.error)
        } else {
          onClose()
        }
      } else {
        if (displayName.trim().length < 2) {
          setErrorMsg('Sila masukkan nama paparan (sekurang-kurangnya 2 aksara).')
          setSubmitting(false)
          return
        }
        const res = await onSignUp({
          email,
          password,
          displayName,
          schoolName,
          formLevel,
        })
        if (res.error) {
          setErrorMsg(res.error)
        } else if (res.needsEmailConfirmation) {
          setInfoMsg(
            'Akaun berjaya didaftar! Sila semak peti masuk e-mel anda untuk pengesahan sebelum log masuk.'
          )
          setMode('login')
        } else {
          onClose()
        }
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleProfileUpdate = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    setInfoMsg(null)
    if (displayName.trim().length < 2) {
      setErrorMsg('Nama paparan mestilah sekurang-kurangnya 2 aksara.')
      return
    }
    setSubmitting(true)
    try {
      const res = await onUpdateProfile({ displayName, schoolName, formLevel })
      if (res.error) {
        setErrorMsg(res.error)
      } else {
        setInfoMsg('Profil pelajar berjaya dikemas kini.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Akaun Pelajar dan Sinkronisasi Awan"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white">
              <User className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                {user ? 'Profil Akaun Pelajar' : 'Akaun Pelajar (Supabase Cloud)'}
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                Sinkronisasi langsung kemajuan, nota &amp; papan pendahulu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tetingkap akaun"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto p-5">
          {!isConfigured ? (
            <div className="space-y-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                <div className="space-y-1.5">
                  <p className="font-extrabold">Sambungan Supabase Belum Dikonfigurasi</p>
                  <p className="leading-relaxed">
                    Untuk mengaktifkan akaun pelajar, sinkronisasi langsung, dan Papan Pendahulu:
                  </p>
                  <ol className="list-decimal space-y-1 pl-4 leading-relaxed">
                    <li>
                      Jalankan skrip <code>supabase/schema.sql</code> di Supabase SQL Editor.
                    </li>
                    <li>
                      Salin <code>.env.example</code> kepada <code>.env.local</code> dan masukkan{' '}
                      <code>VITE_SUPABASE_URL</code> serta <code>VITE_SUPABASE_ANON_KEY</code>.
                    </li>
                    <li>Mulakan semula pelayan pembangunan (atau bina semula aplikasi).</li>
                  </ol>
                </div>
              </div>
            </div>
          ) : user ? (
            <div className="space-y-5">
              {/* Cloud Sync Summary */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400">
                    <Cloud className="h-4 w-4" aria-hidden="true" />
                    Status Awan:{' '}
                    {syncStatus === 'synced'
                      ? 'Terselaras (Langsung)'
                      : syncStatus === 'syncing'
                        ? 'Menyegerak...'
                        : syncStatus === 'offline'
                          ? 'Luar Talian (Disimpan Lokal)'
                          : 'Ralat Segerak'}
                  </span>
                  <span className="rounded-lg bg-teal-700 px-2.5 py-0.5 text-xs font-extrabold text-white">
                    {metrics.totalPoints} Mata
                  </span>
                </div>
                <p className="mt-1.5 truncate text-xs text-[var(--text-muted)]">{user.email}</p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div className="rounded-lg bg-[var(--bg-surface)] p-2">
                    <p className="font-extrabold text-[var(--text-primary)]">
                      {metrics.completedChaptersCount}/26
                    </p>
                    <p className="text-[var(--text-muted)]">Bab</p>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-surface)] p-2">
                    <p className="font-extrabold text-[var(--text-primary)]">
                      {metrics.masteredFlashcardsCount}
                    </p>
                    <p className="text-[var(--text-muted)]">Kad Imbas</p>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-surface)] p-2">
                    <p className="font-extrabold text-[var(--text-primary)]">
                      {metrics.quizTotalScore}
                    </p>
                    <p className="text-[var(--text-muted)]">Skor Kuiz</p>
                  </div>
                </div>
              </div>

              {errorMsg && (
                <p className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                  {errorMsg}
                </p>
              )}
              {infoMsg && (
                <p className="inline-flex w-full items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {infoMsg}
                </p>
              )}

              {/* Edit Profile Form */}
              <form onSubmit={handleProfileUpdate} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    Nama Paparan (Papan Pendahulu)
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Contoh: Ahmad Syafiq"
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)] focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    Sekolah / Kelas (Pilihan)
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="Contoh: SMKA Maahad Muar · 5 Al-Azhar"
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)] focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    Tingkatan
                  </label>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    {([4, 5] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setFormLevel(lvl)}
                        className={`min-h-[40px] rounded-xl border text-xs font-bold transition ${
                          formLevel === lvl
                            ? 'border-teal-600 bg-teal-700 text-white'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                        }`}
                      >
                        Tingkatan {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await onSignOut()
                      onClose()
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-900 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Log Keluar
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800 disabled:opacity-60"
                  >
                    {submitting ? 'Menyimpan...' : 'Simpan Profil'}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Mode Switcher */}
              <div className="grid grid-cols-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login')
                    setErrorMsg(null)
                  }}
                  className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg text-xs font-bold transition ${
                    mode === 'login'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  Log Masuk
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup')
                    setErrorMsg(null)
                  }}
                  className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg text-xs font-bold transition ${
                    mode === 'signup'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  Daftar Akaun
                </button>
              </div>

              {errorMsg && (
                <p className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                  {errorMsg}
                </p>
              )}
              {infoMsg && (
                <p className="rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                  {infoMsg}
                </p>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-3">
                {mode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-primary)]">
                        Nama Paparan Pelajar *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Contoh: Nurul Aina"
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)] focus:border-teal-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[var(--text-primary)]">
                        Sekolah / Kelas (Pilihan)
                      </label>
                      <input
                        type="text"
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="Contoh: SAM Hulu Langat"
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)] focus:border-teal-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[var(--text-primary)]">
                        Tingkatan
                      </label>
                      <div className="mt-1 grid grid-cols-2 gap-2">
                        {([4, 5] as const).map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setFormLevel(lvl)}
                            className={`min-h-[40px] rounded-xl border text-xs font-bold transition ${
                              formLevel === lvl
                                ? 'border-teal-600 bg-teal-700 text-white'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                            }`}
                          >
                            Tingkatan {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    Alamat E-mel *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="pelajar@contoh.com"
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)] focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-primary)]">
                    Kata Laluan (min. 6 aksara) *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)] focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                  Semua kemajuan sedia ada di peranti ini (bab selesai, kad imbas, skor kuiz &amp; nota conteng) akan digabungkan secara automatik ke akaun anda.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 min-h-[44px] w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800 disabled:opacity-60"
                >
                  {submitting
                    ? 'Memproses...'
                    : mode === 'login'
                      ? 'Log Masuk & Segerak Data'
                      : 'Daftar Akaun Pelajar'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
