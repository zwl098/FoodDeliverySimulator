<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ConfirmSheet from '@/components/common/ConfirmSheet.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import MenuItem from '@/components/restaurant/MenuItem.vue'
import RestaurantHero from '@/components/restaurant/RestaurantHero.vue'
import { foodsByRestaurant, getRestaurant } from '@/data'
import { useCartStore, type AddLineInput } from '@/stores/cart'
import type { Food } from '@/types'
import { useCartFeedback } from '@/composables/useCartFeedback'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const feedback = useCartFeedback()

const restaurant = computed(() => getRestaurant(String(route.params.id)))

const sections = computed(() => {
  const foods = restaurant.value ? foodsByRestaurant(restaurant.value.id) : []
  const order: string[] = []
  const map = new Map<string, Food[]>()
  for (const food of foods) {
    if (!map.has(food.section)) {
      order.push(food.section)
      map.set(food.section, [])
    }
    map.get(food.section)?.push(food)
  }
  return order.map((section) => ({ section, items: map.get(section) ?? [] }))
})

const pending = ref<AddLineInput | null>(null)

function tryAdd(food: Food, event: MouseEvent): void {
  if (food.optionGroups.length > 0) {
    void router.push({ name: 'food', params: { id: food.id } })
    return
  }
  const input: AddLineInput = { food, quantity: 1, selectedOptions: [] }
  if (cart.addLine(input) === 'restaurant-conflict') pending.value = input
  else feedback.added(food.imageId, event)
}

function confirmReplace(): void {
  if (!pending.value) return
  cart.clearAndAddLine(pending.value)
  feedback.added(pending.value.food.imageId)
  pending.value = null
}
</script>

<template>
  <EmptyState
    v-if="!restaurant"
    title="餐厅不存在"
    hint="这家店可能还没入驻模拟器。"
  />
  <article v-else class="page">
    <RestaurantHero :restaurant="restaurant" @back="router.back()" />
    <section v-for="block in sections" :key="block.section" class="section">
      <h2>{{ block.section }}</h2>
      <MenuItem
        v-for="food in block.items"
        :key="food.id"
        :food="food"
        @add="tryAdd(food, $event)"
      />
    </section>
    <ConfirmSheet
      :open="pending !== null"
      title="清空当前购物车？"
      :message="`购物车里是「${cart.restaurant?.name ?? '其他餐厅'}」的餐。换这家店会先清空。`"
      confirm-label="清空并加入"
      @confirm="confirmReplace"
      @cancel="pending = null"
    />
  </article>
</template>

<style scoped>
.page {
  padding-bottom: var(--space-6);
}

.section {
  padding: var(--space-4);
}

.section h2 {
  margin: 0;
  font-size: 15px;
}

@media (min-width: 1024px) { .section { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-3) var(--space-7); }.section h2 { grid-column: 1 / -1; font-size: var(--fs-lg); } }

</style>
