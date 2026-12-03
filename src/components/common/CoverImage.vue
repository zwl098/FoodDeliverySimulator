<script setup lang="ts">
import { ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { imageUrl } from '@/data'

const props = withDefaults(defineProps<{ imageId: string; alt: string; width?: number; priority?: boolean }>(), { width: 800, priority: false })
const failed = ref(false)
watch(() => [props.imageId, props.width], () => { failed.value = false })
</script>

<template>
  <span class="cover-image">
    <img v-if="!failed" :src="imageUrl(imageId, width)" :alt="alt" :loading="priority ? 'eager' : 'lazy'" :fetchpriority="priority ? 'high' : 'auto'" decoding="async" @error="failed = true">
    <span v-else class="image-fallback" role="img" :aria-label="alt + '，图片暂不可用'"><AppIcon name="plate" :size="28" /><span>图片暂不可用</span></span>
  </span>
</template>

<style scoped>
.cover-image { display: block; width: 100%; height: 100%; overflow: hidden; background: var(--color-surface-2); }
img { display: block; width: 100%; height: 100%; object-fit: cover; }
.image-fallback { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-2); width: 100%; height: 100%; min-height: 64px; padding: var(--space-2); color: var(--color-text-muted); text-align: center; }
.image-fallback span { font-size: var(--fs-xs); line-height: var(--lh-snug); }
</style>
