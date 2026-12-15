import type { AssessmentSample } from '@/lib/assessment/types'

/**
 * Exemplo ilustrativo do entregável. Os números e os fatos são fictícios: o
 * objetivo é mostrar a forma e o nível de detalhe do que será entregue. Os
 * dados reais da oooagency só existem depois do discovery.
 */
export const sample: AssessmentSample = {
  eyebrow: 'Exemplo do entregável',
  title: 'Assim será o resultado do assessment.',
  lead:
    'Abaixo está um exemplo preenchido das três peças centrais: o Health Check, o Mapa de Oportunidades e o Roadmap. Use-o para entender a forma, o nível de detalhe e como cada peça ajuda a decidir.',
  disclaimer:
    'Exemplo ilustrativo, com dados fictícios. Nada aqui descreve a operação da oooagency. O entregável real usa o que for visto no discovery, com evidência de cada ponto.',
  scenario:
    'Cenário do exemplo: uma agência boutique de cultura e marcas, com quatro frentes (estratégia criativa, parcerias de marca, representação de artistas e experiências ao vivo), um time de cerca de dez pessoas e projetos tocados por e-mail, mensagens e planilhas.',
  scorecard: {
    overall: '2,6 / 5',
    summary:
      'Operação sólida no que depende de relacionamento e de gosto. A fragilidade está no que depende de informação organizada: o conhecimento mora nas pessoas e se perde entre um projeto e o seguinte.',
    items: [
      { dimension: 'Processos', score: 3, evidence: 'Cada frente tem um jeito de trabalhar e ele funciona. Falta um padrão mínimo de briefing e de fechamento entre projetos.' },
      { dimension: 'Ferramentas e integração', score: 2, evidence: 'Sete ferramentas em uso, nenhuma conversa com outra. O dado de um cliente aparece em quatro lugares.' },
      { dimension: 'Dados e indicadores', score: 2, evidence: 'Não há um número único de pipeline, receita por frente ou horas por projeto. O fechamento do mês depende de uma planilha manual.' },
      { dimension: 'Segurança e privacidade', score: 3, evidence: 'Acesso por pessoa nas ferramentas principais. Dados pessoais de artistas e convidados circulam em planilhas compartilhadas.' },
      { dimension: 'Uso de IA e cultura', score: 3, evidence: 'O time já usa assistentes de IA por conta própria, sem regra comum e sem compartilhar o que funciona.' },
    ],
  },
  opportunities: [
    {
      id: 'OP-01',
      title: 'Rascunho automático de programa a partir do brief',
      area: 'Experiências e visitas',
      kind: 'IA',
      impact: 'Alto',
      effort: 'Médio',
      gain: '8 a 10 h por semana',
      today: 'Cada brief vira um roteiro montado do zero, consultando a memória de quem conhece a cidade.',
      proposal: 'Uma base curada de lugares e contatos alimenta um assistente que monta o primeiro rascunho. A pessoa revisa e ajusta.',
    },
    {
      id: 'OP-02',
      title: 'Pipeline único de parcerias com lembretes',
      area: 'Parcerias de marca',
      kind: 'Tecnologia',
      impact: 'Alto',
      effort: 'Baixo',
      gain: '4 a 6 h por semana',
      today: 'Conversas com marcas em e-mails e planilhas. Retornos se perdem entre uma reunião e outra.',
      proposal: 'Um funil simples, com etapa, dono e próxima ação, ligado ao e-mail. Alerta quando uma conversa passa do prazo.',
    },
    {
      id: 'OP-03',
      title: 'Relatório pós-evento gerado a partir do material do projeto',
      area: 'Eventos e ativações',
      kind: 'Automação',
      impact: 'Médio',
      effort: 'Baixo',
      gain: '3 a 5 h por evento',
      today: 'O relatório para a marca é montado à mão, juntando fotos, números e mensagens soltas.',
      proposal: 'Um modelo único que puxa números, fotos e depoimentos de uma pasta padrão. A equipe revisa o texto final.',
    },
    {
      id: 'OP-04',
      title: 'Pesquisa de marcas e de contexto antes de cada reunião',
      area: 'Parcerias de marca',
      kind: 'IA',
      impact: 'Médio',
      effort: 'Baixo',
      gain: '2 a 3 h por semana',
      today: 'A preparação depende de quem lembra do histórico e de buscas feitas na hora.',
      proposal: 'Um resumo de uma página por marca, com histórico interno e notícias recentes, pronto antes da reunião.',
    },
    {
      id: 'OP-05',
      title: 'Painel de receita e horas por frente de serviço',
      area: 'Gestão',
      kind: 'Tecnologia',
      impact: 'Médio',
      effort: 'Médio',
      gain: 'Decisão mais rápida, sem fechamento manual',
      today: 'O número do mês sai de uma planilha montada manualmente, com atraso.',
      proposal: 'Uma fonte única para faturamento e horas, com um painel que o sócio abre sem pedir a ninguém.',
    },
    {
      id: 'OP-06',
      title: 'Regra de uso de IA e tratamento de dados pessoais',
      area: 'Health check',
      kind: 'Health check',
      impact: 'Alto',
      effort: 'Baixo',
      gain: 'Reduz risco antes de escalar a automação',
      today: 'Dados de artistas e convidados em planilhas compartilhadas, e cada pessoa usa IA do seu jeito.',
      proposal: 'Um guia curto de uso de IA e de dados pessoais, e a migração desses dados para um lugar com controle de acesso.',
    },
  ],
  spotlight: {
    id: 'OP-01',
    title: 'Rascunho automático de programa a partir do brief',
    problem:
      'Todo brief de visita pede um roteiro sob medida: restaurantes, reservas, o que está acontecendo e quem conhecer. Hoje isso depende de poucas pessoas, leva horas e a qualidade varia com a agenda de quem monta.',
    flowBefore: [
      'O cliente conta quem é e por que vem à cidade.',
      'Alguém lê o brief e lembra de lugares e de contatos.',
      'Busca disponibilidade e horários, um a um, por mensagem e por telefone.',
      'Monta o roteiro em um documento e revisa.',
      'Envia ao cliente e ajusta conforme o retorno.',
    ],
    flowAfter: [
      'O cliente conta quem é e por que vem à cidade.',
      'O assistente lê o brief e consulta a base curada de lugares, contatos e restrições.',
      'Gera um rascunho do roteiro, com opções por horário e justificativa de cada escolha.',
      'A pessoa revisa, troca o que não convence e confirma as reservas.',
      'Envia ao cliente. As escolhas aprovadas voltam à base e a melhoram.',
    ],
    result: [
      { value: '4 h → 45 min', label: 'Tempo para o primeiro rascunho' },
      { value: '100%', label: 'Dos roteiros revisados por uma pessoa' },
      { value: '1 base', label: 'Em vez de memória espalhada entre o time' },
    ],
    risks: [
      'Recomendação desatualizada: cada lugar da base tem data de última validação e dono.',
      'Tom genérico: o rascunho é só ponto de partida e a revisão humana é obrigatória.',
      'Dados do cliente: o brief não alimenta modelos públicos e fica numa conta da agência.',
    ],
    nextStep:
      'Aprovar a ficha, indicar quem cuida da base de lugares e começar por 30 lugares e uma linha de visita, para medir antes de ampliar.',
  },
  roadmap: [
    {
      window: 'Primeiros 30 dias',
      title: 'Organizar e provar',
      items: [
        'Escolher o sistema de pipeline de parcerias e migrar as conversas em andamento. (OP-02)',
        'Definir a regra de uso de IA e de dados pessoais. (OP-06)',
        'Criar a base curada com os 30 primeiros lugares. (OP-01)',
      ],
    },
    {
      window: '31 a 60 dias',
      title: 'Automatizar o que se repete',
      items: [
        'Ativar o rascunho automático de programa com revisão humana. (OP-01)',
        'Padronizar o relatório pós-evento. (OP-03)',
        'Colocar o resumo pré-reunião para as marcas ativas. (OP-04)',
      ],
    },
    {
      window: '61 a 90 dias',
      title: 'Dar visibilidade e escalar',
      items: [
        'Conectar faturamento e horas em uma fonte única e abrir o painel por frente. (OP-05)',
        'Ampliar a base e o assistente para as demais linhas de visita. (OP-01)',
        'Revisar os resultados e decidir o segundo ciclo.',
      ],
    },
  ],
}
