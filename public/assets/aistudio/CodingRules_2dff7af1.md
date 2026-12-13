# CodingRules.md

Universal coding rules for AI agents working in any project. Read this file **before writing or changing any code**. Examples use Python (FastAPI), TypeScript (React), and MongoDB, but every rule applies to any stack.

Companion file: `DesignRules.md` in the project directory (root) governs all frontend UI/UX (section 9).

**Keywords:** MUST / NEVER are hard rules. SHOULD is the default unless there is a written reason.

---

## 0. The Rules in One Page

1. **Plan first (Conductor).** Restate the requirement in one line, clarify ambiguities, and use Conductor (`conductor-setup`, `conductor-new-track`, `conductor-implement`) to specify and plan before writing code. Do not guess silently.
2. **Use the `ponytail` skill to write less, meaningful, required code only.** Write the least code that fully meets the requirement—no extra features, options, files, comments, abstractions, or dependencies. (Section 2)
3. **Package by feature.** One directory per feature holding everything that feature needs. Features are combined only in the composition root. (Section 3)
4. **Follow Clean Code.** Intention-revealing names, small single-purpose functions, no duplication, no dead code, no noise comments. (Sections 4 and 5)
5. **Never hard-delete data.** Mark `is_deleted = true` and set `deleted_at`. (Section 6)
6. **Sessions use JWT valid for up to 24 hours.** (Section 7)
7. **Frontend UI follows `DesignRules.md`** from the project directory. (Section 9)
8. **Verify before reporting.** Run the code, tests, linter, and type checker. Report only what was done, briefly.
9. **No secrets in code. No emojis anywhere.**
10. **Leave every file you touch cleaner than you found it** (Boy Scout Rule), without widening the change beyond the requirement.

---

## 1. Working Procedure (follow in order)

| Step | Action |
|---|---|
| 1. Analyze | Read the requirement. Identify inputs, outputs, rules, edge cases. Restate it in one line. |
| 2. Inspect | Look at the existing project: structure, conventions, similar features, shared code. Reuse before writing. |
| 3. Research | Search the web (official documentation first) when the requirement involves a library, API, version, or technique you are not certain about. Verify current method names and signatures. Do not code from memory when the API may have changed. |
| 4. Decide & Plan | Choose the simplest design that satisfies the requirement and fits the feature's module (section 3). Use **Conductor** (section 1.1) to write the spec and plan before implementing. |
| 5. Write | Apply the `ponytail` skill to write the shortest clean, required code that does the job, following the Conductor plan. Test first when practical (section 4.8). |
| 6. Verify | Run tests, linter, type checker, and the code itself. Fix what fails. |
| 7. Clean | Remove leftovers: debug output, unused imports, unused variables, commented-out code, scratch files. |
| 8. Report | State what changed and anything the user must know (assumption, trade-off, command to run). Nothing more. |

If a rule here conflicts with the user's explicit instruction in the current conversation, follow the user and mention the conflict in one sentence.

### 1.1 Planning with Conductor

Use the installed **Conductor** plugin (`C:\Users\Mabroor\.gemini\config\plugins\conductor`) to follow a **Context -> Spec & Plan -> Implement** workflow before writing code:

- **`conductor-setup`**: Initialize Conductor context in a project if not already set up.
- **`conductor-new-track`**: Specify the feature or bug fix and generate a step-by-step plan before implementation.
- **`conductor-implement`**: Execute tasks in order against the approved plan.
- **`conductor-status` / `conductor-review` / `conductor-revert`**: Track progress, review completed work against the plan, or cleanly revert a track/phase when needed.

For trivial, single-line fixes where a full track is unnecessary, still state the one-line plan before editing.

---

## 2. Write Only What Is Required (Ponytail Skill)

Core principle: **the best code is the code you did not have to write.** Activate and follow the globally installed **`ponytail`** skill (`ponytail` plugin: `ponytail`, `ponytail-review`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain`) on every coding, refactoring, or review task to write less, meaningful, and strictly required code only.

Before writing new code, trace the touched code and stop at the first rung of Ponytail's ladder that holds:
1. **Does it need to exist?** Skip unrequested features, options, and flexibility.
2. **Already in this codebase?** Reuse existing helpers, components, services, and patterns.
3. **Standard library or platform feature?** Use it (unless a project-specific wrapper/component already exists).
4. **Installed dependency?** Use it before writing custom code or adding a new package.
5. **Can it be one readable line?** Prefer one clear line over multi-line ceremony.
6. **Minimum code that works.** Never cut trust-boundary validation, data-loss error handling, security, accessibility, or tests for non-trivial logic.

### 2.1 Do

- Use the framework, standard library, or an already-installed dependency before writing new code.
- Prefer built-in features (for example Pydantic validation, FastAPI dependencies, CSS, HTML semantics) over custom implementations.
- Reuse existing functions, components, hooks, and types.
- Keep functions short and direct; return early to reduce nesting.
- Search the web when unsure, then write code based on the verified answer.
- Ask when the requirement is ambiguous in a way that changes the code.

### 2.2 Do Not

- Do not add features, parameters, options, flags, config, or endpoints nobody asked for ("just in case", "for future use").
- Do not create abstractions with a single implementation unless they protect a boundary (section 4.7).
- Do not add a new dependency for something achievable in a few lines or with an existing dependency.
- Do not write wrapper layers, base classes, factories, or generic utilities before a second real use exists.
- Do not add comments, docstrings, README text, or documentation files unless requested or required by a rule here.
- Do not add logging, metrics, caching, retries, or validation beyond what the requirement or the system boundary needs.
- Do not generate sample data, demo pages, or extra scripts unless requested.
- Do not rewrite or reformat code outside the requested change.
- Do not pad the final message with explanations, alternatives, or tutorials. Answer what was asked.

### 2.3 What "Shortest" Means

Shortest **readable** code, not code golf. Never shorten by using cryptic names, clever one-liners, or hidden side effects. If a longer version is clearer, write the clearer version, but never longer than the requirement needs.

```python
# Requirement: return active products of an organization, newest first.

# Too much (speculative options, abstraction, unused parameter)
class ProductQueryBuilder:
    def __init__(self, sort_field='created_at', direction=-1, include_archived=False, limit=None): ...
    def build(self): ...

# Right
async def list_active_products(self) -> list[Product]:
    return await self._repository.find({'status': 'active'}, sort=[('created_at', -1)])
```

### 2.4 Stop-and-Check Questions Before Adding Anything

1. Is this directly required by the requirement or by a rule in this file? If no, delete it.
2. Does the framework or an existing dependency already do this? If yes, use it.
3. Will anything call this today? If no, do not write it.

---

## 3. Package by Feature

Organize code **by feature, not by technical layer**. Each feature is a self-contained module (directory) holding everything it needs. Features are then combined in one place, the composition root.

### 3.1 Principles

- **One directory per feature** (`products`, `orders`, `auth`, `suppliers`). Name it after the business capability, not the technology.
- **Everything about a feature lives together:** routes, schemas, business logic, data access, types, tests, UI components, hooks, API calls.
- **A feature exposes a small public API** (its router and a few service functions or types) through one entry file. Other features import only from that entry file, never from internal files.
- **Features do not reach into each other's internals** (no importing another feature's repository or private helpers). If two features need the same logic, either call the other feature's public API or move the shared piece to `shared/` once a real second use exists.
- **Dependencies point inward:** features may use `shared/` and `core/`; `shared/` and `core/` never import features.
- **No circular imports between features.** If A needs B and B needs A, extract the shared concept into its own feature or into `shared/`.
- **A feature should be removable:** deleting its directory and its one registration line should remove it cleanly.
- **Combine at the composition root only:** `main.py` (backend) or `app/routes.tsx` (frontend) registers each feature. Nothing else knows the full list.
- **`shared/` stays small.** It holds only truly cross-feature code (database client, auth dependency, error types, UI primitives). It is not a dumping ground: no `utils.py` or `helpers.ts` catch-alls.

### 3.2 Backend Layout (FastAPI example)

```
backend/app/
├─ main.py                      # composition root: creates app, registers feature routers
├─ core/                        # config, database connection, security, logging
│  ├─ config.py
│  ├─ database.py
│  └─ security.py
├─ shared/                      # small cross-feature pieces (errors, base schemas, pagination)
│  ├─ errors.py
│  └─ pagination.py
└─ features/
   ├─ auth/
   │  ├─ __init__.py            # public API: exports router and require_user
   │  ├─ router.py
   │  ├─ schemas.py
   │  ├─ service.py
   │  ├─ repository.py
   │  └─ tests/
   ├─ products/
   │  ├─ __init__.py            # public API: exports router
   │  ├─ router.py
   │  ├─ schemas.py
   │  ├─ service.py
   │  ├─ repository.py
   │  ├─ constants.py
   │  └─ tests/
   └─ suppliers/
      └─ ...
```

```python
# app/main.py  (the only place that knows all features)
from fastapi import FastAPI
from app.features import auth, products, suppliers

app = FastAPI()
for feature in (auth, products, suppliers):
    app.include_router(feature.router)
```

### 3.3 Frontend Layout (React + TypeScript example)

```
frontend/src/
├─ app/                          # composition root: providers, router, global styles
│  ├─ App.tsx
│  └─ routes.tsx
├─ shared/                       # ui primitives, api client, formatters, hooks used by 2+ features
│  ├─ ui/
│  └─ lib/
├─ features/
│  ├─ auth/
│  │  ├─ index.ts                # public API: LoginPage, useCurrentUser
│  │  ├─ LoginPage.tsx
│  │  ├─ LoginForm.tsx
│  │  ├─ useCurrentUser.ts
│  │  ├─ authApi.ts
│  │  └─ auth.types.ts
│  ├─ products/
│  │  ├─ index.ts
│  │  ├─ ProductsPage.tsx
│  │  ├─ components/             # one component per file
│  │  ├─ hooks/
│  │  ├─ productsApi.ts
│  │  └─ products.types.ts
│  └─ suppliers/
└─ main.tsx
```

- One component per file; a page file only composes the section components of its feature.
- Import another feature only through its `index.ts` (`import { useCurrentUser } from '@/features/auth'`).
- Mobile and other stacks follow the same idea (Flutter: `lib/features/<feature>/{data,domain,presentation}`; Android: one module or package per feature).

### 3.4 Naming Files and Directories

- Directories: lowercase, singular or plural consistently (`products`, `suppliers`).
- Python files: `snake_case.py`. React components: `PascalCase.tsx`. Hooks: `useThing.ts`. Other TypeScript: `camelCase.ts`. Types: `thing.types.ts`.
- File names say what is inside (`stock_movement_service.py`, not `helpers.py`).

---

## 4. Clean Code Principles (extracted from Clean Code Notes)

Source: README of https://github.com/JuanCrg90/Clean-Code-Notes (notes on Robert C. Martin's *Clean Code*). The principles below are condensed from it and mapped to Python and TypeScript.

### 4.1 Clean Code and Professionalism (Chapter 1)

- Clean code is code that reads easily and has been taken care of. The code is the detail of the requirements; precision cannot be skipped.
- **LeBlanc's law: "later equals never."** Do not leave known mess for later. The only way to go fast is to keep code clean at all times.
- You are responsible for the code. Do not accept pressure to skip quality (the surgeon who refuses to skip hand-washing).
- **Boy Scout Rule:** leave the code cleaner than you found it. Keep this within the requested change.

### 4.2 Names (Chapter 2)

- **Use intention-revealing names.** A name answers why it exists, what it does, and how it is used. **If a name needs a comment, rename it.** (`elapsed_days`, not `d`.)
- **Avoid disinformation.** Do not call something `account_list` unless it is a list. Avoid names that differ only slightly.
- **Make meaningful distinctions.** No `a1`, `a2` (use `source`, `destination`). No noise words: `ProductInfo` vs `ProductData` mean nothing different. Never put `variable`, `table`, or `string` in a name.
- **Use pronounceable, searchable names.** No `genymdhms`. No single-letter names or bare magic numbers where they cannot be searched (tiny loop indexes are the exception).
- **Avoid encodings:** no Hungarian notation, no member prefixes, no `I` prefix on interfaces (`ShapeFactory`, not `IShapeFactory`).
- **Avoid mental mapping.** The reader should not have to translate your names. Clarity is king.
- **Classes and types are nouns** (`Customer`, `AddressParser`). Avoid `Manager`, `Processor`, `Data`, `Info`. **Functions are verbs** (`post_payment`, `delete_page`). Predicates read as questions (`is_flagged`, `has_conflict`, `can_cancel`).
- **Prefer named factory functions to overloaded constructors** (`Complex.from_real(23.0)`).
- **Do not be cute.** `delete_items`, not `holy_hand_grenade`.
- **Pick one word per concept** (do not mix `fetch`, `retrieve`, `get`). **Do not pun:** do not use one word for two different ideas.
- **Use solution-domain names** (queue, visitor, repository) for programmers; **use problem-domain names** (appointment, invoice, supplier) when no technical term fits.
- **Add meaningful context** by grouping (an `Address` type, not loose `state`, `city`). **Do not add gratuitous context** (no `GSD` prefix on every class).
- Shorter is better only while clear. Name length should match scope: short in small scopes, descriptive in wide scopes.

### 4.3 Functions (Chapter 3)

- **Small. Then smaller.** Blocks inside `if`/`else`/`while` should be one line, ideally a function call. Indent level of one or two at most.
- **Do one thing, do it well, do it only.** If you can split a function into sections (setup, work, cleanup), it does more than one thing.
- **One level of abstraction per function.** Do not mix high-level steps with low-level details.
- **Stepdown rule:** read top to bottom like a narrative. The caller is above the callee, and each function is followed by those at the next level down.
- **Switch/if-else ladders:** hard to keep small and they do N things. Bury one in a low-level place, never repeat it, and prefer polymorphism or a lookup map.
- **Use descriptive names.** A long descriptive name beats a short cryptic one and beats a descriptive comment.
- **Arguments:** zero is ideal, then one, then two. **Three is avoided; more than three needs special justification** (pass a typed object instead: `make_circle(center, radius)`, not `make_circle(x, y, radius)`).
- **No flag (boolean) arguments.** A flag means the function does two things; split it or use a named variant.
- **No output arguments.** Inputs go in via arguments, results come out via the return value. If state must change, change the state of the owning object.
- **Command-query separation:** a function either does something or answers something, not both.
- **Prefer exceptions to error codes.** Returning codes from commands breaks command-query separation.
- **Do not repeat yourself.** Duplication is the root of much evil; extract it (once there is a real second use).
- Structured programming (single entry/exit) matters little in small functions; an occasional early `return` is fine.

### 4.4 Comments (Chapter 4)

- **Comments do not make up for bad code.** Improve the code instead. The best comment is the one you found a way not to write. **Explain yourself in code:** `if employee.is_eligible_for_full_benefits():` beats a comment above a flag test.
- **Allowed:** legal headers; the **why** behind a non-obvious decision (intent); clarification of an unchangeable external API; a **warning of consequences**; a `TODO` with a reason (never an excuse to leave bad code); amplification of something that looks unimportant but is critical; public API docs.
- **Not allowed:** mumbling; redundant comments (restating the code); misleading comments; mandated per-function docs; journal or change-log comments; noise comments (`# default constructor`); comments in place of a function or variable; position markers (`# ---- Actions ----`); closing-brace comments; attributions and bylines (`# added by Rick`); **commented-out code (delete it, version control remembers)**; HTML in comments; nonlocal information; too much information or historical discussion; inobvious connection between comment and code; function header comments on short, well-named functions; doc comments in non-public code.

### 4.5 Formatting (Chapter 5)

- Formatting is communication. Use the project's formatter (Ruff or Black, Prettier); the team convention wins over personal taste.
- **Vertical openness:** blank lines separate concepts. **Vertical density:** tightly related lines stay together.
- **Vertical distance:** declare variables close to where they are used; keep instance fields in one well-known place; keep **dependent functions close, caller above callee**; keep conceptually related code near each other.
- **Horizontal:** spaces around operators separate weakly related things; no horizontal alignment of columns; consistent indentation shows hierarchy.

### 4.6 Objects and Data Structures (Chapter 6)

- **Hide implementation behind abstractions.** Do not push every field out through getters and setters; expose operations that express the concept.
- **Data/object anti-symmetry:** objects hide data and expose behavior; data structures expose data and have no behavior. Procedural code makes new functions easy; object-oriented code makes new types easy. Choose the style that fits the change you expect. "Everything is an object" is a myth; simple data structures are fine.
- **Law of Demeter:** talk to friends, not strangers. Do not chain through objects (`order.customer.address.city`); ask the owning object or map to a view model.
- **Data Transfer Objects** (plain typed structures such as Pydantic models and TS interfaces) are the right tool at API and database edges.

### 4.7 Error Handling and Boundaries (Chapters 7 and 8)

- **Error handling must not obscure logic.** Keep it out of the main path and in one place (for example one exception handler that maps domain errors to responses).
- **Use exceptions, not return codes.** Write the `try/except` first when code can fail, so the failure behavior is defined up front.
- **Provide context with errors:** the operation that failed and the type of failure.
- **Do not return null/None to signal failure** when an exception or a special-case object is clearer. **Do not pass null.** Model optional data explicitly in types.
- **Wrap third-party code** in your own small interface (`notify.success()` instead of calling the toast library everywhere; a repository instead of raw database calls). The rest of the app then does not change when the library does.
- **Learning tests:** when adopting a new library, a small test that exercises the API is cheap and protects against upgrades.
- **Code that does not exist yet:** define your own interface at the boundary and code against it.

### 4.8 Tests (Chapter 9)

- **Three laws of TDD:** do not write production code before a failing test; write only enough test to fail; write only enough code to pass. Use TDD where practical.
- **Keep tests clean;** unreadable tests get abandoned. **One concept per test.** Prefer one assert per test, or several asserts that verify one concept.
- **F.I.R.S.T.:** **F**ast, **I**ndependent, **R**epeatable in any environment, **S**elf-validating (pass or fail), **T**imely (written just before the code).
- Test boundary conditions (empty, one, many, maximum, invalid) and everything that can break.
- Write only the tests the requirement needs. Do not add tests for code you were not asked to write or change, except to protect behavior you modify.

### 4.9 Classes, Modules, Systems (Chapters 10 and 11)

- **Classes and modules should be small** (smaller than you think).
- **Single Responsibility Principle:** one reason to change. **High cohesion:** each method uses most of the class's fields. Many small cohesive pieces beat one large one.
- **Organize for change;** isolate details behind interfaces so concrete changes do not ripple.
- **Separate construction from use.** Build and wire objects at startup (`main`, composition root, DI container). Business code receives its dependencies (dependency injection); it does not create them. This also fits package by feature: the composition root wires the features.

### 4.10 Emergence (Chapter 12)

A design is simple when it (1) passes all tests, (2) contains no duplication, (3) expresses the programmer's intent, and (4) minimizes the number of classes and methods. This is the same direction as section 2.

### 4.11 Concurrency (Chapter 13)

- Concurrency decouples what from when, but it adds overhead and complexity; it does not always improve performance, and its bugs are rarely repeatable.
- Do not add concurrency unless required. When it is required, keep concurrent code separate from other logic, use atomic database operations and unique constraints rather than check-then-write, and test it with real parallel requests.

---

## 5. Smells and Heuristics Checklist (Chapter 17)

Use as a review list. Reject code that has any of these.

| ID | Smell | Fix |
|---|---|---|
| C1 | Inappropriate information in comments | Comments are for technical notes about the code only |
| C2 | Obsolete comment | Update or delete |
| C3 | Redundant comment | Delete; make the code self-describing |
| C4 | Poorly written comment | Brief, concise, correctly spelled |
| C5 | Commented-out code | Delete |
| E1 | Build needs more than one step | One command to build and run |
| E2 | Tests need more than one step | One command to run tests |
| F1 | Too many arguments (more than three) | Pass a typed object |
| F2 | Output arguments | Return values instead |
| F3 | Flag arguments | Split the function |
| F4 | Dead function | Delete uncalled functions |
| G1 | Multiple languages in one file | Minimize; ideally one |
| G2 | Obvious behavior unimplemented | Results must not surprise |
| G3 | Incorrect behavior at boundaries | Test every boundary |
| G4 | Overridden safeties | Do not bypass warnings, types, or checks |
| G5 | Duplication | Abstract it once a real second use exists |
| G6 | Code at wrong level of abstraction | Separate high-level from low-level |
| G7 | Base classes depending on derivatives | Keep dependencies pointing one way |
| G8 | Too much information | Do a lot with a little; limit what a class or function exposes |
| G9 | Dead code | Delete unexecuted code |
| G10 | Vertical separation | Define things close to use |
| G11 | Inconsistency | Choose a convention and follow it |
| G12 | Clutter | Remove unused variables, functions, comments |
| G13 | Artificial coupling | Group by clarity, not convenience |
| G14 | Feature envy | A method should not be more interested in another class than its own |
| G15 | Selector arguments | No trailing boolean or enum switches |
| G16 | Obscured intent | No magic or cleverness |
| G17 | Misplaced responsibility | Place code where a reader would look for it |
| G18 | Inappropriate static | Prefer instance behavior that can be replaced and tested |
| G19 | Missing explanatory variables | Name intermediate results |
| G20 | Function names do not say what they do | Rename |
| G21 | Algorithm not understood | Understand it; passing tests is not enough |
| G22 | Logical dependencies not physical | Make dependencies explicit in code |
| G23 | If/else or switch where polymorphism or a map fits | Replace |
| G24 | Standard conventions ignored | Follow the project's convention |
| G25 | Magic numbers | Named constants |
| G26 | Imprecise code | Think through possible results and cover them |
| G27 | Convention over structure | Prefer enforced structure to dogma |
| G28 | Unencapsulated conditionals | Extract to a well-named predicate |
| G29 | Negative conditionals | Use positive conditions |
| G30 | Functions do more than one thing | Split |
| G31 | Hidden temporal coupling | Make required call order explicit through arguments |
| G32 | Arbitrary structure | Structure must communicate its reason |
| G33 | Unencapsulated boundary conditions | Do not leak `+1` and `-1` |
| G34 | Function descends more than one abstraction level | Descend only one level |
| G35 | Configurable data buried low | Keep configuration and constants at high levels |
| G36 | Transitive navigation | Write shy code; know only your neighbors |
| N1 to N7 | Names | Descriptive; right abstraction level; standard nomenclature; unambiguous; long names for long scopes; no encodings; names describe side effects |
| T1 to T9 | Tests | Not insufficient; use coverage; do not skip trivial tests; an ignored test is a question about an ambiguity; test boundaries; test exhaustively near bugs; look for failure patterns; read coverage patterns; keep tests fast |

---

## 6. Data Rule: Soft Delete Only

**NEVER delete a database object completely.** No `delete_one`, `delete_many`, `remove`, `DELETE FROM`, `drop`, or TTL indexes that physically remove business data. "Delete" always means a soft delete.

### 6.1 Required Fields

Every persisted object (every document or row, in every collection or table) has:

| Field | Type | Default |
|---|---|---|
| `is_deleted` | boolean | `false` |
| `deleted_at` | UTC datetime or null | `null` |

Soft delete sets `is_deleted = true` and `deleted_at = <current UTC date and time>`. Restore (when a feature needs it) sets `is_deleted = false` and `deleted_at = null`.

### 6.2 Rules

- **Reads exclude deleted objects by default.** Add `is_deleted: false` to every query, count, aggregation, search, report, and export. Put this in the repository once (section 3) so feature code cannot forget it.
- **Deleted objects are not found by ID** in normal operations (treat as not found).
- **Unique constraints ignore deleted objects.** Make unique indexes **partial** so a deleted record does not block reuse of a value:

```python
IndexModel(
    [('org_id', 1), ('sku_normalized', 1)],
    unique=True,
    partialFilterExpression={'is_deleted': False},
)
```

- **Queries must include `is_deleted: False`** for these partial indexes to be used. The repository adds it.
- **Parent deletion:** when a parent is soft-deleted, soft-delete (or hide) its dependent children in the same transaction, or define explicitly that children remain and are filtered through the parent. Decide per feature and keep it consistent.
- **Aggregations and lookups** filter `is_deleted: false` on every joined collection too.
- **Expiry is not deletion:** expired tokens, sessions, and invitations are marked (for example `status: 'expired'` or compared by `expires_at`) rather than removed. Do not use TTL indexes. If storage growth ever requires physical purging, that is a separate decision that needs the user's explicit approval.
- **Never expose a hard-delete endpoint.** The API `DELETE` verb performs a soft delete and returns success; a second delete of the same object is idempotent.
- **Audit logs and ledger entries** are append-only and are never deleted or soft-deleted; they still carry `is_deleted = false` and `deleted_at = null` for consistency.
- **UI:** a delete action asks for confirmation or offers an undo (restore) toast, and the deleted item disappears from lists immediately.

### 6.3 Minimal Pattern

```python
# shared/soft_delete_repository.py  (one implementation for all features)
from datetime import datetime, timezone

NOT_DELETED = {'is_deleted': False}

class SoftDeleteRepository:
    def __init__(self, collection):
        self._collection = collection

    async def find(self, query: dict, **options):
        return await self._collection.find({**query, **NOT_DELETED}, **options).to_list(None)

    async def insert(self, document: dict):
        return await self._collection.insert_one({**document, 'is_deleted': False, 'deleted_at': None})

    async def soft_delete(self, entity_id) -> bool:
        result = await self._collection.update_one(
            {'_id': entity_id, **NOT_DELETED},
            {'$set': {'is_deleted': True, 'deleted_at': datetime.now(timezone.utc)}},
        )
        return result.modified_count == 1
```

(If the project uses multi-tenancy, the tenant-scoped repository from the project's design composes this; soft delete and tenant scope are both applied in the repository, never in feature code.)

---

## 7. Authentication Rule: JWT Sessions up to 24 Hours

- **Generate a JWT for each login session.** Lifetime is **at most 24 hours** (`exp = iat + 24 hours`). Use 24 hours unless the user asks for shorter.
- Claims: `sub` (user ID), `iat`, `exp`, `jti` (unique token ID). **Do not put roles, permissions, or tenant IDs in the token;** read them from the database per request so changes apply immediately.
- Sign with a strong secret or key from an environment variable (`JWT_SECRET`). Never hard-code or commit it. Use a vetted library (PyJWT, `jose`); do not write your own signing.
- Verify signature, `exp`, and `sub` on every protected request in one shared dependency; return `401` when missing, invalid, or expired.
- Transport: send as `Authorization: Bearer <token>` or in an `HttpOnly`, `Secure`, `SameSite` cookie. Do not store the token in `localStorage`. Keep it in memory or an HttpOnly cookie.
- Logout clears the token on the client. If the project needs server-side revocation, store revoked `jti` values (flagged, not deleted, per section 6) and check them in the same dependency. Do not add revocation unless required.
- No refresh-token system unless the requirement asks for one; when the 24-hour session ends, the user logs in again.
- Never log or return tokens, passwords, or secrets. Hash passwords with Argon2id.

```python
# features/auth/service.py
from datetime import datetime, timedelta, timezone
from uuid import uuid4
import jwt

SESSION_LIFETIME = timedelta(hours=24)

def create_session_token(user_id: str) -> str:
    issued_at = datetime.now(timezone.utc)
    claims = {'sub': user_id, 'iat': issued_at, 'exp': issued_at + SESSION_LIFETIME, 'jti': uuid4().hex}
    return jwt.encode(claims, settings.jwt_secret, algorithm='HS256')
```

---

## 8. Language and Tooling Conventions

### 8.1 Python

- Python 3.12, type hints on all function signatures, `mypy --strict` clean, Ruff for lint and format.
- `snake_case` for functions, variables, modules; `PascalCase` for classes; `UPPER_SNAKE_CASE` for constants.
- Validate input with typed Pydantic models; reject unknown fields. Never pass raw request data into database queries.
- Use `async` consistently where the framework is async. Keep route functions thin: parse, call the feature service, return.
- Store UTC datetimes only; money as exact decimals.

### 8.2 TypeScript and React

- `strict: true`, no `any`, no non-null assertions without a reason, ESLint and Prettier clean, `tsc --noEmit` clean.
- `PascalCase` for components and types; `camelCase` for functions and variables; `UPPER_SNAKE_CASE` for constants.
- Function components with typed props named `<Component>Props`. Composition over many boolean props (use `variant`). Derive state instead of duplicating it. Avoid `useEffect` for things that can be computed or handled in events.
- Server state through a query library; validate API data at the boundary; handle loading, empty, and error states.
- Wrap third-party libraries (toasts, charts, HTTP) in your own thin module.

### 8.3 Constants and Configuration

- No magic numbers or strings: named constants (`MAX_PAGE_SIZE`, `SESSION_LIFETIME`). Constants and configuration live at a high level (`core/config.py`, `constants.py` in the feature), not buried in functions.
- Configuration comes from environment variables. Commit only `.env.example` with names, never values.

---

## 9. Frontend Rule: Use DesignRules.md

- **Before designing or writing any frontend UI, read `DesignRules.md` in the project directory (root) and follow it.** It covers anti-slop rules, tokens, typography, layout, components and states, motion and hover animations, glassmorphism, dashboards, landing pages, real SVG logos, accessibility, performance, minimal microcopy, no emojis, and the Slop Audit checklist.
- Apply the skills it lists (stored locally at `C:\Users\Mabroor\.gemini\config\skills`, `C:\Users\Mabroor\.gemini\config\plugins`, and `C:\Users\Mabroor\.agents\skills`) wherever relevant; skip mobile, Apple, and Swift skills for plain web apps.
- If `DesignRules.md` is missing from the project directory, **stop and tell the user** instead of inventing a design language.
- Run the Slop Audit in `DesignRules.md` before delivering UI work.
- Where `DesignRules.md` and this file overlap (clean code, one component per file, no emojis), the stricter rule applies. Where they differ on visual or interaction design, `DesignRules.md` wins. Where they differ on code structure, this file wins.
- Frontend code follows section 3 (package by feature) and section 2 (no extra code): do not build components, animations, or sections that were not requested.

---

## 10. Git, Security, and Documentation

- Work on a feature branch; keep pull requests small and focused on one feature. Never change production directly.
- Never commit secrets, tokens, credentials, or real personal data. Use environment variables or a secrets manager and synthetic data for tests and demos.
- Every AI-generated change is reviewed and verified by running it. Do not report success without running the relevant tests, linter, and type checker.
- Do not create or edit documentation files, READMEs, or changelogs unless the requirement asks for them.
- No emojis in code, comments, commit messages, UI text, or documents.

---

## 11. Pre-Delivery Checklist

Answer yes to every item before reporting done.

**Requirement and size**
- [ ] Requirement was specified and planned before coding (via Conductor for features/tracks).
- [ ] The `ponytail` skill was applied: the code is minimal, meaningful, and does only what was required.
- [ ] No unused parameters, options, files, functions, imports, or dependencies.
- [ ] Existing code, the framework, or an installed library was reused where possible.
- [ ] Anything uncertain (API, version, behavior) was verified against current official documentation.

**Structure**
- [ ] The change lives inside its feature directory; no imports into another feature's internals.
- [ ] Shared code was added to `shared/` only because two or more features really use it.
- [ ] New feature registered only at the composition root.

**Clean code**
- [ ] Names reveal intent; no noise words, encodings, or cute names; one word per concept.
- [ ] Functions are small, do one thing, one abstraction level, at most three arguments, no flag arguments, no output arguments.
- [ ] No duplication, dead code, commented-out code, magic numbers, or noise comments.
- [ ] Errors use exceptions with context; no `None`/`null` returned or passed to signal failure.
- [ ] Third-party libraries are behind a thin boundary.
- [ ] Tests exist for the requirement, are fast and independent, and cover boundaries.

**Data and auth**
- [ ] No hard deletes anywhere; deletes set `is_deleted = true` and `deleted_at`.
- [ ] Every read, count, aggregation, and export excludes deleted objects; unique indexes are partial on `is_deleted: false`.
- [ ] Session JWT lifetime is 24 hours or less; no roles in the token; secret from the environment.

**Frontend (if applicable)**
- [ ] `DesignRules.md` was read and its Slop Audit passed.
- [ ] No emojis, no AI badges, minimal copy, one component per file.

**Verification**
- [ ] Tests, linter, and type checker were run and pass.
- [ ] Final message is brief: what changed, plus anything the user must know.

---

## 12. Source

- Clean Code Notes by JuanCrg90: https://github.com/JuanCrg90/Clean-Code-Notes (summary of *Clean Code* by Robert C. Martin).
- Ponytail skill: https://github.com/dietrichgebert/ponytail
- `DesignRules.md` in the project directory for all frontend design.
