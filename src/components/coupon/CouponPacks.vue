<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'
import { NEWCOMER_COUPONS, DAILY_COUPONS } from '@/data/coupons'
defineProps<{ newcomerClaimed: boolean; dailyClaimed: boolean }>()
const emit = defineEmits<{ claim: [kind: 'newcomer' | 'daily'] }>()
</script>
<template>
  <section class="packs" aria-label="领取券包">
    <article class="pack newcomer"><div><h2>给第一份好心情</h2><p>{{ NEWCOMER_COUPONS.length }} 张新人好券，含整单体验券</p><p class="pack-note">整单最高抵 ¥100；领到后 7 天有效</p></div><AppButton :disabled="newcomerClaimed" @click="emit('claim', 'newcomer')">{{ newcomerClaimed ? '新人券包已收下' : '收下新人券包' }}</AppButton></article>
    <article class="pack daily"><div><h2>今天也要好好吃饭</h2><p>每天 {{ DAILY_COUPONS.length }} 张，满减、折扣和配送券</p><p class="pack-note">每天主动领取一次；领到后 7 天有效</p></div><AppButton variant="secondary" :disabled="dailyClaimed" @click="emit('claim', 'daily')">{{ dailyClaimed ? '明天再来领' : '领取今日饭票' }}</AppButton></article>
  </section>
</template>
<style scoped>
.packs { display: grid; gap: var(--space-4); }
.pack { display: flex; flex-direction: column; align-items: flex-start; justify-content: space-between; gap: var(--space-5); padding: var(--space-5); border: 1px solid var(--color-border); border-radius: var(--radius-lg); }
.newcomer { background: var(--color-accent-soft); }.daily { background: var(--sage-50); }
h2 { margin: 0 0 var(--space-2); font-size: var(--fs-xl); }
p { margin: var(--space-1) 0; line-height: var(--lh-body); }
.pack-note { font-size: var(--fs-sm); color: var(--color-text-muted); }
@media (min-width: 768px) { .packs { grid-template-columns: repeat(2, minmax(0, 1fr)); }.pack { padding: var(--space-6); } }
</style>
