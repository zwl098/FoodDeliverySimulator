<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = withDefaults(defineProps<{ open: boolean; labelledBy: string; busy?: boolean }>(), { busy: false })
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement | null>(null)
let returnFocus: HTMLElement | null = null
let previousOverflow = ''
let locked = false

function unlock(): void {
  if (!locked) return
  document.body.style.overflow = previousOverflow
  locked = false
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true })
}
function requestClose(): void {
  if (!props.busy) emit('close')
}
function onBackdrop(event: MouseEvent): void {
  const element = dialog.value
  if (!element || event.target !== element) return
  const box = element.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) requestClose()
}
function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    requestClose()
    return
  }
  if (event.key !== 'Tab' || !dialog.value) return
  const controls = [...dialog.value.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex="0"]')]
    .filter(element => element.getClientRects().length > 0)
  const first = controls[0]
  const last = controls[controls.length - 1]
  if (!first || !last) {
    event.preventDefault()
    dialog.value.focus()
  } else if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.value)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
watch(() => props.open, async () => {
  await nextTick()
  const element = dialog.value
  if (!element) return
  if (props.open && !element.open) {
    returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    locked = true
    element.showModal()
  } else if (!props.open && element.open) {
    element.close()
    unlock()
  }
}, { immediate: true, flush: 'post' })
watch(() => props.busy, busy => {
  if (busy && dialog.value?.open) dialog.value.focus({ preventScroll: true })
}, { flush: 'post' })
onBeforeUnmount(() => { dialog.value?.close(); unlock() })
</script>

<template>
  <Teleport to="body">
    <dialog ref="dialog" class="app-dialog" role="dialog" aria-modal="true" :aria-labelledby="labelledBy" :aria-busy="busy || undefined" tabindex="-1" @cancel.prevent="requestClose" @click="onBackdrop" @keydown="onKeydown">
      <slot />
    </dialog>
  </Teleport>
</template>

<style scoped>
.app-dialog { width: 100%; max-width: none; max-height: calc(100dvh - var(--space-6)); margin: auto 0 0; padding: var(--space-5) var(--space-4) calc(var(--space-5) + env(safe-area-inset-bottom, 0px)); border: 1px solid var(--color-border); border-radius: var(--radius-lg) var(--radius-lg) 0 0; background: var(--color-surface); color: var(--color-text); box-shadow: var(--shadow-lg); overscroll-behavior: contain; }
.app-dialog::backdrop { background: var(--color-overlay); }
@media (min-width: 768px) { .app-dialog { width: min(480px, calc(100% - var(--space-8))); margin: auto; padding: var(--space-6); border-radius: var(--radius-xl); } }
</style>
