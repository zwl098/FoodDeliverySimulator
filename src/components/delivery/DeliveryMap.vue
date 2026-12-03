<script setup lang="ts">
import { computed } from 'vue'
import type { MapMarker } from '@/types/ui'
const props = defineProps<{ restaurant: MapMarker | null; address: MapMarker | null; courier: MapMarker | null; routePoints: MapMarker[] }>()
const path = computed(() => props.routePoints.map((point, index) => (index === 0 ? 'M' : 'L') + point.x * 10 + ' ' + point.y * 6).join(' '))
</script>
<template>
  <figure class="map-figure">
    <div class="map" role="img" :aria-label="courier ? '配送路线示意图：骑手位置随订单进度更新' : '配送路线示意图：显示商家、路线和收货点'">
      <svg class="streets" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        <rect class="ground" width="1000" height="600" />
        <path class="park" d="M40 60h160v100H40zm720 340h200v150H760z" />
        <path class="blocks" d="M300 50h120v100H300zm200 10h150v110H500zM70 330h180v180H70zm300 30h180v160H370zm370-310h180v120H740z" />
        <path class="river" d="M-30 220C210 110 300 410 510 320S790 150 1040 260" />
        <path class="road" d="M0 180h1000M0 330h1000M0 540h1000M260 0v600M570 0v600M720 0v600" />
        <path v-if="path" class="route-underlay" :d="path" />
        <path v-if="path" class="route-line" :d="path" />
      </svg>
      <span class="street-label street-one" aria-hidden="true">梧桐路</span><span class="street-label street-two" aria-hidden="true">滨河公园</span>
      <span v-if="restaurant" class="pin shop" :style="{ left: restaurant.x + '%', top: restaurant.y + '%' }">商家</span>
      <span v-if="address" class="pin home" :style="{ left: address.x + '%', top: address.y + '%' }">收货点</span>
      <span v-if="courier" class="courier" :style="{ left: courier.x + '%', top: courier.y + '%' }"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="5" cy="17" r="3" /><circle cx="19" cy="17" r="3" /><path d="m5 17 5-8 4 8h5l-4-9h3M8 6h5m1-3h.1" /></svg><span>骑手</span></span>
    </div>
    <figcaption>配送路线示意，位置随订单进度更新</figcaption>
  </figure>
</template>
<style scoped>
.map-figure { margin: 0; min-width: 0; }
.map { position: relative; height: 300px; overflow: hidden; border: 1px solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-map-ground); }
.streets { position: absolute; inset: 0; width: 100%; height: 100%; }
.ground { fill: var(--color-map-ground); }.park { fill: var(--color-map-park); }.blocks { fill: var(--color-map-block); }
.river { fill: none; stroke: var(--color-map-river); stroke-width: 38; }
.road { fill: none; stroke: var(--color-map-road); stroke-width: 17; }
.route-underlay, .route-line { fill: none; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.route-underlay { stroke: var(--color-map-road); stroke-width: 10; }.route-line { stroke: var(--color-primary); stroke-width: 4; }
.pin, .courier { position: absolute; transform: translate(-50%, -50%); display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 36px; padding: var(--space-2); border: 2px solid var(--color-surface); border-radius: var(--radius-md); font-size: var(--fs-xs); font-weight: var(--fw-semibold); white-space: nowrap; }
.shop { background: var(--color-accent-text); color: var(--color-on-primary); }.home { background: var(--ink-900); color: var(--color-on-primary); }
.courier { flex-direction: column; gap: var(--space-1); background: var(--color-surface); color: var(--color-accent-text); box-shadow: 0 0 0 5px var(--color-marker-halo); }
.street-label { position: absolute; color: var(--color-text-muted); font-size: var(--fs-xs); }.street-one { left: 32%; top: 23%; }.street-two { right: 9%; bottom: 10%; }
figcaption { margin-top: var(--space-2); color: var(--color-text-muted); font-size: var(--fs-xs); }
@media (min-width: 768px) { .map { height: 440px; } }
</style>
