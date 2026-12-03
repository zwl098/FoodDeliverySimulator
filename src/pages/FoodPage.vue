<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import ConfirmSheet from '@/components/common/ConfirmSheet.vue'
import CoverImage from '@/components/common/CoverImage.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Price from '@/components/common/Price.vue'
import QtyStepper from '@/components/common/QtyStepper.vue'
import OptionGroup from '@/components/food/OptionGroup.vue'
import { getFood, getRestaurant } from '@/data'
import { useCartStore, type AddLineInput } from '@/stores/cart'
import type { SelectedOption } from '@/types'
import { useCartFeedback } from '@/composables/useCartFeedback'
import {
  areOptionsValid,
  defaultSelections,
  lineUnitFen,
  setGroupChoices,
} from '@/utils/options'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const feedback = useCartFeedback()

const food = computed(() => getFood(String(route.params.id)))
const restaurant = computed(() =>
  food.value ? getRestaurant(food.value.restaurantId) : undefined,
)

const selected = ref<SelectedOption[]>([])
const quantity = ref(1)
const pending = ref<AddLineInput | null>(null)

watch(
  food,
  (item) => {
    selected.value = item ? defaultSelections(item) : []
    quantity.value = 1
  },
  { immediate: true },
)

const unitFen = computed(() => (food.value ? lineUnitFen(food.value, selected.value) : 0))
const lineFen = computed(() => unitFen.value * quantity.value)
const canAdd = computed(() => food.value !== undefined && areOptionsValid(food.value, selected.value))

function onGroupChange(groupId: string, ids: string[]): void {
  selected.value = setGroupChoices(selected.value, groupId, ids)
}

function selectedIds(groupId: string): string[] {
  return selected.value.find((item) => item.groupId === groupId)?.choiceIds ?? []
}

function tryAdd(event: MouseEvent): void {
  if (!food.value || !canAdd.value) return
  const input: AddLineInput = {
    food: food.value,
    quantity: quantity.value,
    selectedOptions: selected.value,
  }
  if (cart.addLine(input) === 'restaurant-conflict') pending.value = input
  else feedback.added(food.value.imageId, event)
}

function confirmReplace(): void {
  if (!pending.value) return
  cart.clearAndAddLine(pending.value)
  feedback.added(pending.value.food.imageId)
  pending.value = null
}
</script>

<template>
  <EmptyState
    v-if="!food"
    title="没有这道菜"
    hint="回餐厅菜单再选一次。"
  />
  <article v-else class="page">
    <div class="cover">
      <CoverImage :image-id="food.imageId" :alt="food.name" priority />
      <button type="button" class="back" @click="router.back()">返回</button>
    </div>
    <div class="body">
      <p v-if="restaurant" class="shop">
        <RouterLink :to="{ name: 'restaurant', params: { id: restaurant.id } }">
          {{ restaurant.name }}
        </RouterLink>
      </p>
      <h1>{{ food.name }}</h1>
      <p class="desc">{{ food.description }}</p>
      <p class="price">
        <Price :fen="unitFen" />
        <span v-if="food.originalPriceFen" class="origin">
          <Price :fen="food.originalPriceFen" compact />
        </span>
      </p>
      <OptionGroup
        v-for="group in food.optionGroups"
        :key="group.id"
        class="options"
        :group="group"
        :selected-ids="selectedIds(group.id)"
        @update:selected-ids="onGroupChange(group.id, $event)"
      />
    </div>
    <footer class="bar">
      <QtyStepper v-model="quantity" />
      <AppButton class="cta" :disabled="!canAdd" @click="tryAdd">
        加入购物车 <Price :fen="lineFen" compact />
      </AppButton>
    </footer>
    <ConfirmSheet
      :open="pending !== null"
      title="清空当前购物车？"
      :message="`购物车里是「${cart.restaurant?.name ?? '其他餐厅'}」的餐。换这家店会先清空。`"
      confirm-label="清空并加入"
      @confirm="confirmReplace"
      @cancel="pending = null"
    />
  </article>
</template>

<style scoped>
.cover {
  position: relative;
  height: 220px;
  background: var(--color-border);
}

.back {
  position: absolute;
  top: var(--space-3);
  left: var(--space-3);
  min-height: 44px;
  padding: 0 var(--space-3);
  border: 0;
  border-radius: 999px;
  background: var(--color-on-image);
  font-weight: 600;
}

.body {
  padding: var(--space-4);
  padding-bottom: 96px;
}

.shop {
  margin: 0 0 var(--space-2);
  font-size: 13px;
}

.shop a {
  color: var(--color-accent-text);
  text-decoration: none;
}

.body h1 {
  margin: 0;
  font-size: 22px;
}

.desc {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: 14px;
  line-height: 1.55;
}

.price {
  margin: var(--space-3) 0 var(--space-5);
  color: var(--color-accent-text);
  font-size: 20px;
  font-weight: 700;
}

.origin {
  margin-left: 8px;
  color: var(--color-text-muted);
  font-size: 13px;
  font-weight: 400;
  text-decoration: line-through;
}

.options {
  display: block;
  margin-bottom: var(--space-5);
}

.bar {
  position: sticky;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4) calc(var(--space-3) + env(safe-area-inset-bottom, 0px));
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
}

.cta {
  flex: 1;
  min-height: 44px;
  border: 0;
  border-radius: 999px;
  background: var(--color-accent);
  color: var(--color-on-primary);
  font-weight: 700;
}



.body { padding-bottom: var(--space-6); }
.cover { border-radius: 0; }
@media (min-width: 768px) {
  .page { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); align-items: start; gap: var(--space-5) var(--space-7); padding: var(--space-7) var(--space-4); }
  .cover { grid-row: 1 / span 2; height: 500px; overflow: hidden; border-radius: var(--radius-lg); position: sticky; top: calc(var(--header-h) + var(--space-6)); }
  .body { padding: 0; }
  .body h1 { font-size: var(--fs-2xl); }
  .desc { max-width: 60ch; font-size: var(--fs-md); }
  .bar { grid-column: 2; position: static; padding: var(--space-4) 0 0; background: transparent; }
}

</style>
