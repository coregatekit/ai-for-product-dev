---
description: "Use when adding features, writing tests, or creating .feature files. Covers ATDD workflow, BDD scenario writing, Playwright step authoring, and Rust/TypeScript TDD cycle."
applyTo: "e2e/**/*.feature, e2e/steps/**/*.ts, backend/src/**/*.rs, frontend/src/**/*.test.ts, frontend/src/**/*.test.tsx"
---

# ATDD & TDD Practices

## Workflow: Outside-In (ATDD → TDD)

```
1. Write a failing .feature scenario  (acceptance test — e2e layer)
2. Run it — watch it fail
3. Write a failing unit test          (TDD inner loop — domain / component layer)
4. Write the minimum code to pass the unit test
5. Refactor
6. Repeat until the acceptance scenario passes
```

Never write production code without a failing test that demands it.

## Writing Gherkin Scenarios (`e2e/features/`)

- **One scenario per behaviour**, not per implementation detail.
- Use **Given / When / Then** strictly:
  - **Given** — preconditions and context (world state before the action)
  - **When** — the single action the user or system takes
  - **Then** — observable outcome (what the user sees, not what happened internally)
- Avoid implementation words (`click button id="#submit"`); use business language (`When the customer submits the order`).
- Keep scenarios independent — no shared mutable state between scenarios.
- Use **Background** for repeated Given steps shared across all scenarios in a feature.
- Use **Scenario Outline** + **Examples** for the same behaviour with different data.

```gherkin
Feature: Place an order

  Background:
    Given the customer is logged in

  Scenario: Successfully placing an order
    Given the customer has 2 items in their cart
    When the customer places the order
    Then the order confirmation page is displayed
    And the customer receives a confirmation email

  Scenario Outline: Cannot place an order below minimum value
    Given the cart total is <total>
    When the customer places the order
    Then an error message "<message>" is shown

    Examples:
      | total | message                        |
      | $0.00 | Your cart is empty             |
      | $0.99 | Minimum order value is $1.00   |
```

## Playwright Step Authoring (`e2e/steps/`)

- Steps must be **reusable** across scenarios — keep them generic, not scenario-specific.
- Use the `world` object (from `e2e/support/world.ts`) to share state within a scenario.
- One logical action per step implementation — no hidden side-effects.
- Assert with Playwright's `expect` — never use raw `throw` for assertion failures.
- Clean up test data in `After` hooks, not inside step definitions.

```typescript
// BAD: coupled to scenario detail
Given('the customer has 2 items in the cart', async function () { ... });

// GOOD: parameterised
Given('the customer has {int} items in their cart', async function (count: number) { ... });
```

## TDD Cycle — Rust (unit tests)

- Tests live in the same file as the code under test, inside `#[cfg(test)] mod tests { ... }`.
- Integration tests live in `backend/tests/`.
- Follow **Red → Green → Refactor** strictly — do not skip the refactor step.
- Test method names: `test_<unit>_<scenario>_<expected_result>`.

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_place_order_with_empty_cart_returns_empty_order_error() {
        let order = Order::new(vec![]);
        let result = place_order(order, &FakeRepository::new(), &FakeMailer::new());
        assert!(matches!(result, Err(OrderError::EmptyOrder)));
    }
}
```

- Use fakes/stubs for all I/O (database, email, HTTP) — no real I/O in unit tests.
- Do not use `unwrap()` in tests — use `?` with `-> Result<(), Box<dyn Error>>` or `assert!(result.is_ok())`.

## TDD Cycle — TypeScript / React (unit & component tests)

- Test files co-locate with source: `OrderList.test.tsx` next to `OrderList.tsx`.
- Use **Vitest** for unit and component tests; **Playwright** for E2E.
- Test names follow `describe('OrderList') / it('shows a message when the list is empty')`.
- Test behaviour, not implementation — do not assert on internal state or private methods.
- Mock only external dependencies (API calls, timers); never mock the unit under test.

```typescript
describe('useOrders', () => {
  it('returns an empty list when the API responds with no orders', async () => {
    const fetcher = { get: vi.fn().mockResolvedValue([]) };
    const { result } = renderHook(() => useOrders(fetcher));
    await waitFor(() => expect(result.current.orders).toEqual([]));
  });
});
```

## Test Quality Rules

- **One logical assertion per test** — multiple `expect` calls are fine when they assert one idea.
- **No test interdependence** — tests must pass in any order.
- **No sleeping** (`setTimeout`, `sleep`) in tests — use `waitFor` or retry assertions.
- **Tests must be fast** — unit tests < 100 ms each; flag anything slower.
- **Descriptive failure messages** — if `expect(x).toBe(y)` is cryptic on failure, add a message.
