<script setup lang="ts">
defineProps<{
  title: string
  hint?: string
}>()
</script>

<template>
  <section class="px-4 py-6">
    <p class="text-xs tracking-wide text-[var(--color-text-muted)]">页面占位</p>
    <h1 class="mt-1 text-xl font-semibold">{{ title }}</h1>
    <p class="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
      {{ hint ?? '业务内容尚未实现，当前仅用于确认路由与布局。' }}
    </p>
    <slot />
  </section>
</template>
