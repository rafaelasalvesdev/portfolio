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
    languageSelectorLabel: 'Seletor de idioma',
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
    tunerTitle: 'Clique para trocar de estação',
    nextStationLabel: 'Próxima estação de rádio',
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
    panelLabel: 'PERFIL',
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
    toolbeltUnit: 'MÓDULOS',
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
    unitPrefix: 'UNIDADE',
    searchPlaceholder:
      'BUSCAR POR TÍTULO, RECURSO OU TECNOLOGIA (EX: NEXT.JS, DJANGO, FLUTTER, ANGULAR)...',
    clearSearchLabel: 'Limpar busca',
    sortLabel: 'Ordenar projetos',
    sortFeatured: 'ORDEM: DESTAQUES',
    sortLatest: 'ORDEM: MAIS RECENTES',
    categoriesAriaLabel: 'Categorias de projetos',
    categories: {
      all: 'TODOS',
      frontend: 'FRONT-END',
      fullstack: 'FULL-STACK',
      mobile: 'MOBILE',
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
      badge: 'FULL-STACK',
      status: 'CONCLUÍDO',
      title: "The Adventurer's Guild Hall",
      shortDescription:
        'Portfólio interativo inspirado em guildas medievais de RPG de mesa em Next.js App Router, com dado d20 jogável, ficha com gráfico radar, grimório drag-and-drop e diário em IndexedDB.',
      longDescription:
        'Portfólio profissional com estética de livros clássicos de D&D, unindo narrativa visual à arquitetura moderna em Next.js 16 e React 19 — incluindo Quest Log com filtros por raridade, rolagem de iniciativa com d20 e formulário com Server Actions.',
      challenge:
        'Integrar recursos interativos complexos — montagem de habilidades via drag-and-drop acessível, notas persistidas localmente em tempo real e envio validado de e-mails — preservando a identidade visual medieval e alta performance.',
      solution:
        'Desenvolvido em Next.js 16 (App Router, Cache Components), TypeScript e Tailwind CSS 4, integrando Recharts no gráfico radar de atributos, @dnd-kit/core no Spellbook, Dexie 4 (IndexedDB) no Diário e Server Actions com Zod, Resend e proteção honeypot.',
    },
    {
      id: 'PRJ-02',
      ...SHARED_PROJECTS['PRJ-02'],
      badge: 'FULL-STACK',
      status: 'CONCLUÍDO',
      title: 'Apex Fitness — Controle de Chaves para Academias',
      shortDescription:
        'Sistema full-stack em Django para inventário de chaves, empréstimos múltiplos, reservas sem conflito, fluxo de renovações, gráficos em Chart.js e alertas automáticos por e-mail.',
      longDescription:
        'Aplicação web desenvolvida como Projeto Integrador (Colégio Politécnico — UFSM) em 8 apps modulares do Django para centralizar controle físico de chaves, ambientes, empréstimos, reservas e auditoria operacional de academias.',
      challenge:
        'Modelar regras de negócio complexas — chaves mestras e multiambiente, validação de acesso principal para salas internas, prevenção de conflitos em reservas, controle de perfis de acesso e histórico auditável bloqueado após devolução.',
      solution:
        'Arquitetado com 8 apps Django 6 em Python aplicando herança e composição em POO, persistência em SQLite/PostgreSQL, formsets dinâmicos de múltiplas chaves, painel em Bootstrap 5 + Chart.js e disparo real de notificações por e-mail para atrasos e renovações.',
    },
    {
      id: 'PRJ-03',
      ...SHARED_PROJECTS['PRJ-03'],
      badge: 'MOBILE',
      status: 'CONCLUÍDO',
      title: 'D&D Grimório de Magias',
      shortDescription:
        'Grimório digital multiplataforma em Flutter para conjuradores de RPG de mesa, com gestão de múltiplos personagens, controle de espaços de magia e sincronização em nuvem no Supabase.',
      longDescription:
        'Aplicativo mobile e web desenvolvido para jogadores de D&D organizarem múltiplos personagens conjuradores, manterem grimórios isolados por ficha, acompanharem espaços de magia por círculo (I–IX) e sincronizarem dados na nuvem.',
      challenge:
        'Isolar os grimórios de cada personagem oferecendo busca rápida, filtros por preparadas/truques/círculo, conjuração com um toque, reset de Descanso Longo, sugestões automáticas de espaços de D&D 5e por classe/nível e persistência segura.',
      solution:
        'Desenvolvido em Flutter e Dart com arquitetura em camadas (model, repository, service, controller, ui), gerenciamento de estado com Provider, Supabase + PostgreSQL com políticas RLS, upload de retrato com fallback de brasão de classe e testes automatizados.',
    },
    {
      id: 'PRJ-04',
      ...SHARED_PROJECTS['PRJ-04'],
      badge: 'DESKTOP',
      status: 'EM ANDAMENTO',
      title: 'Ad Astra — Estúdio Criativo Offline-First',
      shortDescription:
        'App desktop offline-first em Electron que une Evernote e Notion para escritores e Mestres de RPG — em estágio inicial, com a Galeria de Prompts e salvamento local de imagens já construídos.',
      longDescription:
        'Projeto autoral pensado para criadores organizarem romances e ideias em cadernos, desenvolverem worldbuilding, personagens, árvores genealógicas, um painel modular personalizável e referências visuais totalmente offline no disco local. Atualmente em desenvolvimento inicial, com o módulo de Galeria de Prompts ativo.',
      challenge:
        'Projetar uma arquitetura desktop privada e sem dependência de nuvem em que manuscritos e imagens de referência fiquem salvos em uma pasta local portátil, imune à limpeza de cache do navegador.',
      solution:
        'Desenvolvido em Electron, Node.js, HTML5, CSS3 e JavaScript puro com handlers IPC para persistência em JSON e gravação direta de imagens no disco (incluindo limpeza automática de arquivos sem uso e colagem de imagens da área de transferência), sobre uma interface editorial própria.',
    },
    {
      id: 'PRJ-05',
      ...SHARED_PROJECTS['PRJ-05'],
      badge: 'FRONT-END',
      status: 'CONCLUÍDO',
      title: 'Lombada — Organizador de Leituras',
      shortDescription:
        'SPA offline-first em Angular 19 inspirada no Goodreads, com CRUD de livros e leitores, estante virtual, upload de capas e sistema gamificado de níveis e medalhas.',
      longDescription:
        'Aplicação web single-page desenvolvida na UFSM para catalogar bibliotecas pessoais, acompanhar leituras (Quero Ler, Lendo, Concluído), gerenciar perfis da comunidade e desbloquear patentes e medalhas conforme livros concluídos.',
      challenge:
        'Coordenar operações completas de CRUD para livros e leitores — com upload de capas e avatares em Base64, validação de formulários reativos, filtros por gênero e cálculo automático de patentes — funcionando 100% offline.',
      solution:
        'Implementado com componentes standalone em Angular 19, TypeScript, Reactive Forms e Bootstrap 5.3, utilizando Dexie.js (IndexedDB) para persistência local no navegador e SweetAlert2 para modais de confirmação e alertas.',
    },
    {
      id: 'PRJ-06',
      ...SHARED_PROJECTS['PRJ-06'],
      badge: 'FRONT-END',
      status: 'NO AR',
      title: 'Inkwell Studio — Template para Autores',
      shortDescription:
        'Template bilíngue (EN/PT-BR) sem dependências para escritores e autores de Ficção Interativa, com tema claro/escuro, mini-demo jogável e central de devlogs com busca.',
      longDescription:
        'Template estático multipáginas e responsivo projetado para romancistas, criadores de Ficção Interativa e Visual Novels apresentarem obras futuras, projetos em andamento com barras de progresso, lançamentos, modais de lore e devlogs.',
      challenge:
        'Entregar uma experiência editorial rica — troca instantânea de idioma, alternância de tema claro/escuro persistente, escolhas interativas com barras de atributos e leitor dinâmico de notícias via URL — sem frameworks ou bundlers.',
      solution:
        'Construído em HTML5, variáveis CSS3 e JavaScript puro com dicionário centralizado i18nData, persistência em localStorage, busca e filtros em tempo real nos devlogs e publicação ao vivo no GitHub Pages.',
    },
    {
      id: 'PRJ-07',
      ...SHARED_PROJECTS['PRJ-07'],
      badge: 'FRONT-END',
      status: 'CONCLUÍDO',
      title: 'Sistema de Agendamento de Salas — UFSM',
      shortDescription:
        'Aplicação web client-side de reserva de salas criada em Engenharia de Software na UFSM, com detecção automática de conflito de horários e 14 testes QUnit com 100% de cobertura.',
      longDescription:
        'Aplicação acadêmica alinhada à identidade visual institucional da UFSM para gerenciar salas de aula, laboratórios e auditórios com painel cronológico de reservas ativas e prevenção de agendamentos duplicados.',
      challenge:
        'Garantir detecção precisa de sobreposição de intervalos (permitindo agendamentos consecutivos sem bloqueio indevido) e manter as regras de negócio isoladas do DOM para testes automatizados.',
      solution:
        'Separação entre camada pura de regras (*-core.js) e interface (*-view.js) em JavaScript ES6+ com localStorage, atingindo 100% de cobertura NYC em 14 testes unitários com QUnit, ESLint, diagramas UML e documentação MkDocs via GitHub Actions.',
    },
    {
      id: 'PRJ-08',
      ...SHARED_PROJECTS['PRJ-08'],
      badge: 'FRONT-END',
      status: 'ATIVO',
      title: 'Portfólio Web Bilíngue',
      shortDescription:
        'Portfólio pessoal responsivo com estética de HUD tático construído em React 19, Vite e Tailwind CSS 4, com alternância EN/PT-BR, receptor de rádio interativo e arquivo filtrável de projetos.',
      longDescription:
        'Portfólio profissional de desenvolvimento front-end e UI/UX com identidade visual tática em carmesim escuro, arquitetura modular em React, currículos sincronizados por idioma, navegação scrollspy e modais acessíveis por teclado.',
      challenge:
        'Equilibrar uma direção visual autoral de interface industrial com responsividade, acessibilidade por teclado e prefers-reduced-motion, além de tradução completa EN/PT-BR sem bibliotecas externas.',
      solution:
        'Desenvolvido em React 19, Vite e Tailwind CSS 4 com Context API própria e persistência em localStorage, animações em SVG/CSS para o osciloscópio e separação limpa entre dados compartilhados e dicionários de idioma.',
    },
  ],

  contact: {
    heading: 'TRANSMISSÃO DIRETA',
    subheading: 'ABERTA A VAGAS DE DESENVOLVEDORA WEB JÚNIOR (FRONT-END & UI/UX)',
    channelsTitle: 'CANAIS DIRETOS',
    formTitle: 'ENVIAR MENSAGEM',
    formStatusHttps: 'HTTPS // PRONTO',
    formStatusMailto: 'MAILTO // PRONTO',
    mailtoSubjectPrefix: 'Contato via Portfólio de',
    mailtoFromLabel: 'De',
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
