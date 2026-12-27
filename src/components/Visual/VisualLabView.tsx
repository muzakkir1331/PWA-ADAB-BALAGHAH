import { useState } from 'react'
import { Clock, Palette, Columns2, MapPin } from 'lucide-react'
import { InteractiveTimeline } from './InteractiveTimeline'
import { ColorCodedBreakdown } from './ColorCodedBreakdown'
import { CompareMode } from './CompareMode'
import { LiteraryGeoMap } from './LiteraryGeoMap'

interface VisualLabViewProps {
  onSelectChapter: (chapterId: string) => void
  onSpeak: (text: string, lang: 'ar' | 'ms', id?: string) => void
}

type VisualTool = 'timeline' | 'rukun' | 'compare' | 'geomap'

export function VisualLabView({ onSelectChapter, onSpeak }: VisualLabViewProps) {
  const [tool, setTool] = useState<VisualTool>('timeline')

  const tools: { id: VisualTool; label: string; icon: typeof Clock }[] = [
    { id: 'timeline', label: 'Garis Masa 7 Zaman', icon: Clock },
    { id: 'rukun', label: 'Sorotan Warna Rukun', icon: Palette },
    { id: 'compare', label: 'Perbandingan Pantas', icon: Columns2 },
    { id: 'geomap', label: 'Peta Geografi Sastera', icon: MapPin },
  ]

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <p className="text-xs font-bold tracking-wide text-teal-700 uppercase dark:text-teal-400">
          Gaya Pembelajaran Visual (V)
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
          Makmal Visual Interaktif
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
          Fahami kronologi sejarah sastera, struktur rukun ayat berkod warna, perbandingan konsep kritikal SPM, dan peta lokasi sastera Arab.
        </p>

        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Alat Makmal Visual">
          {tools.map((t) => {
            const Icon = t.icon
            const active = tool === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTool(t.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {t.label}
              </button>
            )
          })}
        </div>
      </header>

      {tool === 'timeline' && <InteractiveTimeline onSelectChapter={onSelectChapter} />}
      {tool === 'rukun' && <ColorCodedBreakdown onSpeak={onSpeak} />}
      {tool === 'compare' && <CompareMode onSelectChapter={onSelectChapter} />}
      {tool === 'geomap' && <LiteraryGeoMap onSelectChapter={onSelectChapter} />}
    </div>
  )
}
