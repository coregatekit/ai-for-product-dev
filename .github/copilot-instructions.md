# Engineering Standards

This project follows SOLID, Clean Code, and ATDD practices across all layers.

## Stack

- **Backend**: Rust — domain logic lives in `backend/src/domain/`
- **Frontend**: TypeScript + React (Vite) — components in `frontend/src/`
- **E2E**: Playwright + Cucumber/Gherkin — scenarios in `e2e/features/`, steps in `e2e/steps/`

## Core Principles

- Apply SOLID principles to all new modules, structs, and components. See `.github/instructions/solid.instructions.md`.
- Follow Clean Code naming, function-size, and error-handling conventions. See `.github/instructions/clean-code.instructions.md`.
- Drive features with acceptance tests first (ATDD/TDD). See `.github/instructions/atdd.instructions.md`.

## Build & Test

```bash
# Backend
cd backend && cargo test

# Frontend
cd frontend && pnpm test

# E2E
cd e2e && pnpm test
```

## Conventions

- No `unwrap()` or `expect()` in production Rust code — propagate errors with `?` and typed `Result`.
- No `any` in TypeScript — use explicit types or generics.
- Commit messages follow Conventional Commits: `feat:`, `fix:`, `test:`, `refactor:`, `chore:`.
- Features start with a `.feature` file; implementation follows the failing test.
