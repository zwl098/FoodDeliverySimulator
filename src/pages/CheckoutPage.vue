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

function onPaid(): void {
  const order = orderStore.placeOrder(note.value)
  ui.closePaySheet()
  if (!order) return
  void router.replace({ name: 'track', params: { orderId: order.id } })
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
    <template v-else>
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
      <FeeBreakdown
        class="fees"
        :subtotal-fen="cart.subtotalFen"
        :delivery-fee-fen="cart.deliveryFeeFen"
        :packing-fee-fen="cart.packingFeeFen"
        :total-fen="cart.totalFen"
      />
      <button
        type="button"
        class="pay"
        :disabled="!user.address || !cart.minOrderMet"
        @click="ui.openPaySheet()"
      >
        去虚拟支付
      </button>
      <p v-if="!user.address" class="legal">请先选择收货地址，再进行虚拟支付。</p>
      <p v-else-if="!cart.minOrderMet" class="legal">还没到起送价，补一点再支付。</p>
      <p v-else class="legal">模拟支付不会扣款，食物也不会真的送到。</p>
    </template>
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
  color: var(--color-accent);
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
  font-size: 12px;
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
  color: #fff;
  font-weight: 700;
}

.pay:disabled {
  opacity: 0.45;
}

.legal {
  margin: var(--space-3) var(--space-4) 0;
  color: var(--color-text-muted);
  font-size: 12px;
  text-align: center;
}
</style>
