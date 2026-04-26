# AI for product developer

Todo Web Application

A full-stack interactive todo list application.

## Stack

| Layer    | Technology                                                          |
|----------|---------------------------------------------------------------------|
| Backend  | Rust · Axum · SQLx (SQLite) · Tokio                                 |
| Frontend | React 19 · TypeScript · Vite                                        |
| Testing  | Vitest · RTL · MSW (unit/integration) · Playwright + Cucumber (E2E) |

## Features

- Add todos with an optional due date
- Delete todos
- Mark todos as done / pending
- Filter todos (All / Active / Completed)
- Due date display (formatted)

## Project Structure

```
todoweb/
├── backend/          # Rust Axum API
│   ├── migrations/   # SQLite migrations
│   └── src/
│       ├── domain/   # Todo, TodoFilter types
│       ├── repository/ # TodoRepository trait + SQLite impl
│       ├── service/  # TodoService (business logic)
│       └── handler/  # Axum HTTP handlers
├── frontend/         # React + TypeScript Vite app
│   └── src/
│       ├── api/      # fetch wrappers
│       ├── hooks/    # useTodos hook
│       ├── components/ # AddTodoForm, FilterBar, TodoItem
│       └── test/     # MSW handlers, Vitest setup
└── e2e/              # Playwright + Cucumber BDD tests
    ├── features/     # Gherkin feature files
    ├── steps/        # Step definitions
    ├── pages/        # Page Object Model
    └── support/      # World, hooks
```

## Getting Started

### Backend

```bash
cd backend
cargo run
# API runs on http://localhost:3000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173
```

### Unit / Integration Tests (Frontend)

```bash
cd frontend
npm test
```

### E2E Tests

Start both backend and frontend first, then:

```bash
cd e2e
npm install
npx playwright install chromium
npm test
```
