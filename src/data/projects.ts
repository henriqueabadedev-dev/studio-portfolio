export type ProjectCategory = "Todos" | "Produto Digital" | "E-commerce Flagship" | "Espacial & Cultura";

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, "Todos">;
  location: string;
  headline: string;
  summary: string;
  challenge: string;
  solution: string;
  image: string;
  deliverables: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  livePreviewNote: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "kora",
    slug: "kora-acustica",
    title: "Kora Acústica — Sistema Operacional Sonoro",
    client: "Kora Audio Labs",
    year: "2026",
    category: "Produto Digital",
    location: "São Paulo · Berlim",
    headline: "Hardware acústico usinado em alumínio com controle tátil de frequência em tempo real.",
    summary:
      "Desenhamos a interface embarcada OLED e o aplicativo companheiro iOS/Android para o monitor acústico portátil da Kora, unindo física de ondas sonoras e resposta háptica precisa.",
    challenge:
      "Aplicativos de áudio costumam esconder controles essenciais atrás de menus técnicos densos ou equalizadores genéricos que quebram a conexão com o objeto físico.",
    solution:
      "Criamos um campo acústico interativo direto na tela: o usuário modela a curva sonora com um único gesto contínuo, sincronizado em 120 Hz com o anel mecânico de alumínio do speaker.",
    image: "/images/case-kora.jpg",
    deliverables: [
      "Design System Embarcado",
      "App iOS & Android",
      "Prototipagem Háptica",
      "Direção de Fotografia 3D",
    ],
    metrics: [
      { label: "Latência visual-tátil", value: "< 8 ms" },
      { label: "Retenção diária no app", value: "74%" },
      { label: "Avaliação na App Store", value: "4,9 ★" },
    ],
    livePreviewNote: "Red Dot Award — Interface & Experiência de Produto 2026",
  },
  {
    id: "vereda",
    slug: "vereda-botanica",
    title: "Vereda Botânica — Flagship Digital & Diagnóstico",
    client: "Vereda Laboratório Botânico",
    year: "2026",
    category: "E-commerce Flagship",
    location: "São Paulo · Lisboa",
    headline: "Uma loja flagship editorial que traduz matéria-prima brasileira em ritual clínico.",
    summary:
      "Reconstruímos toda a jornada digital da Vereda com foco em direção de arte tátil, diagnóstico de pele guiado sem fricção e checkout expresso com assinatura recorrente.",
    challenge:
      "Transformar uma marca nativa de boutiques físicas de arquitetura minimalista em uma loja online capaz de transmitir textura, aroma e confiança científica sem parecer um catálogo comum.",
    solution:
      "Substituímos grades abarrotadas por prateleiras editoriais em travertino e vidro âmbar, combinadas a um consultor de formulação interativo que monta a rotina ideal em 40 segundos.",
    image: "/images/case-vereda.jpg",
    deliverables: [
      "Arquitetura de E-commerce Headless",
      "Consultor de Formulação",
      "Direção Editorial",
      "Otimização de Checkout",
    ],
    metrics: [
      { label: "Conversão mobile", value: "+62%" },
      { label: "Ticket médio por pedido", value: "R$ 640" },
      { label: "Tempo de carregamento (LCP)", value: "0,9 s" },
    ],
    livePreviewNote: "Arquitetura Headless Next.js + Shopify Storefront API",
  },
  {
    id: "nexo",
    slug: "nexo-patrimonio",
    title: "Nexo Private — Terminal de Gestão Patrimonial",
    client: "Nexo Wealth Partners",
    year: "2025",
    category: "Produto Digital",
    location: "São Paulo · Zurique",
    headline: "Clareza tipográfica suíça para decisões patrimoniais multimoeda.",
    summary:
      "Plataforma web e desktop para famílias e gestores acompanharem liquidez global, alocação imobiliária e cenários fiscais em uma única superfície silenciosa.",
    challenge:
      "Clientes de alta renda abandonavam portais bancários tradicionais por excesso de ruído visual, gráficos confusos e relatórios em PDF estáticos.",
    solution:
      "Estruturamos uma grade tipográfica tabular rigorosa com simulação instantânea de cenários, leitura clara de risco cambial e assinatura documental integrada.",
    image: "/images/case-nexo.jpg",
    deliverables: [
      "Arquitetura de Informação",
      "Design System Financeiro",
      "Visualização de Dados",
      "Frontend React & TypeScript",
    ],
    metrics: [
      { label: "Patrimônio sob leitura ativa", value: "R$ 18 bi" },
      { label: "Redução em chamadas de suporte", value: "-48%" },
      { label: "Adoção no primeiro trimestre", value: "93%" },
    ],
    livePreviewNote: "Conformidade WCAG AAA em contraste numérico e tabular",
  },
  {
    id: "aura",
    slug: "instituto-aura",
    title: "Instituto Aura — Espaço, Luz & Navegação Viva",
    client: "Fundação Cultural Aura",
    year: "2025",
    category: "Espacial & Cultura",
    location: "Pinheiros, São Paulo",
    headline: "Sinalização digital arquitetônica, bilheteria fluida e arquivo vivo para museu contemporâneo.",
    summary:
      "Unificamos o portal institucional, a compra rápida de ingressos com hora marcada e os totens de orientação em concreto e vidro temperado dentro das galerias.",
    challenge:
      "Conectar o espaço físico brutalista do museu com a experiência mobile do visitante sem distrair o olhar das obras expostas.",
    solution:
      "Criamos uma identidade tipográfica cinética sensível à iluminação das salas, com áudio-guia sincronizado via navegador sem exigir download de aplicativo.",
    image: "/images/case-aura.jpg",
    deliverables: [
      "Portal & Bilheteria Digital",
      "Interfaces de Galeria (Kiosk)",
      "Web App de Áudio-Guia",
      "Identidade Cinética",
    ],
    metrics: [
      { label: "Ingressos emitidos online", value: "88%" },
      { label: "Uso do guia sem instalação", value: "140 mil" },
      { label: "Fila média na entrada", value: "< 2 min" },
    ],
    livePreviewNote: "Selecionado na Bienal Brasileira de Design Gráfico",
  },
];

export interface DisciplineItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  timeline: string;
  artifacts: string[];
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: "arquitetura-produto",
    title: "Arquitetura de Produto & Interfaces",
    subtitle: "Sistemas web, SaaS e aplicativos com precisão mecânica",
    description:
      "Projetamos softwares complexos que parecem naturais desde o primeiro clique. Da modelagem de fluxos críticos à construção de Design Systems documentados em código.",
    timeline: "6 a 10 semanas",
    artifacts: ["Pesquisa & Fluxos", "Design System Figma + React", "Protótipos Interativos", "Testes de Usabilidade"],
  },
  {
    id: "flagships-digitais",
    title: "Sites Institucionais & E-commerce Flagship",
    subtitle: "Presença de marca memorável construída para conversão e velocidade",
    description:
      "Criamos páginas de alta performance em Next.js com direção de arte autoral, animações calibradas a 60fps, SEO estrutural e integração fluida com CMS ou Shopify.",
    timeline: "4 a 8 semanas",
    artifacts: ["Direção Visual & Copy", "Desenvolvimento Next.js", "Motion & Microinterações", "Core Web Vitals < 1s"],
  },
  {
    id: "identidade-sistemas",
    title: "Identidade Digital & Direção Criativa",
    subtitle: "Coesão visual entre marca, tipografia, imagem e movimento",
    description:
      "Definimos a linguagem visual completa para lançamentos e reposicionamentos: escolha tipográfica, paleta proprietária, direção fotográfica/3D e regras de movimento.",
    timeline: "3 a 6 semanas",
    artifacts: ["Sistema Tipográfico & Cor", "Linguagem de Motion", "Direção de Assets 3D/Foto", "Guia Vivo de Marca"],
  },
];
