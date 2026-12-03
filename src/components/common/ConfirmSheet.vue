<script setup lang="ts">
import { useId } from 'vue'
import AppDialog from '@/components/common/AppDialog.vue'
import AppButton from '@/components/ui/AppButton.vue'

defineProps<{ open: boolean; title: string; message: string; confirmLabel?: string; cancelLabel?: string }>()
const emit = defineEmits<{ confirm: []; cancel: [] }>()
const titleId = useId()
</script>

<template>
  <AppDialog :open="open" :labelled-by="titleId" @close="emit('cancel')">
    <h2 :id="titleId">{{ title }}</h2>
    <p>{{ message }}</p>
    <div class="actions">
      <AppButton variant="outline" @click="emit('cancel')">{{ cancelLabel ?? '取消' }}</AppButton>
      <AppButton @click="emit('confirm')">{{ confirmLabel ?? '确定' }}</AppButton>
    </div>
  </AppDialog>
</template>

<style scoped>
h2 { margin: 0; font-size: var(--fs-xl); }
p { margin: var(--space-3) 0 var(--space-5); color: var(--color-text-muted); line-height: var(--lh-body); }
.actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-3); }
</style>
