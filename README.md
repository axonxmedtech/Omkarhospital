# Omkar Hospital — Website

Website for Omkar Hospital (OPD & IPD care): Home, About Us, Services, Doctors and Contact with appointment requests.

## Tech stack

| Layer      | Choice                                                              |
| ---------- | ------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, React Server Components)                    |
| Language   | TypeScript (strict)                                                 |
| Styling    | Tailwind CSS v4 with semantic design tokens (`src/app/globals.css`) |
| Icons      | Lucide (SVG, no emoji icons)                                        |
| Validation | Zod (forms, content schemas)                                        |
| Tooling    | ESLint, Prettier (+ Tailwind class sorting), pnpm                   |

Content source (CMS / database) and form delivery are decided in the content phase — see [docs/design.md](docs/design.md).

## Getting started

```bash
nvm use            # Node 22+
pnpm install
cp .env.example .env.local
pnpm dev           # http://localhost:3000
```

## Scripts

| Command                             | Purpose                  |
| ----------------------------------- | ------------------------ |
| `pnpm dev`                          | Dev server (Turbopack)   |
| `pnpm build` / `pnpm start`         | Production build / serve |
| `pnpm lint`                         | ESLint                   |
| `pnpm typecheck`                    | TypeScript check         |
| `pnpm format` / `pnpm format:check` | Prettier                 |

## Project structure

```
src/
  app/                 Routes (App Router). globals.css holds design tokens
  components/
    ui/                Primitives: Button, Card, Badge, Input…
    layout/            Header, Footer, EmergencyBar, MobileNav
    sections/          Page sections: Hero, DepartmentsGrid, DoctorCard…
  config/site.ts       Hospital name, contact details, nav, CTA (fill TODOs)
  content/             Local content/data until a CMS is connected
  lib/                 Utilities (cn, data fetchers)
  types/               Content models: Department, Doctor, BlogPost
public/images/         Static images
docs/                  Design and planning docs
```

## Planned pages

Home · About · Departments (+ detail) · Doctors (+ profile) · Facilities · Appointment · Health Blog · Contact · Emergency info · Careers (optional)

## Conventions

- Use semantic token classes (`bg-primary`, `text-muted-foreground`), never raw hex in components.
- WCAG AA minimum: 4.5:1 text contrast, visible focus rings, 44px touch targets, `prefers-reduced-motion` respected.
- Every page exports `metadata` for SEO.
