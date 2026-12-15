import type { AssessmentHome } from '@/lib/assessment/types'

/**
 * Home do assessment da oooagency (Out of Office, Copenhague).
 * Fatos sobre a agência vêm do site público oooagency.com. O restante é o
 * plano do assessment.
 */
export const home: AssessmentHome = {
  problem:
    'A oooagency vive de relacionamento, curadoria e execução ao vivo. O assessment mostra onde tecnologia, IA e automação liberam tempo do time sem tirar o toque que sustenta a marca.',
  narrative: [
    'A Out of Office reúne mais de 15 anos em música, entretenimento e indústrias criativas, em quatro frentes: estratégia criativa, parcerias de marca, representação de artistas e experiências ao vivo. Cada frente trabalha com pessoas, prazos e muitos detalhes que raramente cabem em um único sistema.',
    'Este assessment tem três objetivos: identificar oportunidades de tecnologia, IA e automação dos processos; fazer um health check da operação; e entregar um roteiro claro para o início do trabalho, com o que fazer primeiro e o que deixar para depois.',
    'Nesta área você encontra o objetivo e cada entregável explicado, um exemplo preenchido do que vai receber, a leitura inicial a partir do que a agência mostra publicamente e a proposta com o aceite online.',
  ],
  stats: [
    { value: '4', label: 'Linhas de serviço', hint: 'estratégia, parcerias, artistas, ao vivo' },
    { value: '15+', label: 'Anos de mercado', hint: 'fonte: oooagency.com' },
    { value: '6', label: 'Entregáveis', hint: 'do health check ao roadmap' },
    { value: '4', label: 'Semanas', hint: 'do kickoff ao Executive Review' },
  ],
  journey: [
    { id: 'aceite', title: 'Proposta e aceite', description: 'Você revisa o escopo e aceita online. A PixelPulseLab é avisada na hora.', status: 'active' },
    { id: 'discovery', title: 'Discovery', description: 'Entrevistas com o time e mapeamento dos processos e das ferramentas.', status: 'upcoming' },
    { id: 'health', title: 'Health Check', description: 'Score da operação em cinco dimensões, com evidência.', status: 'upcoming' },
    { id: 'oportunidades', title: 'Oportunidades', description: 'Mapa priorizado de tecnologia, IA e automação, com fichas dos quick wins.', status: 'upcoming' },
    { id: 'review', title: 'Executive Review', description: 'Apresentação do roadmap de 30, 60 e 90 dias e decisão dos próximos passos.', status: 'upcoming' },
  ],
  deliverables: [
    { metric: 'Health Check', label: 'Adaptive Index™', description: 'Um score da operação em cinco dimensões, cada uma com a evidência que o sustenta.' },
    { metric: 'Mapa de Oportunidades', label: 'Tecnologia · IA · Automação', description: 'Lista priorizada por impacto, esforço e ganho de tempo, com as fichas dos primeiros quick wins.' },
    { metric: 'Roadmap 30-60-90', label: 'Início do trabalho', description: 'O que fazer primeiro, quem faz e o que cada etapa destrava na seguinte.' },
  ],
}
