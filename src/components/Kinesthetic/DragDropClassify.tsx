import { useState } from 'react'
import { CheckCircle2, RotateCcw, GripVertical, XCircle } from 'lucide-react'
import { DRAG_DROP_SETS } from '../../data/interactiveActivities'

export function DragDropClassify() {
  const [setIdx, setSetIdx] = useState(0)
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null)
  const [placements, setPlacements] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)

  const currentSet = DRAG_DROP_SETS[setIdx] ?? DRAG_DROP_SETS[0]
  const unplacedItems = currentSet.items.filter((it) => !placements[it.id])

  const handleAssign = (itemId: string, bucketId: string) => {
    if (checked) return
    setPlacements((prev) => ({ ...prev, [itemId]: bucketId }))
    setSelectedItemId(null)
  }

  const handleUnassign = (itemId: string) => {
    if (checked) return
    setPlacements((prev) => {
      const next = { ...prev }
      delete next[itemId]
      return next
    })
  }

  const handleReset = () => {
    setPlacements({})
    setSelectedItemId(null)
    setChecked(false)
  }

  const allPlaced = unplacedItems.length === 0
  const correctCount = currentSet.items.filter(
    (it) => placements[it.id] === it.bucketId
  ).length

  return (
    <section aria-label="Aktiviti Seret dan Lepas" className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {DRAG_DROP_SETS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setSetIdx(idx)
              handleReset()
            }}
            className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              idx === setIdx
                ? 'border-transparent bg-amber-700 text-white shadow-xs'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {s.titleMs}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-[var(--text-primary)]">
              {currentSet.titleMs}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {currentSet.subtitleMs} (Boleh seret dengan tetikus ATAU klik kad kemudian klik bakul kategori di skrin sentuh).
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Set Semula
          </button>
        </div>

        {/* Unplaced Pool */}
        <div className="mt-4 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
          <p className="mb-2.5 text-xs font-bold text-[var(--text-muted)] uppercase">
            Senarai Ayat / Syawahid ({unplacedItems.length} berbaki)
          </p>
          {unplacedItems.length === 0 ? (
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Semua kad telah dimasukkan ke dalam kategori. Klik &ldquo;Semak Jawapan&rdquo; di bawah.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {unplacedItems.map((item) => {
                const isSelected = selectedItemId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)}
                    onClick={() => setSelectedItemId(isSelected ? null : item.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-left transition ${
                      isSelected
                        ? 'border-amber-600 bg-amber-100 ring-2 ring-amber-500/40 dark:bg-amber-950/60'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-amber-500'
                    }`}
                  >
                    <GripVertical className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                    <div>
                      <p className="font-arabic font-bold text-[var(--text-primary)]">
                        {item.textAr}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">{item.hintMs}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Drop Buckets */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {currentSet.buckets.map((bucket) => {
            const itemsInBucket = currentSet.items.filter((it) => placements[it.id] === bucket.id)
            return (
              <div
                key={bucket.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const droppedId = e.dataTransfer.getData('text/plain')
                  if (droppedId) handleAssign(droppedId, bucket.id)
                }}
                onClick={() => {
                  if (selectedItemId) handleAssign(selectedItemId, bucket.id)
                }}
                className={`min-h-[140px] rounded-2xl border-2 p-4 transition ${
                  selectedItemId
                    ? 'cursor-pointer border-amber-500/70 bg-amber-50/40 dark:bg-amber-950/20'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-page)]'
                }`}
              >
                <div className="border-b border-[var(--border-subtle)] pb-2">
                  <p className="text-xs font-extrabold text-[var(--text-primary)]">
                    {bucket.labelMs}
                  </p>
                  <p className="font-arabic-sm text-right font-bold text-[var(--text-secondary)]">
                    {bucket.labelAr}
                  </p>
                </div>

                <div className="mt-3 space-y-2">
                  {itemsInBucket.map((it) => {
                    const isRight = it.bucketId === bucket.id
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleUnassign(it.id)
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                          checked
                            ? isRight
                              ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
                              : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-rose-400'
                        }`}
                      >
                        <span className="font-arabic flex-1 text-right font-bold text-[var(--text-primary)]">
                          {it.textAr}
                        </span>
                        {checked && isRight && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        )}
                        {checked && !isRight && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                        )}
                      </button>
                    )
                  })}
                  {itemsInBucket.length === 0 && (
                    <p className="py-4 text-center text-[11px] text-[var(--text-muted)]">
                      {selectedItemId ? 'Klik sini untuk masukkan kad dipilih' : 'Seret atau pilih kad ke sini'}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer Action */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          {checked ? (
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              Keputusan: {correctCount} / {currentSet.items.length} tepat!
            </p>
          ) : (
            <p className="text-xs text-[var(--text-muted)]">
              Klik kad di dalam bakul untuk mengeluarkannya semula sebelum semakan.
            </p>
          )}
          <button
            type="button"
            disabled={!allPlaced || checked}
            onClick={() => setChecked(true)}
            className="min-h-[44px] rounded-xl bg-amber-700 px-5 py-2 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-40"
          >
            Semak Jawapan
          </button>
        </div>
      </div>
    </section>
  )
}
