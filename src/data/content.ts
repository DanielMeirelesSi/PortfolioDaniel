export type Lang = "pt" | "en";

export interface FocusItem {
  h: string;
  p: string;
}

export interface RaceDemoStrings {
  label: string;
  off: string;
  on: string;
  orderA: string;
  orderB: string;
  wants: string;
  available: string;
  confirmed: string;
  soldOut: string;
  send: string;
  idle: string;
  sending: string;
  safe: string;
  race: string;
}

export interface UIStrings {
  nav: string[];
  navLabel: string;
  themeLabel: string;
  langLabel: string;
  heroRole: string;
  heroIntro: string;
  heroProjects: string;
  heroResume: string;
  projectsTitle: string;
  projectsSub: string;
  caseLabel: string;
  raceDemo: RaceDemoStrings;
  statusDone: string;
  statusDev: string;
  repoLabel: string;
  siteLabel: string;
  showMore: string;
  showLess: string;
  aboutTitle: string;
  aboutLead: string;
  aboutParas: string[];
  aboutCats: string[];
  focus: FocusItem[];
  skillsCap: string;
  skills: string[];
  eduTitle: string;
  eduDegree: string;
  eduInst: string;
  eduStatus: string;
  eduExpected: string;
  certTitle: string;
  certDetails: string;
  certDownload: string;
  langTitle: string;
  langName: string;
  langLevel: string;
  contactTitle: string;
  contactLead: string;
  contactEmailBtn: string;
  contactLinkedinBtn: string;
  contactWhatsappBtn: string;
  contactWaMsg: string;
  contactFreela: string;
}

export const ui: Record<Lang, UIStrings> = {
  pt: {
    nav: ["Projetos", "Sobre", "Competências", "Contato"],
    navLabel: "Principal",
    themeLabel: "Mudar tema",
    langLabel: "Mudar idioma",
    heroRole: "Desenvolvedor Full Stack com foco em qualidade de software",
    heroIntro:
      "Desenvolvo aplicações web, APIs e integrações, cuidando do que o usuário vê e do que não pode falhar por trás.",
    heroProjects: "Ver projetos",
    heroResume: "Currículo",
    projectsTitle: "Projetos",
    projectsSub: "Cada um começa com um problema. Mexa nas demonstrações para ver como a solução se comporta.",
    caseLabel: "Ler estudo de caso",
    raceDemo: {
      label: "Modo da simulação",
      off: "Sem controle",
      on: "Com OrderFlow",
      orderA: "Pedido A",
      orderB: "Pedido B",
      wants: "Quer 1",
      available: "Disponível",
      confirmed: "Confirmado",
      soldOut: "Sem saldo",
      send: "Enviar os dois pedidos",
      idle: "Simulação no navegador da regra usada no projeto.",
      sending: "Os dois pedidos chegaram juntos...",
      safe: "Um confirmado, um avisado na hora. O saldo continua certo.",
      race: "Os dois foram confirmados, mas só existia um item. Teste com o OrderFlow.",
    },
    statusDone: "Concluído",
    statusDev: "Em desenvolvimento",
    repoLabel: "Repositório",
    siteLabel: "Acessar site",
    showMore: "Mostrar mais",
    showLess: "Mostrar menos",
    aboutTitle: "Sobre mim",
    aboutLead: "Desenvolvedor Full Stack",
    aboutParas: [
      "Meu diferencial vem de unir desenvolvimento com vivência prática em operação de negócio. Antes de programar, passei anos lidando diretamente com atendimento, estoque, controle financeiro, vendas e suporte técnico. Essa experiência me ensinou a olhar para um problema além da tela: entender o fluxo, identificar gargalos, reduzir erros e pensar em soluções que realmente funcionem no dia a dia.",
      "Hoje analiso e desenvolvo soluções com essa mesma visão. Antes de sair codando, busco entender o contexto, quem vai usar, quais processos precisam ser melhorados e como o sistema pode ser simples de manter, evoluir e gerar valor de verdade. Aplico testes automatizados, integração contínua e práticas de segurança em projetos web e APIs.",
    ],
    aboutCats: ["Backend", "Frontend", "Dados & Infra", "Ferramentas", "APIs e segurança", "Qualidade de software"],
    focus: [
      { h: "Sistemas & APIs", p: "Estruturação de sistemas, regras de negócio e integrações pensadas para funcionar bem hoje e continuar evoluindo depois." },
      { h: "Automação", p: "Desenvolvimento de soluções que conectam ferramentas, reduzem trabalho manual e tornam a operação mais ágil." },
      { h: "Processos em software", p: "Leitura do fluxo real do negócio para transformar problemas operacionais em soluções simples, úteis e bem organizadas." },
    ],
    skillsCap: "Pontos fortes",
    skills: [
      "Comprometimento",
      "Organização",
      "Aprendizado contínuo",
      "Foco em resultado",
      "Resolução de problemas",
      "Proatividade",
      "Trabalho em equipe",
      "Comunicação",
    ],
    eduTitle: "Formação",
    eduDegree: "Bacharelado em Sistemas de Informação",
    eduInst: "PUC Minas · Betim, MG",
    eduStatus: "Cursando",
    eduExpected: "Conclusão prevista em dezembro de 2028",
    certTitle: "Certificação",
    certDetails: "BSTQB · Dezembro de 2026",
    certDownload: "Baixar certificado (PDF)",
    langTitle: "Idiomas",
    langName: "Inglês",
    langLevel: "Leitura e escrita técnicas avançadas, conversação intermediária",
    contactTitle: "Contato",
    contactLead: "Vamos conversar? Me mande um email ou me chame no LinkedIn para nos falarmos melhor.",
    contactEmailBtn: "Enviar um email",
    contactLinkedinBtn: "Chamar no LinkedIn",
    contactWhatsappBtn: "Chamar no WhatsApp",
    contactWaMsg: "Olá Daniel, vi seu portfólio e gostaria de conversar",
    contactFreela: "Também estou disponível para projetos freelancer.",
  },
  en: {
    nav: ["Projects", "About", "Skills", "Contact"],
    navLabel: "Main",
    themeLabel: "Change theme",
    langLabel: "Change language",
    heroRole: "Full Stack Developer focused on software quality",
    heroIntro:
      "I build web applications, APIs and integrations, taking care of what users see and what cannot fail behind it.",
    heroProjects: "View projects",
    heroResume: "Resume",
    projectsTitle: "Projects",
    projectsSub: "Each one starts with a problem. Try the demos to see how the solution behaves.",
    caseLabel: "Read case study",
    raceDemo: {
      label: "Simulation mode",
      off: "No control",
      on: "With OrderFlow",
      orderA: "Order A",
      orderB: "Order B",
      wants: "Wants 1",
      available: "Available",
      confirmed: "Confirmed",
      soldOut: "Out of stock",
      send: "Send both orders",
      idle: "Browser simulation of the rule used in the project.",
      sending: "Both orders arrived together...",
      safe: "One confirmed, one told right away. The balance stays correct.",
      race: "Both were confirmed, but there was only one item. Try it with OrderFlow.",
    },
    statusDone: "Completed",
    statusDev: "In progress",
    repoLabel: "Repository",
    siteLabel: "Visit site",
    showMore: "Show more",
    showLess: "Show less",
    aboutTitle: "About me",
    aboutLead: "Full Stack Developer",
    aboutParas: [
      "What sets me apart is combining development with hands-on experience running a business operation. Before coding, I spent years dealing directly with customer service, inventory, finances, sales and technical support. That experience taught me to look at a problem beyond the screen: understanding the flow, spotting bottlenecks, reducing errors and thinking of solutions that actually work day to day.",
      "Today I analyze and build solutions with that same mindset. Before jumping into code, I work to understand the context, who will use it, which processes need improving and how the system can be simple to maintain, evolve and deliver real value. I apply automated testing, continuous integration, and security practices to web projects and APIs.",
    ],
    aboutCats: ["Backend", "Frontend", "Data & Infra", "Tools", "APIs & Security", "Software Quality"],
    focus: [
      { h: "Systems & APIs", p: "Structuring systems, business rules and integrations designed to work well today and keep evolving later." },
      { h: "Automation", p: "Building solutions that connect tools, cut manual work and make the operation more agile." },
      { h: "Software processes", p: "Reading the real business flow to turn operational problems into simple, useful and well-organized solutions." },
    ],
    skillsCap: "Strengths",
    skills: [
      "Commitment",
      "Organization",
      "Continuous learning",
      "Result-oriented",
      "Problem solving",
      "Proactivity",
      "Teamwork",
      "Communication",
    ],
    eduTitle: "Education",
    eduDegree: "Bachelor’s in Information Systems",
    eduInst: "PUC Minas · Betim, BR",
    eduStatus: "In progress",
    eduExpected: "Expected graduation in December 2028",
    certTitle: "Certification",
    certDetails: "BSTQB · December 2026",
    certDownload: "Download certificate (PDF)",
    langTitle: "Languages",
    langName: "English",
    langLevel: "Advanced technical reading and writing, intermediate conversation",
    contactTitle: "Contact",
    contactLead: "Let's talk? Send me an email or reach out on LinkedIn and we can chat.",
    contactEmailBtn: "Send an email",
    contactLinkedinBtn: "Message on LinkedIn",
    contactWhatsappBtn: "Message on WhatsApp",
    contactWaMsg: "Hi Daniel, I saw your portfolio and would like to talk",
    contactFreela: "I'm also available for freelance projects.",
  },
};

export const ticker = [
  "C#",
  "ASP.NET Core",
  "Java",
  "Spring Boot",
  "Node.js",
  "NestJS",
  "Python",
  "React",
  "TypeScript",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "GitHub Actions",
];

export type CategoryId = "all" | "web" | "backend" | "client" | "ai";

export interface Category {
  id: CategoryId;
  pt: string;
  en: string;
}

export const categories: Category[] = [
  { id: "all", pt: "Todos", en: "All" },
  { id: "web", pt: "Sistemas web", en: "Web systems" },
  { id: "backend", pt: "APIs e backend", en: "APIs & backend" },
  { id: "client", pt: "Trabalhos para clientes", en: "Client work" },
  { id: "ai", pt: "Agentes de IA", en: "AI agents" },
];

export interface ProjectLocale {
  desc: string;
}

export interface Project {
  id: "kmcontrol" | "maisgrana" | "cinema" | "atelie" | "internal" | "banqueiro" | "mmoveis" | "emailagent" | "mediadownloader" | "serviceorder" | "estacionamento";
  title: string;
  tags: string[];
  categories: Exclude<CategoryId, "all">[];
  repo: string;
  site?: string;
  ci?: string;
  status: "dev" | "done";
  image?: string;
  pt: ProjectLocale;
  en: ProjectLocale;
}

export interface FeaturedLocale {
  title: string;
  desc: string;
  facts: { value: string; label: string }[];
}

export interface FeaturedProject {
  tags: string[];
  repo: string;
  caseStudy: string;
  pt: FeaturedLocale;
  en: FeaturedLocale;
}

export const featured: FeaturedProject = {
  tags: ["ASP.NET Core", "React", "TypeScript", "PostgreSQL", "Docker"],
  repo: "https://github.com/DanielMeirelesSi/orderflow",
  caseStudy: "/projetos/orderflow",
  pt: {
    title: "OrderFlow: dois pedidos, um único item",
    desc: "Quando duas pessoas pedem a última unidade no mesmo instante, só uma pode conseguir. O OrderFlow resolve a disputa no banco e trata repetições sem duplicar a operação.",
    facts: [
      { value: "149", label: "testes" },
      { value: "71", label: "com PostgreSQL real" },
      { value: "CI", label: "obrigatória" },
    ],
  },
  en: {
    title: "OrderFlow: two orders, one item left",
    desc: "When two people request the last unit at the same moment, only one can get it. OrderFlow settles the race in the database and handles retries without repeating the operation.",
    facts: [
      { value: "149", label: "tests" },
      { value: "71", label: "on real PostgreSQL" },
      { value: "CI", label: "required" },
    ],
  },
};

export const projects: Project[] = [
    {
    id: "mediadownloader",
    title: "Media Downloader",
    tags: ["React", "TypeScript", "Python", "FastAPI", "Docker"],
    categories: ["web"],
    repo: "https://github.com/DanielMeirelesSi/Media-downloader",
    status: "done",
    image: "/media-downloader.png",
    pt: { desc: "Aplicação full-stack para análise e download de mídias públicas, com escolha de qualidade e extração de áudio em MP3. Front em React e TypeScript, API em FastAPI com yt-dlp e FFmpeg, tudo em Docker." },
    en: { desc: "Full-stack app to analyze and download public media, with quality selection and MP3 audio extraction. React and TypeScript front-end, FastAPI backend with yt-dlp and FFmpeg, all in Docker." },
  },
  {
    id: "emailagent",
    title: "Assistente de Email no WhatsApp",
    tags: ["Node.js", "OpenAI", "Gmail API", "WhatsApp API"],
    categories: ["ai"],
    repo: "https://github.com/DanielMeirelesSi/Gmail_Agent_WhatsApp",
    status: "done",
    /*image: "/email-agent.png",*/
    pt: { desc: "Agente pessoal que lê e resume meus emails do Gmail e me avisa por comandos no WhatsApp, integrando a API do Gmail com OAuth2, a OpenAI e a WhatsApp Cloud API." },
    en: { desc: "Personal agent that reads and summarizes my Gmail emails and notifies me through WhatsApp commands, integrating the Gmail API with OAuth2, OpenAI and the WhatsApp Cloud API." },
  },
    {
    id: "serviceorder",
    title: "ServiceOrder API",
    tags: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Flyway"],
    categories: ["backend"],
    repo: "https://github.com/DanielMeirelesSi/ServiceOrder",
    status: "dev",
    pt: { desc: "API de ordens de serviço em Java com Spring Boot, usando Spring Data JPA, PostgreSQL, migrações com Flyway e validação de dados." },
    en: { desc: "Service order API in Java with Spring Boot, using Spring Data JPA, PostgreSQL, Flyway migrations and data validation." },
  },
  {
    id: "maisgrana",
    title: "+Grana",
    tags: ["NestJS", "React", "MongoDB", "JWT", "Docker"],
    categories: ["web"],
    repo: "https://github.com/DanielMeirelesSi/MaisGrana",
    status: "dev",
    image: "/mais-grana.png",
    pt: { desc: "Sistema de gestão financeira com dashboard, metas e controle de gastos. Backend em NestJS com autenticação JWT, isolamento de dados por usuário, MongoDB e execução em Docker Compose." },
    en: { desc: "Financial management system with dashboard, goals and expense tracking. NestJS backend with JWT auth, per-user data isolation, MongoDB and Docker Compose." },
  },
    {
    id: "estacionamento",
    title: "Estacionamento Java",
    tags: ["Java", "OpenJDK", "POO"],
    categories: ["backend"],
    repo: "https://github.com/DanielMeirelesSi/Estacionamento-Test",
    status: "done",
    pt: { desc: "Aplicação de terminal em Java para controle de estacionamento, com registro de entradas e saídas, cálculo de permanência e controle de faturamento." },
    en: { desc: "Java terminal application for parking control, with vehicle check-in and check-out, stay-time pricing and revenue tracking." },
  },
  {
    id: "kmcontrol",
    title: "KM-Control",
    tags: ["C#", "ASP.NET Core", "EF Core", "MySQL"],
    categories: ["web"],
    repo: "https://github.com/DanielMeirelesSi/KM_Control",
    site: "https://km-control-pi.vercel.app/",
    status: "dev",
    image: "/km-control.png",
    pt: { desc: "Sistema web para controle de veículos e abastecimentos, com dashboard de consumo, custo por km e histórico. Nasceu de uma necessidade real e já tem versão demo publicada." },
    en: { desc: "Web system for vehicle and fuel tracking, with a dashboard for consumption, cost per km and history. Born from a real need, with a published demo version." },
  },
  {
    id: "atelie",
    title: "Ateliê Biblioteca Aromática",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    categories: ["client"],
    repo: "https://github.com/DanielMeirelesSi/atelie-biblioteca-aromatica",
    site: "https://www.ateliebibliotecaaromatica.com.br",
    status: "done",
    image: "/atelie.png",
    pt: { desc: "Site institucional e catálogo virtual para uma marca artesanal, com layout mobile-first e pedidos encaminhados direto para o WhatsApp da loja." },
    en: { desc: "Marketing site and online catalog for an artisanal brand, with a mobile-first layout and orders routed straight to the shop's WhatsApp." },
  },
  {
    id: "mmoveis",
    title: "M Móveis Rústicos",
    tags: ["Nuvemshop", "E-commerce", "Design", "Configuração de Domínio"],
    categories: ["client"],
    repo: "",
    site: "https://www.mmoveisrusticos.com.br",
    status: "done",
    image: "/mmoveis.png",
    pt: { desc: "Criação e personalização completa de loja virtual para uma marca de móveis rústicos, incluindo design, layout, catálogo de produtos e configuração de domínio." },
    en: { desc: "Full setup and customization of an online store for a rustic furniture brand, including design, layout, product catalog and domain configuration." },
  },
  {
    id: "cinema",
    title: "CinemaTicketsAPI",
    tags: ["C#", "ASP.NET Core", "REST", "Swagger"],
    categories: ["backend"],
    repo: "https://github.com/DanielMeirelesSi/CinemaTicketsAPI",
    status: "done",
    image: "/cinema-tickets.png",
    pt: { desc: "API REST em C# para venda de ingressos de cinema, com controle de sessões e assentos, prevenção de venda duplicada e controle de concorrência com lock." },
    en: { desc: "REST API in C# for cinema ticket sales, with session and seat control, duplicate-sale prevention and lock-based concurrency control." },
  },
  {
    id: "internal",
    title: "InternalTicketsAPI",
    tags: ["Node.js", "Express", "REST"],
    categories: ["backend"],
    repo: "https://github.com/DanielMeirelesSi/InternalTicketsAPI",
    status: "done",
    image: "/tickets.png",
    pt: { desc: "API para controle de chamados internos entre setores, desenvolvida com Node.js e Express, com rotas para abertura, acompanhamento e resolução de chamados." },
    en: { desc: "API for managing internal support tickets between departments, built with Node.js and Express, with routes to open, track and resolve tickets." },
  },
  {
    id: "banqueiro",
    title: "Algoritmo do Banqueiro",
    tags: ["C#", "Sistemas Operacionais", "Algoritmos"],
    categories: ["backend"],
    repo: "https://github.com/DanielMeirelesSi/SO-T1-Algoritmo-do-Banqueiro",
    status: "done",
    image: "/banqueiro.png",
    pt: { desc: "Implementação em C# do Algoritmo do Banqueiro, de Sistemas Operacionais, para alocação segura de recursos e prevenção de deadlocks." },
    en: { desc: "C# implementation of the Banker's Algorithm from Operating Systems, for safe resource allocation and deadlock prevention." },
  },
];

export interface Tech {
  n: string | Record<Lang, string>;
  url?: string;
  dark?: boolean;
}

const ICON = (name: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`;

export const stack: Tech[][] = [
  [
    { n: "C#", url: ICON("csharp") },
    { n: "ASP.NET Core", url: ICON("dotnetcore") },
    { n: "Java", url: ICON("java") },
    { n: "Spring Boot", url: ICON("spring") },
    { n: "Node.js", url: ICON("nodejs") },
    { n: "Express", url: ICON("express"), dark: true },
    { n: "NestJS", url: ICON("nestjs") },
    { n: "Python", url: ICON("python") },
    { n: "FastAPI", url: ICON("fastapi") },
  ],
  [
    { n: "React", url: ICON("react") },
    { n: "Next.js", url: ICON("nextjs"), dark: true },
    { n: "Vite", url: ICON("vitejs") },
    { n: "Tailwind CSS", url: ICON("tailwindcss") },
    { n: "JavaScript", url: ICON("javascript") },
    { n: "TypeScript", url: ICON("typescript") },
    { n: "HTML5", url: ICON("html5") },
    { n: "CSS3", url: ICON("css3") },
    { n: "Bootstrap", url: ICON("bootstrap") },
  ],
  [
    { n: "MySQL", url: ICON("mysql") },
    { n: "PostgreSQL", url: ICON("postgresql") },
    { n: "MongoDB", url: ICON("mongodb") },
    { n: "Entity Framework Core", url: ICON("entityframeworkcore") },
    { n: "Mongoose", url: ICON("mongoose") },
    { n: "Docker", url: ICON("docker") },
    { n: "NGINX", url: ICON("nginx") },
    { n: "Linux", url: ICON("linux") },
  ],
  [
    { n: "Git", url: ICON("git") },
    { n: "GitHub", url: ICON("github"), dark: true },
    { n: "GitHub Actions", url: ICON("githubactions") },
    { n: "Swagger / OpenAPI", url: ICON("swagger") },
    { n: "Postman", url: ICON("postman") },
    { n: "Vercel", url: ICON("vercel"), dark: true },
  ],
  [
    { n: { pt: "APIs REST", en: "REST APIs" } },
    { n: "Webhooks" },
    { n: "JWT" },
    { n: "OAuth 2.0" },
    { n: { pt: "Isolamento de dados", en: "Data isolation" } },
  ],
  [
    { n: { pt: "Testes unitários", en: "Unit testing" } },
    { n: { pt: "Testes de integração", en: "Integration testing" } },
    { n: { pt: "Testes de interface", en: "UI testing" } },
    { n: { pt: "Testes de regressão", en: "Regression testing" } },
    { n: "JUnit", url: ICON("junit") },
    { n: "Mockito" },
  ],
];

export const certification = {
  title: "ISTQB Certified Tester Foundation Level (CTFL) 4.0",
  file: "/Certified_Tester_Foundation.pdf",
};

export const socials = {
  email: "daniel.meireles.pro@gmail.com",
  github: "https://github.com/DanielMeirelesSi",
  githubLabel: "github.com/DanielMeirelesSi",
  linkedin: "https://www.linkedin.com/in/daniel-meireles-343821354",
  linkedinLabel: "linkedin.com/in/daniel-meireles",
  whatsapp: "5531997111572",
  cv: {
    pt: "/DanielMeireles-cv.pdf",
    en: "/DanielMeireles-cv-EN.pdf",
  },
};
