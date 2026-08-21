import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { PACKING_FEE_FEN, getRestaurant } from '@/data'
import type { CartItem, Food, Restaurant, SelectedFoodOption } from '@/types'
import { createId } from '@/utils/id'
import { lineUnitFen, optionKey } from '@/utils/options'
import { isRecord, readJson, writeJson } from '@/utils/storage'

const STORAGE_KEY = 'cart'

export type AddLineResult = 'ok' | 'restaurant-conflict'

export interface AddLineInput {
  food: Food
  quantity: number
  selectedOptions: SelectedFoodOption[]
}

function isSelectedOption(value: unknown): value is SelectedFoodOption {
  if (!isRecord(value)) return false
  return (
    typeof value.groupId === 'string'
    && Array.isArray(value.choiceIds)
    && value.choiceIds.every((id) => typeof id === 'string')
  )
}

function isCartItem(value: unknown): value is CartItem {
  if (!isRecord(value)) return false
  return (
    typeof value.id === 'string'
    && typeof value.foodId === 'string'
    && typeof value.restaurantId === 'string'
    && typeof value.quantity === 'number'
    && value.quantity > 0
    && Array.isArray(value.selectedOptions)
    && value.selectedOptions.every(isSelectedOption)
    && typeof value.unitPriceFen === 'number'
  )
}

function loadLines(): CartItem[] {
  const raw = readJson(STORAGE_KEY)
  if (!isRecord(raw) || !Array.isArray(raw.lines)) return []
  return raw.lines.filter(isCartItem)
}

function cloneOptions(selected: SelectedFoodOption[]): SelectedFoodOption[] {
  return selected.map((item) => ({
    groupId: item.groupId,
    choiceIds: [...item.choiceIds],
  }))
}

export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartItem[]>(loadLines())

  const restaurantId = computed(() => lines.value[0]?.restaurantId ?? null)

  const restaurant = computed<Restaurant | undefined>(() => {
    const id = restaurantId.value
    return id ? getRestaurant(id) : undefined
  })

  const itemCount = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))

  const subtotalFen = computed(() =>
    lines.value.reduce((sum, line) => sum + line.unitPriceFen * line.quantity, 0),
  )

  const deliveryFeeFen = computed(() => restaurant.value?.deliveryFeeFen ?? 0)

  const packingFeeFen = computed(() => (lines.value.length > 0 ? PACKING_FEE_FEN : 0))

  const totalFen = computed(
    () => subtotalFen.value + deliveryFeeFen.value + packingFeeFen.value,
  )

  const minOrderMet = computed(() => {
    const min = restaurant.value?.minOrderFen ?? 0
    return subtotalFen.value >= min
  })

  function addLine(input: AddLineInput): AddLineResult {
    const quantity = Math.max(1, Math.floor(input.quantity))
    if (restaurantId.value && restaurantId.value !== input.food.restaurantId) {
      return 'restaurant-conflict'
    }

    const key = optionKey(input.selectedOptions)
    const existing = lines.value.find(
      (line) => line.foodId === input.food.id && optionKey(line.selectedOptions) === key,
    )
    if (existing) {
      existing.quantity += quantity
      return 'ok'
    }

    lines.value.push({
      id: createId('line'),
      foodId: input.food.id,
      restaurantId: input.food.restaurantId,
      quantity,
      selectedOptions: cloneOptions(input.selectedOptions),
      unitPriceFen: lineUnitFen(input.food, input.selectedOptions),
    })
    return 'ok'
  }

  function clearAndAddLine(input: AddLineInput): void {
    lines.value = []
    addLine(input)
  }

  function setQty(lineId: string, quantity: number): void {
    const line = lines.value.find((item) => item.id === lineId)
    if (!line) return
    const next = Math.floor(quantity)
    if (next <= 0) {
      lines.value = lines.value.filter((item) => item.id !== lineId)
      return
    }
    line.quantity = next
  }

  function removeLine(lineId: string): void {
    lines.value = lines.value.filter((item) => item.id !== lineId)
  }

  function clear(): void {
    lines.value = []
  }

  function snapshotLines(): CartItem[] {
    return lines.value.map((line) => ({
      ...line,
      selectedOptions: cloneOptions(line.selectedOptions),
    }))
  }

  watch(lines, (value) => writeJson(STORAGE_KEY, { lines: value }), { deep: true })

  return {
    lines,
    restaurantId,
    restaurant,
    itemCount,
    subtotalFen,
    deliveryFeeFen,
    packingFeeFen,
    totalFen,
    minOrderMet,
    addLine,
    clearAndAddLine,
    setQty,
    removeLine,
    clear,
    snapshotLines,
  }
})
