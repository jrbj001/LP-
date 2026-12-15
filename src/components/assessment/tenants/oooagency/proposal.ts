import type { AssessmentProposal } from '@/lib/assessment/types'

/** Proposta comercial do assessment da oooagency. Preço fechado: R$ 25.000. */
export const proposal: AssessmentProposal = {
  eyebrow: 'Proposta comercial',
  title: 'Assessment Adaptive Enterprise™ · oooagency',
  lead:
    'Um assessment de quatro semanas, com preço fechado, que identifica oportunidades de tecnologia, IA e automação, faz o health check da operação e entrega o roadmap para o início do trabalho.',
  amount: 25000,
  currency: 'BRL',
  priceNote: 'Preço fechado, em reais. Não é banco de horas.',
  includes: [
    'Discovery com o time: kickoff e entrevistas por linha de serviço.',
    'E1 · Health Check da operação (Adaptive Index™).',
    'E2 · Mapa de processos e ferramentas.',
    'E3 · Mapa de Oportunidades de tecnologia, IA e automação.',
    'E4 · Fichas dos quick wins prioritários.',
    'E5 · Roadmap 30-60-90 (Adaptive Roadmap™).',
    'E6 · Executive Review de 60 minutos, com gravação e relatório final.',
  ],
  terms: [
    { label: 'Prazo', value: 'Quatro semanas, contadas a partir do kickoff. O kickoff é marcado em até cinco dias úteis depois do aceite.' },
    { label: 'Pagamento', value: '50% no aceite e 50% na entrega do Executive Review. Valores em reais.' },
    { label: 'Contrapartida', value: 'Um ponto focal, de quatro a seis entrevistas, a lista de ferramentas e dois ou três projetos de referência.' },
    { label: 'Confidencialidade', value: 'NDA e autorização de tratamento de dados assinados antes do discovery. Os dados ficam em contas da agência.' },
    { label: 'Propriedade', value: 'Todos os materiais do assessment pertencem à oooagency.' },
    { label: 'Mudança de escopo', value: 'O que estiver fora dos seis entregáveis é uma nova cotação. Não há banco de horas para absorver mudança.' },
    { label: 'Continuidade', value: 'Aceitar o assessment não compromete a execução. A decisão seguinte é da oooagency, depois do Executive Review.' },
  ],
  acceptanceStatement:
    'Li o escopo, os entregáveis e as condições desta proposta e aceito a contratação do assessment pelo valor de R$ 25.000, nos termos acima.',
  afterAcceptance: [
    'A PixelPulseLab recebe um aviso imediato com os dados do aceite.',
    'Entramos em contato para marcar o kickoff e enviar o NDA e a autorização de dados.',
    'O discovery começa assim que o NDA estiver assinado.',
  ],
}
