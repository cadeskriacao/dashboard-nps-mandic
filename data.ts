import { DashboardSectionData, ViewType } from './types';

export const DASHBOARD_DATA: Record<ViewType, DashboardSectionData> = {
  [ViewType.GLOBAL]: {
    id: 'global',
    title: 'Visão Global - SLMandic',
    kpis: [
      { label: 'NPS Global', value: 58, change: '+6 pts vs 24.2', trend: 'up' },
      { label: 'Respondentes', value: '3.393', subtext: 'Alunos' },
      { label: 'Adesão', value: '36%', subtext: 'Taxa de Resposta' },
      { label: 'Unidades', value: 12, subtext: 'Envolvidas' },
    ],
    npsHistory: [
      { name: '22.2', value: 38 },
      { name: '23.1', value: 35 },
      { name: '23.2', value: 35 },
      { name: '24.1', value: 48 },
      { name: '24.2', value: 52 },
      { name: '25.1', value: 58 },
      { name: '25.2', value: 58, target: 57 },
    ],
    comparativeNPS: [
      { name: 'Grad. Odontologia', value: 86, fill: '#22c55e', zone: 'Excelência' },
      { name: 'Pós-Odontologia', value: 62, fill: '#15803d', zone: 'Qualidade' },
      { name: 'Pós-Medicina', value: 59, fill: '#15803d', zone: 'Qualidade' },
      { name: 'Grad. Medicina', value: 42, fill: '#fbbf24', zone: 'Aperfeiçoamento' },
    ],
    distribution: [
      { period: '24.1', promoters: 65, neutrals: 18, detractors: 17 },
      { period: '24.2', promoters: 67, neutrals: 18, detractors: 15 },
      { period: '25.1', promoters: 71, neutrals: 16, detractors: 13 },
      { period: '25.2', promoters: 69, neutrals: 20, detractors: 11 },
    ],
    positives: [],
    negatives: [],
    highlights: [
      "Evolução de +20 pontos desde a primeira medição.",
      "Base sólida de promotores (69%).",
      "Redução consistente de detratores (de 17% para 11%).",
      "Manutenção do NPS em 58, superando a meta de 57."
    ],
    actionPlans: [] // Removed as requested
  },
  [ViewType.GRAD_ODONTO]: {
    id: 'grad_odonto',
    title: 'Graduação Odontologia',
    kpis: [
      { label: 'NPS', value: 86, change: '-1 pt vs 25.1', trend: 'neutral' },
      { label: 'Respondentes', value: 144, subtext: 'Campinas' },
      { label: 'Adesão', value: '88%', subtext: 'Altíssima Adesão' },
      { label: 'Zona', value: 'Excelência', subtext: 'NPS > 75' },
    ],
    npsHistory: [
      { name: '22.2', value: 42 },
      { name: '23.1', value: 36 },
      { name: '23.2', value: 47 },
      { name: '24.1', value: 82 },
      { name: '24.2', value: 87 },
      { name: '25.1', value: 87 },
      { name: '25.2', value: 86, target: 87 },
    ],
    npsByPeriod: [
      { name: '1º Per', '2025.1': 78, '2025.2': 93, current: 93 },
      { name: '2º Per', '2025.1': 79, '2025.2': 95, current: 95 },
      { name: '3º Per', '2025.1': 96, '2025.2': 76, current: 76 },
      { name: '4º Per', '2025.1': 96, '2025.2': 71, current: 71 }, // Drop
      { name: '5º Per', '2025.1': 39, '2025.2': 100, current: 100 },
      { name: '6º Per', '2025.1': 75, '2025.2': 100, current: 100 },
      { name: '7º Per', '2025.1': 91, '2025.2': 79, current: 79 },
      { name: '8º Per', '2025.1': 97, '2025.2': 83, current: 83 },
    ],
    distribution: [
      { period: '24.1', promoters: 86, neutrals: 10, detractors: 4 },
      { period: '24.2', promoters: 88, neutrals: 11, detractors: 1 },
      { period: '25.1', promoters: 90, neutrals: 7, detractors: 3 },
      { period: '25.2', promoters: 87, neutrals: 12, detractors: 1 },
    ],
    positives: [
      { rank: 1, title: 'Qualidade do Corpo Docente', description: 'Professores excelentes, estrutura ótima com diversas clínicas e laboratórios.' },
      { rank: 2, title: 'Estrutura e Recursos', description: 'Empréstimo do iPad e instrumentais é um diferencial muito forte.' },
      { rank: 3, title: 'Acolhimento e Suporte', description: 'Faculdade oferece ótima estrutura e apoio aos alunos em todos os setores.' },
    ],
    negatives: [
      { rank: 1, title: 'Serviços de Terceiros', description: 'Estacionamento e Romana (alimentação) com atendimento criticado.' },
      { rank: 2, title: 'Infraestrutura Específica', description: 'Projetor da sala A2, bebedouro lento, expurgo lotado.' },
    ],
    highlights: [
      "Mantém desempenho de excelência (NPS 86).",
      "O 4º período é ponto de atenção com queda de 25 pontos.",
      "Destaque para recuperação nos 2º e 6º períodos."
    ],
    actionPlans: [
      { id: 'go1', issue: 'Queda NPS 4º Período (-25pts)', action: 'Realizar Focus Group imediato com turma do 4º Período para identificar ofensores específicos', priority: 'MUST', owner: 'Coordenação' },
      { id: 'go2', issue: 'Infraestrutura (Sala A2/Bebedouro)', action: 'Reparo imediato do projetor e manutenção dos filtros/motor do bebedouro', priority: 'SHOULD', owner: 'Manutenção' },
      { id: 'go3', issue: 'Serviços Terceirizados (Romana)', action: 'Revisão de contrato e treinamento de atendimento da equipe terceirizada', priority: 'COULD', owner: 'Administrativo' }
    ]
  },
  [ViewType.GRAD_MEDICINA]: {
    id: 'grad_medicina',
    title: 'Graduação Medicina',
    kpis: [
      { label: 'NPS', value: 42, change: '-15 pts vs 25.1', trend: 'down' },
      { label: 'Respondentes', value: 878, subtext: 'Total 4 Unidades' },
      { label: 'Adesão', value: '31%', subtext: 'Baixa Adesão' },
      { label: 'Zona', value: 'Aperfeiçoamento', subtext: 'NPS 0-50' },
    ],
    npsHistory: [
      { name: '22.2', value: 60 },
      { name: '23.1', value: 23 },
      { name: '23.2', value: 30 },
      { name: '24.1', value: 42 },
      { name: '24.2', value: 43 },
      { name: '25.1', value: 57 },
      { name: '25.2', value: 42, target: 50 },
    ],
    npsByPeriod: [
      { name: '1º Per', '2025.1': 95, '2025.2': 81, current: 81 },
      { name: '2º Per', '2025.1': 78, '2025.2': 63, current: 63 },
      { name: '3º Per', '2025.1': 45, '2025.2': 29, current: 29 },
      { name: '4º Per', '2025.1': 55, '2025.2': 40, current: 40 },
      { name: '5º Per', '2025.1': 64, '2025.2': 49, current: 49 },
      { name: '6º Per', '2025.1': 57, '2025.2': 42, current: 42 },
      { name: '7º Per', '2025.1': 25, '2025.2': 10, current: 10 },
      { name: '8º Per', '2025.1': 48, '2025.2': 23, current: 23 },
      { name: 'Internato', '2025.1': 45, '2025.2': 13, current: 13 },
    ],
    distribution: [
      { period: '24.1', promoters: 60, neutrals: 22, detractors: 18 },
      { period: '24.2', promoters: 60, neutrals: 23, detractors: 17 },
      { period: '25.1', promoters: 70, neutrals: 17, detractors: 13 },
      { period: '25.2', promoters: 59, neutrals: 24, detractors: 17 },
    ],
    positives: [
      { rank: 1, title: 'Qualidade Docente', description: 'Professores capacitados e comprometidos (Campinas/Araras).' },
      { rank: 2, title: 'Estrutura (FMS)', description: 'Estacionamento pavimentado, refeitório novo.' },
      { rank: 3, title: 'Oportunidades (Campinas)', description: 'Ligas acadêmicas, projetos de extensão e monitorias.' },
    ],
    negatives: [
      { rank: 1, title: 'Internato e Campos de Estágio', description: 'Desorganização e falta de "hands-on" (Campinas: +30p impacto).' },
      { rank: 2, title: 'Saúde Mental (Araras)', description: 'Relatos de ansiedade e falta de suporte (+8.5p impacto).' },
      { rank: 3, title: 'Limpeza e Pragas (Limeira)', description: 'Pombos no campus e sujeira constante (+4.2p impacto).' },
    ],
    highlights: [
      "Queda acentuada retornando aos níveis de 24.1.",
      "Internato e 7º Período são pontos críticos (NPS 13 e 10).",
      "Limeira é o destaque positivo (NPS 54)."
    ],
    actionPlans: [
      { id: 'gm1', issue: 'Internato (NPS 13) e 7º Período (NPS 10)', action: 'Reestruturação completa da grade e organização dos estágios práticos', priority: 'MUST', owner: 'Coordenação de Curso' },
      { id: 'gm2', issue: 'Saúde Mental (Araras)', action: 'Implementação de Programa de Apoio Psicológico (NAP) ativo', priority: 'MUST', owner: 'Diretoria Acadêmica' },
      { id: 'gm3', issue: 'Higiene e Pragas (Limeira)', action: 'Contratação urgente de controle de pragas (pombos)', priority: 'SHOULD', owner: 'Facilities' }
    ]
  },
  [ViewType.POS_ODONTO]: {
    id: 'pos_odonto',
    title: 'Pós-Graduação Odontologia',
    kpis: [
      { label: 'NPS', value: 62, change: '+4 pts vs 25.1', trend: 'up' },
      { label: 'Respondentes', value: '2.243', subtext: '10 Unidades' },
      { label: 'Adesão', value: '37%', subtext: 'Média' },
      { label: 'Recorde', value: 'Histórico', subtext: 'Maior NPS já registrado' },
    ],
    npsHistory: [
      { name: '24.1', value: 49 },
      { name: '24.2', value: 54 },
      { name: '25.1', value: 58 },
      { name: '25.2', value: 62, target: 58 },
    ],
    npsByPeriod: [
      { name: 'Aperfeiçoam.', '2025.1': 65, '2025.2': 69, current: 69 },
      { name: 'Atualização', '2025.1': 40, '2025.2': 36, current: 36 },
      { name: 'Capacitação', '2025.1': 85, '2025.2': 89, current: 89 },
      { name: 'Doutorado', '2025.1': 90, '2025.2': 93, current: 93 },
      { name: 'Especialização', '2025.1': 48, '2025.2': 52, current: 52 },
      { name: 'Habilitação', '2025.1': 95, '2025.2': 100, current: 100 },
      { name: 'Mestrado', '2025.1': 80, '2025.2': 84, current: 84 },
    ],
    distribution: [
      { period: '24.1', promoters: 65, neutrals: 19, detractors: 16 },
      { period: '24.2', promoters: 68, neutrals: 17, detractors: 15 },
      { period: '25.1', promoters: 71, neutrals: 16, detractors: 13 },
      { period: '25.2', promoters: 72, neutrals: 18, detractors: 10 },
    ],
    positives: [
      { rank: 1, title: 'Qualidade Docente', description: 'Professores referência na área, didática impecável.' },
      { rank: 2, title: 'Estrutura Física', description: 'Clínicas equipadas e salas modernas.' },
    ],
    negatives: [
      { rank: 1, title: 'Infraestrutura (SP)', description: 'Cadeiras com problema, falta de divisórias (+10p impacto).' },
      { rank: 2, title: 'Esterilização (Fortaleza)', description: 'Sala CME pequena e regras de prazo inadequadas.' },
      { rank: 3, title: 'Comunicação (Curitiba)', description: 'Desorganização e falhas na comunicação da coordenação.' },
    ],
    highlights: [
      "NPS 62: Recorde histórico, 4 pontos acima da meta.",
      "Mestrado e Doutorado puxam a nota para cima (NPS > 80).",
      "Curso de Especialização (52) é o maior ofensor por volume."
    ],
    actionPlans: [
      { id: 'po1', issue: 'Especialização (NPS 52)', action: 'Auditoria pedagógica e estrutural nos cursos de especialização (maior volume)', priority: 'MUST', owner: 'Diretoria Pós' },
      { id: 'po2', issue: 'Infraestrutura Clínica (SP)', action: 'Plano de reforma e manutenção das cadeiras e divisórias', priority: 'MUST', owner: 'Infraestrutura' },
      { id: 'po3', issue: 'CME (Fortaleza)', action: 'Revisão dos fluxos de esterilização e adequação do espaço físico', priority: 'SHOULD', owner: 'Diretoria Clínica' }
    ]
  },
  [ViewType.POS_MEDICINA]: {
    id: 'pos_medicina',
    title: 'Pós-Graduação Medicina',
    kpis: [
      { label: 'NPS', value: 59, change: '-12 pts vs 24.1', trend: 'down' },
      { label: 'Respondentes', value: 128, subtext: '3 Unidades' },
      { label: 'Adesão', value: '35%', subtext: 'Média' },
      { label: 'Queda', value: '-12p', subtext: 'Ano contra Ano' },
    ],
    npsHistory: [
      { name: '24.1', value: 85 },
      { name: '24.2', value: 71 },
      { name: '25.1', value: 49 },
      { name: '25.2', value: 59, target: 58 },
    ],
    npsByPeriod: [
      { name: 'Atualização', '2025.1': 42, '2025.2': 50, current: 50 },
      { name: 'Aperfeiçoam.', '2025.1': 60, '2025.2': 70, current: 70 },
      { name: 'Especialização', '2025.1': 40, '2025.2': 50, current: 50 },
      { name: 'Mestrado Prof', '2025.1': 52, '2025.2': 60, current: 60 },
    ],
    distribution: [
      { period: '24.1', promoters: 91, neutrals: 3, detractors: 6 },
      { period: '24.2', promoters: 78, neutrals: 16, detractors: 6 },
      { period: '25.1', promoters: 63, neutrals: 23, detractors: 14 },
      { period: '25.2', promoters: 65, neutrals: 29, detractors: 6 },
    ],
    positives: [
      { rank: 1, title: 'Corpo Docente (SP)', description: 'Professores expoentes e renomados.' },
      { rank: 2, title: 'Infraestrutura (Brasília)', description: 'Ótima estrutura e didática.' },
    ],
    negatives: [
      { rank: 1, title: 'Falta de Pacientes (SP)', description: 'Poucos pacientes para prática (+16p impacto).' },
      { rank: 2, title: 'Triagem Inadequada', description: 'Pacientes não condizentes com a aula teórica.' },
      { rank: 3, title: 'Pediatria (Ofensor)', description: 'Problemas com espaço de prática no Hospital.' },
    ],
    highlights: [
      "Queda de 12 pontos ano contra ano.",
      "Pediatria é o principal ofensor devido a espaços de prática.",
      "Psiquiatria apresentou avanço (+28 pts)."
    ],
    actionPlans: [
      { id: 'pm1', issue: 'Captação de Pacientes (SP)', action: 'Intensificar campanhas de marketing para triagem de pacientes', priority: 'MUST', owner: 'Comercial/Clínica' },
      { id: 'pm2', issue: 'Pediatria (Espaços de Prática)', action: 'Renegociação de convênios com hospitais parceiros', priority: 'MUST', owner: 'Diretoria Médica' },
      { id: 'pm3', issue: 'Falta de Insumos (Brasília)', action: 'Revisão do processo de compras e estoque de segurança', priority: 'SHOULD', owner: 'Suprimentos' }
    ]
  }
};