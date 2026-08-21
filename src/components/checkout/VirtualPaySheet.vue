<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import Price from '@/components/common/Price.vue'
import { VIRTUAL_PAY_DURATION_MS } from '@/data'

const props = defineProps<{
  open: boolean
  totalFen: number
}>()

const emit = defineEmits<{
  close: []
  paid: []
}>()

const methods = [
  { id: 'wechat', label: '模拟微信支付' },
  { id: 'alipay', label: '模拟支付宝' },
  { id: 'balance', label: '模拟余额' },
] as const

const methodId = ref<(typeof methods)[number]['id']>('wechat')
const processing = ref(false)
let timer = 0

function clearTimer(): void {
  if (timer) {
    window.clearTimeout(timer)
    timer = 0
  }
}

function close(): void {
  if (processing.value) return
  emit('close')
}

function pay(): void {
  if (processing.value) return
  processing.value = true
  clearTimer()
  timer = window.setTimeout(() => {
    timer = 0
    processing.value = false
    emit('paid')
  }, VIRTUAL_PAY_DURATION_MS)
}

function onKey(event: KeyboardEvent): void {
  if (event.key === 'Escape' && props.open) close()
}

watch(
  () => props.open,
  (open) => {
    if (!open) {
      clearTimer()
      processing.value = false
    }
  },
)

onMounted(() => {
  window.addEventListener('keydown', onKey)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  clearTimer()
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="overlay">
        <button type="button" class="backdrop" aria-label="关闭支付" :disabled="processing" @click="close" />
        <section class="sheet" role="dialog" aria-labelledby="pay-title">
          <h2 id="pay-title">虚拟支付</h2>
          <p class="hint">不会产生真实扣款，也不会生成外部订单。</p>
          <p class="amount"><Price :fen="totalFen" /></p>
          <ul class="methods">
            <li v-for="item in methods" :key="item.id">
              <button
                type="button"
                class="method"
                :class="{ 'is-on': methodId === item.id }"
                :disabled="processing"
                @click="methodId = item.id"
              >
                {{ item.label }}
              </button>
            </li>
          </ul>
          <button type="button" class="pay" :disabled="processing" @click="pay">
            {{ processing ? '正在模拟支付…' : '确认支付' }}
          </button>
          <button type="button" class="cancel" :disabled="processing" @click="close">取消</button>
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

.hint {
  margin: var(--space-2) 0 0;
  color: var(--color-text-muted);
  font-size: 13px;
  line-height: 1.5;
}

.amount {
  margin: var(--space-4) 0;
  color: var(--color-accent);
  font-size: 28px;
  font-weight: 700;
}

.methods {
  display: grid;
  gap: var(--space-2);
  margin: 0 0 var(--space-4);
  padding: 0;
  list-style: none;
}

.method {
  width: 100%;
  min-height: 44px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  text-align: left;
}

.method.is-on {
  border-color: var(--color-accent);
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-weight: 600;
}

.pay,
.cancel {
  width: 100%;
  min-height: 44px;
  border-radius: var(--radius-md);
  font-weight: 700;
}

.pay {
  border: 0;
  background: var(--color-accent);
  color: #fff;
}

.cancel {
  margin-top: var(--space-2);
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
}

.pay:disabled,
.cancel:disabled,
.method:disabled,
.backdrop:disabled {
  opacity: 0.6;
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
