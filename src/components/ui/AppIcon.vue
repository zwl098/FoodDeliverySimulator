<script setup lang="ts">
export type IconName =
  | 'home'
  | 'orders'
  | 'bag'
  | 'search'
  | 'plus'
  | 'minus'
  | 'close'
  | 'check'
  | 'chevron-left'
  | 'spark'
  | 'user'
  | 'plate'

withDefaults(
  defineProps<{
    name: IconName
    size?: number
  }>(),
  { size: 22 },
)
</script>

<template>
  <svg
    class="app-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <template v-if="name === 'home'">
      <path
        d="M4.5 10.8 12 4.5l7.5 6.3V19a1.5 1.5 0 0 1-1.5 1.5h-3.5v-5h-5v5H6A1.5 1.5 0 0 1 4.5 19z"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      />
    </template>
    <template v-else-if="name === 'orders'">
      <path
        d="M7 5.5h10A1.5 1.5 0 0 1 18.5 7v12L12 16.2 5.5 19V7A1.5 1.5 0 0 1 7 5.5Z"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      />
    </template>
    <template v-else-if="name === 'bag'">
      <path
        d="M6.5 8.5h11l-.8 10.2a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6.5 8.5Z"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      />
      <path
        d="M9 8.5V7a3 3 0 0 1 6 0v1.5"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>
    <template v-else-if="name === 'search'">
      <path
        d="M11 18.5a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        stroke-width="1.7"
      />
      <path
        d="m16.5 16.5 3 3"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>
    <template v-else-if="name === 'plus'">
      <path
        d="M12 6.5v11M6.5 12h11"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>
    <template v-else-if="name === 'minus'">
      <path
        d="M6.5 12h11"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>
    <template v-else-if="name === 'close'">
      <path
        d="m7 7 10 10M17 7 7 17"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>
    <template v-else-if="name === 'check'">
      <path
        d="m6.5 12.2 3.6 3.6 7.4-8"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </template>
    <template v-else-if="name === 'chevron-left'">
      <path
        d="m14.5 5.5-7 6.5 7 6.5"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </template>
    <template v-else-if="name === 'spark'">
      <path
        d="M12 3.5 13.6 9H19.5l-4.8 3.4 1.8 5.6L12 14.8 7.5 18l1.8-5.6L4.5 9h5.9z"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      />
    </template>
    <template v-else-if="name === 'user'">
      <path
        d="M12 12.2a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Z"
        stroke="currentColor"
        stroke-width="1.7"
      />
      <path
        d="M5.5 19.2a6.5 6.5 0 0 1 13 0"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>
    <template v-else-if="name === 'plate'">
      <circle cx="12" cy="13" r="7" stroke="currentColor" stroke-width="1.7" />
      <circle cx="12" cy="13" r="4.2" stroke="currentColor" stroke-width="1.4" />
      <path
        d="M8.2 7.2c.6-2.2 2-3.7 3.8-3.7s3.2 1.5 3.8 3.7"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>
  </svg>
</template>

<style scoped>
.app-icon {
  display: block;
  flex-shrink: 0;
}
</style>
