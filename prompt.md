Build the complete LuminaTasks Progressive Web Application exactly according to the three authoritative documents I will paste below. Follow them 100 % with zero deviations.

DOCUMENT 1: MASTER TECHNOLOGY STACK REQUIREMENTS SPECIFICATION (MTSRS)
@master-technology-stack-requirements-specification.md
DOCUMENT 2: SOFTWARE REQUIREMENTS SPECIFICATION (SRS) – LuminaTasks PWA
@software-requirments-specification.md
DOCUMENT 3: SOFTWARE DESIGN DOCUMENT (SDD) – LuminaTasks PWA
@software-design-document.md

Additional mandatory requirements (these apply on top of the three documents):
•  Use Next.js 16.1+ App Router, React 19.2+, Server Components by default.
•  Use Serwist (latest) for the Service Worker.
•  Use Dexie.js 4.x for IndexedDB and pending-mutations queue.
•  Use TanStack Query v5 + tRPC v11 for data.
•  Use shadcn/ui (latest Radix primitives).
•  All code must be strictly TypeScript, fully accessible (WCAG 2.2 AA), and aim for Lighthouse scores of 100 PWA / ≥98 Performance / 100 Accessibility.
•  Include drag-and-drop with @dnd-kit, rich markdown description with preview toggle, optimistic updates, offline indicator, and intelligent install prompt.
•  Use the exact Prisma schema from the SDD.
•  Use Auth.js v5 with database sessions, Google OAuth, and credentials.
•  Folder structure must match the SDD exactly (src/ directory).
•  Include full README.md, GitHub Actions workflow, and pnpm setup.