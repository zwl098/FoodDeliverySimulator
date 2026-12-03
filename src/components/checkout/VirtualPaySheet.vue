<script setup lang="ts">
import { onUnmounted, ref, useId, watch } from 'vue'
import AppDialog from '@/components/common/AppDialog.vue'
import Price from '@/components/common/Price.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { VIRTUAL_PAY_DURATION_MS } from '@/data'
import type { VirtualPayMethod } from '@/types'

const props = defineProps<{ open: boolean; totalFen: number }>()
const emit = defineEmits<{ close: []; paid: [method: VirtualPayMethod] }>()
const titleId = useId()
const methods = [
  { id: 'wechat', label: '模拟微信支付' },
  { id: 'alipay', label: '模拟支付宝' },
  { id: 'balance', label: '模拟余额' },
] satisfies { id: VirtualPayMethod; label: string }[]
const methodId = ref<VirtualPayMethod>('wechat')
const processing = ref(false)
let timer = 0
function clearTimer(): void { window.clearTimeout(timer); timer = 0 }
function close(): void { if (!processing.value) emit('close') }
function pay(): void {
  if (processing.value) return
  processing.value = true
  if (props.totalFen === 0) { emit('paid', 'free'); return }
  clearTimer()
  timer = window.setTimeout(() => {
    timer = 0
    emit('paid', methodId.value)
  }, VIRTUAL_PAY_DURATION_MS)
}
watch(() => props.open, open => { if (!open) { clearTimer(); processing.value = false } })
onUnmounted(clearTimer)
</script>

<template>
  <AppDialog :open="open" :labelled-by="titleId" :busy="processing" @close="close">
    <h2 :id="titleId">{{ totalFen === 0 ? '0 元确认下单' : '虚拟支付' }}</h2>
    <p class="hint">{{ totalFen === 0 ? '本单优惠已抵完全部费用，无需支付。' : '不会产生真实扣款，也不会生成外部订单。' }}</p>
    <p class="amount"><Price :fen="totalFen" /></p>
    <ul v-if="totalFen > 0" class="methods" aria-label="支付方式">
      <li v-for="item in methods" :key="item.id">
        <button type="button" class="method" :class="{ 'is-on': methodId === item.id }" :aria-pressed="methodId === item.id" :disabled="processing" @click="methodId = item.id">
          {{ item.label }}<AppIcon v-if="methodId === item.id" name="check" :size="20" />
        </button>
      </li>
    </ul>
    <AppButton class="pay" block :loading="processing" @click="pay">{{ processing ? '正在确认…' : totalFen === 0 ? '0 元确认下单' : '确认支付' }}</AppButton>
    <AppButton class="cancel" variant="ghost" block :disabled="processing" @click="close">取消</AppButton>
  </AppDialog>
</template>

<style scoped>
h2 { margin: 0; font-size: var(--fs-xl); }
.hint { margin: var(--space-2) 0 0; color: var(--color-text-muted); font-size: var(--fs-sm); line-height: var(--lh-body); }
.amount { margin: var(--space-5) 0; color: var(--color-accent-text); font-size: var(--fs-3xl); font-weight: var(--fw-bold); font-variant-numeric: tabular-nums; }
.methods { display: grid; gap: var(--space-2); margin: 0 0 var(--space-5); padding: 0; list-style: none; }
.method { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); width: 100%; min-height: 48px; padding: var(--space-3); border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); text-align: left; }
.method.is-on { border-color: var(--color-accent-text); background: var(--color-accent-soft); color: var(--color-accent-text); font-weight: var(--fw-semibold); }
.cancel { margin-top: var(--space-2); }
</style>
