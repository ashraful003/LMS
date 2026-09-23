# Proshikhon LMS — Web (Next.js)

Organization Admin / HR-L&D web screens recreated from the design reference, built with Next.js 14 (App Router), React, TypeScript and Tailwind CSS.

## Screens

| Route | Screen |
| --- | --- |
| `/dashboard` | Screen 1 — Organization Dashboard |
| `/employees` | Screen 2 — Employees |
| `/training-programs` | Screen 3 — Manage Training Programs (own dark-sidebar shell) |
| `/departments` | Screen 4 — Departments |
| `/learning-plans` | Screen 5 — Learning Plans |

Screens 1, 2, 4 and 5 share the light "Organization Dashboard" shell (`AppShell`, Acme Corp). Screen 3 uses its own distinct shell (`TrainingProgramsShell`, dark sidebar, ABC Textiles Ltd) because that's what its reference mockup shows.

All other sidebar destinations (Courses, Trainers, Sessions, Assessments, Certificates, Reports, Announcements, Settings) render a lightweight placeholder so navigation never 404s.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/                  # App Router routes, one folder per screen
├── components/
│   ├── layout/           # AppShell, Sidebar, Header, PageBanner, Logo
│   ├── common/            # Button, Badge, Input, Select, Tabs, Pagination, Card, EmptyState...
│   ├── cards/             # StatCard, FeedCard, ProgressListCard, QuickActionsCard...
│   ├── charts/            # DonutChart, MiniBarChart (dependency-free SVG charts)
│   └── tables/            # EmployeeTable, DepartmentTable, ProgramsTable + their directory cards
└── lib/
    ├── data/              # Per-screen mock data (typed)
    ├── nav.ts             # Sidebar navigation config
    ├── types.ts           # Shared UI types
    └── utils.ts           # cn() class helper
```

## Notes

- No backend: all data is local, typed mock data in `src/lib/data/*`.
- Charts are hand-rolled SVG (no charting library) to avoid an unnecessary dependency.
- Icons: `lucide-react`. Styling: Tailwind CSS only (no CSS Modules / styled-components mixed in).
- Responsive down to 320px: sidebar becomes a drawer under `lg`, stat/card grids reflow, tables scroll horizontally on small screens.
