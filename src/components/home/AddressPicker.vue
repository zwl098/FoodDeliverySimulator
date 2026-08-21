<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import type { Address } from '@/types'

const props = defineProps<{
  open: boolean
  addresses: Address[]
  selectedId: string
}>()

const emit = defineEmits<{
  close: []
  select: [id: string]
}>()

function onKey(event: KeyboardEvent): void {
  if (event.key === 'Escape' && props.open) emit('close')
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="overlay">
        <button type="button" class="backdrop" aria-label="关闭地址选择" @click="emit('close')" />
        <section class="sheet" role="dialog" aria-labelledby="address-picker-title">
          <header class="sheet-head">
            <h2 id="address-picker-title">选择收货地址</h2>
            <button type="button" class="close" @click="emit('close')">完成</button>
          </header>
          <ul class="list">
            <li v-for="item in addresses" :key="item.id">
              <button
                type="button"
                class="row"
                :class="{ 'is-selected': item.id === selectedId }"
                @click="emit('select', item.id)"
              >
                <span class="row-label">{{ item.label }}</span>
                <span class="row-detail">{{ item.detail }}</span>
              </button>
            </li>
          </ul>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-sheet);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.backdrop {
  position: absolute;
  inset: 0;
  border: 0;
  background: rgb(26 22 20 / 36%);
}

.sheet {
  position: relative;
  padding: var(--space-4);
  padding-bottom: calc(var(--space-5) + env(safe-area-inset-bottom, 0px));
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-3);
}

.sheet-head h2 {
  margin: 0;
  font-size: 16px;
}

.close {
  min-height: 44px;
  padding: 0 var(--space-2);
  border: 0;
  background: transparent;
  color: var(--color-accent);
  font-weight: 600;
}

.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  min-height: 56px;
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin-bottom: var(--space-2);
  background: var(--color-bg);
  text-align: left;
}

.row.is-selected {
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
}

.row-label {
  font-weight: 600;
}

.row-detail {
  color: var(--color-text-muted);
  font-size: 12px;
}

@media (min-width: 768px) {
  .overlay {
    align-items: center;
    justify-content: center;
    padding: var(--space-6);
  }

  .sheet {
    width: min(480px, 100%);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-lg);
  }
}
</style>
