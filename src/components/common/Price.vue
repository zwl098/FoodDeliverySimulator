<script setup lang="ts">
import { formatFen, formatFenCompact } from '@/utils/money'

withDefaults(
  defineProps<{
    fen: number
    compact?: boolean
  }>(),
  { compact: false },
)
</script>

<template>
  <span>{{ compact ? formatFenCompact(fen) : formatFen(fen) }}</span>
</template>
