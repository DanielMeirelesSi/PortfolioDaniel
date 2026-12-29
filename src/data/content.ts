export type Lang = "pt" | "en";
export type Tone = "blue" | "teal" | "amber" | "coral" | "violet" | "green";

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
  menuLabel: string;
  toLight: string;
  toDark: string;
  lightMode: string;
  darkMode: string;
  langLabel: string;
  rolePrefix: string;
  roleWords: string[];
  projectsTitle: string;
  projectsSub: string;
  caseLabel: string;
  repoLabel: string;
  featuredLabel: string;
  othersLabel: string;
  moreTitle: string;
  moreText: string;
  allProjects: string;
  raceDemo: RaceDemoStrings;
  orderDemo: OrderDemoStrings;
  emailDemo: EmailDemoStrings;
  aboutTitle: string;
  aboutLead: string;
  aboutParas: string[];
  strengthsLabel: string;
  strengths: string[];
  timelineTitle: string;
  timelineNext: string;
  certLabel: string;
  langTitle: string;
  langName: string;
  langSkills: { label: string; level: string; score: number }[];
  caseBack: string;
  caseCi: string;
  caseMore: string;
  skillsTitle: string;
  skillsSub: string;
  skillsFilter: string;
  skillsAll: string;
  contactTitle: string;
  contactLead: string;
  contactSub: string;
  contactEmailBtn: string;
  contactLinkedinBtn: string;
  contactWhatsappBtn: string;
}

export const ui: Record<Lang, UIStrings> = {
  pt: {
    nav: ["Projetos", "Sobre", "Competências", "Contato", "CV"],
    navLabel: "Principal",
    menuLabel: "Menu",
    toLight: "Mudar para modo claro",
    toDark: "Mudar para modo escuro",
    lightMode: "Modo claro",
    darkMode: "Modo escuro",
    langLabel: "Mudar idioma",
    rolePrefix: "Desenvolvedor de",
    roleWords: ["Sistemas", "APIs", "Automações", "Soluções"],
    projectsTitle: "Projetos",
    projectsSub: "Cada um começa com um problema. Mexa nas demonstrações para ver como a solução se comporta.",
    caseLabel: "Ler estudo de caso",
    repoLabel: "Repositório",
    featuredLabel: "Projeto em destaque",
    othersLabel: "Outros projetos",
    moreTitle: "Quer ver mais?",
    moreText: "O código destes e de outros projetos está no meu GitHub.",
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
    strengthsLabel: "Pontos fortes",
    strengths: [
      "Comprometimento",
      "Organização",
      "Aprendizado contínuo",
      "Foco em resultado",
      "Resolução de problemas",
      "Proatividade",
      "Trabalho em equipe",
      "Comunicação",
    ],
    aboutLead: "Gosto de entender o problema antes de escolher a solução",
    aboutParas: [
      "Trabalho com interface, API, banco de dados e entrega. Antes de dar uma funcionalidade por pronta, penso em como ela pode falhar: duas requisições ao mesmo tempo, uma resposta repetida, um dado que não deveria aparecer.",
      "Também conheço o outro lado da tela. Já lidei com atendimento, controle financeiro e suporte técnico, e isso me ajuda a construir pensando em quem vai usar e em quem vai manter.",
    ],
    timelineTitle: "Experiência e formação",
    timelineNext: "Avançar para o próximo item",
    certLabel: "Ver certificado",
    langTitle: "Idiomas",
    langName: "Inglês",
    langSkills: [
      { label: "Leitura e escrita técnicas", level: "Avançado", score: 3 },
      { label: "Conversação", level: "Intermediário", score: 2 },
    ],
    caseBack: "Voltar aos projetos",
    caseCi: "Execuções da CI",
    caseMore: "Ver outros projetos",
    skillsTitle: "Competências técnicas",
    skillsSub: "Escolha um projeto para ver o que foi usado nele.",
    skillsFilter: "Destacar por projeto",
    skillsAll: "Todas",
    contactTitle: "Contato",
    contactLead: "Vamos conversar?",
    contactSub: "Se você tem um projeto em mente, uma oportunidade profissional ou simplesmente quer trocar experiências sobre desenvolvimento e qualidade de software, fique à vontade para entrar em contato comigo.",
    contactEmailBtn: "E-mail",
    contactLinkedinBtn: "LinkedIn",
    contactWhatsappBtn: "WhatsApp",
  },
  en: {
    nav: ["Projects", "About", "Skills", "Contact", "CV"],
    navLabel: "Main",
    menuLabel: "Menu",
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    langLabel: "Change language",
    rolePrefix: "Developer of",
    roleWords: ["Systems", "APIs", "Automation", "Solutions"],
    projectsTitle: "Projects",
    projectsSub: "Each one starts with a problem. Try the demos to see how the solution behaves.",
    caseLabel: "Read case study",
    repoLabel: "Repository",
    featuredLabel: "Featured project",
    othersLabel: "Other projects",
    moreTitle: "Want to see more?",
    moreText: "The code for these and other projects is on my GitHub.",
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
    strengthsLabel: "Strengths",
    strengths: [
      "Commitment",
      "Organization",
      "Continuous learning",
      "Result-oriented",
      "Problem solving",
      "Proactivity",
      "Teamwork",
      "Communication",
    ],
    aboutLead: "I like to understand the problem before choosing the solution",
    aboutParas: [
      "I work across interface, API, database and delivery. Before calling a feature done, I think about how it can fail: two requests at once, a repeated response, data that should not be visible.",
      "I also know the other side of the screen. I have handled customer service, financial control and technical support, which helps me build with both users and maintainers in mind.",
    ],
    timelineTitle: "Experience and education",
    timelineNext: "Go to the next item",
    certLabel: "View certificate",
    langTitle: "Languages",
    langName: "English",
    langSkills: [
      { label: "Technical reading and writing", level: "Advanced", score: 3 },
      { label: "Conversation", level: "Intermediate", score: 2 },
    ],
    caseBack: "Back to projects",
    caseCi: "CI runs",
    caseMore: "See other projects",
    skillsTitle: "Technical skills",
    skillsSub: "Pick a project to see what was used in it.",
    skillsFilter: "Highlight by project",
    skillsAll: "All",
    contactTitle: "Contact",
    contactLead: "Shall we talk?",
    contactSub: "If you have a project in mind, a job opportunity or simply want to share experiences about software development and quality, feel free to get in touch with me.",
    contactEmailBtn: "Email",
    contactLinkedinBtn: "LinkedIn",
    contactWhatsappBtn: "WhatsApp",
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
  tone: Tone;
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
    tone: "amber",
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
    tone: "teal",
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
    tone: "green",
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
    tone: "coral",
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

export type CaseBlock =
  | { type: "flow"; items: { title: string; text: string }[] }
  | { type: "decisions"; items: { title: string; text: string; noteLabel: string; note: string }[] }
  | { type: "code"; label: string; before: string; highlight: string; after: string }
  | { type: "bars"; items: { label: string; value: number }[] }
  | { type: "pipeline"; label: string; steps: string[] };

export interface CaseSection {
  title: string;
  text?: string;
  blocks?: CaseBlock[];
}

export interface CaseLocale {
  title: string;
  summary: string;
  sections: CaseSection[];
}

export interface CaseStudy {
  slug: string;
  name: string;
  repo: string;
  ci?: string;
  pt: CaseLocale;
  en: CaseLocale;
}

const reservationCode = {
  before: `var affected = await db.Stock
  .Where(s => s.ProductId == product
    && `,
  highlight: "s.Physical - s.Reserved >= quantity",
  after: `)
  .ExecuteUpdateAsync(setters => setters
    .SetProperty(s => s.Reserved,
      s => s.Reserved + quantity), ct);

if (affected != 1)
  throw new InventoryFault(409,
    "Insufficient available stock.");`,
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "orderflow",
    name: "OrderFlow",
    repo: "https://github.com/DanielMeirelesSi/orderflow",
    ci: "https://github.com/DanielMeirelesSi/orderflow/actions/workflows/ci.yml",
    pt: {
      title: "Como o OrderFlow evita reservar o mesmo item duas vezes",
      summary: "Catálogo e reservas de estoque com ASP.NET Core, React e PostgreSQL. Em desenvolvimento.",
      sections: [
        {
          title: "O problema",
          text: "Consultar o saldo e atualizar depois parece correto, mas deixa um intervalo. Duas requisições podem ler o mesmo valor, e as duas acreditam que ainda há um item. A rede traz outro risco: sem resposta, o cliente tenta de novo e pode repetir a operação.",
        },
        {
          title: "A estrutura",
          text: "Um monólito modular. Catálogo e estoque têm limites próprios, mas compartilham o banco, o que permite manter tudo na mesma transação.",
          blocks: [
            {
              type: "flow",
              items: [
                { title: "React", text: "Interface e recuperação de falhas" },
                { title: "Servidor Node.js", text: "Arquivos estáticos e proxy" },
                { title: "API ASP.NET Core", text: "Módulos Catalog e Inventory" },
                { title: "PostgreSQL", text: "Transações e restrições" },
              ],
            },
          ],
        },
        {
          title: "As decisões",
          blocks: [
            {
              type: "decisions",
              items: [
                {
                  title: "Atualização condicional",
                  text: "A checagem do saldo e a reserva acontecem no mesmo comando. Se nenhuma linha mudou, não havia saldo.",
                  noteLabel: "Alternativa:",
                  note: "bloquear a linha com SELECT FOR UPDATE. Funciona, mas exige mais um passo e cuidado com a ordem dos bloqueios.",
                },
                {
                  title: "Chave de idempotência",
                  text: "Repetir a operação com a mesma chave devolve a resposta original. A mesma chave com outros dados é recusada.",
                  noteLabel: "Custo:",
                  note: "as chaves ficam guardadas e ainda não há rotina de limpeza.",
                },
                {
                  title: "Uma transação para tudo",
                  text: "Saldo, reserva, histórico e resposta são gravados juntos. Se algo falha, nada fica pela metade.",
                  noteLabel: "Limite:",
                  note: "a garantia vale para um banco compartilhado. Separar os módulos pediria outra decisão.",
                },
              ],
            },
            { type: "code", label: "Trecho do código da reserva", ...reservationCode },
          ],
        },
        {
          title: "Como foi testado",
          text: "Um dos testes coloca 16 reservas disputando uma unidade no PostgreSQL. O resultado esperado é uma confirmação e 15 recusas. No total, são 149 testes.",
          blocks: [
            {
              type: "bars",
              items: [
                { label: "API com PostgreSQL real", value: 71 },
                { label: "Regras de domínio", value: 44 },
                { label: "Interface React", value: 27 },
                { label: "Servidor Node.js", value: 7 },
              ],
            },
            { type: "pipeline", label: "Etapas da CI", steps: ["Backend", "Frontend", "CI / Required"] },
          ],
        },
        {
          title: "O que ainda falta",
          text: "Autenticação, limite de requisições, ciclo de pedidos e pagamentos. Por isso o projeto roda localmente e ainda não está aberto ao público.",
        },
      ],
    },
    en: {
      title: "How OrderFlow avoids reserving the same item twice",
      summary: "Catalog and stock reservations with ASP.NET Core, React and PostgreSQL. In development.",
      sections: [
        {
          title: "The problem",
          text: "Reading the balance and updating it later looks right, but leaves a gap. Two requests can read the same value and both believe an item is left. The network adds another risk: without a response, the client retries and may repeat the operation.",
        },
        {
          title: "The structure",
          text: "A modular monolith. Catalog and inventory have their own boundaries but share the database, which keeps everything in one transaction.",
          blocks: [
            {
              type: "flow",
              items: [
                { title: "React", text: "Interface and failure recovery" },
                { title: "Node.js server", text: "Static files and proxy" },
                { title: "ASP.NET Core API", text: "Catalog and Inventory modules" },
                { title: "PostgreSQL", text: "Transactions and constraints" },
              ],
            },
          ],
        },
        {
          title: "The decisions",
          blocks: [
            {
              type: "decisions",
              items: [
                {
                  title: "Conditional update",
                  text: "The balance check and the reservation happen in the same command. If no row changed, there was no stock.",
                  noteLabel: "Alternative:",
                  note: "lock the row with SELECT FOR UPDATE. It works, but adds a step and requires care with lock order.",
                },
                {
                  title: "Idempotency key",
                  text: "Repeating the operation with the same key returns the original response. The same key with different data is rejected.",
                  noteLabel: "Cost:",
                  note: "keys are stored and there is no cleanup routine yet.",
                },
                {
                  title: "One transaction for everything",
                  text: "Balance, reservation, history and response are saved together. If something fails, nothing is left half done.",
                  noteLabel: "Limit:",
                  note: "the guarantee holds for a shared database. Splitting the modules would need a new decision.",
                },
              ],
            },
            { type: "code", label: "Reservation code excerpt", ...reservationCode },
          ],
        },
        {
          title: "How it was tested",
          text: "One test puts 16 reservations in a race for one unit in PostgreSQL. The expected result is one confirmation and 15 rejections. There are 149 tests in total.",
          blocks: [
            {
              type: "bars",
              items: [
                { label: "API on real PostgreSQL", value: 71 },
                { label: "Domain rules", value: 44 },
                { label: "React interface", value: 27 },
                { label: "Node.js server", value: 7 },
              ],
            },
            { type: "pipeline", label: "CI steps", steps: ["Backend", "Frontend", "CI / Required"] },
          ],
        },
        {
          title: "What is still missing",
          text: "Authentication, rate limiting, the order cycle and payments. That is why the project runs locally and is not open to the public yet.",
        },
      ],
    },
  },
];

export type SkillProject = "orderflow" | Project["id"];

export const skillProjects: { id: SkillProject; pt: string; en: string }[] = [
  { id: "orderflow", pt: "OrderFlow", en: "OrderFlow" },
  { id: "serviceorder", pt: "ServiceOrder", en: "ServiceOrder" },
  { id: "emailagent", pt: "Assistente de Email", en: "Email Assistant" },
  { id: "maisgrana", pt: "+Grana", en: "+Grana" },
  { id: "mediadownloader", pt: "Media Downloader", en: "Media Downloader" },
];

export interface Tech {
  n: string | Record<Lang, string>;
  icon?: string;
  dark?: boolean;
  usedIn: SkillProject[];
}

export interface TechGroup {
  tone: Tone;
  pt: string;
  en: string;
  items: Tech[];
}

export const stack: TechGroup[] = [
  {
    tone: "blue",
    pt: "Backend",
    en: "Backend",
    items: [
      { n: "C#", icon: "/icons/csharp.svg", usedIn: ["orderflow"] },
      { n: "ASP.NET Core", icon: "/icons/dotnetcore.svg", usedIn: ["orderflow"] },
      { n: "Java", icon: "/icons/java.svg", usedIn: ["serviceorder"] },
      { n: "Spring Boot", icon: "/icons/spring.svg", usedIn: ["serviceorder"] },
      { n: "Node.js", icon: "/icons/nodejs.svg", usedIn: ["orderflow", "emailagent", "maisgrana"] },
      { n: "Express", icon: "/icons/express.svg", dark: true, usedIn: ["emailagent"] },
      { n: "NestJS", icon: "/icons/nestjs.svg", usedIn: ["maisgrana"] },
      { n: "Python", icon: "/icons/python.svg", usedIn: ["mediadownloader"] },
      { n: "FastAPI", icon: "/icons/fastapi.svg", usedIn: ["mediadownloader"] },
    ],
  },
  {
    tone: "coral",
    pt: "Frontend",
    en: "Frontend",
    items: [
      { n: "React", icon: "/icons/react.svg", usedIn: ["orderflow", "maisgrana", "mediadownloader"] },
      { n: "Next.js", icon: "/icons/nextjs.svg", dark: true, usedIn: [] },
      { n: "Vite", icon: "/icons/vitejs.svg", usedIn: ["orderflow", "maisgrana", "mediadownloader"] },
      { n: "Tailwind CSS", icon: "/icons/tailwindcss.svg", usedIn: [] },
      { n: "JavaScript", icon: "/icons/javascript.svg", usedIn: ["orderflow", "emailagent"] },
      { n: "TypeScript", icon: "/icons/typescript.svg", usedIn: ["orderflow", "maisgrana", "mediadownloader"] },
      { n: "HTML5", icon: "/icons/html5.svg", usedIn: ["orderflow", "maisgrana", "mediadownloader"] },
      { n: "CSS3", icon: "/icons/css3.svg", usedIn: ["orderflow", "maisgrana", "mediadownloader"] },
      { n: "Bootstrap", icon: "/icons/bootstrap.svg", usedIn: [] },
    ],
  },
  {
    tone: "teal",
    pt: "Dados e infraestrutura",
    en: "Data and infrastructure",
    items: [
      { n: "PostgreSQL", icon: "/icons/postgresql.svg", usedIn: ["orderflow", "serviceorder"] },
      { n: "MySQL", icon: "/icons/mysql.svg", usedIn: [] },
      { n: "MongoDB", icon: "/icons/mongodb.svg", usedIn: ["maisgrana"] },
      { n: "Entity Framework Core", icon: "/icons/entityframeworkcore.svg", usedIn: ["orderflow"] },
      { n: "Mongoose", icon: "/icons/mongoose.svg", usedIn: ["maisgrana"] },
      { n: "Docker", icon: "/icons/docker.svg", usedIn: ["orderflow", "maisgrana", "mediadownloader"] },
      { n: "NGINX", icon: "/icons/nginx.svg", usedIn: ["maisgrana"] },
      { n: "Linux", icon: "/icons/linux.svg", usedIn: [] },
    ],
  },
  {
    tone: "green",
    pt: "Qualidade de software",
    en: "Software quality",
    items: [
      { n: { pt: "Testes unitários", en: "Unit tests" }, usedIn: ["orderflow", "serviceorder", "mediadownloader"] },
      { n: { pt: "Testes de integração", en: "Integration tests" }, usedIn: ["orderflow"] },
      { n: { pt: "Testes de interface", en: "UI tests" }, usedIn: ["orderflow"] },
      { n: { pt: "Testes de regressão", en: "Regression tests" }, usedIn: ["orderflow"] },
      { n: "JUnit", icon: "/icons/junit.svg", usedIn: ["serviceorder"] },
      { n: "Mockito", usedIn: ["serviceorder"] },
      { n: "pytest", icon: "/icons/pytest.svg", usedIn: ["mediadownloader"] },
    ],
  },
  {
    tone: "violet",
    pt: "APIs e segurança",
    en: "APIs and security",
    items: [
      { n: { pt: "APIs REST", en: "REST APIs" }, usedIn: ["orderflow", "serviceorder", "emailagent", "maisgrana", "mediadownloader"] },
      { n: "Webhooks", usedIn: ["emailagent"] },
      { n: "JWT", usedIn: ["maisgrana"] },
      { n: "OAuth 2.0", usedIn: ["emailagent"] },
      { n: { pt: "Isolamento de dados", en: "Data isolation" }, usedIn: ["maisgrana"] },
    ],
  },
  {
    tone: "amber",
    pt: "Ferramentas",
    en: "Tools",
    items: [
      { n: "Git", icon: "/icons/git.svg", usedIn: ["orderflow", "serviceorder", "emailagent", "maisgrana", "mediadownloader"] },
      { n: "GitHub", icon: "/icons/github.svg", dark: true, usedIn: ["orderflow", "serviceorder", "emailagent", "maisgrana", "mediadownloader"] },
      { n: "GitHub Actions", icon: "/icons/githubactions.svg", usedIn: ["orderflow"] },
      { n: "Swagger / OpenAPI", icon: "/icons/swagger.svg", usedIn: ["orderflow"] },
      { n: "Postman", icon: "/icons/postman.svg", usedIn: [] },
      { n: "Vercel", icon: "/icons/vercel.svg", dark: true, usedIn: [] },
    ],
  },
];

export interface TimelineLocale {
  title: string;
  desc: string;
  note?: string;
  tag?: string;
}

export interface TimelineItem {
  id: string;
  tone: Tone;
  when: string;
  highlight?: boolean;
  file?: string;
  pt: TimelineLocale;
  en: TimelineLocale;
}

export const timeline: TimelineItem[] = [
  {
    id: "megapoint",
    tone: "amber",
    when: "2020",
    pt: {
      title: "Mega Point Cell",
      desc: "Operação, atendimento, controle financeiro e suporte técnico.",
      note: "até hoje",
      tag: "Experiência",
    },
    en: {
      title: "Mega Point Cell",
      desc: "Operations, customer service, financial control and technical support.",
      note: "to present",
      tag: "Experience",
    },
  },
  {
    id: "degree",
    tone: "blue",
    when: "2025",
    highlight: true,
    pt: {
      title: "Bacharelado em Sistemas de Informação",
      desc: "PUC Minas, Betim, MG",
      note: "até dez. de 2028",
      tag: "Cursando",
    },
    en: {
      title: "Bachelor's degree in Information Systems",
      desc: "PUC Minas, Betim, Brazil",
      note: "to Dec 2028",
      tag: "In progress",
    },
  },
  {
    id: "systems",
    tone: "teal",
    when: "2026",
    pt: {
      title: "Desenvolvimento de sistemas próprios",
      desc: "APIs e aplicações full stack com testes automatizados, integração contínua e documentação.",
      tag: "Projetos",
    },
    en: {
      title: "Building my own systems",
      desc: "APIs and full stack applications with automated tests, continuous integration and documentation.",
      tag: "Projects",
    },
  },
  {
    id: "ctfl",
    tone: "violet",
    when: "2026",
    highlight: true,
    file: "/Certified_Tester_Foundation.pdf",
    pt: {
      title: "ISTQB Certified Tester Foundation Level (CTFL) 4.0",
      desc: "Certificação internacional em teste de software, BSTQB",
      note: "dezembro",
    },
    en: {
      title: "ISTQB Certified Tester Foundation Level (CTFL) 4.0",
      desc: "International software testing certification, BSTQB",
      note: "December",
    },
  },
];

export const socials = {
  email: "daniel.meireles.pro@gmail.com",
  github: "https://github.com/DanielMeirelesSi",
  linkedin: "https://www.linkedin.com/in/daniel-meireles-343821354",
  whatsapp: "5531997111572",
  cv: {
    pt: "/DanielMeireles-cv.pdf",
    en: "/DanielMeireles-cv-EN.pdf",
  },
};
