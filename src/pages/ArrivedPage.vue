<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/common/EmptyState.vue'
import { getRestaurant } from '@/data'
import { useOrderStore } from '@/stores/order'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()
const order = computed(() => orderStore.getById(String(route.params.orderId)))
const restaurantName = computed(() =>
  order.value ? getRestaurant(order.value.restaurantId)?.name ?? '餐厅' : '',
)
watchEffect(() => {
  if (order.value && order.value.delivery.status !== 'DELIVERED') {
    void router.replace({ name: 'track', params: { orderId: order.value.id } })
  }
})
</script>

<template>
  <EmptyState
    v-if="!order"
    title="找不到这笔订单"
    hint="它可能只存在于某次未保存的模拟里。"
  />
  <article v-else-if="order.delivery.status === 'DELIVERED'" class="page">
    <h1>食物实际上不会送到</h1>
    <p class="receipt">订单编号 {{ order.id }}</p>
    <p class="lead">
      「{{ restaurantName }}」的订单状态已经变成已送达。没有骑手按门铃，也没有一份热餐出现在门口——这是一场完整的外卖体验模拟。
    </p>
    <p class="lead">
      浏览、加购、虚拟支付、备餐和轨迹都发生过。缺席的只有真实世界。
    </p>
    <RouterLink class="cta" to="/about">了解这个模拟器</RouterLink>
    <p class="links">
      <RouterLink to="/orders">查看订单</RouterLink>
      ·
      <RouterLink to="/">回首页</RouterLink>
    </p>
  </article>
</template>

<style scoped>
.page {
  padding: var(--space-6) var(--space-4);
}

.receipt {
  margin: 0;
  color: var(--color-accent-text);
  font-size: var(--fs-sm);
  font-weight: 700;
  letter-spacing: normal;
}

.page h1 {
  margin: var(--space-3) 0 0;
  font-size: 26px;
  line-height: 1.25;
}

.lead {
  margin: var(--space-4) 0 0;
  color: var(--color-text-muted);
  font-size: 15px;
  line-height: 1.65;
}

.cta {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  margin-top: var(--space-6);
  border-radius: 999px;
  background: var(--color-accent);
  color: var(--color-on-primary);
  font-weight: 700;
  text-decoration: none;
}

.links {
  margin: var(--space-4) 0 0;
  text-align: center;
  font-size: 13px;
}

.links a {
  color: var(--color-accent-text);
  text-decoration: none;
}

.page { max-width: 70ch; margin-inline: auto; }
.receipt { letter-spacing: normal; }
.links a { display: inline-flex; min-height: 44px; align-items: center; padding-inline: var(--space-2); }

</style>
