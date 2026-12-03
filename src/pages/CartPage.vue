<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import CartLine from '@/components/cart/CartLine.vue'
import FeeBreakdown from '@/components/cart/FeeBreakdown.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { getFood } from '@/data'
import { useCartStore } from '@/stores/cart'
import { formatFenCompact } from '@/utils/money'
import { optionSummary } from '@/utils/options'

const cart = useCartStore()

const rows = computed(() =>
  cart.lines.map((line) => {
    const food = getFood(line.foodId)
    return {
      line,
      name: food?.name ?? '已下架餐品',
      summary: food ? optionSummary(food, line.selectedOptions) : '',
    }
  }),
)

const remainFen = computed(() => {
  const min = cart.restaurant?.minOrderFen ?? 0
  return Math.max(0, min - cart.subtotalFen)
})
</script>

<template>
  <section class="page">
    <header class="head">
      <h1>购物车</h1>
      <p v-if="cart.restaurant">{{ cart.restaurant.name }}</p>
    </header>
    <EmptyState
      v-if="cart.lines.length === 0"
      title="购物车是空的"
      hint="去首页挑一家店，把模拟外卖加进来。"
    />
    <template v-else>
      <div class="card">
        <CartLine
          v-for="row in rows"
          :key="row.line.id"
          :name="row.name"
          :summary="row.summary"
          :unit-fen="row.line.unitPriceFen"
          :quantity="row.line.quantity"
          @update:quantity="cart.setQty(row.line.id, $event)"
          @remove="cart.removeLine(row.line.id)"
        />
      </div>
      <FeeBreakdown
        class="fees"
        :subtotal-fen="cart.subtotalFen"
        :delivery-fee-fen="cart.deliveryFeeFen"
        :packing-fee-fen="cart.packingFeeFen"
        :total-fen="cart.totalFen"
      />
      <p v-if="!cart.minOrderMet" class="tip">
        还差 {{ formatFenCompact(remainFen) }} 起送
      </p>
      <RouterLink
        v-if="cart.minOrderMet"
        class="checkout"
        to="/checkout"
      >
        去结算
      </RouterLink>
      <p v-else class="disabled">未满起送价</p>
    </template>
    <p class="home">
      <RouterLink to="/">回首页</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-5) var(--space-4) var(--space-6);
}

.head h1 {
  margin: 0;
  font-size: 22px;
}

.head p {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: 13px;
}

.card {
  margin-top: var(--space-4);
  padding: 0 var(--space-3);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.fees {
  margin-top: var(--space-4);
}

.tip,
.disabled {
  margin: var(--space-4) 0 0;
  color: var(--color-text-muted);
  font-size: 13px;
  text-align: center;
}

.checkout {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  margin-top: var(--space-4);
  border-radius: 999px;
  background: var(--color-accent);
  color: var(--color-on-primary);
  font-weight: 700;
  text-decoration: none;
}

.home {
  margin: var(--space-5) 0 0;
  text-align: center;
}

.home a {
  color: var(--color-accent-text);
  text-decoration: none;
}
</style>
