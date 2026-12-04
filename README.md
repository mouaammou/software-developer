# Mouad Ouaammou — Portfolio

Personal portfolio: selected client and school projects, my path through
1337 Coding School (42 Network), and an interactive map of the 1337 cursus.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.
The whole site is statically generated.

## Run it locally

Requires Node.js 20 or newer. This project uses **npm** (`package-lock.json`).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Where things live

| Path | What it is |
| --- | --- |
| `components/site.data.ts` | Name, contact links and site URL; every section reads from here |
| `components/projects.data.ts` | Project cards and screenshot galleries |
| `components/Curriculum.tsx` | The school → client work → internship timeline |
| `components/HolyGraph.tsx` | The interactive 1337 project map |
| `app/globals.css` | Colour tokens and the base styles |
| `public/projects/project-N/` | Screenshots per project (WebP) |

## Adding a project

1. Export the screenshots as WebP into `public/projects/project-N/`, plus a
   `background.webp` used as the card cover.
2. Add an entry to `projects` in `components/projects.data.ts`. Give every
   screenshot an `alt` that describes what's on screen.
