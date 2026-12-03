<script setup lang="ts">
import CoverImage from '@/components/common/CoverImage.vue'
import Price from '@/components/common/Price.vue'
import type { OrderItem } from '@/types'
defineProps<{ items: OrderItem[] }>()
</script>
<template>
  <ul class="order-items"><li v-for="item in items" :key="item.id"><div class="thumb"><CoverImage :image-id="item.imageId" :alt="item.foodName" :width="160" /></div><div class="copy"><strong>{{ item.foodName }}</strong><small v-if="item.optionSummary">{{ item.optionSummary }}</small><span class="quantity">数量 {{ item.quantity }}</span></div><Price :fen="item.unitPriceFen * item.quantity" compact /></li></ul>
</template>
<style scoped>
.order-items { margin: 0; padding: var(--space-4); border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); list-style: none; }
li { display: flex; align-items: center; gap: var(--space-3); padding-block: var(--space-3); }li + li { border-top: 1px solid var(--color-border); }
.thumb { flex: none; width: 60px; height: 60px; border-radius: var(--radius-sm); overflow: hidden; }.copy { flex: 1; min-width: 0; }strong { display: block; font-size: var(--fs-md); }small, .quantity { display: block; margin-top: var(--space-1); color: var(--color-text-muted); font-size: var(--fs-sm); }
</style>
