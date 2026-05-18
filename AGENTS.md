# Daymark — Agent Guide

## Dev commands

| Command | What it does |
|---|---|
| `pnpm desktop:dev` | Vite dev server (frontend only, no Tauri) |
| `pnpm desktop:tauri` | Full Tauri desktop app (runs Vite + Rust backend) |
| `pnpm dev` | Turbo dev across all packages |
| `pnpm build` | Turbo build across all packages |
| `pnpm --filter @daymark/client build` | `tsc && vite build` for the client |

- **No test, lint, or typecheck scripts exist.** `pnpm lint` runs `turbo lint` but no package defines a lint script — it's a no-op.
- Package manager is `pnpm@10.28.0` — always use `pnpm`, never `npm`/`yarn`.

## Architecture

Monorepo (pnpm workspaces + Turborepo):

```
apps/client/         React 19 + Vite 7 + Tauri v2 (desktop app)
apps/web/            Static landing page (plain HTML, CDN Tailwind)
packages/core/       Shared domain types (`@daymark/core`)
packages/ui/         Shared UI components (`@daymark/ui`)
packages/typescript-config/  Shared tsconfig presets
```

### Key stack details

- **React 19**, **Vite 7**, **Tailwind CSS v4** (`@tailwindcss/vite` plugin, `@import "@daymark/ui/theme"` in CSS)
- **TanStack React Query v5** — queries defined in `features/*/queries.ts`, cache key factory in `lib/query/keys.ts`
- **React Router v7** — lazy-loaded pages via `createBrowserRouter`. Routes: `/` (Dashboard), `/task`, `/settings`
- **react-aria-components** for accessible UI primitives
- **Tauri v2** IPC via `@tauri-apps/api/core` `invoke()`. Dev server: `localhost:1420` (strict port, HMR on `1421` with `TAURI_DEV_HOST`)
- **Rust backend** — rusqlite (bundled SQLite), serde, chrono, uuid. DB at `app_data_dir/daymark.sqlite`
- **Fonts**: Clash Display (headings), Satoshi (body) — woff2 files in `packages/ui/public/fonts/`
- **`.env`** exists with `VITE_API_BASE_URL` — appears vestigial (app uses Tauri invoke, not HTTP)

### Directory conventions

```
apps/client/src/
  features/         Feature modules (TanStack Query hooks, API wrappers)
  lib/api/          Tauri invoke wrappers (tasks.api.ts, storage.api.ts, consistency.api.ts)
  lib/query/        QueryClient provider, cache keys
  pages/            Page components (lazy-loaded: dashboard, task, settings)
  layouts/          MainLayout (sidebar + mobile nav)
  components/       Sidebar, MobileHeader, MobileNav
  config/           Navigation config
```

### Rust backend (`apps/client/src-tauri/src/`)

| File | Role |
|---|---|
| `lib.rs` | Tauri builder, plugin init, DB setup |
| `commands.rs` | All `#[tauri::command]` handlers |
| `models.rs` | Serde structs (Task, input types, ApiResponse, HeatmapData) |
| `storage.rs` | SQLite CRUD, migrations, schema |

Tauri commands exposed: `create_task`, `list_tasks`, `update_task`, `delete_task`, `get_consistency_data`, `export_data`, `import_data`.

### Gotchas

- **Soft delete** — tasks use `is_deleted` flag, not hard DELETE. `list_tasks` always filters `WHERE is_deleted = 0`.
- **API response wrapper** — all commands return `ApiResponse<T>` with `{ success, message, data }`. The client unwraps `response.data`.
- **`src-tauri/gen/`** is generated code — never edit manually.
- **`apps/web/`** is a static HTML site (unrelated to the desktop app). Uses CDN Tailwind, no build step.
- **Backup/import** — `export_data` reads raw DB bytes, `import_data` writes them. Replaces the entire local DB.
- **CI/CD** — `.github/workflows/build-tauri.yml` builds Windows + Linux on push/PR to `main`. Tag push `v*` also creates a GitHub Release (draft) with installers.
- Agent directories (`.agent`, `.agents`, `.claude`, `.cursor`, `.gemini`, `.opencode`) are gitignored.
