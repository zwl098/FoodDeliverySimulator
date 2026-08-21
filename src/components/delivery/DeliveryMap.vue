<script setup lang="ts">
import type { MapMarker } from '@/composables/useFakeMap'

defineProps<{
  restaurant: MapMarker | null
  address: MapMarker | null
  courier: MapMarker | null
}>()
</script>

<template>
  <div class="map" aria-hidden="true">
    <span
      v-if="restaurant"
      class="pin shop"
      :style="{ left: `${restaurant.x}%`, top: `${restaurant.y}%` }"
    >
      店
    </span>
    <span
      v-if="address"
      class="pin home"
      :style="{ left: `${address.x}%`, top: `${address.y}%` }"
    >
      家
    </span>
    <span
      v-if="courier"
      class="courier"
      :style="{ left: `${courier.x}%`, top: `${courier.y}%` }"
    />
  </div>
</template>

<style scoped>
.map {
  position: relative;
  overflow: hidden;
  height: 220px;
  border-radius: var(--radius-md);
  background:
    linear-gradient(#efe8dc 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(90deg, #efe8dc 1px, transparent 1px) 0 0 / 28px 28px,
    #f3eee6;
}

.pin,
.courier {
  position: absolute;
  transform: translate(-50%, -50%);
}

.pin {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
}

.shop {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.home {
  background: #1a1614;
  color: #fff;
}

.courier {
  width: 14px;
  height: 14px;
  border: 2px solid #fff;
  border-radius: 999px;
  background: var(--color-accent);
  box-shadow: 0 0 0 6px rgb(255 90 31 / 18%);
}
</style>
