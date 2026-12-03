import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { CartFeedbackState } from '@/types/ui'

export const useUiStore = defineStore('ui', () => {
  const addressPickerOpen = ref(false)
  const paySheetOpen = ref(false)
  const cartFeedback = ref<CartFeedbackState | null>(null)
  const confirmedOrderId = ref<string | null>(null)
  let feedbackId = 0
  function showCartFeedback(imageId: string, x: number, y: number): void { cartFeedback.value = { id: ++feedbackId, imageId, x, y } }
  function clearCartFeedback(id: number): void { if (cartFeedback.value?.id === id) cartFeedback.value = null }

  function openAddressPicker(): void {
    addressPickerOpen.value = true
  }

  function closeAddressPicker(): void {
    addressPickerOpen.value = false
  }

  function openPaySheet(): void {
    paySheetOpen.value = true
  }

  function closePaySheet(): void {
    paySheetOpen.value = false
  }

  return { cartFeedback, confirmedOrderId, showCartFeedback, clearCartFeedback,
    addressPickerOpen,
    paySheetOpen,
    openAddressPicker,
    closeAddressPicker,
    openPaySheet,
    closePaySheet,
  }
})
