# Web App (`apps/web`)

Main Next.js web application for Project-Armin (runs on `http://localhost:3000`).

- `/` — Main web landing page with quick links to Admin and Dev Playground
- `/dev` — Redirects to `/playground`
- `/playground` (`app/(dev)/playground/page.tsx`) — Developer playground & redirect source hub
- `/admin` — Redirects to the Admin app (`NEXT_PUBLIC_ADMIN_URL`, default `http://localhost:3001`)
