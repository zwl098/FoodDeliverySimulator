<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import FeeBreakdown from '@/components/cart/FeeBreakdown.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Price from '@/components/common/Price.vue'
import VirtualPaySheet from '@/components/checkout/VirtualPaySheet.vue'
import AddressBar from '@/components/home/AddressBar.vue'
import AddressPicker from '@/components/home/AddressPicker.vue'
import { addresses, getFood } from '@/data'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
import { useUiStore } from '@/stores/ui'
import { useUserStore } from '@/stores/user'
import { optionSummary } from '@/utils/options'
import AppButton from '@/components/ui/AppButton.vue'
import type { VirtualPayMethod } from '@/types'

const router = useRouter()
const cart = useCartStore()
const user = useUserStore()
const ui = useUiStore()
const orderStore = useOrderStore()

const note = ref('')

const rows = computed(() =>
  cart.lines.map((line) => {
    const food = getFood(line.foodId)
    return {
      id: line.id,
      name: food?.name ?? '已下架餐品',
      summary: food ? optionSummary(food, line.selectedOptions) : '',
      quantity: line.quantity,
      fen: line.unitPriceFen * line.quantity,
    }
  }),
)

function selectAddress(id: string): void {
  user.setAddressId(id)
  ui.closeAddressPicker()
}

async function onPaid(method: VirtualPayMethod): Promise<void> {
  const order = orderStore.placeOrder(note.value, method)
  if (!order) { ui.closePaySheet(); return }
  try {
    await router.replace({ name: 'track', params: { orderId: order.id } })
  } finally {
    ui.closePaySheet()
  }
}
</script>

<template>
  <section class="page">
    <header class="head">
      <RouterLink to="/cart" class="back">返回购物车</RouterLink>
      <h1>确认订单</h1>
    </header>
    <EmptyState
      v-if="cart.lines.length === 0"
      title="没有待结算的餐品"
      hint="购物车空了，回首页重新点一份模拟外卖。"
    />
    <div v-else class="checkout-grid">
      <div class="checkout-content">
      <AddressBar
        :label="user.address?.label ?? '选择地址'"
        :detail="user.address?.detail ?? '请先选择收货地址'"
        @open="ui.openAddressPicker()"
      />
      <ul class="lines">
        <li v-for="row in rows" :key="row.id">
          <span>
            {{ row.name }}
            <small v-if="row.summary">{{ row.summary }}</small>
          </span>
          <span>x{{ row.quantity }}</span>
          <Price :fen="row.fen" compact />
        </li>
      </ul>
      <label class="note">
        备注
        <textarea v-model="note" maxlength="80" rows="2" placeholder="口味、放门口…（模拟）" />
      </label>
      </div>
      <aside class="checkout-summary" aria-label="费用与支付">
      <h2>费用明细</h2>
      <FeeBreakdown
        class="fees"
        :subtotal-fen="cart.subtotalFen"
        :delivery-fee-fen="cart.deliveryFeeFen"
        :packing-fee-fen="cart.packingFeeFen"
        :total-fen="cart.totalFen"
      />
      <AppButton
        block
        class="pay"
        :disabled="!user.address || !cart.minOrderMet"
        @click="ui.openPaySheet()"
      >
        去虚拟支付
      </AppButton>
      <p v-if="!user.address" class="legal">请先选择收货地址，再进行虚拟支付。</p>
      <p v-else-if="!cart.minOrderMet" class="legal">还没到起送价，补一点再支付。</p>
      <p v-else class="legal">仅模拟支付，不会扣款或生成外部订单。</p>
      </aside>
    </div>
    <AddressPicker
      :open="ui.addressPickerOpen"
      :addresses="addresses"
      :selected-id="user.profile.addressId"
      @close="ui.closeAddressPicker()"
      @select="selectAddress"
    />
    <VirtualPaySheet
      :open="ui.paySheetOpen"
      :total-fen="cart.totalFen"
      @close="ui.closePaySheet()"
      @paid="onPaid"
    />
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-5) 0 var(--space-6);
}

.head {
  padding: 0 var(--space-4);
}

.head h1 {
  margin: var(--space-2) 0 0;
  font-size: 22px;
}

.back {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-accent-text);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.lines {
  margin: var(--space-3) var(--space-4);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  list-style: none;
}

.lines li {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: var(--space-2);
  align-items: start;
  padding: var(--space-2) 0;
  font-size: 13px;
}

.lines small {
  display: block;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
}

.note {
  display: block;
  margin: 0 var(--space-4) var(--space-4);
  color: var(--color-text-muted);
  font-size: 13px;
}

.note textarea {
  display: block;
  width: 100%;
  margin-top: var(--space-2);
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  resize: none;
}

.fees {
  margin: 0 var(--space-4);
}

.pay {
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(100% - 32px);
  min-height: 44px;
  margin: var(--space-4) 16px 0;
  border: 0;
  border-radius: 999px;
  background: var(--color-accent);
  color: var(--color-on-primary);
  font-weight: 700;
}



.legal {
  margin: var(--space-3) var(--space-4) 0;
  color: var(--color-text-muted);
  font-size: var(--fs-sm);
  text-align: center;
}

.checkout-grid { display: grid; gap: var(--space-6); padding: var(--space-4); }
.checkout-content, .checkout-summary { min-width: 0; }
.checkout-content :deep(.address-bar) { padding: var(--space-4) 0; }
.lines { margin: var(--space-4) 0 var(--space-5); }
.lines li { grid-template-columns: minmax(0, 1fr) auto auto; font-size: var(--fs-md); }
.note { margin: 0; }
.checkout-summary h2 { margin: 0 0 var(--space-3); font-size: var(--fs-lg); }
.fees { margin: 0; }
.pay { width: 100%; margin: var(--space-4) 0 0; }
.legal { margin-inline: 0; line-height: var(--lh-body); }
@media (min-width: 768px) { .checkout-grid { grid-template-columns: minmax(0, 1fr) 340px; gap: var(--space-7); align-items: start; }.checkout-summary { position: sticky; top: calc(var(--header-h) + var(--space-6)); } }

</style>
