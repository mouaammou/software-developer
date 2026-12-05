# Mouad Ouaammou — Portfolio

Personal portfolio: client and school projects with full case studies, my
path through 1337 Coding School (42 Network), an interactive map of the 1337
cursus, and a printable CV generated from the same data.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.
Every page is statically generated; the home page re-fetches GitHub stats
once a day.

## Features

- **Case studies** at `/work/[slug]`: context, what I built, stack and a
  captioned walkthrough of every screen
- **CV** at `/cv`, built from the data files; "Download PDF" prints it to a
  single A4 page
- **Light and dark themes**, following the OS until the visitor picks one
- **⌘K / Ctrl+K command palette** for sections, case studies and actions
- **Holy Graph**: the 1337 cursus as orbits, linked to the real repositories
- **Share images** generated per page, plus sitemap, robots and JSON-LD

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
| `components/site.data.ts` | Name, contact links, pitch, skills; every section reads from here |
| `components/projects.data.ts` | Projects: cards, case studies and screenshot galleries |
| `components/cursus.data.ts` | The 1337 cursus projects shown in the Holy Graph |
| `components/Curriculum.tsx` | The school → client work → internship timeline |
| `components/OpenSource.tsx` | The curated list of public repositories |
| `app/globals.css` | Colour tokens and the base styles |
| `public/projects/project-N/` | Screenshots per project (WebP) |

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your custom domain, e.g. `https://example.com`. Defaults to the Vercel production domain |
| `GITHUB_TOKEN` | Optional. Raises the GitHub API rate limit for the open-source stats |

Vercel Web Analytics is included: enable it in the Vercel project settings.

## Adding a project

1. Export the screenshots as WebP into `public/projects/project-N/`, plus a
   `background.webp` used as the card cover.
2. Add an entry to `projects` in `components/projects.data.ts`. Give every
   screenshot an `alt` that describes what's on screen: it is also the
   caption on the case study page. Its case study page, share image and
   sitemap entry are generated automatically.
