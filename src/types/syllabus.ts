export type ModuleId = 'balaghah-t4' | 'balaghah-t5' | 'adab-t4' | 'adab-t5'
export type FormLevel = 4 | 5
export type SubjectType = 'balaghah' | 'adab'
export type LanguageMode = 'both' | 'ar' | 'ms'
export type VakTab = 'visual' | 'audio' | 'flashcards' | 'quiz'

export interface MindMapChild {
  titleAr: string
  titleMs: string
  detailAr?: string
  detailMs?: string
  exampleAr?: string
  exampleMs?: string
}

export interface MindMapSection {
  rootAr: string
  rootMs: string
  branches: MindMapChild[]
}

export interface FormulaCard {
  titleMs: string
  titleAr: string
  formulaAr: string
  formulaMs: string
  exampleAr?: string
  exampleMs?: string
}

export interface TableColumnRow {
  col1Ms: string
  col2Ms: string
  col3Ms?: string
  col1Ar: string
  col2Ar: string
  col3Ar?: string
}

export interface ComparisonTable {
  titleMs: string
  titleAr: string
  headersMs: string[]
  headersAr: string[]
  rows: TableColumnRow[]
}

export interface KeyPoint {
  badgeMs: string
  badgeAr: string
  contentMs: string
  contentAr: string
}

export interface MufradatItem {
  wordAr: string
  meaningAr: string
  meaningMs: string
}

export interface GayaBahasaItem {
  quoteAr: string
  typeAr: string
  explanationMs: string
}

export interface NususText {
  id: string
  number: number
  category: string
  titleMs: string
  titleAr: string
  authorMs: string
  authorAr: string
  biodataMs: string
  biodataAr: string
  munasabahMs: string
  munasabahAr: string
  versesAr: string[]
  translationMs: string[]
  mufradat: MufradatItem[]
  ideas: { ar: string; ms: string }[]
  gayaBahasa: GayaBahasaItem[]
  nilaiMurni?: { ar: string; ms: string }[]
  isWajibHafal?: boolean
  lampiranNote?: string
}

export interface FlashcardItem {
  id: string
  frontAr: string
  frontMs?: string
  backMs: string
  backAr?: string
  tag?: string
}

export interface QuizQuestion {
  id: string
  questionMs: string
  questionAr?: string
  options: string[]
  correctIndex: number
  explanationMs: string
}

export interface Chapter {
  id: string
  moduleId: ModuleId
  number: number
  unitLabelMs: string
  unitLabelAr: string
  titleMs: string
  titleAr: string
  textbookRef: string
  isNusus?: boolean
  mindMap?: MindMapSection
  mindMaps?: MindMapSection[]
  formulaCards?: FormulaCard[]
  tables?: ComparisonTable[]
  keyPoints?: KeyPoint[]
  nususList?: NususText[]
  examTip: string
  flashcards: FlashcardItem[]
  quiz: QuizQuestion[]
}

export interface SyllabusModule {
  id: ModuleId
  form: FormLevel
  subject: SubjectType
  titleMs: string
  titleAr: string
  subtitleMs: string
  accentHex: string
  accentBgClass: string
  accentTextClass: string
  accentBorderClass: string
  accentSoftBgClass: string
  chapters: Chapter[]
}
