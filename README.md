# Shareef PC · Portfolio v2

A single-page portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

From this directory, run the following commands.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the local preview](http://127.0.0.1:5173/). On macOS or Linux, use `npm` in place of `npm.cmd`.

Use `npm.cmd run lint` to check the source. `npm.cmd run build` checks TypeScript and writes the static site to `dist/`. Use `npm.cmd run preview` to serve that build locally.

## Edit the portfolio

| Location | What to edit |
| --- | --- |
| `src/data/profile.ts` | Identity, portrait paths, introduction, biography, contact details, and social links |
| `src/data/navigation.ts` | Header and mobile menu links |
| `src/data/projects.ts` | Project previews, descriptions, and case studies |
| `src/data/skills.ts` | Service categories and descriptions |
| `src/data/technology.ts` | Technology names, descriptions, and local brand assets |
| `src/components/` | Page sections, case studies, interactive demos, and contact form |
| `src/styles.css` | Shared color tokens, typography, controls, and navigation |
| `src/hero.css` | Portrait lighting, floating logos, and responsive hero layout |
| `src/sections.css` | Section layouts, project cards, dialogs, and footer |
| `index.html` | Browser title, metadata, and favicon |

The contact form prepares an email draft that visitors can copy or open in their email app. Relay, Forma, and Signal use sample data. Closing a project dialog resets its demo.

