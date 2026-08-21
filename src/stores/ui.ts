import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  const addressPickerOpen = ref(false)
  const paySheetOpen = ref(false)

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

  return {
    addressPickerOpen,
    paySheetOpen,
    openAddressPicker,
    closeAddressPicker,
    openPaySheet,
    closePaySheet,
  }
})
