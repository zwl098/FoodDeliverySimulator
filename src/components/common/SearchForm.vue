<script setup lang="ts">
import { ref, useId, watch } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
const props = defineProps<{ query: string }>()
const emit = defineEmits<{ search: [query: string] }>()
const draft = ref(props.query)
const inputId = useId()
watch(() => props.query, value => { draft.value = value })
function clear(): void { draft.value = ''; emit('search', '') }
</script>
<template>
  <form class="search-form" role="search" @submit.prevent="emit('search', draft)">
    <label :for="inputId">搜索餐厅或菜品</label>
    <div class="search-controls">
      <div class="input-wrap"><AppIcon name="search" :size="20" /><input :id="inputId" v-model="draft" type="search" maxlength="80" placeholder="试试拉面、汉堡或下午茶" enterkeyhint="search" autocomplete="off"></div>
      <AppButton type="submit">搜索</AppButton>
      <AppButton v-if="query" variant="ghost" @click="clear">清除</AppButton>
    </div>
  </form>
</template>
<style scoped>
.search-form { display: grid; gap: var(--space-2); }
label { font-weight: var(--fw-semibold); }
.search-controls { display: flex; align-items: center; gap: var(--space-2); }
.input-wrap { display: flex; align-items: center; gap: var(--space-2); flex: 1; min-width: 0; padding-inline: var(--space-3); border: 1px solid var(--color-border-strong); border-radius: var(--radius-full); background: var(--color-surface); }
input { width: 100%; min-width: 0; min-height: 48px; border: 0; background: transparent; font-size: var(--fs-md); }
.input-wrap:focus-within { outline: 2px solid var(--color-ring); outline-offset: 2px; }
input:focus-visible { outline: none; }
</style>
