<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CoverImage from '@/components/common/CoverImage.vue'
import Price from '@/components/common/Price.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { STAGE_CONFIG } from '@/data'
import type { Order } from '@/types'
defineProps<{ order: Order }>()
const emit = defineEmits<{ reorder: [order: Order] }>()
</script>
<template>
  <article class="order-card">
    <RouterLink class="order-main" :to="{ name: 'order-detail', params: { orderId: order.id } }">
      <div class="thumb"><CoverImage :image-id="order.items[0]?.imageId ?? 'missing'" :alt="order.restaurantName" :width="240" /></div>
      <div class="copy"><div class="title"><h2>{{ order.restaurantName }}</h2><span class="status">{{ STAGE_CONFIG[order.delivery.status].label }}</span></div><p class="items">{{ order.items.map(item => item.foodName + ' ×' + item.quantity).join('，') }}</p><time :datetime="new Date(order.placedAt).toISOString()">{{ new Date(order.placedAt).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) }}</time></div>
    </RouterLink>
    <footer><div><span class="paid">模拟支付 <Price :fen="order.totalFen" compact /></span><small v-if="order.totalDiscountFen > 0" class="saved">这一单省了 <Price :fen="order.totalDiscountFen" compact /></small></div><div class="actions"><RouterLink v-if="order.delivery.status !== 'DELIVERED'" class="track" :to="{ name: 'track', params: { orderId: order.id } }">查看配送</RouterLink><AppButton size="sm" variant="outline" @click="emit('reorder', order)">再来一单</AppButton></div></footer>
  </article>
</template>
<style scoped>
.order-card { padding: var(--space-4); border: 1px solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-surface); }.order-main { display: flex; align-items: flex-start; gap: var(--space-4); color: inherit; text-decoration: none; }.thumb { flex: none; width: 72px; height: 72px; border-radius: var(--radius-sm); overflow: hidden; }.copy { flex: 1; min-width: 0; }.title { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: var(--space-2); }h2 { margin: 0; font-size: var(--fs-lg); }.status { color: var(--color-accent-text); font-size: var(--fs-sm); }.items { margin: var(--space-2) 0; color: var(--color-text-muted); font-size: var(--fs-sm); line-height: var(--lh-body); }time { color: var(--color-text-muted); font-size: var(--fs-xs); }
footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); margin-top: var(--space-4); padding-top: var(--space-3); border-top: 1px solid var(--color-border); }.paid { font-size: var(--fs-sm); }.paid :deep(.price) { font-weight: var(--fw-bold); }.saved { display: block; margin-top: var(--space-1); color: var(--color-success); font-size: var(--fs-sm); }.actions { display: flex; align-items: center; gap: var(--space-3); }.track { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-accent-text); font-size: var(--fs-sm); }.actions :deep(button) { min-height: 44px; }
</style>
