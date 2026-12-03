// src/data/locales/ptBR.js
import { SHARED_PROFILE, SHARED_PROJECTS, SHARED_SKILLS } from '../shared';

export const ptBR = {
  meta: {
    pageTitle: 'Rafaela dos Santos Alves // Desenvolvedora Web Júnior | Front-End e UI/UX',
  },

  topBar: {
    unitLabel: 'RAFAELA ALVES',
    statusNominal: 'DISPONÍVEL',
    resumeShort: 'CV / PDF',
  },

  hero: {
    badge: `${SHARED_PROFILE.unitCode} // FRONT-END & UI/UX`,
    name: 'RAFAELA DOS SANTOS ALVES',
    subline: 'DESENVOLVEDORA WEB JÚNIOR / FRONT-END / DESIGN UI/UX',
    statusCardLabel: 'RESUMO OPERACIONAL',
    statusBadge: 'NOMINAL',
    pitch:
      'Desenvolvedora web júnior formada no Curso Técnico em Informática para Internet na UFSM, com experiência profissional em design gráfico e UI/UX. Combino comunicação visual, tipografia e usabilidade a código limpo e modular para criar interfaces responsivas e acessíveis.',
    availabilityLabel: 'DISPONIBILIDADE',
    availabilityValue: 'ABERTA A OPORTUNIDADES',
    locationLabel: 'LOCALIZAÇÃO',
    locationValue: 'SANTA MARIA, RS · REMOTO',
    ctaProjects: 'Explorar Projetos',
    ctaResume: 'Baixar Currículo (PDF)',
    portraitCaption: 'FRONT-END & UI/UX · UFSM',
    portraitHint: 'ADICIONE PUBLIC/IMAGES/PORTRAIT.JPG',
    receiverSector: 'RECEPTOR // SETOR 01',
    signalLocked: 'SINAL ESTÁVEL',
    signalTuning: 'SINTONIZANDO...',
    autoScanOn: 'AUTO: ON',
    autoScanOff: 'AUTO: OFF',
    tunerLabel: 'DIAL',
    transcriptionLabel: 'TRANSCRIÇÃO',
    motto: 'Unindo comunicação visual, tipografia e usabilidade a código limpo e modular.',
    stations: [
      {
        channel: 'CH 01',
        frequency: '091.700',
        dialPercent: 20,
        knobDeg: -50,
        waveSpeed: '2.8s',
        message: 'Unindo comunicação visual, tipografia e usabilidade a código limpo e modular.',
      },
      {
        channel: 'CH 02',
        frequency: '163.000',
        dialPercent: 50,
        knobDeg: 0,
        waveSpeed: '3.6s',
        message:
          'Stack ativa: React, Vite, Tailwind CSS, TypeScript, Angular, Python, Django e PostgreSQL.',
      },
      {
        channel: 'CH 03',
        frequency: '214.500',
        dialPercent: 80,
        knobDeg: 52,
        waveSpeed: '2.1s',
        message:
          'Aberta a vagas de Desenvolvedora Web Júnior (Front-End / UI/UX) · Português Nativo & Inglês C2.',
      },
    ],
  },

  guidebook: {
    bannerTitle: 'RAFAELA ALVES // DOSSIÊ DE PORTFÓLIO',
    navAriaLabel: 'Seções do portfólio',
    tabs: [
      { id: 'profile', label: 'PERFIL' },
      { id: 'skills', label: 'DIAGNÓSTICO' },
      { id: 'experience', label: 'HISTÓRICO' },
      { id: 'projects', label: 'PROJETOS' },
      { id: 'contact', label: 'CONTATO' },
    ],
  },

  profile: {
    ...SHARED_PROFILE,
    resumeUrl: '/Rafaela-dos-Santos-Alves-CV-PT.pdf',
    sectionTitle: 'RAFAELA DOS SANTOS ALVES',
    sectionSubtitle: 'DESENVOLVEDORA WEB JÚNIOR · FRONT-END E UI/UX',
    callout:
      'Desenvolvimento front-end responsivo e acessível com HTML5, CSS3, JavaScript, TypeScript, Angular e React, aliado a base full-stack em Python, Django e bancos de dados relacionais.',
    bioHeading: 'PERFIL // ABORDAGEM TÉCNICA & VISUAL',
    bioParagraphs: [
      'Sou formada no Curso Técnico em Informática para Internet pela Universidade Federal de Santa Maria (UFSM), onde também curso o Bacharelado em Desenho Industrial. Essa combinação entre engenharia web e design orienta a forma como penso cada interface.',
      'Trago experiência profissional em design gráfico e comunicação visual — atuando com hierarquia visual, tipografia, branding e prototipagem no Figma e na Adobe Creative Suite — para construir produtos digitais acessíveis, bem estruturados e centrados no usuário.',
    ],
    metadata: [
      { label: 'CARGO', value: 'Dev Web Jr · UI/UX' },
      { label: 'BASE', value: 'Santa Maria, RS' },
      { label: 'IDIOMAS', value: 'PT-BR / EN (C2)' },
      { label: 'FORMAÇÃO', value: 'UFSM (TI + Design)' },
    ],
  },

  skillsSection: {
    headerTitle: 'DIAGNÓSTICO',
    headerSubtitle: 'FRONT-END · BACK-END · UI/UX · ENGENHARIA',
    meterTitle: 'ÁREAS DE COMPETÊNCIA',
    meterUnit: 'NVL 01—10',
    toolbeltTitle: 'STACK & FERRAMENTAS',
    skills: [
      { ...SHARED_SKILLS[0], name: 'HTML5, CSS3 (Grid / Flexbox) & Layout Responsivo' },
      { ...SHARED_SKILLS[1], name: 'UI/UX, Figma, IHC, Acessibilidade & Design Visual' },
      { ...SHARED_SKILLS[2], name: 'React, Vite & Tailwind CSS' },
      { ...SHARED_SKILLS[3], name: 'JavaScript, TypeScript, Angular & Bootstrap' },
      { ...SHARED_SKILLS[4], name: 'Python, Django, PostgreSQL, SQL & Electron' },
      { ...SHARED_SKILLS[5], name: 'Git, POO, Estruturas de Dados, Testes & Ágil' },
    ],
  },

  experienceSection: {
    title: 'EXPERIÊNCIA & FORMAÇÃO',
    subtitle: 'HISTÓRICO PROFISSIONAL, ACADÊMICO & CERTIFICAÇÕES',
    panelTag: 'PROTOKOLL',
    panelHint: 'REGISTROS PROFISSIONAIS E ACADÊMICOS',
    workGroupLabel: '// EXPERIÊNCIA PROFISSIONAL',
    eduGroupLabel: '// FORMAÇÃO ACADÊMICA & CERTIFICAÇÕES',
    footerPrefix: 'REGISTROS CATALOGADOS',
    workItems: [
      {
        id: 'exp-01',
        index: '01',
        period: '2024 — PRESENTE',
        role: 'Designer Gráfica (Freelancer)',
        organization: 'Sendtko Design · Santa Maria, RS (Remoto)',
        statusTag: 'ATIVO',
        summary:
          'Criação de materiais visuais digitais e impressos para campanhas de eventos e identidade de marcas.',
        bullets: [
          'Desenvolvi peças gráficas digitais e impressas — incluindo campanhas para redes sociais, folhetos, capas de revista e projetos editoriais — utilizando Adobe Creative Suite.',
          'Colaborei com equipes em campanhas de eventos e marcas, entregando materiais visuais alinhados à identidade e à presença digital dos clientes.',
        ],
        stack: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'Branding', 'Editorial'],
      },
      {
        id: 'exp-02',
        index: '02',
        period: '2023 — 2024',
        role: 'Designer Gráfica (Bolsista)',
        organization: 'Pró-Reitoria de Extensão (PRE), UFSM · Presencial',
        statusTag: 'CONCLUÍDO',
        summary:
          'Comunicação visual e produção gráfica para divulgação de projetos de extensão universitária.',
        bullets: [
          'Criei peças digitais e conteúdos para redes sociais voltados à divulgação de projetos de extensão universitária, aplicando hierarquia visual e consistência de layout.',
          'Atuei no fluxo de produção gráfica para materiais impressos e digitais com Adobe Creative Suite e CorelDRAW.',
        ],
        stack: ['Adobe Creative Suite', 'CorelDRAW', 'Hierarquia Visual', 'Design de Layout'],
      },
    ],
    educationItems: [
      {
        id: 'edu-01',
        index: '03',
        period: '2024 — 2026',
        role: 'Curso Técnico em Informática para Internet',
        organization: 'Universidade Federal de Santa Maria (UFSM)',
        statusTag: 'CONCLUÍDO',
        summary:
          'Desenvolvimento web front-end e back-end, projeto de bancos de dados relacionais, POO, estruturas de dados, testes de software e metodologias ágeis.',
      },
      {
        id: 'edu-02',
        index: '04',
        period: '2021 — ATUAL',
        role: 'Bacharelado em Desenho Industrial',
        organization: 'Universidade Federal de Santa Maria (UFSM)',
        statusTag: 'EM ANDAMENTO',
        summary:
          'Comunicação visual, tipografia, design de layout, branding, usabilidade, acessibilidade e Interação Humano-Computador (IHC).',
      },
      {
        id: 'cert-01',
        index: '05',
        period: '2014',
        role: 'Certificação TESOL',
        organization: 'King George International Business College · Canadá',
        statusTag: 'VERIFICADO',
        summary:
          'Certificação internacional em ensino de língua inglesa; proficiência em Inglês Avançado (C2) e Português Nativo.',
      },
      {
        id: 'cert-02',
        index: '06',
        period: '2014',
        role: 'Certificação TESOL for Middle School',
        organization: 'King George International Business College · Canadá',
        statusTag: 'VERIFICADO',
        summary:
          'Especialização complementar voltada à comunicação didática em inglês em ambiente internacional.',
      },
    ],
  },

  projectsSection: {
    heading: 'PROJETOS ATIVOS',
    subheading: 'SELECIONE UMA UNIDADE PARA INSPECIONAR A ARQUITETURA E OS DETALHES',
    unitsLabel: 'UNIDADES',
    unitsSublabel: 'REGISTRADAS NO ARQUIVO',
    searchPlaceholder: 'BUSCAR POR TÍTULO, RECURSO OU TECNOLOGIA (EX: REACT, ANGULAR, DJANGO)...',
    sortLabel: 'Ordenar projetos',
    sortFeatured: 'ORDEM: DESTAQUES',
    sortLatest: 'ORDEM: MAIS RECENTES',
    categories: {
      all: 'TODOS',
      frontend: 'FRONT-END',
      fullstack: 'FULL-STACK',
      desktop: 'DESKTOP',
    },
    emptyTitle: '[ SEM SINAL DE DADOS ]',
    emptySubtitle: 'NENHUM PROJETO CORRESPONDE AOS FILTROS ATUAIS.',
    resetBtn: 'LIMPAR FILTROS',
    inspectBtn: 'ABRIR DOSSIÊ',
    liveBtn: 'VER ONLINE',
    repoBtn: 'CÓDIGO',
    modal: {
      eyebrow: 'DOSSIÊ DO PROJETO',
      overviewHeading: '// VISÃO GERAL',
      challengeHeading: '// OBJETIVO & ESCOPO',
      solutionHeading: '// IMPLEMENTAÇÃO',
      stackHeading: '// STACK & TAGS',
      liveDeployment: 'ABRIR PROJETO ONLINE',
      sourceCode: 'VER CÓDIGO NO GITHUB',
      closeLabel: 'Fechar janela do projeto',
    },
  },

  projects: [
    {
      id: 'PRJ-01',
      ...SHARED_PROJECTS['PRJ-01'],
      badge: 'FRONT-END',
      status: 'NO AR',
      title: 'Portfólio Web Bilíngue',
      shortDescription:
        'Aplicação web responsiva de portfólio pessoal com React, Vite e Tailwind CSS, com alternância bilíngue (PT-BR/EN) para recrutadores locais e internacionais.',
      longDescription:
        'Portfólio profissional desenvolvido para apresentar projetos de desenvolvimento web e design UI/UX com arquitetura modular, estética autoral e leitura rápida.',
      challenge:
        'Estruturar layouts adaptativos para diferentes tamanhos de tela mantendo todo o conteúdo, filtros e currículo sincronizados entre português e inglês sem camadas desnecessárias.',
      solution:
        'Desenvolvido com componentes modulares em React + Vite, utilitários responsivos em Tailwind CSS e gerenciamento de idioma via Context API com persistência local.',
    },
    {
      id: 'PRJ-02',
      ...SHARED_PROJECTS['PRJ-02'],
      badge: 'FRONT-END',
      status: 'CONCLUÍDO',
      title: 'Aplicação Web Tracker de Leitura',
      shortDescription:
        'Aplicação web completa de CRUD para gerenciar livros, perfis de usuário e listas de leitura personalizadas, com filtros dinâmicos e gamificação.',
      longDescription:
        'Plataforma web criada para organizar bibliotecas pessoais, acompanhar o progresso de leitura e incentivar hábitos através de um sistema de conquistas.',
      challenge:
        'Integrar múltiplas operações CRUD (livros, perfis e listas customizadas) com filtros dinâmicos por gênero e regras de conquistas em uma interface clara.',
      solution:
        'Arquitetura baseada em componentes modulares com Angular e TypeScript combinada a layouts responsivos construídos com Bootstrap.',
    },
    {
      id: 'PRJ-03',
      ...SHARED_PROJECTS['PRJ-03'],
      badge: 'FULL-STACK',
      status: 'CONCLUÍDO',
      title: 'Sistema de Controle de LavaCar',
      shortDescription:
        'Aplicação web full-stack para gerenciar atendimentos, serviços e registros operacionais de um LavaCar com persistência relacional.',
      longDescription:
        'Sistema voltado à organização da rotina operacional de um LavaCar, centralizando cadastro de atendimentos, serviços prestados e consultas rápidas no dia a dia.',
      challenge:
        'Estruturar regras de negócio confiáveis e manter a consistência dos registros operacionais para facilitar o controle diário.',
      solution:
        'Modelagem de esquema relacional em PostgreSQL/SQL integrada à lógica de negócio e views construídas em Python e Django.',
    },
    {
      id: 'PRJ-04',
      ...SHARED_PROJECTS['PRJ-04'],
      badge: 'DESKTOP',
      status: 'EM ANDAMENTO',
      title: 'Ad Astra — Hub Desktop Offline-First',
      shortDescription:
        'Módulo de Galeria de Prompts de um app desktop em Electron com imagens de referência, tags coloridas e persistência direta no disco local.',
      longDescription:
        'Ambiente desktop offline-first projetado para organizar prompts e referências visuais sem depender de conexão ou armazenamento temporário do navegador.',
      challenge:
        'Evitar a perda de dados e imagens causada por limpeza de cache do navegador, garantindo funcionamento 100% offline e organização visual intuitiva.',
      solution:
        'Implementado em Electron com HTML5, CSS3 e JavaScript, com suporte a imagens de referência, tags coloridas e salvamento direto em arquivos no disco local.',
    },
  ],

  contact: {
    heading: 'TRANSMISSÃO DIRETA',
    subheading: 'ABERTA A VAGAS DE DESENVOLVEDORA WEB JÚNIOR (FRONT-END & UI/UX)',
    channelsTitle: 'CANAIS DIRETOS',
    formTitle: 'ENVIAR MENSAGEM',
    intro:
      'Estou aberta a oportunidades em desenvolvimento Front-End, UI/UX e projetos web. Envie uma mensagem pelo formulário ou copie meu e-mail diretamente.',
    emailLabel: 'E-MAIL',
    phoneLabel: 'TELEFONE',
    copyBtn: 'COPIAR E-MAIL',
    copiedBtn: 'E-MAIL COPIADO',
    nameLabel: 'NOME / EMPRESA',
    namePlaceholder: 'Seu nome ou empresa',
    emailFieldLabel: 'SEU E-MAIL',
    emailPlaceholder: 'nome@empresa.com',
    messageLabel: 'MENSAGEM',
    messagePlaceholder: 'Conte sobre a vaga, equipe ou projeto...',
    submitBtn: 'ENVIAR TRANSMISSÃO',
    sendingBtn: 'TRANSMITINDO...',
    successMsg: 'TRANSMISSÃO RECEBIDA. OBRIGADA PELO CONTATO!',
    errorMsg: 'FALHA NO ENVIO. USE O BOTÃO COPIAR E-MAIL AO LADO.',
  },

  footer: {
    endText: 'FIM DE TRANSMISSÃO',
    builtWith: 'RAFAELA DOS SANTOS ALVES // REACT + VITE + TAILWIND CSS',
    backToTop: 'VOLTAR AO TOPO ↑',
  },
};
