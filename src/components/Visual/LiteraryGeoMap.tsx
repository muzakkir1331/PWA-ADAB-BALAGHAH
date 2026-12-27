import { useState } from 'react'
import { MapPin, ChevronRight } from 'lucide-react'
import { LITERARY_GEO_LOCATIONS } from '../../data/interactiveActivities'

interface LiteraryGeoMapProps {
  onSelectChapter: (chapterId: string) => void
}

export function LiteraryGeoMap({ onSelectChapter }: LiteraryGeoMapProps) {
  const [selectedId, setSelectedId] = useState(LITERARY_GEO_LOCATIONS[0].id)
  const active =
    LITERARY_GEO_LOCATIONS.find((l) => l.id === selectedId) ?? LITERARY_GEO_LOCATIONS[0]

  return (
    <section aria-label="Peta Geografi Sastera Arab" className="space-y-5">
      <div>
        <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
          Peta Geografi Sastera Arab (Andalus hingga Semenanjung Arab)
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Klik mana-mana lokasi pada peta atau senarai di bawah untuk melihat pusat sastera, tokoh, dan bab berkaitan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Interactive Stylized Map SVG */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 lg:col-span-3">
          <svg
            viewBox="0 0 600 380"
            className="h-auto w-full rounded-xl bg-sky-50/70 dark:bg-slate-900/70"
            role="img"
            aria-label="Peta interaktif lokasi utama sastera Arab"
          >
            {/* Stylized landmass regions */}
            {/* Iberian Peninsula (Andalus) */}
            <path
              d="M60,85 L150,80 L155,145 L110,160 L58,138 Z"
              className="fill-stone-200 stroke-stone-400 dark:fill-slate-800 dark:stroke-slate-600"
              strokeWidth="1.5"
            />
            {/* North Africa & Egypt */}
            <path
              d="M65,180 L250,175 L370,185 L375,260 L270,270 L65,250 Z"
              className="fill-stone-200 stroke-stone-400 dark:fill-slate-800 dark:stroke-slate-600"
              strokeWidth="1.5"
            />
            {/* Levant, Iraq & Arabian Peninsula */}
            <path
              d="M385,115 L535,120 L560,210 L515,345 L425,345 L390,235 Z"
              className="fill-stone-200 stroke-stone-400 dark:fill-slate-800 dark:stroke-slate-600"
              strokeWidth="1.5"
            />

            {/* Sea labels */}
            <text
              x="245"
              y="148"
              textAnchor="middle"
              className="fill-sky-700/70 text-[11px] font-semibold dark:fill-sky-300/60"
            >
              Laut Mediterranean
            </text>
            <text
              x="392"
              y="290"
              textAnchor="middle"
              className="fill-sky-700/70 text-[10px] font-semibold dark:fill-sky-300/60"
            >
              Laut Merah
            </text>

            {/* Interactive Location Pins */}
            {LITERARY_GEO_LOCATIONS.map((loc) => {
              const isSelected = loc.id === active.id
              return (
                <g
                  key={loc.id}
                  onClick={() => setSelectedId(loc.id)}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Pilih lokasi ${loc.nameMs}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedId(loc.id)
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={loc.x}
                      cy={loc.y}
                      r={20}
                      fill={loc.colorHex}
                      fillOpacity={0.22}
                    />
                  )}
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r={isSelected ? 10 : 8}
                    fill={loc.colorHex}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  <text
                    x={loc.x}
                    y={loc.y - 14}
                    textAnchor="middle"
                    className="fill-stone-900 text-[11px] font-extrabold dark:fill-stone-100"
                  >
                    {loc.nameMs.split(' (')[0]}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Accessible Quick Location Buttons */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {LITERARY_GEO_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedId(loc.id)}
                className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                  loc.id === active.id
                    ? 'border-transparent bg-[var(--text-primary)] text-[var(--bg-page)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {loc.nameMs.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Location Info Panel */}
        <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-2">
          <div>
            <span
              className="inline-block rounded-md px-2.5 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: active.colorHex }}
            >
              {active.eraMs}
            </span>
            <h3 className="mt-2.5 text-lg font-extrabold text-[var(--text-primary)]">
              {active.nameMs}
            </h3>
            <p className="font-arabic mt-0.5 text-right font-bold text-[var(--text-secondary)]">
              {active.nameAr}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {active.summaryMs}
            </p>

            <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
              <p className="text-xs font-bold text-[var(--text-muted)] uppercase">
                Tokoh &amp; Sasterawan Berkaitan
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {active.figures.map((fig, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {fig}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectChapter(active.chapterId)}
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
          >
            Buka Bab Berkaitan
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </article>
      </div>
    </section>
  )
}
