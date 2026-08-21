<script setup lang="ts">
import { imageUrl } from '@/data'

withDefaults(
  defineProps<{
    imageId: string
    alt: string
    width?: number
  }>(),
  { width: 800 },
)
</script>

<template>
  <img
    class="cover-image"
    :src="imageUrl(imageId, width)"
    :alt="alt"
    loading="lazy"
    decoding="async"
  >
</template>

<style scoped>
.cover-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
