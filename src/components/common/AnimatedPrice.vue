<script setup lang="ts">
import Price from './Price.vue'
import { formatFen } from '@/utils/money'
withDefaults(defineProps<{ fen: number; compact?: boolean }>(), { compact: false })
</script>
<template>
  <span class="animated-price" :aria-label="formatFen(fen)">
    <Transition name="amount-shift"><span :key="fen" class="amount" aria-hidden="true"><Price :fen="fen" :compact="compact" /></span></Transition>
  </span>
</template>
<style scoped>
.animated-price { display: inline-grid; vertical-align: baseline; font-variant-numeric: tabular-nums; }
.amount { grid-area: 1 / 1; }
.amount-shift-enter-active, .amount-shift-leave-active { transition: transform var(--duration-price) var(--ease-out), opacity var(--duration-price) var(--ease-out); }
.amount-shift-enter-from { opacity: 0; transform: translateY(.55em); }
.amount-shift-leave-to { opacity: 0; transform: translateY(-.55em); }
@media (prefers-reduced-motion: reduce) { .amount-shift-enter-active, .amount-shift-leave-active { transition: none; } }
</style>
