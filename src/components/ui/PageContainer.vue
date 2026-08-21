<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: 'div' | 'main' | 'section'
    bleed?: boolean
  }>(),
  { as: 'div', bleed: false },
)
</script>

<template>
  <component :is="as" class="page-container" :class="{ 'is-bleed': bleed }">
    <slot />
  </component>
</template>

<style scoped>
.page-container {
  width: 100%;
  max-width: var(--page-max);
  margin-inline: auto;
  padding: var(--space-5) var(--spacing-page) var(--space-8);
}

.page-container.is-bleed {
  max-width: none;
  padding: 0;
}

@media (min-width: 768px) {
  .page-container:not(.is-bleed) {
    padding-top: var(--space-8);
    padding-bottom: var(--space-10);
  }
}
</style>
