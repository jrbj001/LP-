import type { AssessmentLayerApplication } from '@/lib/assessment/types'

/**
 * Aplicação da Adaptive Layer™ à oooagency. Os sistemas são categorias por
 * frente de serviço, não os produtos que a agência usa de fato: isso só se
 * sabe no discovery. Agentes, alertas e quick wins são hipóteses de desenho.
 */
export const layer: AssessmentLayerApplication = {
  eyebrow: 'Exclusivo · oooagency · hipóteses de desenho',
  title: 'A Adaptive Layer™ sobre as quatro frentes da oooagency.',
  lead:
    'A Adaptive Layer™ não substitui o que a oooagency já usa. Ela conecta contatos, projetos, contratos e finanças em uma verdade única, para que o time encontre o que precisa sem procurar. Os sistemas abaixo são categorias, e o discovery confirma quais ferramentas existem de fato.',
  connects: ['E-mail e agenda', 'CRM de parcerias', 'Gestão de projetos', 'Contratos e artistas', 'Financeiro'],
  unlocks: [
    'Um histórico único de cada marca, artista e contato',
    'Pipeline de parcerias com prazo e próxima ação',
    'Relatórios e propostas montados a partir do que já existe',
    'Consulta em linguagem natural ao histórico da agência',
  ],
  systems: [
    {
      id: 'comunicacao', name: 'E-mail, agenda e mensagens (a confirmar)', owner: 'Todo o time',
      role: 'Onde nascem as conversas com marcas, artistas e fornecedores',
      today: 'A confirmar no discovery.',
      pain: 'Hipótese: o histórico de uma relação fica espalhado entre caixas de entrada e conversas.',
      layerRole: 'Registra as conversas relevantes na linha do tempo de cada marca ou artista, sem mudar a ferramenta.',
    },
    {
      id: 'parcerias', name: 'Controle de parcerias (a confirmar)', owner: 'Parcerias de marca',
      role: 'Funil de marcas, festivais e propostas',
      today: 'A confirmar no discovery.',
      pain: 'Hipótese: falta uma visão única de etapa, dono e próxima ação.',
      layerRole: 'Mantém o funil como fonte única e alerta quando uma conversa passa do prazo.',
    },
    {
      id: 'projetos', name: 'Gestão de projetos e eventos (a confirmar)', owner: 'Estratégia e eventos',
      role: 'Briefings, fornecedores, orçamento e run of show',
      today: 'A confirmar no discovery.',
      pain: 'Hipótese: cada projeto começa de um documento diferente, com pouco reaproveitamento.',
      layerRole: 'Fornece modelos e material de projetos anteriores para briefings e relatórios pós-evento.',
    },
    {
      id: 'artistas', name: 'Roster, contratos e agenda de artistas (a confirmar)', owner: 'Representação de artistas',
      role: 'Dados, propostas, contratos e disponibilidade de cada artista',
      today: 'A confirmar no discovery.',
      pain: 'Hipótese: dados pessoais e contratuais em planilhas e pastas compartilhadas.',
      layerRole: 'Centraliza o acesso, com permissão por pessoa e registro de quem consultou o quê.',
    },
    {
      id: 'financeiro', name: 'Financeiro e faturamento (a confirmar)', owner: 'Gestão',
      role: 'Faturas, custos de projeto e receita por frente',
      today: 'A confirmar no discovery.',
      pain: 'Hipótese: o fechamento mensal depende de montagem manual.',
      layerRole: 'Publica receita e custo por projeto, para um painel sem planilha intermediária.',
    },
  ],
  capabilities: [
    { id: 'integration', title: 'Integração & eventos', detail: 'Conectores registram os eventos de cada ferramenta em uma linha do tempo por marca, artista e projeto.' },
    { id: 'data', title: 'Memória da agência', detail: 'Um modelo comum para contato, marca, artista, projeto e lugar. O que o time aprende deixa de se perder.' },
    { id: 'apis', title: 'APIs & automação', detail: 'Cada quick win usa a mesma base e a amplia, em vez de criar mais uma ferramenta isolada.' },
    { id: 'security', title: 'Segurança & privacidade', detail: 'Acesso por pessoa, registro de consulta e tratamento de dados pessoais de acordo com o GDPR, antes de qualquer IA.' },
  ],
  agents: [
    { id: 'parcerias', name: 'Agente de Parcerias', icon: 'commercial', role: 'Prepara cada reunião com um resumo da marca e acompanha prazos e retornos.', example: '"Quais conversas com marcas estão paradas há mais de duas semanas?" (exemplo ilustrativo)', owner: 'Parcerias de marca' },
    { id: 'field', name: 'Agente do Field Office', icon: 'logistics', role: 'Monta o primeiro rascunho de roteiro a partir do brief, usando a base curada.', example: '"Rascunhe um programa de dois dias para uma equipe de moda em visita à Fashion Week." (exemplo ilustrativo)', owner: 'Field Office' },
    { id: 'eventos', name: 'Agente de Eventos', icon: 'channel', role: 'Reúne números, fotos e depoimentos do projeto e monta o relatório pós-evento.', example: '"Gere o relatório do último lançamento a partir da pasta do projeto." (exemplo ilustrativo)', owner: 'Experiências ao vivo' },
    { id: 'gestao', name: 'Copiloto de Gestão', icon: 'orchestrator', role: 'Responde perguntas sobre receita, horas e pipeline com os dados da camada.', example: '"Qual frente trouxe mais receita neste trimestre?" (exemplo ilustrativo)', owner: 'Liderança' },
  ],
  alerts: [
    { id: 'comercial', label: 'Parcerias', tone: 'comercial', items: ['Conversa com marca parada além do prazo', 'Proposta sem retorno', 'A definir no discovery'] },
    { id: 'operacional', label: 'Projetos e eventos', tone: 'operacional', items: ['Fornecedor sem confirmação perto do evento', 'Entrega do relatório pós-evento em atraso', 'A definir no discovery'] },
    { id: 'marketing', label: 'Marca e conteúdo', tone: 'marketing', items: ['Novidade de projeto sem publicação', 'A definir no discovery'] },
  ],
  alertChannel: 'Canal a definir (por exemplo, e-mail ou mensagem no canal do time)',
  quickWins: [
    { id: 'QW-01', stage: 'Funil de parcerias', opportunity: 'Um pipeline único de marcas e festivais, com dono, etapa e próxima ação.', enabledBy: 'registro das conversas na camada', owner: 'Parcerias de marca' },
    { id: 'QW-02', stage: 'Relatório pós-evento', opportunity: 'Modelo único que reúne números, fotos e depoimentos do projeto.', enabledBy: 'pasta padrão de projeto', owner: 'Experiências ao vivo' },
    { id: 'QW-03', stage: 'Base curada do Field Office', opportunity: 'Lugares e contatos com dono e data de validação, consultáveis por todo o time.', enabledBy: 'modelo comum de lugar e contato', owner: 'Field Office' },
    { id: 'QW-04', stage: 'Command Center (LLM)', opportunity: 'LLM sobre a Adaptive Layer™: consultar a memória da agência em linguagem natural.', enabledBy: 'habilitado por toda a camada organizada', owner: 'Liderança', llm: true },
  ],
}
