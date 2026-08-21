<script setup lang="ts">
import Price from '@/components/common/Price.vue'

defineProps<{
  subtotalFen: number
  deliveryFeeFen: number
  packingFeeFen: number
  totalFen: number
}>()
</script>

<template>
  <dl class="fees">
    <div><dt>商品</dt><dd><Price :fen="subtotalFen" compact /></dd></div>
    <div><dt>配送费</dt><dd><Price :fen="deliveryFeeFen" compact /></dd></div>
    <div><dt>打包费</dt><dd><Price :fen="packingFeeFen" compact /></dd></div>
    <div class="total"><dt>合计</dt><dd><Price :fen="totalFen" compact /></dd></div>
  </dl>
</template>

<style scoped>
.fees {
  margin: 0;
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.fees div {
  display: flex;
  justify-content: space-between;
  margin-top: var(--space-2);
  font-size: 13px;
}

.fees div:first-child {
  margin-top: 0;
}

dt {
  margin: 0;
  color: var(--color-text-muted);
  font-weight: 400;
}

dd {
  margin: 0;
}

.total {
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-3);
  font-size: 15px;
  font-weight: 700;
}

.total dt {
  color: var(--color-text);
}
</style>
