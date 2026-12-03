<script setup lang="ts">
import { onMounted, onUnmounted, provide, watch } from 'vue'
import AppShell from '@/layouts/AppShell.vue'
import { deliveryControlsKey, useDeliverySimulation } from '@/composables/useDeliverySimulation'
import { useNow } from '@/composables/useCountdown'
import { useCouponStore } from '@/stores/coupon'
import { useUserStore } from '@/stores/user'
import { disposeSound, unlockSound } from '@/utils/sound'

const simulation = useDeliverySimulation()
provide(deliveryControlsKey, simulation)
const coupons = useCouponStore()
const user = useUserStore()
const now = useNow(1000)
watch(now, value => coupons.tick(value), { immediate: true })
function unlockOnGesture(): void { if (user.preferences.soundEnabled) unlockSound() }
onMounted(() => {
  window.addEventListener('pointerdown', unlockOnGesture)
  window.addEventListener('keydown', unlockOnGesture)
})
onUnmounted(() => {
  window.removeEventListener('pointerdown', unlockOnGesture)
  window.removeEventListener('keydown', unlockOnGesture)
  disposeSound()
})
</script>
<template><AppShell /></template>
