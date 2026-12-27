import { balaghahT4Module } from './balaghahT4'
import { balaghahT5Module } from './balaghahT5'
import { adabT4Module } from './adabT4'
import { adabT5Module } from './adabT5'
import type { Chapter, FlashcardItem, MindMapSection, NususText, SyllabusModule } from '../types/syllabus'

export const ALL_MODULES: SyllabusModule[] = [
  balaghahT4Module,
  balaghahT5Module,
  adabT4Module,
  adabT5Module,
]

export const ALL_CHAPTERS: Chapter[] = ALL_MODULES.flatMap((m) => m.chapters)

export function getModuleById(id: string): SyllabusModule | undefined {
  return ALL_MODULES.find((m) => m.id === id)
}

export function getChapterById(id: string): { chapter: Chapter; module: SyllabusModule } | undefined {
  for (const mod of ALL_MODULES) {
    const ch = mod.chapters.find((c) => c.id === id)
    if (ch) return { chapter: ch, module: mod }
  }
  return undefined
}

export function getChapterMindMaps(chapter: Chapter): MindMapSection[] {
  const list: MindMapSection[] = []
  if (chapter.mindMap) list.push(chapter.mindMap)
  if (chapter.mindMaps && chapter.mindMaps.length > 0) list.push(...chapter.mindMaps)
  return list
}

export function buildNususFlashcards(nusus: NususText): FlashcardItem[] {
  const cards: FlashcardItem[] = [
    {
      id: `nfc-info-${nusus.id}`,
      frontAr: nusus.titleAr,
      frontMs: `Teks ${nusus.number}: Siapakah tokoh & apakah munasabah teks ini?`,
      backMs: `${nusus.authorMs}. ${nusus.munasabahMs}`,
      backAr: `${nusus.authorAr} · ${nusus.munasabahAr}`,
      tag: `Teks ${nusus.number}: Info`,
    },
  ]

  // Guarantee EVERY single Mufradat has its own dedicated flashcard
  nusus.mufradat.forEach((muf, idx) => {
    cards.push({
      id: `nfc-muf-${nusus.id}-${idx}`,
      frontAr: muf.wordAr,
      frontMs: `Mufradat (${nusus.titleMs}): Apakah makna perkataan ini?`,
      backMs: muf.meaningMs,
      backAr: muf.meaningAr,
      tag: 'Mufradat',
    })
  })

  // Gaya Bahasa flashcards for every Nusus
  nusus.gayaBahasa.forEach((gb, idx) => {
    cards.push({
      id: `nfc-gb-${nusus.id}-${idx}`,
      frontAr: `«${gb.quoteAr}»`,
      frontMs: `Gaya Bahasa (${nusus.titleMs}): Nyatakan jenis balaghah & huraiannya.`,
      backMs: `${gb.typeAr}: ${gb.explanationMs}`,
      backAr: gb.typeAr,
      tag: 'Gaya Bahasa',
    })
  })

  // Nilai Murni flashcard for every Nusus
  if (nusus.nilaiMurni && nusus.nilaiMurni.length > 0) {
    cards.push({
      id: `nfc-nm-${nusus.id}`,
      frontAr: `القيم النبيلة: ${nusus.titleAr}`,
      frontMs: `Apakah nilai-nilai murni daripada teks "${nusus.titleMs}"?`,
      backMs: nusus.nilaiMurni.map((v, i) => `${i + 1}) ${v.ms}`).join(' '),
      backAr: nusus.nilaiMurni.map((v) => v.ar).join(' · '),
      tag: 'Nilai Murni',
    })
  }

  return cards
}

export function getChapterFlashcards(chapter: Chapter): FlashcardItem[] {
  if (!chapter.nususList || chapter.nususList.length === 0) {
    return chapter.flashcards
  }
  const nususCards = chapter.nususList.flatMap((n) => buildNususFlashcards(n))
  return [...nususCards, ...chapter.flashcards]
}

export interface SearchResult {
  chapterId: string
  moduleId: string
  moduleTitleMs: string
  chapterTitleMs: string
  chapterTitleAr: string
  matchType: 'Bab' | 'Nusus' | 'Peta Minda' | 'Formula' | 'Mufradat' | 'Tip'
  snippet: string
}

export function searchSyllabus(query: string): SearchResult[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const results: SearchResult[] = []

  for (const mod of ALL_MODULES) {
    for (const ch of mod.chapters) {
      if (
        ch.titleMs.toLowerCase().includes(q) ||
        ch.titleAr.toLowerCase().includes(q) ||
        ch.examTip.toLowerCase().includes(q)
      ) {
        results.push({
          chapterId: ch.id,
          moduleId: mod.id,
          moduleTitleMs: mod.titleMs,
          chapterTitleMs: ch.titleMs,
          chapterTitleAr: ch.titleAr,
          matchType: ch.examTip.toLowerCase().includes(q) && !ch.titleMs.toLowerCase().includes(q) ? 'Tip' : 'Bab',
          snippet: ch.examTip.toLowerCase().includes(q) ? ch.examTip : ch.titleMs,
        })
        continue
      }

      if (ch.nususList) {
        for (const n of ch.nususList) {
          if (
            n.titleMs.toLowerCase().includes(q) ||
            n.titleAr.toLowerCase().includes(q) ||
            n.authorMs.toLowerCase().includes(q) ||
            n.authorAr.toLowerCase().includes(q)
          ) {
            results.push({
              chapterId: ch.id,
              moduleId: mod.id,
              moduleTitleMs: mod.titleMs,
              chapterTitleMs: ch.titleMs,
              chapterTitleAr: ch.titleAr,
              matchType: 'Nusus',
              snippet: `${n.titleMs} (${n.authorMs})`,
            })
            break
          }
          const muf = n.mufradat.find(
            (m) => m.wordAr.toLowerCase().includes(q) || m.meaningMs.toLowerCase().includes(q)
          )
          if (muf) {
            results.push({
              chapterId: ch.id,
              moduleId: mod.id,
              moduleTitleMs: mod.titleMs,
              chapterTitleMs: ch.titleMs,
              chapterTitleAr: ch.titleAr,
              matchType: 'Mufradat',
              snippet: `${muf.wordAr} = ${muf.meaningMs} (${n.titleMs})`,
            })
            break
          }
        }
      }

      const allMindMaps = getChapterMindMaps(ch)
      let matchedMindMap = false
      for (const mm of allMindMaps) {
        const branch = mm.branches.find(
          (b) =>
            b.titleMs.toLowerCase().includes(q) ||
            b.titleAr.toLowerCase().includes(q) ||
            (b.detailMs && b.detailMs.toLowerCase().includes(q)) ||
            (b.detailAr && b.detailAr.toLowerCase().includes(q))
        )
        if (branch) {
          results.push({
            chapterId: ch.id,
            moduleId: mod.id,
            moduleTitleMs: mod.titleMs,
            chapterTitleMs: ch.titleMs,
            chapterTitleAr: ch.titleAr,
            matchType: 'Peta Minda',
            snippet: `${branch.titleMs}: ${branch.detailMs ?? ''}`.slice(0, 120),
          })
          matchedMindMap = true
          break
        }
      }
      if (matchedMindMap) continue

      if (ch.formulaCards) {
        const card = ch.formulaCards.find(
          (c) =>
            c.titleMs.toLowerCase().includes(q) ||
            c.formulaMs.toLowerCase().includes(q) ||
            c.formulaAr.toLowerCase().includes(q)
        )
        if (card) {
          results.push({
            chapterId: ch.id,
            moduleId: mod.id,
            moduleTitleMs: mod.titleMs,
            chapterTitleMs: ch.titleMs,
            chapterTitleAr: ch.titleAr,
            matchType: 'Formula',
            snippet: `${card.titleMs}: ${card.formulaMs}`.slice(0, 120),
          })
        }
      }
    }
  }

  return results.slice(0, 20)
}
