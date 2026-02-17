# Software Requirements Specification (SRS) for LuminaTasks

**Document Title:** Software Requirements Specification (SRS) – LuminaTasks PWA  
**Version:** 0  
**Date:** February 17, 2026  
**Author:** Willie, Software Engineer (C++ background transitioning to TypeScript full-stack)  
**Approval:** This document is the authoritative source of truth for all functional and non-functional requirements of the LuminaTasks tech demo. All code, tests, and future enhancements must trace back to requirements listed here.

#### 1 Introduction
LuminaTasks is a single-user-focused task management Progressive Web Application designed to demonstrate every pillar of the MTSRS in a real, production-ready context. The application runs entirely in the browser, installs to the home screen or desktop like a native app, functions without an internet connection, and synchronizes data seamlessly when connectivity is restored. The primary users are individuals seeking a reliable, delightful productivity tool that feels native yet requires zero installation from app stores.

#### 2 Functional Requirements
The system shall provide secure user authentication using Auth.js with support for email/password and at least one OAuth provider (Google). Users must be able to register a new account, log in, log out, and have their session persisted across browser restarts and device switches via secure HTTP-only cookies and database sessions.

Once authenticated, the system shall allow users to create new tasks. Each task shall consist of a required title (string, max 200 characters), an optional rich description (using a lightweight Markdown-supported textarea), an optional due date (ISO date), an optional priority level (Low, Medium, High), and a status (Not Started, In Progress, Completed). Task creation shall occur via Server Actions for immediate optimistic UI updates and progressive enhancement.

The system shall support full CRUD operations on tasks: viewing a paginated and filterable list of all tasks (with search by title/description and filters by status/priority/due date), editing any field of an existing task, marking a task as complete/incomplete, and soft-deleting tasks (with permanent delete option). All mutations shall be type-safe via tRPC procedures or Server Actions backed by Zod validation.

The system shall deliver a fully functional offline experience. Users shall be able to view their cached task list, create new tasks, edit existing tasks, and change status while offline. All local changes shall be persisted in IndexedDB (via Dexie.js) and automatically synchronized to the PostgreSQL database via TanStack Query mutation queues the moment an online state is detected.

The system shall implement push notifications (optional but demonstrated) for due-date reminders using the Web Push API integrated through Serwist.

The application shall be fully installable as a PWA on Android, iOS, and desktop Chrome/Edge, triggering an intelligent install prompt after the user has engaged with the app for at least two sessions. The Web App Manifest shall declare display: "standalone", proper icons in multiple sizes, theme color, and background color.

#### 3 Non-Functional Requirements
All code shall be written in TypeScript 5.6+ with strict compiler settings enabled and zero `any` types. The frontend shall use React 19 Server Components by default, with Client Components isolated to only where interactivity is required.

The user interface shall be built exclusively with Tailwind CSS 3.4+ and shadcn/ui components, ensuring 100 % accessibility compliance (WCAG 2.2 AA), keyboard navigation, and screen-reader support.

Performance requirements: First Contentful Paint < 2 s, Largest Contentful Paint < 2.0 s, Cumulative Layout Shift = 0, and Lighthouse Performance score ≥ 98 on a 4G mobile profile. Partial Prerendering shall be used for the main dashboard to deliver static shell instantly while streaming dynamic task data.

Reliability: The application shall achieve a Lighthouse PWA score of 100 and function completely offline for all core task flows. Data consistency shall be maintained through optimistic updates, background sync, and conflict-free replication where possible.

Scalability: Although initially single-user, the architecture (Prisma + PostgreSQL + tRPC) shall support easy extension to multi-user collaboration in future versions without refactoring core data layers.

Security: All API endpoints and Server Actions shall validate input with Zod, enforce authentication via Next.js middleware, and protect against OWASP Top 10 threats. Database access shall use Prisma with prepared statements only.

#### 4 Constraints and Assumptions
The application shall be deployed primarily on Vercel but remain fully compatible with Docker/self-hosted environments. Development shall occur exclusively in Visual Studio Code with the approved MTSRS extensions. All dependencies shall be pinned and managed via pnpm.
