# FoodDeliverySimulator

Virtual food delivery simulator. Full journey:

Browse → Order → Prepare → Pickup → Delivery → Delivered

No real payment, no real delivery, no real external orders.

## Stack

Vue 3 · TypeScript · Vite · Pinia · Vue Router · UnoCSS · Composition API (`<script setup lang="ts">`)

## Agent rules

Follow `.cursor/rules/*.mdc`. Do not duplicate or override those files here.

| Rule | When |
|---|---|
| `product.mdc` | always — product boundary |
| `stack.mdc` | always — tech stack |
| `change-discipline.mdc` | always — scope and dependencies |
| `typescript.mdc` | always — typing |
| `ui.mdc` | always — UI, copy, animation |
| `architecture.mdc` | `src/` layout, state, mock data |
| `delivery.mdc` | delivery simulation files |

Git commit message format lives in `.cursorrules` only.
