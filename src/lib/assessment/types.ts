// Assessment platform — multi-client types.
//
// Cada cliente novo é um "pack de dados" (src/components/assessment/tenants/<slug>)
// que preenche este shape. As páginas e diagramas são genéricos e data-driven,
// então adicionar um cliente NÃO exige novas rotas nem novos componentes.

import type { LucideIcon } from 'lucide-react'

/** Features que um tenant pode expor. A navegação é derivada das ativas. */
export type AssessmentFeature =
  | 'home'
  | 'lgpdNda'
  | 'framework'
  | 'diagnostico'
  | 'adaptiveLayer'
  | 'documentos'
  /** Objetivo do assessment e todos os entregáveis explicados. */
  | 'entregaveis'
  /** Exemplo claro e preenchido do que será entregue. */
  | 'exemplo'
  /** Proposta comercial com aceite online. */
  | 'proposta'
  // Futuras (Orfeu-like), ainda não implementadas na plataforma nova:
  | 'onboard'
  | 'projects'
  | 'meetings'
  | 'executiveReview'

export interface AssessmentContact {
  name: string
  role: string
  initials: string
  email?: string
}

export interface AssessmentClient {
  id: string
  slug: string
  name: string
  sector: string
  /** Tom de acento opcional (badges, destaques). Default: neutro PixelPulseLab. */
  accent?: string
  /** Frase curta que resume a lacuna/oportunidade central do cliente. */
  tagline: string
  facilitator?: AssessmentContact
}

// ─── Home ─────────────────────────────────────────────────────────────────────
export interface AssessmentStat {
  value: string
  label: string
  hint?: string
}

export interface AssessmentJourneyStep {
  id: string
  title: string
  description: string
  status: 'done' | 'active' | 'upcoming'
}

export interface AssessmentHome {
  /** O problema em uma frase (hero). */
  problem: string
  /** Parágrafos de abertura re-elaborados. */
  narrative: string[]
  stats: AssessmentStat[]
  journey: AssessmentJourneyStep[]
  /** O que o cliente recebe ao final do assessment. */
  deliverables: { metric: string; label: string; description: string }[]
}

// ─── Diagnóstico ────────────────────────────────────────────────────────────
export type MaturityLevel = 'madura' | 'inicial' | 'verde'

export interface MaturityDimension {
  dimension: string
  level: MaturityLevel
  comment: string
}

export interface DiagnosticStat {
  value: string
  label: string
  source?: string
  tone?: 'neutral' | 'leaf' | 'alert'
}

export interface DiagnosticSection {
  id: string
  eyebrow: string
  title: string
  lead?: string
  paragraphs?: string[]
  stats?: DiagnosticStat[]
  bullets?: string[]
}

export interface Benchmark {
  id: string
  name: string
  headline: string
  stats: DiagnosticStat[]
  whatTheyDid: string
  lesson: string
}

export interface DiagnosticFinding {
  title: string
  detail: string
}

export interface Recommendation {
  rank: number
  title: string
  detail: string
}

export interface AssessmentDiagnostic {
  summary: DiagnosticSection
  sections: DiagnosticSection[]
  /** Vazio omite a seção de benchmarks da página. */
  benchmarks: Benchmark[]
  /** Título do bloco de ativos e lacunas. Default: "Ativos maduros, motor verde." */
  diagnosisTitle?: string
  matureAssets: DiagnosticFinding[]
  gaps: DiagnosticFinding[]
  maturity: MaturityDimension[]
  recommendations: Recommendation[]
  sources?: string[]
}

// ─── Aplicação da Adaptive Layer no cliente ──────────────────────────────────
export interface LayerSystem {
  id: string
  name: string
  owner: string
  role: string
  today: string
  pain: string
  layerRole: string
}

export interface LayerCapability {
  id: 'integration' | 'data' | 'apis' | 'security'
  title: string
  detail: string
}

export type AgentIconKey =
  | 'orchestrator'
  | 'commercial'
  | 'channel'
  | 'inventory'
  | 'price'
  | 'marketing'
  | 'repurchase'
  | 'logistics'
  | 'finance'

export interface LayerAgent {
  id: string
  name: string
  icon: AgentIconKey
  role: string
  example: string
  owner: string
}

export interface AlertGroup {
  id: string
  label: string
  tone: 'comercial' | 'operacional' | 'marketing'
  items: string[]
}

export interface QuickWin {
  id: string
  stage: string
  opportunity: string
  enabledBy: string
  owner: string
  /** true no item final (Command Center / LLM sobre a camada). */
  llm?: boolean
}

export interface AssessmentLayerApplication {
  eyebrow: string
  title: string
  lead: string
  /** Sistemas do cliente que a Layer conecta (para o diagrama de arquitetura). */
  connects: string[]
  /** O que a camada destrava para este cliente. */
  unlocks: string[]
  systems: LayerSystem[]
  capabilities: LayerCapability[]
  agents: LayerAgent[]
  alerts: AlertGroup[]
  quickWins: QuickWin[]
  /** Canal de saída dos alertas (ex.: "WhatsApp Business + e-mail"). */
  alertChannel: string
}

// ─── Documentos ───────────────────────────────────────────────────────────────
export interface AssessmentDocument {
  name: string
  type: string
  size: string
  status: 'available' | 'locked'
  href?: string
  external?: string
  highlight?: boolean
}

// ─── Escopo e entregáveis ─────────────────────────────────────────────────────
export interface ScopeGoal {
  title: string
  detail: string
}

export interface ScopePhase {
  id: string
  title: string
  /** Janela relativa, ex.: "Semana 1". */
  window: string
  description: string
  activities: string[]
}

export interface ScopeDeliverable {
  id: string
  /** Nome do entregável (ex.: "Health Check"). */
  title: string
  /** Uma frase: a pergunta que ele responde. */
  question: string
  /** O que é, em linguagem direta. */
  what: string
  /** Como é produzido. */
  how: string
  /** O que o cliente recebe, item a item. */
  contents: string[]
  /** Formato e uso. */
  format: string
  /** Como decidir com ele. */
  decision: string
}

export interface AssessmentScope {
  eyebrow: string
  title: string
  lead: string
  goals: ScopeGoal[]
  phases: ScopePhase[]
  deliverables: ScopeDeliverable[]
  /** O que precisamos do cliente. */
  clientRole: string[]
  /** O que o assessment não inclui. */
  outOfScope: string[]
}

// ─── Exemplo do entregável ────────────────────────────────────────────────────
export interface SampleScore {
  dimension: string
  /** 1 a 5. */
  score: number
  evidence: string
}

export interface SampleOpportunity {
  id: string
  title: string
  area: string
  kind: 'Automação' | 'IA' | 'Tecnologia' | 'Health check'
  impact: 'Alto' | 'Médio' | 'Baixo'
  effort: 'Alto' | 'Médio' | 'Baixo'
  /** Ex.: "6–8 h/semana". */
  gain: string
  today: string
  proposal: string
}

export interface SampleRoadmapStage {
  window: string
  title: string
  items: string[]
}

export interface AssessmentSample {
  eyebrow: string
  title: string
  lead: string
  /** Aviso fixo de que o exemplo é ilustrativo. */
  disclaimer: string
  /** Cenário fictício usado no exemplo. */
  scenario: string
  scorecard: {
    overall: string
    summary: string
    items: SampleScore[]
  }
  opportunities: SampleOpportunity[]
  /** Uma ficha completa de oportunidade, do problema ao critério de aceite. */
  spotlight: {
    id: string
    title: string
    problem: string
    flowBefore: string[]
    flowAfter: string[]
    result: { value: string; label: string }[]
    risks: string[]
    nextStep: string
  }
  roadmap: SampleRoadmapStage[]
}

// ─── Proposta comercial e aceite ──────────────────────────────────────────────
export interface AssessmentProposal {
  eyebrow: string
  title: string
  lead: string
  /** Valor em unidades da moeda (ex.: 25000). */
  amount: number
  currency: 'BRL' | 'USD' | 'EUR'
  /** Texto do preço, ex.: "preço fechado, por assessment". */
  priceNote: string
  includes: string[]
  terms: { label: string; value: string }[]
  /** Texto exibido junto à caixa de aceite. */
  acceptanceStatement: string
  /** Sobre o que acontece depois do aceite. */
  afterAcceptance: string[]
}

// ─── Workspace ──────────────────────────────────────────────────────────────
export interface AssessmentWorkspace {
  client: AssessmentClient
  features: AssessmentFeature[]
  /**
   * Senha de acesso à área. Gate client-side (mesmo padrão da proposta do
   * Orfeu): protege de acesso casual ao link, não é controle de acesso real.
   */
  password?: string
  home: AssessmentHome
  diagnostic?: AssessmentDiagnostic
  layer?: AssessmentLayerApplication
  documents?: AssessmentDocument[]
  scope?: AssessmentScope
  sample?: AssessmentSample
  proposal?: AssessmentProposal
}

// ─── Navegação derivada ─────────────────────────────────────────────────────
export interface AssessmentNavItem {
  label: string
  /** Caminho relativo à base do tenant (ex.: '/diagnostico'); '' = home. */
  href: string
  icon: LucideIcon
}
