<script setup lang="ts">
import { computed } from 'vue'
import AddressBar from '@/components/home/AddressBar.vue'
import AddressPicker from '@/components/home/AddressPicker.vue'
import CategoryRow from '@/components/home/CategoryRow.vue'
import HeroCta from '@/components/home/HeroCta.vue'
import RecentOrderCard from '@/components/home/RecentOrderCard.vue'
import RestaurantCard from '@/components/home/RestaurantCard.vue'
import SearchEntry from '@/components/home/SearchEntry.vue'
import { addresses, categories, getRestaurant, restaurants, STAGE_CONFIG } from '@/data'
import { useOrderStore } from '@/stores/order'
import { useUiStore } from '@/stores/ui'
import { useUserStore } from '@/stores/user'

const user = useUserStore()
const ui = useUiStore()
const orderStore = useOrderStore()

const nearby = computed(() =>
  [...restaurants].sort((a, b) => b.monthlySales - a.monthlySales),
)

const inFlight = computed(() => orderStore.inFlightOrders[0] ?? null)

const inFlightRestaurantName = computed(() => {
  const order = inFlight.value
  if (!order) return ''
  return getRestaurant(order.restaurantId)?.name ?? '餐厅'
})

function selectAddress(id: string): void {
  user.setAddressId(id)
  ui.closeAddressPicker()
}
</script>

<template>
  <div class="home">
    <AddressBar
      :label="user.address?.label ?? '选择地址'"
      :detail="user.address?.detail ?? '请先选择收货地址'"
      @open="ui.openAddressPicker()"
    />
    <SearchEntry />
    <HeroCta />
    <RecentOrderCard
      v-if="inFlight"
      :order-id="inFlight.id"
      :restaurant-name="inFlightRestaurantName"
      :stage-label="STAGE_CONFIG[inFlight.delivery.status].label"
    />
    <CategoryRow :categories="categories" />
    <section class="nearby">
      <h2>附近餐厅</h2>
      <ul>
        <li v-for="item in nearby" :key="item.id">
          <RestaurantCard :restaurant="item" />
        </li>
      </ul>
    </section>
    <AddressPicker
      :open="ui.addressPickerOpen"
      :addresses="addresses"
      :selected-id="user.profile.addressId"
      @close="ui.closeAddressPicker()"
      @select="selectAddress"
    />
  </div>
</template>

<style scoped>
.nearby {
  padding: var(--space-3) var(--space-4) var(--space-6);
}

.nearby h2 {
  margin: 0 0 var(--space-3);
  font-size: 16px;
}

.nearby ul {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
