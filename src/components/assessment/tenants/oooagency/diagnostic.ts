import type { AssessmentDiagnostic } from '@/lib/assessment/types'

/**
 * Leitura inicial da oooagency, feita só com o que a agência mostra
 * publicamente em oooagency.com. Os pontos fortes vêm do site. Tudo que fala
 * de processo, ferramenta ou dado interno é hipótese, e o Health Check confirma
 * ou descarta cada uma. Nenhuma nota de maturidade é atribuída aqui.
 */
export const diagnostic: AssessmentDiagnostic = {
  summary: {
    id: 'sumario',
    eyebrow: '00 — Leitura inicial',
    title: 'Uma agência de relacionamento e de execução ao vivo: o valor está nas pessoas, e o trabalho é rico em detalhes.',
    lead:
      'Esta é a nossa leitura antes do discovery, feita só com o que a oooagency mostra publicamente. Ela orienta as perguntas do assessment. Nada aqui é conclusão: cada hipótese é confirmada ou descartada com o time.',
    paragraphs: [
      'A Out of Office é liderada por Stefan Cristoper Petersen, tem mais de 15 anos em música, entretenimento e indústrias criativas e atua em quatro frentes: estratégia criativa, parcerias de marca, representação de artistas e experiências ao vivo.',
      'Esse tipo de trabalho depende de memória, contatos e timing. É onde tecnologia e IA mais ajudam quando assumem o trabalho repetitivo e deixam o julgamento e o relacionamento com as pessoas.',
    ],
  },
  sections: [
    {
      id: 'frentes',
      eyebrow: '01 — As quatro frentes',
      title: 'Cada frente tem um ritmo e um tipo de informação diferente.',
      lead: 'O assessment trata cada frente separadamente, porque o que é gargalo em uma não é em outra.',
      bullets: [
        'Estratégia criativa: briefings, referências, propostas e decisões que precisam ser reaproveitadas entre projetos.',
        'Parcerias de marca: um funil de conversas com marcas, artistas e festivais, com prazos e retornos a acompanhar.',
        'Representação de artistas: agenda, propostas, contratos e dados pessoais, com uma relação longa e individual com cada artista.',
        'Experiências ao vivo: produção com muitos fornecedores, prazos fixos e um relatório para a marca depois do evento.',
      ],
    },
    {
      id: 'field-office',
      eyebrow: '02 — Field Office',
      title: 'Um serviço feito de curadoria: o conhecimento do time é o produto.',
      lead:
        'O Field Office desenha a estadia de marcas e equipes criativas em Copenhague, em quatro formatos: o Brief, o Programme, a Week e o Tailored. Cada um se apoia no que o time sabe sobre lugares, pessoas e acessos.',
      bullets: [
        'Hipótese: esse conhecimento mora na cabeça de poucas pessoas e é refeito a cada pedido.',
        'Hipótese: uma base curada, com dono e data de validação, reduz o tempo de montagem e preserva a qualidade.',
        'Pergunta do discovery: como o time registra hoje o que aprende sobre cada lugar e cada contato?',
      ],
    },
    {
      id: 'ia',
      eyebrow: '03 — Onde a IA entra',
      title: 'IA para preparar, resumir e rascunhar. Gosto e decisão continuam com as pessoas.',
      lead: 'A regra do assessment: automatizar o que se repete e proteger o que dá identidade à agência.',
      bullets: [
        'Pesquisa e preparação de reuniões com marcas, artistas e festivais.',
        'Rascunhos de roteiros, propostas, relatórios pós-evento e textos de novidades.',
        'Consulta em linguagem natural ao histórico de projetos e de contatos.',
        'Fora do escopo da IA: seleção criativa, curadoria musical e relacionamento com artistas.',
      ],
    },
    {
      id: 'health',
      eyebrow: '04 — Health Check',
      title: 'O que será medido antes de qualquer automação.',
      lead: 'Automatizar um processo desorganizado só acelera a desorganização. O health check mede a base primeiro.',
      bullets: [
        'Processos: existe um padrão mínimo de briefing, de execução e de fechamento entre projetos?',
        'Ferramentas e integração: o dado de um cliente ou de um artista vive em um lugar ou em vários?',
        'Dados e indicadores: o time vê pipeline, receita e horas por frente sem montar planilha?',
        'Segurança e privacidade: como circulam os dados pessoais de artistas, parceiros e convidados, no contexto do GDPR?',
        'Uso de IA e cultura: o time já usa IA? Existe regra comum e troca do que funciona?',
      ],
    },
  ],
  benchmarks: [],
  diagnosisTitle: 'O que já é forte e onde olhar primeiro.',
  matureAssets: [
    { title: 'Reputação e relacionamentos', detail: 'Mais de 15 anos em música, entretenimento e indústrias criativas, com relações longas com artistas, marcas e festivais.' },
    { title: 'Portfólio de parcerias', detail: 'Trabalhos publicados com Warner Music, Live Nation, Distortion Festival, Brooklyn Brewery, Flatlist Eyewear, Magasin du Nord e outros.' },
    { title: 'Quatro frentes que se alimentam', detail: 'Estratégia, parcerias, artistas e eventos compartilham contatos e referências, o que cria um ativo de conhecimento acumulado.' },
    { title: 'Serviço de curadoria já estruturado', detail: 'O Field Office tem formatos definidos (Brief, Programme, Week e Tailored), o que facilita padronizar e apoiar com tecnologia.' },
  ],
  gaps: [
    { title: 'Hipótese · Conhecimento concentrado nas pessoas', detail: 'Contatos, lugares e aprendizados de projeto tendem a morar na memória de quem os viveu. A confirmar nas entrevistas.' },
    { title: 'Hipótese · Funil de parcerias sem visão única', detail: 'Conversas com marcas e festivais em e-mail e mensagens dificultam enxergar o pipeline e os prazos. A confirmar.' },
    { title: 'Hipótese · Relatórios e propostas feitos do zero', detail: 'Material pós-evento e propostas costumam ser montados à mão, com pouco reaproveitamento. A confirmar.' },
    { title: 'Hipótese · Dados pessoais em ferramentas soltas', detail: 'Dados de artistas, convidados e parceiros podem circular em planilhas e mensagens. O health check mede o risco.' },
  ],
  maturity: [],
  recommendations: [
    { rank: 1, title: 'Começar pelo discovery das quatro frentes', detail: 'Entrevistar quem opera cada frente e confirmar ou descartar cada hipótese desta página.' },
    { rank: 2, title: 'Medir antes de automatizar', detail: 'O health check define o ponto de partida e quais riscos tratar antes de qualquer automação.' },
    { rank: 3, title: 'Escolher um quick win de curadoria e um de gestão', detail: 'Um ganho visível para quem executa e outro para quem decide, para provar valor rápido nas duas pontas.' },
    { rank: 4, title: 'Proteger o que dá identidade à agência', detail: 'Definir desde o início o que a IA não faz: curadoria, escolha criativa e relacionamento.' },
  ],
  sources: [
    'oooagency.com — página inicial e Services',
    'oooagency.com — Profile',
    'oooagency.com — Field Office',
    'oooagency.com — News',
  ],
}
