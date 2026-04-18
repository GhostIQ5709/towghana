# Cloudflare Workers Full-Stack Chat App Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/GhostIQ5709/towghana)

A production-ready, full-stack chat application template built with Cloudflare Workers, React, TypeScript, and shadcn/ui. Features Durable Objects for scalable, stateful entities (Users & Chat Boards), indexed listing, real-time messaging, and a modern UI with dark mode support.

## Features

- **Serverless Backend**: Cloudflare Workers with Hono routing and Durable Objects for multi-tenant state management.
- **Entity-Based Architecture**: Indexed entities for Users and ChatBoards with CRUD operations, pagination, and seeding.
- **Modern Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui components, TanStack Query for data fetching.
- **Real-time Chat**: Send/retrieve messages per chat board with optimistic updates.
- **Responsive Design**: Mobile-first, dark/light themes, animations, and glassmorphism effects.
- **Developer Experience**: Hot reload, type-safe APIs, error boundaries, and Bun-powered workflows.
- **Production-Ready**: CORS, error handling, logging, client error reporting, and one-click deployment.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide icons, TanStack Query, React Router, Sonner (toasts), Framer Motion.
- **Backend**: Cloudflare Workers, Hono, Durable Objects (SQLite-backed).
- **State & Data**: IndexedEntity pattern for lists, optimistic mutations.
- **Tools**: Bun (package manager), Wrangler (CLI), ESLint, TypeScript strict mode.

## Prerequisites

- [Bun](https://bun.sh/) installed (≥1.0)
- [Cloudflare CLI (Wrangler)](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (≥3.0)
- Cloudflare account with Workers enabled

## Installation

1. Clone the repository:
   ```
   git clone <your-repo-url>
   cd <project-name>
   ```

2. Install dependencies:
   ```
   bun install
   ```

3. (Optional) Generate Worker types:
   ```
   bun run cf-typegen
   ```

## Development

- Start the dev server (frontend + Workers proxy):
  ```
  bun dev
  ```
  Opens at `http://localhost:3000` (or `$PORT`).

- Lint the codebase:
  ```
  bun lint
  ```

- Build for production:
  ```
  bun build
  ```

Access the API at `/api/*` endpoints (proxied in dev).

## Usage Examples

### Frontend Data Fetching
Uses `api-client.ts` wrapper:
```ts
import { api } from '@/lib/api-client';

const users = await api<User[]>('/api/users?limit=10');
const chats = await api<Chat[]>('/api/chats');
```

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List users (paginated) |
| POST | `/api/users` | Create user `{name: string}` |
| GET | `/api/chats` | List chats (paginated) |
| POST | `/api/chats` | Create chat `{title: string}` |
| GET | `/api/chats/:id/messages` | List messages |
| POST | `/api/chats/:id/messages` | Send message `{userId: string, text: string}` |
| DELETE | `/api/users/:id` | Delete user |
| POST | `/api/users/deleteMany` | Bulk delete `{ids: string[]}` |

Full OpenAPI-like responses: `{success: boolean, data?: T, error?: string}`.

### Customization
- **Entities**: Extend `worker/entities.ts` (see `UserEntity`, `ChatBoardEntity`).
- **Routes**: Add to `worker/user-routes.ts`.
- **UI**: Replace `src/pages/HomePage.tsx`, use shadcn components from `@/components/ui/*`.
- **Sidebar**: Edit `src/components/app-sidebar.tsx` or remove `AppLayout`.

## Deployment

Deploy to Cloudflare Workers with one command:

```
bun deploy
```

Or use the [Cloudflare Dashboard](https://dash.cloudflare.com/).

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/GhostIQ5709/towghana)

**Post-Deploy**:
- Bind custom domain via Wrangler or Dashboard.
- Assets served as SPA with Worker-first routing.
- Durable Objects auto-migrate via `wrangler.jsonc`.

## Local Testing

Preview production build:
```
bun preview
```

## Contributing

1. Fork & clone.
2. Install deps: `bun install`.
3. Create feature branch.
4. Lint & test changes.
5. Submit PR.

Report issues via GitHub Issues.

## License

MIT License. See [LICENSE](LICENSE) for details.