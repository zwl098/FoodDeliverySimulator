<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'
import CoverImage from '@/components/common/CoverImage.vue'
import type { CartFeedbackState } from '@/types/ui'
const props = defineProps<{ feedback: CartFeedbackState | null }>()
const emit = defineEmits<{ done: [id: number] }>()
const flight = ref<HTMLElement | null>(null)
let animation: Animation | null = null
watch(() => props.feedback, async value => {
  animation?.cancel()
  if (!value) return
  await nextTick()
  const element = flight.value
  if (!element || props.feedback?.id !== value.id) return
  const target = document.querySelector('[data-cart-target]')
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !target) { emit('done', value.id); return }
  const box = target.getBoundingClientRect()
  const x = box.x + box.width / 2 - value.x
  const y = box.y + box.height / 2 - value.y
  const styles = getComputedStyle(document.documentElement)
  animation = element.animate([
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
    { transform: 'translate(calc(-50% + ' + x + 'px), calc(-50% + ' + y + 'px)) scale(.25)', opacity: 0.35 },
  ], { duration: parseFloat(styles.getPropertyValue('--duration-cart-flight')) || 420, easing: styles.getPropertyValue('--ease-out').trim() || 'ease-out' })
  animation.onfinish = () => emit('done', value.id)
}, { flush: 'post' })
onUnmounted(() => animation?.cancel())
</script>
<template><span v-if="feedback" ref="flight" class="cart-flight" :style="{ left: feedback.x + 'px', top: feedback.y + 'px' }" aria-hidden="true"><CoverImage :image-id="feedback.imageId" alt="" :width="120" priority /></span></template>
<style scoped>
.cart-flight { position: fixed; z-index: var(--z-toast); width: 54px; height: 54px; overflow: hidden; border: 2px solid var(--color-surface); border-radius: var(--radius-full); pointer-events: none; transform: translate(-50%, -50%); box-shadow: var(--shadow-md); }
</style>
