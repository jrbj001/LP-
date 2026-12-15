import type { AssessmentWorkspace, AssessmentDocument } from '@/lib/assessment/types'
import { home } from './home'
import { diagnostic } from './diagnostic'
import { layer } from './layer'
import { scope } from './scope'
import { sample } from './sample'
import { proposal } from './proposal'

const documents: AssessmentDocument[] = [
  {
    name: 'Proposta e aceite',
    type: 'Página web · proposta comercial',
    size: 'R$ 25.000 · preço fechado',
    status: 'available',
    href: '/adaptive/oooagency/proposta',
    highlight: true,
  },
  {
    name: 'Objetivo e entregáveis',
    type: 'Página web · escopo',
    size: 'Seis entregáveis explicados um a um',
    status: 'available',
    href: '/adaptive/oooagency/entregaveis',
  },
  {
    name: 'Exemplo do entregável',
    type: 'Página web · exemplo ilustrativo',
    size: 'Health Check, oportunidades e roadmap',
    status: 'available',
    href: '/adaptive/oooagency/exemplo',
  },
  {
    name: 'Como funciona a Adaptive Layer™',
    type: 'Página web · metodologia',
    size: 'Guia visual · camada + agentes',
    status: 'available',
    href: '/adaptive/oooagency/como-funciona',
  },
  {
    name: 'Diagnóstico — leitura inicial',
    type: 'Página web · hipóteses',
    size: 'Baseado no que a agência mostra publicamente',
    status: 'available',
    href: '/adaptive/oooagency/diagnostico',
  },
  {
    name: 'Adaptive Layer™ — aplicação à oooagency',
    type: 'Página web · hipóteses de desenho',
    size: 'Sistemas, agentes, alertas e quick wins',
    status: 'available',
    href: '/adaptive/oooagency/adaptive-layer',
  },
  { name: 'Relatório final do assessment', type: 'PDF', size: 'liberação após o Executive Review', status: 'locked' },
]

export const oooagency: AssessmentWorkspace = {
  client: {
    id: 'oooagency',
    slug: 'oooagency',
    name: 'oooagency',
    sector: 'Agência criativa · música, marcas e experiências · Copenhague',
    accent: '#18181b',
    tagline: 'Tecnologia, IA e automação onde liberam tempo do time, sem perder o toque que sustenta a marca.',
  },
  features: ['home', 'entregaveis', 'exemplo', 'framework', 'diagnostico', 'adaptiveLayer', 'proposta', 'documentos'],
  // Senha de acesso à área do cliente. O gate é client-side: evita acesso casual ao link.
  password: 'ooo2026',
  home,
  diagnostic,
  layer,
  scope,
  sample,
  proposal,
  documents,
}
