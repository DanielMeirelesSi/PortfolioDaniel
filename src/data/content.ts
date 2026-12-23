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

export interface OrderDemoStrings {
  label: string;
  steps: string[];
  hint: string;
  opened: string;
  same: string;
  accepted: string;
  restart: string;
  rejected: string;
  closed: string;
}

export interface EmailDemoStrings {
  label: string;
  steps: string[];
  replies: { command: string; answer: string }[];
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
  repoLabel: string;
  allProjects: string;
  raceDemo: RaceDemoStrings;
  orderDemo: OrderDemoStrings;
  emailDemo: EmailDemoStrings;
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
    repoLabel: "Repositório",
    allProjects: "Ver todos no GitHub",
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
    orderDemo: {
      label: "Etapas da ordem de serviço",
      steps: ["Recebida", "Em análise", "Aguardando aprovação", "Em reparo", "Concluída", "Cancelada"],
      hint: "Clique em uma etapa. A API só aceita os caminhos válidos.",
      opened: "Nova ordem recebida.",
      same: "A ordem já está nesta etapa.",
      accepted: "Aceito: {a} para {b}. Histórico registrado.",
      restart: "Clique em Recebida para recomeçar.",
      rejected: "Recusado: de {a} não é possível ir para {b}.",
      closed: "Recusado: ordem encerrada. Clique em Recebida para abrir outra.",
    },
    emailDemo: {
      label: "Comandos de exemplo",
      steps: ["WhatsApp", "Comando", "Gmail", "IA", "Resposta"],
      replies: [
        { command: "tem algo importante?", answer: "1 email pede ação: confirmar a reunião das 15h." },
        { command: "ver vagas", answer: "2 emails sobre vagas, um deles com convite para entrevista." },
        { command: "novos e-mails", answer: "Nada novo desde a última conferência." },
      ],
    },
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
    repoLabel: "Repository",
    allProjects: "See all on GitHub",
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
    orderDemo: {
      label: "Service order steps",
      steps: ["Received", "In analysis", "Awaiting approval", "In repair", "Completed", "Cancelled"],
      hint: "Click a step. The API only accepts valid paths.",
      opened: "New order received.",
      same: "The order is already at this step.",
      accepted: "Accepted: {a} to {b}. History recorded.",
      restart: "Click Received to start over.",
      rejected: "Rejected: {a} cannot move to {b}.",
      closed: "Rejected: this order is closed. Click Received to open another.",
    },
    emailDemo: {
      label: "Sample commands",
      steps: ["WhatsApp", "Command", "Gmail", "AI", "Reply"],
      replies: [
        { command: "anything important?", answer: "1 email needs action: confirm the 3 pm meeting." },
        { command: "show job emails", answer: "2 job emails, one with an interview invitation." },
        { command: "new emails", answer: "Nothing new since your last check." },
      ],
    },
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

export interface ProjectLocale {
  title: string;
  desc: string;
  award?: string;
  imageAlt?: string;
}

export interface Project {
  id: "serviceorder" | "emailagent" | "maisgrana" | "mediadownloader";
  tags: string[];
  repo: string;
  image?: { src: string; width: number; height: number };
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
    id: "serviceorder",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Flyway", "JUnit"],
    repo: "https://github.com/DanielMeirelesSi/ServiceOrder",
    pt: {
      title: "ServiceOrder API",
      desc: "Uma ordem de serviço não pode pular etapas nem voltar depois de encerrada. A API valida cada mudança e registra o histórico.",
    },
    en: {
      title: "ServiceOrder API",
      desc: "A service order cannot skip steps or reopen once closed. The API validates each change and records the history.",
    },
  },
  {
    id: "emailagent",
    tags: ["Node.js", "OAuth 2.0", "OpenAI", "Webhooks"],
    repo: "https://github.com/DanielMeirelesSi/Gmail_Agent_WhatsApp",
    pt: {
      title: "Assistente de Email no WhatsApp",
      desc: "Abrir a caixa de entrada toda hora custa atenção. O assistente entende o pedido, busca no Gmail, mascara endereços e devolve só o resumo. As respostas acima são exemplos.",
    },
    en: {
      title: "Email Assistant on WhatsApp",
      desc: "Checking the inbox all day costs attention. The assistant understands the request, searches Gmail, masks addresses and returns only the summary. The replies above are examples.",
    },
  },
  {
    id: "maisgrana",
    tags: ["NestJS", "React", "MongoDB", "JWT", "Docker"],
    repo: "https://github.com/DanielMeirelesSi/MaisGrana",
    image: { src: "/mais-grana.jpg", width: 1100, height: 688 },
    pt: {
      title: "+Grana",
      desc: "Dados financeiros precisam ser claros para o dono e invisíveis para os outros. O servidor define de quem é cada registro pelo token, nunca pelo que a tela envia.",
      award: "2º lugar no Trabalho Interdisciplinar da PUC Minas, em equipe.",
      imageAlt: "Painel do +Grana com salário, gastos, saldo e gráficos",
    },
    en: {
      title: "+Grana",
      desc: "Financial data must be clear to its owner and invisible to everyone else. The server assigns each record from the token, never from what the screen sends.",
      award: "2nd place in the PUC Minas Interdisciplinary Project, as a team.",
      imageAlt: "+Grana dashboard with salary, expenses, balance and charts",
    },
  },
  {
    id: "mediadownloader",
    tags: ["FastAPI", "React", "FFmpeg", "pytest", "Docker"],
    repo: "https://github.com/DanielMeirelesSi/Media-downloader",
    image: { src: "/media-downloader.jpg", width: 953, height: 517 },
    pt: {
      title: "Media Downloader",
      desc: "Uma mídia pode ter dezenas de formatos técnicos quase iguais. A API agrupa os equivalentes, mostra só opções úteis e confere a escolha antes de baixar.",
      imageAlt: "Tela inicial do Media Downloader com campo para colar o link",
    },
    en: {
      title: "Media Downloader",
      desc: "One media file can have dozens of nearly identical formats. The API groups equivalents, shows only useful options and checks the choice before downloading.",
      imageAlt: "Media Downloader home screen with a field to paste the link",
    },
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
