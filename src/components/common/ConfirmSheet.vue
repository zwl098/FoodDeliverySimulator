<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()

function onKey(event: KeyboardEvent): void {
  if (event.key === 'Escape' && props.open) emit('cancel')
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
        <button type="button" class="backdrop" :aria-label="cancelLabel ?? '取消'" @click="emit('cancel')" />
        <section class="sheet" role="dialog" aria-labelledby="confirm-title">
          <h2 id="confirm-title">{{ title }}</h2>
          <p>{{ message }}</p>
          <div class="actions">
            <button type="button" class="ghost" @click="emit('cancel')">
              {{ cancelLabel ?? '取消' }}
            </button>
            <button type="button" class="primary" @click="emit('confirm')">
              {{ confirmLabel ?? '确定' }}
            </button>
          </div>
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
  padding: var(--space-5) var(--space-4) calc(var(--space-5) + env(safe-area-inset-bottom, 0px));
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  background: var(--color-surface);
}

.sheet h2 {
  margin: 0;
  font-size: 18px;
}

.sheet p {
  margin: var(--space-3) 0 var(--space-5);
  color: var(--color-text-muted);
  font-size: 14px;
  line-height: 1.55;
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}

.ghost,
.primary {
  min-height: 44px;
  border-radius: var(--radius-md);
  font-weight: 600;
}

.ghost {
  border: 1px solid var(--color-border);
  background: var(--color-bg);
}

.primary {
  border: 0;
  background: var(--color-accent);
  color: #fff;
}

@media (min-width: 768px) {
  .overlay {
    align-items: center;
    justify-content: center;
    padding: var(--space-6);
  }

  .sheet {
    width: min(420px, 100%);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-lg);
  }
}
</style>
