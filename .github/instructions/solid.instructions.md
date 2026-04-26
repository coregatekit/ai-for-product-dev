---
description: "Use when creating modules, structs, traits, components, or services. Applies SOLID design principles to Rust backend and TypeScript/React frontend code."
applyTo: "backend/src/**/*.rs, frontend/src/**/*.ts, frontend/src/**/*.tsx"
---

# SOLID Principles

## Single Responsibility Principle (SRP)

Every module, struct, or component has exactly one reason to change.

**Rust**
```rust
// BAD: OrderService handles business logic AND persistence
impl OrderService {
    pub fn place_order(&self, order: Order) -> Result<(), AppError> {
        self.validate(&order)?;
        self.db.insert(order)?; // persistence mixed in
        Ok(())
    }
}

// GOOD: Separate domain logic from infrastructure
impl OrderService {
    pub fn place_order(&self, order: Order) -> Result<(), AppError> {
        self.validate(&order)?;
        self.repository.save(order)?;
        Ok(())
    }
}
```

**TypeScript/React**
```tsx
// BAD: Component fetches, transforms, and renders in one place
function OrderList() { ... }

// GOOD: Hook owns data; component only renders
function useOrders() { ... }
function OrderList() { const orders = useOrders(); ... }
```

## Open/Closed Principle (OCP)

Open for extension, closed for modification. Add behaviour via new types, not by editing existing ones.

**Rust** — extend via traits, not `match` on an enum variant:
```rust
pub trait PricingStrategy {
    fn calculate(&self, base: f64) -> f64;
}

pub struct StandardPricing;
impl PricingStrategy for StandardPricing { ... }

pub struct DiscountPricing { pub discount: f64 }
impl PricingStrategy for DiscountPricing { ... }
```

**TypeScript** — extend via interfaces, not branching on type strings:
```typescript
interface Formatter { format(value: string): string }
class UpperCaseFormatter implements Formatter { ... }
class TrimFormatter       implements Formatter { ... }
```

## Liskov Substitution Principle (LSP)

Subtypes must be substitutable for their base type without altering correct behaviour.

- Never widen error conditions or narrow accepted inputs in an implementor.
- In Rust, ensure every `impl Trait` respects the documented contracts of the trait.
- In TypeScript, never narrow the return type to `never` or add runtime panics absent in the interface.

## Interface Segregation Principle (ISP)

Prefer small, focused traits/interfaces over large general-purpose ones.

**Rust**
```rust
// BAD: one big trait
pub trait Repository {
    fn find_by_id(&self, id: Uuid) -> Result<Order, AppError>;
    fn save(&self, order: &Order) -> Result<(), AppError>;
    fn delete(&self, id: Uuid) -> Result<(), AppError>;
    fn generate_report(&self) -> Result<Report, AppError>; // unrelated!
}

// GOOD: split by concern
pub trait OrderReader  { fn find_by_id(&self, id: Uuid) -> Result<Order, AppError>; }
pub trait OrderWriter  { fn save(&self, order: &Order)   -> Result<(), AppError>;   }
pub trait ReportReader { fn generate_report(&self)       -> Result<Report, AppError>; }
```

**TypeScript**
```typescript
// BAD
interface UserStore { getUser(): User; saveUser(u: User): void; sendEmail(u: User): void }

// GOOD
interface UserReader  { getUser(): User }
interface UserWriter  { saveUser(u: User): void }
interface EmailSender { sendEmail(u: User): void }
```

## Dependency Inversion Principle (DIP)

High-level modules must not depend on low-level modules. Both depend on abstractions.

**Rust** — inject trait objects or generics, never concrete implementations:
```rust
// BAD
pub struct OrderService {
    db: PostgresOrderRepository,
}

// GOOD
pub struct OrderService<R: OrderWriter + OrderReader> {
    repository: R,
}
```

**TypeScript/React** — inject dependencies through props or context, not direct imports of singletons:
```typescript
// BAD
import { apiClient } from '../api/client'
function useOrders() { return apiClient.get('/orders') }

// GOOD
function useOrders(fetcher: Fetcher) { return fetcher.get('/orders') }
```
