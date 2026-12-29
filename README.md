# Daniel Meireles Portfolio

Personal portfolio built to present projects, technical background and contact links.

The website is a Next.js application with dark (default) and light themes, Portuguese and English content, interactive project demos and a case study page for OrderFlow.

## Tech stack

- Next.js and React
- TypeScript
- Tailwind CSS with the global stylesheet in `src/app/globals.css`
- Vercel

Vercel appears in the portfolio's own technology list, but this repository does not contain hosting configuration or deployment workflows. The current deployment target is therefore not defined here.

## Running locally

The repository does not declare a required Node.js or npm version.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

The available package scripts are:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server after a build. |
| `npm run lint` | Run the configured Next.js lint command. |

## Project structure

```txt
src/
  app/          App Router entrypoints and global styles
  components/   Page sections and reusable UI components
  context/      Theme and language providers
  data/         Portfolio content and translations

public/         Images, CV files and other static assets
```

Routes:

| Route | Content |
| --- | --- |
| `/` | Hero, projects, about, timeline, languages, technical skills and contact. |
| `/projetos/[slug]` | Case study page, generated at build time from `caseStudies`. Currently `/projetos/orderflow`. |

The homepage is composed in `src/app/page.tsx`. The header, footer and global providers are in `src/app/layout.tsx`.

| Component | Purpose |
| --- | --- |
| `Hero`, `Blob`, `Reveal` | Opening section, glass shape that drifts and reacts to the pointer, and entrance animation. |
| `Projects`, `Previews` | Featured project, project cards and the three interactive demos. |
| `About`, `Timeline` | Introduction, timeline with an arrow that follows the scroll and advances on click, and languages. |
| `Skills` | Technical skills with highlight by project. |
| `CaseStudyView` | Renders any entry of `caseStudies`. |

The demos run only in the browser. They simulate the rules of each project and do not call the real APIs.

## Maintaining portfolio content

The main content is managed in `src/data/content.ts`:

- UI strings, including the demo texts, are stored in `ui.pt` and `ui.en`.
- `featured` holds the highlighted project and `projects` holds the cards.
- `timeline` holds experience, education and certification.
- `stack` lists the technologies. The `usedIn` field links each one to the projects in `skillProjects`.
- `caseStudies` holds the case study pages.
- Social links and CV paths are stored in `socials`. The resume button opens the file that matches the current language.
- Images and icons use paths relative to `public/`.

To add a case study, append an entry to `caseStudies` with a unique `slug` and both languages. Each section accepts text and any of these blocks: `flow`, `decisions`, `code`, `bars` and `pipeline`. The page is created at `/projetos/<slug>`.

When changing a project, review its links, both language versions and its image together.

Theme and language preferences are stored in the browser's `localStorage`; they are not route-based locales or server-side user settings.

## Development notes

There is currently no `npm test` script.
