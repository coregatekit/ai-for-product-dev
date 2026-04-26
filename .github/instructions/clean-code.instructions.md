---
description: "Use when writing or reviewing any Rust or TypeScript code. Enforces Clean Code naming, function size, error handling, and readability conventions."
applyTo: "backend/src/**/*.rs, frontend/src/**/*.ts, frontend/src/**/*.tsx"
---

# Clean Code Conventions

## Naming

- Names must reveal intent. Prefer `calculate_total_price` over `calc`, `process`, or `do_thing`.
- Boolean names start with a verb: `is_valid`, `has_discount`, `can_ship`.
- Avoid noise words: `order_data`, `order_info`, `order_object` → just `order`.
- Constants are SCREAMING_SNAKE_CASE in Rust; UPPER_SNAKE_CASE in TypeScript.

| Context | Rust | TypeScript |
|---------|------|------------|
| Type / struct | `PascalCase` | `PascalCase` |
| Function / method | `snake_case` | `camelCase` |
| Variable | `snake_case` | `camelCase` |
| Constant | `UPPER_SNAKE_CASE` | `UPPER_SNAKE_CASE` |
| Module / file | `snake_case` | `kebab-case` |

## Functions

- **One level of abstraction per function.** Don't mix high-level orchestration with low-level detail.
- **Small and focused.** If a function needs a comment to explain what a block does, extract that block.
- **Command vs Query separation.** Functions either change state *or* return a value — not both.
- **Avoid flag arguments.** `render(true)` is unclear; split into `render_bold()` and `render_plain()`.

**Rust**
```rust
// BAD: does too much, mixes abstraction levels
pub fn process_order(order: Order, db: &DB, mailer: &Mailer) -> Result<(), AppError> {
    if order.items.is_empty() { return Err(AppError::EmptyOrder); }
    let total = order.items.iter().map(|i| i.price * i.qty as f64).sum::<f64>();
    db.execute("INSERT INTO orders ...", &[...])?;
    mailer.send(&order.customer_email, "Order confirmed")?;
    Ok(())
}

// GOOD: each function has one job
pub fn place_order(order: Order, repo: &impl OrderWriter, mailer: &impl Mailer)
    -> Result<(), AppError>
{
    validate_order(&order)?;
    repo.save(&order)?;
    notify_customer(&order, mailer)?;
    Ok(())
}
```

## Error Handling

**Rust**
- No `unwrap()` or `expect()` in production code — use `?` to propagate.
- Define a typed error enum per domain boundary; use `thiserror` for derivation.
- Never silently swallow errors with `let _ = ...` unless there is a documented reason.

```rust
#[derive(Debug, thiserror::Error)]
pub enum OrderError {
    #[error("order is empty")]
    EmptyOrder,
    #[error("item {0} is out of stock")]
    OutOfStock(String),
    #[error(transparent)]
    Persistence(#[from] sqlx::Error),
}
```

**TypeScript**
- Functions that can fail return `Result<T, E>` (use a thin wrapper or `neverthrow`) or throw a typed error class.
- Never swallow errors in `catch` blocks without logging or re-throwing.
- Avoid returning `null` to signal absence — prefer `undefined` with an explicit return type.

## Comments

- Prefer self-documenting code over explanatory comments.
- **Do** comment *why* — non-obvious business rules, legal constraints, workarounds for external bugs.
- **Don't** comment *what* — that's what the code says.
- Remove commented-out code; that's what version control is for.

## No Magic Values

```rust
// BAD
if discount > 0.5 { ... }

// GOOD
const MAX_DISCOUNT_RATE: f64 = 0.5;
if discount > MAX_DISCOUNT_RATE { ... }
```

```typescript
// BAD
if (status === 3) { ... }

// GOOD
const ORDER_STATUS_SHIPPED = 3;
if (status === ORDER_STATUS_SHIPPED) { ... }
```

## DRY (Don't Repeat Yourself)

- Extract duplicated logic into a named function or a shared module.
- In React, duplicated JSX structure → extract a component; duplicated data logic → extract a custom hook.
- In Rust, duplicated iteration/transformation → extract a free function or add a method to the type.

## TypeScript-Specific

- No `any` — use explicit types, generics, or `unknown` with a type guard.
- Prefer `interface` for object shapes that may be extended; `type` for unions and aliases.
- Use `readonly` for data that should not be mutated after construction.
- Avoid non-null assertions (`!`) — narrow the type with a proper guard instead.

## Rust-Specific

- Prefer returning `Option<T>` over sentinel values (`-1`, `""`, `null`-equivalent).
- Keep `pub` surface minimal — default to private, expose only what callers need.
- Prefer `impl Trait` parameters over concrete types for testability.
- Use `clippy` warnings as errors in CI (`#![deny(clippy::all)]` in `lib.rs`/`main.rs`).
