<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
<template>
  <article class="about-page"><h1>关于 FoodDeliverySimulator</h1><p>这是一场完整的外卖体验模拟。你可以选餐、加购、虚拟支付，并观看商家备餐与骑手配送。</p><h2>体验说明</h2><p>所有餐厅、价格、评分、销量、骑手与订单均为演示数据。不会产生真实扣款、外部订单或真实配送。</p><p>购物车和订单保存在当前浏览器中。清除网站数据后，这些记录也会被清除。</p><nav aria-label="关于页面导航"><RouterLink to="/">回首页选餐</RouterLink><RouterLink to="/orders">查看订单</RouterLink></nav><details><summary>开发者资源</summary><RouterLink to="/design-system">查看视觉规范</RouterLink></details></article>
</template>
<style scoped>
.about-page { max-width: 72ch; padding: var(--space-7) var(--space-4); margin-inline: auto; }
h1 { margin: 0 0 var(--space-5); font-size: var(--fs-2xl); }
h2 { margin-top: var(--space-7); font-size: var(--fs-lg); }
p { color: var(--color-text-muted); line-height: var(--lh-loose); }
nav { display: flex; flex-wrap: wrap; gap: var(--space-5); }
a, summary { display: inline-flex; align-items: center; min-height: 44px; color: var(--color-accent-text); }
details { margin-top: var(--space-6); border-top: 1px solid var(--color-border); padding-top: var(--space-3); }
summary { cursor: pointer; }
details a { display: flex; }
</style>
