<script setup lang="ts">
import { useId } from 'vue'
import AppDialog from '@/components/common/AppDialog.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import type { Address } from '@/types'

defineProps<{ open: boolean; addresses: Address[]; selectedId: string }>()
const emit = defineEmits<{ close: []; select: [id: string] }>()
const titleId = useId()
</script>

<template>
  <AppDialog :open="open" :labelled-by="titleId" @close="emit('close')">
    <header class="sheet-head">
      <h2 :id="titleId">选择收货地址</h2>
      <AppButton variant="ghost" @click="emit('close')">完成</AppButton>
    </header>
    <ul class="list" aria-label="收货地址">
      <li v-for="item in addresses" :key="item.id">
        <button type="button" class="row" :class="{ 'is-selected': item.id === selectedId }" :aria-pressed="item.id === selectedId" @click="emit('select', item.id)">
          <span class="copy"><span class="row-label">{{ item.label }}</span><span class="row-detail">{{ item.detail }}</span></span>
          <AppIcon v-if="item.id === selectedId" name="check" :size="20" />
        </button>
      </li>
    </ul>
  </AppDialog>
</template>

<style scoped>
.sheet-head { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4); }
h2 { margin: 0; font-size: var(--fs-xl); }
.list { display: grid; gap: var(--space-2); margin: 0; padding: 0; list-style: none; }
.row { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); width: 100%; min-height: 72px; padding: var(--space-3); border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); text-align: left; }
.copy { display: grid; gap: var(--space-1); }
.row.is-selected { border-color: var(--color-accent-text); background: var(--color-accent-soft); color: var(--color-accent-text); }
.row-label { font-weight: var(--fw-semibold); }
.row-detail { color: var(--color-text-muted); font-size: var(--fs-sm); }
</style>
