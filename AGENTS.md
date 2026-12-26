# EventHub – Workspace Rules (Week 1 Only)

## 1. Project Identity & Adaptation
- **Project Name**: EventHub – College Event Booking Platform
- **Track**: Adapted from the **E-commerce project track** in the college FSD guidance document.
- **EventHub Adaptation**: Use **college events** instead of e-commerce products (technical events, workshops, seminars, cultural events, and sports events). Keep the exact same Week 1 technical requirements from the guide.
- **Target Users**: College students and administrators.

## 2. Current Phase – Week 1 Only
**Week 1: Setup, Monorepo and AI-Assisted Workflow**

**Goal:** EventHub frontend and backend should both run on localhost and be connected.

### Week 1 Tasks & Current Workspace Status
1. **Set up Node.js, Git, VS Code, GitHub and Google Antigravity.** *(In workspace: `.git/` is initialized; verify GitHub/editor setup if needed.)*
2. **Create the monorepo with `client/` (Vite + React) and `server/` (Express).** *(Already completed — do not recreate.)*
3. **Create an Express server on port 5000.** *(Already completed in `server/src/index.js` — do not recreate.)*
4. **Add `GET /api/health` returning `{ ok: true }`.** *(Already completed in `server/src/index.js` — do not recreate.)*
5. **Add a root `.gitignore` and `.env.example`.** *(Already completed at project root — do not recreate.)*
6. **Create Antigravity workspace rules.** *(This `AGENTS.md` file.)*
7. **Connect the React frontend to the Express health API.** *(COMPLETED in `client/src/App.jsx` — fetches `GET http://localhost:5000/api/health`.)*
8. **Display an `API Connected` badge in the frontend.** *(COMPLETED in `client/src/App.jsx` and `client/src/App.css`.)*
9. **Create `project-brief.md`.** *(Already completed at project root — do not recreate.)*

### Strict Phase Rule
- Work **strictly on Week 1 only**.
- **Do not** start, build, or add tasks from **Week 2 or later**.
- **Do not** recreate any Week 1 task that is already completed.

## 3. Approved Technologies & Tools
- **Week 1 tools & stack**: Node.js, Git, VS Code, GitHub, Google Antigravity, Vite + React (`client/`), and Express (`server/`).
- **Already installed in this workspace**:
  - `client/`: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `eslint` (and ESLint plugins/globals)
  - `server/`: `express`, `cors`, `dotenv`
- **Overall project stack listed in `project-brief.md`** *(for awareness only — do not install early in Week 1)*: React, Vite, Tailwind CSS, Express, Prisma, and SQLite.
- **Strict Dependency Rule**: Do **not** add technologies, libraries, or packages outside the college FSD guidance document. Always ask first before installing any package.

## 4. Working Rules & Teaching Style
- **Check existing files first**: Always inspect the existing workspace files and setup before proposing or making any change.
- **Do not recreate completed work**: Leave finished files alone unless a fix or Week 1 task specifically requires updating them.
- **Explain in simple English**: Explain every step, concept, command, and file change in clear, beginner-friendly English.
- **Explain before modifying**: Never modify existing files or generate project code without first explaining what will change and waiting for approval.
- **No secrets in Git**: Keep real environment values in `.env` (ignored by `.gitignore`) and placeholders only in `.env.example`.
