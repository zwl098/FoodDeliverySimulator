<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: number
    min?: number
    max?: number
  }>(),
  { min: 1, max: 99 },
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function bump(delta: number): void {
  const next = props.modelValue + delta
  if (next < props.min || next > props.max) return
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="stepper">
    <button type="button" class="btn" :disabled="modelValue <= min" aria-label="减少" @click="bump(-1)">
      −
    </button>
    <span class="value">{{ modelValue }}</span>
    <button type="button" class="btn" :disabled="modelValue >= max" aria-label="增加" @click="bump(1)">
      +
    </button>
  </div>
</template>

<style scoped>
.stepper {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 18px;
  line-height: 1;
}

.btn:disabled { background: var(--color-disabled-bg); color: var(--color-disabled-text); border-color: var(--color-disabled-border); }

.value {
  min-width: 1.5rem;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
}
</style>
