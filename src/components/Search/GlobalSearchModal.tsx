import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { searchSyllabus } from '../../data'

interface GlobalSearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectChapter: (chapterId: string) => void
}

export function GlobalSearchModal({
  isOpen,
  onClose,
  onSelectChapter,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40)
    } else {
      setQuery('')
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const results = searchSyllabus(query)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carian Pantas Talkhis"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          <label htmlFor="global-search-input" className="sr-only">
            Cari bab, istilah Balaghah, nama tokoh, atau teks Nusus
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari bab, istilah (cth: Qasr, Iltifat, Muwasysyahat, Mutanabbi, القصر)..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup carian"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
              Taip kata kunci Bahasa Melayu atau Bahasa Arab untuk mencari merentas semua 26 bab dan 24 teks Nusus.
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Tiada padanan ditemui untuk &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Cuba cari kata kunci lebih ringkas seperti &ldquo;Tasybih&rdquo;, &ldquo;Qasr&rdquo;, &ldquo;Andalus&rdquo;, atau &ldquo;Hassan&rdquo;.
              </p>
            </div>
          ) : (
            <ul className="space-y-1.5">
              {results.map((res, idx) => (
                <li key={`${res.chapterId}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectChapter(res.chapterId)
                      onClose()
                    }}
                    className="flex w-full flex-col rounded-xl border border-transparent p-3 text-left transition hover:border-[var(--border-subtle)] hover:bg-[var(--bg-page)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--text-muted)]">
                        {res.moduleTitleMs}
                      </span>
                      <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
                        {res.matchType}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                      {res.chapterTitleMs}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-[var(--text-secondary)]">
                      {res.snippet}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
