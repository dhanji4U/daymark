# Daymark

Daymark is a local-first desktop task app for people who want a calm, private way to manage daily work without turning planning into a complicated system.

It is built with React, Tauri, Rust, and SQLite, and it runs fully offline on your device.

## What Daymark does

- Create, edit, complete, and delete tasks by date
- Browse tasks with a clean daily view and calendar navigation
- Track consistency with a dashboard and heatmap
- Store all data locally in SQLite
- Export and import database backups from Settings

## Why it exists

In the age of AI, people already have plenty of tools that can generate plans, lists, and reminders. Daymark exists for a different job: it gives you a quiet place to act on those plans every day.

It is designed to stay simple:

- no accounts
- no cloud sync
- no background server
- no internet required
- no complicated setup
- no noise between you and the task

Daymark is for people who want:

- daily tasks organized by date
- a clear view of consistency over time
- private local storage
- a workflow that feels calm and predictable

## Product principles

- Track tasks, not time
- Optimize for completion, not long hours
- Use consistency as the main signal of progress
- Keep the workflow calm and low-friction
- Make every action obvious and local-first

## Current phase

Phase 1 focuses on the core experience:

- reliable local task management
- readable task interactions
- backup and restore
- lightweight open-source readiness

## Shortcuts

- `Cmd/Ctrl + N` - new task
- `Cmd/Ctrl + ArrowLeft` - previous day
- `Cmd/Ctrl + ArrowRight` - next day
- `Cmd/Ctrl + ,` - open Settings

## Development

Run the desktop app:

```bash
pnpm desktop:tauri
```

Run the frontend only:

```bash
pnpm desktop:dev
```

## Project structure

- `apps/client` - React desktop app and Tauri shell
- `apps/client/src-tauri` - Rust commands and SQLite storage
- `packages/core` - shared domain utilities and task types
- `packages/ui` - shared UI components

## Data and backups

- Data is stored locally on the device in a SQLite database
- Backups are exported as SQLite files
- Importing a backup replaces the current local database

## License

Daymark is released under the MIT License.
