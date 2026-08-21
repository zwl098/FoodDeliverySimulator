# FoodDeliverySimulator Development Rules

Canonical spec for humans and agents. Cursor also loads `.cursor/rules/*.mdc` — keep those files aligned with this document. Git commit **message format** lives only in `.cursorrules`.

---

## 1. Product

Product name: **FoodDeliverySimulator**

A virtual food delivery simulator. The user goes through a real-app journey:

Browse food → Restaurant → Food detail → Cart → Checkout → Simulated order → Merchant prepares → Courier pickup → Delivery → Live courier position → Arrival → Delivered → the food never actually arrives

No real payment. No real external order. No real delivery.

The product must **feel** like a consumer food delivery app. The twist (food never arrives) belongs in the delivered/arrived experience, not by making earlier steps feel fake.

Allowed: virtual pay sheet, mock map/GPS/courier, Pinia + `localStorage`.

Forbidden: WeChat/Alipay/Stripe, courier APIs, Amap/Google/Mapbox SDKs, backend checkout.

---

## 2. Tech stack

| Tool | Role |
|---|---|
| Vue 3 | UI |
| TypeScript | Types |
| Vite | Bundler |
| Pinia | App state |
| Vue Router | Routes |
| UnoCSS | Utility CSS |
| pnpm | Package manager |

- Composition API only. New SFCs: `<script setup lang="ts">`.
- Do not add another frontend framework.
- Do not add a backend, BFF, or HTTP API for orders/payment.
- Install and run with **pnpm** only (`pnpm`, `pnpm add`, `pnpm dev`). Do not use npm or yarn lockfiles.

---

## 3. Directory structure

All app code lives under `src/`. Do not put pages, stores, or components at the repo root.

```text
src/
  main.ts
  App.vue
  pages/              # route-level composition only
  components/         # reusable UI, grouped by domain
    common/
    home/
    restaurant/
    food/
    cart/
    checkout/
    delivery/
    layout/
  layouts/            # app chrome (shell, tab bar region)
  router/             # Vue Router
  stores/             # Pinia
  composables/        # reusable business / simulation logic
  data/               # mock datasets + delivery stage config
  types/              # shared domain types
  utils/              # pure helpers (money, id, storage)
  styles/             # tokens, transitions
```

Planned routes (do not implement in the spec phase):

| Route | Page |
|---|---|
| `/` | Home |
| `/search` | Search |
| `/category/:id` | Category |
| `/restaurant/:id` | Restaurant |
| `/food/:id` | Food detail |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/track/:orderId` | Tracking (map + stages) |
| `/arrived/:orderId` | Arrived / twist |
| `/orders` | Order list |
| `/recipes` | Recipes (optional content) |
| `/about` | About / disclaimer |

Planned Pinia stores: `user`, `cart`, `order`, `ui` (shared chrome only).

Planned composables: `useCart`, `useOrder`, `useDelivery`, `useFakeMap`, `useCountdown`. Do not add a composable that only re-exports a store.

---

## 4. Component rules

- `pages/` wire stores, composables, and navigation. They do not own large markup blocks or mock catalogs.
- `components/` receive data via props and notify via emits. No hidden Pinia writes in presentational components unless the component is a documented store-connected control (e.g. cart stepper used in many places — prefer passing handlers).
- Do not create `containers/`.
- Split a Vue file when it is hard to follow. Soft limit: **~200 lines** in the template+script of one SFC; split sooner if it mixes unrelated UI.
- Typed `defineProps` / `defineEmits`. No untyped `$attrs` event maps for core actions.
- Reuse `common/` primitives (price, qty stepper, cover image, empty state) before inventing new ones.

```vue
<!-- ❌ page owns catalog + cart math + markup -->
<!-- ✅ page loads restaurant from data/store, template uses <RestaurantHero> <MenuItem> -->
```

---

## 5. TypeScript

- `strict` TypeScript. No `any`. No `as` to silence errors.
- Domain models (`Restaurant`, `Food`, `Cart`, `Order`, `Delivery`, `DeliveryStatus`, `Driver`) live in `src/types/domain.ts`. UI-only shapes live in `src/types/ui.ts`.
- Prefer `interface` for object shapes, `type` for unions/aliases.
- Public functions: typed params and return values.
- Do not weaken `src/types/` to fix one call site.

```ts
type DeliveryStatus =
  | 'ORDER_PLACED'
  | 'PREPARING'
  | 'READY_FOR_PICKUP'
  | 'DRIVER_PICKING_UP'
  | 'ON_THE_WAY'
  | 'NEARBY'
  | 'DELIVERED'
```

---

## 6. Pinia

- One store per domain. Use **setup stores** (`defineStore('cart', () => { ... })`) to match Composition API.
- Stores hold application state and the operations that change it (add line, place order, advance stage).
- Do not duplicate store state in several components.
- Do not put purely visual state in Pinia (hover, input caret, one-off accordion). Shared chrome (tab, address picker open) may live in `ui`.
- Persistence goes through `src/utils/storage.ts`, not raw `localStorage` scattered in components.
- Components should not compute order totals three different ways; expose getters from the cart/order store or a composable.

---

## 7. Mock data

- Catalogs and configs live in `src/data/` (`restaurants`, `foods`, `categories`, `drivers`, `addresses`, `recipes`, delivery stage timings).
- Never hardcode large datasets inside Vue pages/components.
- IDs are stable strings. Images are referenced from a single image helper/module, not random unsplash URLs pasted in templates.
- Delivery stages and `durationMs` are configuration, not UI copy.

---

## 8. Animation

- Motion explains state change (stage advance, sheet open, courier move). No decorative spam.
- Prefer CSS and Vue `<Transition>`.
- `requestAnimationFrame` only for continuous movement (fake map).
- **Cleanup is mandatory:** every `requestAnimationFrame`, `setTimeout`, `setInterval`, and event listener started in setup/`onMounted` must be cleared in `onUnmounted` (or the composable's stop handle).
- Delivery timers live in `useDelivery` / store, not in page `onMounted`.

```ts
onMounted(() => {
  timer = window.setTimeout(tick, ms)
})
onUnmounted(() => {
  window.clearTimeout(timer)
  if (raf) cancelAnimationFrame(raf)
})
```

---

## 9. Responsive design

- Mobile-first CSS. Primary canvas is a **PC website**, not a phone-app column.
- Breakpoints: **375 / 390 / 414 / 768 / 1440**.
- Desktop (≥768): full-width top header + centered content (`max-width` 1080px at 768, 1280px at 1440).
- Bottom tab / cart dock only below 768px, and must account for safe-area inset.
- Touch targets ≥ 44px.
- Spacing, type, radius, shadows, buttons, cards come from `src/styles/tokens.css` + UnoCSS theme. Do not invent a new visual language per screen.

---

## 10. Git

- Commit **one-line messages** follow `.cursorrules`: `<type>(<scope>): <中文描述>` (e.g. `feat(cart): 新增购物车数量步进器`).
- `type` / `scope` English lowercase; description Simplified Chinese; verb start; no trailing punctuation.
- Do not commit `node_modules`, `dist`, `.env`, editor junk (see `.gitignore`).
- Do not change git config, skip hooks, or force-push `main` unless explicitly asked.
- Prefer small commits that match one intent. Do not mix spec-only work with feature implementation.
- Package manager lockfile: **pnpm-lock.yaml** only.

---

## 11. Forbidden

- `any`, unnecessary assertions, Options API in new code.
- Extra UI frameworks; extra deps for trivial helpers.
- Business rules (fees, ETA, stage machine) embedded in presentational components.
- Mock catalogs inlined in pages.
- Real payment, real maps, real courier/order APIs, real backend.
- Giant components, `containers/` directory, over-abstract factories/plugin systems.
- Rewriting unrelated files; drive-by refactors of working code.
- Removing features unless asked.
- Architecture changes without explaining why first.
- Large edits without reading existing code.
- `requestAnimationFrame` / `setTimeout` / `setInterval` without unmount cleanup.
- npm/yarn as the install tool; adding Express/Nest/Supabase “just in case”.

---

## Delivery simulation

Deterministic engine in `src/simulation/delivery/`.

- Times come from `STAGE_CONFIG` / `DeliveryConfig` only.
- `DeliverySimulationEngine.tick(now)` has no timers.
- One `requestAnimationFrame` loop in `useDeliverySimulation`; cancel on unmount.
- Pages must not create their own delivery timers.

`ORDER_PLACED` → `PREPARING` → `READY_FOR_PICKUP` → `DRIVER_PICKING_UP` → `ON_THE_WAY` → `NEARBY` → `DELIVERED`
