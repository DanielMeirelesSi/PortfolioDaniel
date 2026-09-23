# Daniel Meireles Portfolio

Personal portfolio built to present projects, technical background and contact links.

The website is a single-page Next.js application with light and dark themes, Portuguese and English content, animated sections and project previews.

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

The homepage is composed in `src/app/page.tsx`. Global providers are nested in `src/components/Providers.tsx`; the page sections consume those providers through the components under `src/components/`.

## Maintaining portfolio content

The main content is managed in `src/data/content.ts`:

- UI strings are stored in `ui.pt` and `ui.en`.
- Each project has Portuguese and English descriptions, categories, tags, status and repository/site links.
- Social links and CV paths are stored in `socials`.
- Project images use paths relative to `public/`.

When changing a project, review its links, both language descriptions and its image path together. The UI falls back to a generated preview when an image fails to load.

Theme and language preferences are stored in the browser's `localStorage`; they are not route-based locales or server-side user settings.

## Development notes

There is currently no `npm test` script.
