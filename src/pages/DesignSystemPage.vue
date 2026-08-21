<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import CoverImage from '@/components/common/CoverImage.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import AppAvatar from '@/components/ui/AppAvatar.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import AppIconButton from '@/components/ui/AppIconButton.vue'
import AppLoading from '@/components/ui/AppLoading.vue'
import AppSkeleton from '@/components/ui/AppSkeleton.vue'
import BrandMark from '@/components/ui/BrandMark.vue'
import PageContainer from '@/components/ui/PageContainer.vue'
import { imageUrl } from '@/data'

const loadingDemo = ref(false)

const toc = [
  { id: 'color', label: 'Color' },
  { id: 'type', label: 'Typography' },
  { id: 'space', label: 'Spacing' },
  { id: 'radius', label: 'Radius' },
  { id: 'shadow', label: 'Shadow' },
  { id: 'button', label: 'Button' },
  { id: 'icon-button', label: 'Icon Button' },
  { id: 'badge', label: 'Badge' },
  { id: 'avatar', label: 'Avatar' },
  { id: 'card', label: 'Card' },
  { id: 'skeleton', label: 'Skeleton' },
  { id: 'loading', label: 'Loading' },
  { id: 'empty', label: 'Empty' },
  { id: 'layout', label: 'Layout' },
] as const

const colors = [
  { name: 'Tomato 500', varName: '--tomato-500', hex: '#D92C1A', role: '主色 · 食欲与行动' },
  { name: 'Sage 500', varName: '--sage-500', hex: '#4F7A58', role: '辅色 · 新鲜与完成' },
  { name: 'Honey 400', varName: '--honey-400', hex: '#E3B23C', role: '高光 · 评分' },
  { name: 'Ink 900', varName: '--ink-900', hex: '#1A1410', role: '文字 · 浓缩墨' },
  { name: 'Paper 50', varName: '--paper-50', hex: '#F8F1E6', role: '画布 · 米纸' },
  { name: 'Paper 0', varName: '--paper-0', hex: '#FFFCF7', role: '卡片表面' },
] as const

const typeRows = [
  { name: 'Display', size: 'var(--fs-4xl)', sample: '今晚想吃什么', font: 'display' },
  { name: 'Title', size: 'var(--fs-2xl)', sample: '浓汤豚骨拉面', font: 'display' },
  { name: 'Body', size: 'var(--fs-md)', sample: '模拟器里的热气只存在于屏幕上。', font: 'sans' },
  { name: 'Caption', size: 'var(--fs-sm)', sample: '全程无真实支付与配送', font: 'sans' },
  { name: 'Micro', size: 'var(--fs-xs)', sample: 'TABLE STAGE', font: 'sans' },
] as const

const spaces = [4, 8, 12, 16, 20, 24, 32, 40, 48] as const
const radii = [
  { name: 'xs', value: '8px' },
  { name: 'sm', value: '12px' },
  { name: 'md', value: '16px' },
  { name: 'lg', value: '22px' },
  { name: 'xl', value: '28px' },
  { name: '2xl', value: '36px' },
] as const

const iconNames = ['home', 'orders', 'bag', 'search', 'plus', 'close', 'spark', 'plate'] as const

let loadingTimer = 0

function toggleLoading(): void {
  loadingDemo.value = true
  window.clearTimeout(loadingTimer)
  loadingTimer = window.setTimeout(() => {
    loadingDemo.value = false
  }, 1600)
}

onUnmounted(() => {
  window.clearTimeout(loadingTimer)
})
</script>

<template>
  <PageContainer class="ds">
    <aside class="ds-toc" aria-label="规范目录">
      <p class="ds-kicker">FoodDeliverySimulator</p>
      <a v-for="item in toc" :key="item.id" class="ds-toc-link" :href="`#${item.id}`">
        {{ item.label }}
      </a>
    </aside>

    <div class="ds-body">
      <header class="ds-hero">
        <BrandMark :size="52" />
        <p class="ds-kicker">Design System · 餐桌剧场</p>
        <h1>有食欲，不喧闹。</h1>
        <p class="ds-lead">
          这是 FoodDeliverySimulator 的 PC 视觉语言：杂志感的食物大图、大圆角、清晰层级，以及一点餐桌礼仪式的俏皮。
          不是美团黄，不是 Uber 绿，也不是手机外壳里的窄栏 App。
        </p>
        <p class="ds-note">画布按桌面网页来：768 起是站点顶栏，1440 是完整内容宽。首页尚未开始。</p>
      </header>

      <section id="color" class="ds-section">
        <h2>Color Tokens</h2>
        <p class="ds-desc">番茄是菜，不是按钮皮肤。香草负责“新鲜”，蜂蜜只给评分留一点光。</p>
        <div class="swatch-grid">
          <article v-for="c in colors" :key="c.hex" class="swatch">
            <div class="swatch-chip" :style="{ background: `var(${c.varName})` }" />
            <h3>{{ c.name }}</h3>
            <p>{{ c.hex }}</p>
            <p class="muted">{{ c.role }}</p>
          </article>
        </div>
      </section>

      <section id="type" class="ds-section">
        <h2>Typography</h2>
        <p class="ds-desc">标题用 Fraunces（菜单体），正文用 DM Sans + 苹方。中文走系统黑体，西文数字吃衬线的温度。</p>
        <ul class="type-list">
          <li v-for="row in typeRows" :key="row.name">
            <span class="meta">{{ row.name }}</span>
            <span class="sample" :class="`font-${row.font}`" :style="{ fontSize: row.size }">{{ row.sample }}</span>
          </li>
        </ul>
      </section>

      <section id="space" class="ds-section">
        <h2>Spacing</h2>
        <p class="ds-desc">4px 基线。页面边距随 375 / 390 / 414 / 768 逐步放开。</p>
        <ul class="space-list">
          <li v-for="n in spaces" :key="n">
            <span class="meta">{{ n }}</span>
            <span class="bar" :style="{ width: `${n * 4}px` }" />
          </li>
        </ul>
      </section>

      <section id="radius" class="ds-section">
        <h2>Border Radius</h2>
        <p class="ds-desc">卡片走 28px，按钮走胶囊。大圆角是这套语言的骨架，不是装饰。</p>
        <div class="radius-row">
          <div
            v-for="r in radii"
            :key="r.name"
            class="radius-box"
            :style="{ borderRadius: r.value }"
          >
            {{ r.name }}
          </div>
        </div>
      </section>

      <section id="shadow" class="ds-section">
        <h2>Shadow</h2>
        <p class="ds-desc">暖色阴影，像桌面上的一点厚度，而不是冷灰浮层。</p>
        <div class="shadow-row">
          <div class="shadow-card" style="box-shadow: var(--shadow-xs)">xs</div>
          <div class="shadow-card" style="box-shadow: var(--shadow-sm)">sm</div>
          <div class="shadow-card" style="box-shadow: var(--shadow-md)">md</div>
          <div class="shadow-card" style="box-shadow: var(--shadow-lg)">lg</div>
        </div>
      </section>

      <section id="button" class="ds-section">
        <h2>Button</h2>
        <div class="row wrap">
          <AppButton>加入购物袋</AppButton>
          <AppButton variant="secondary">查看食谱</AppButton>
          <AppButton variant="ink">虚拟支付</AppButton>
          <AppButton variant="soft">收藏</AppButton>
          <AppButton variant="outline">稍后再说</AppButton>
          <AppButton variant="ghost">取消</AppButton>
        </div>
        <div class="row wrap">
          <AppButton size="sm">小按钮</AppButton>
          <AppButton>默认</AppButton>
          <AppButton size="lg">大按钮</AppButton>
          <AppButton loading>加载中</AppButton>
          <AppButton disabled>不可用</AppButton>
        </div>
        <AppButton block>铺满一行 · 去结算</AppButton>
      </section>

      <section id="icon-button" class="ds-section">
        <h2>Icon Button</h2>
        <div class="row wrap">
          <AppIconButton name="chevron-left" label="返回" />
          <AppIconButton name="search" label="搜索" variant="soft" />
          <AppIconButton name="plus" label="添加" variant="solid" />
          <AppIconButton name="bag" label="购物袋" variant="ink" />
        </div>
        <div class="icon-row">
          <AppIcon v-for="n in iconNames" :key="n" :name="n" />
        </div>
      </section>

      <section id="badge" class="ds-section">
        <h2>Badge</h2>
        <div class="row wrap">
          <AppBadge>月售 860</AppBadge>
          <AppBadge tone="sage">可模拟配送</AppBadge>
          <AppBadge tone="honey">4.9</AppBadge>
          <AppBadge tone="ink">虚拟支付</AppBadge>
          <AppBadge tone="cream" size="md">30 分钟</AppBadge>
        </div>
      </section>

      <section id="avatar" class="ds-section">
        <h2>Avatar</h2>
        <div class="row wrap">
          <AppAvatar name="林舟" :src="imageUrl('avatar-1', 160)" size="sm" />
          <AppAvatar name="陈夏" :src="imageUrl('avatar-2', 160)" />
          <AppAvatar name="周宁" :src="imageUrl('avatar-3', 160)" size="lg" />
          <AppAvatar name="模拟" size="lg" />
        </div>
      </section>

      <section id="card" class="ds-section">
        <h2>Card</h2>
        <div class="card-grid">
          <AppCard interactive>
            <template #media>
              <CoverImage image-id="food-ramen" alt="浓汤豚骨拉面" />
            </template>
            <div class="card-copy">
              <div class="row">
                <AppBadge>招牌</AppBadge>
                <AppBadge tone="honey">4.8</AppBadge>
              </div>
              <h3>浓汤豚骨拉面</h3>
              <p>慢火高汤，叉烧与溏心蛋。图很大，菜还在屏幕里。</p>
            </div>
          </AppCard>
          <AppCard>
            <template #media>
              <CoverImage image-id="food-bao" alt="鲜肉小笼包" />
            </template>
            <div class="card-copy">
              <h3>鲜肉小笼包</h3>
              <p>大图、大圆角、一层薄阴影。卡片是食物的舞台。</p>
            </div>
          </AppCard>
          <AppCard>
            <template #media>
              <CoverImage image-id="food-sushi" alt="握寿司盛合" />
            </template>
            <div class="card-copy">
              <h3>握寿司盛合</h3>
              <p>桌面上一张卡片约三分之一栏，图片仍然要大。</p>
            </div>
          </AppCard>
        </div>
      </section>

      <section id="skeleton" class="ds-section">
        <h2>Skeleton</h2>
        <div class="card-grid">
          <AppSkeleton variant="card" />
          <div class="stack">
            <AppSkeleton variant="title" />
            <AppSkeleton variant="text" :lines="3" />
            <AppSkeleton variant="avatar" />
          </div>
        </div>
      </section>

      <section id="loading" class="ds-section">
        <h2>Loading</h2>
        <div class="loading-stage">
          <AppLoading />
          <div class="loading-card">
            <AppButton size="sm" @click="toggleLoading">演示遮罩</AppButton>
            <AppLoading v-if="loadingDemo" overlay />
          </div>
        </div>
      </section>

      <section id="empty" class="ds-section">
        <h2>Empty State</h2>
        <AppCard>
          <EmptyState title="购物袋还是空的" hint="先挑一道菜。模拟外卖也值得被郑重对待。">
            <template #action>
              <AppButton size="sm">去看餐厅</AppButton>
            </template>
          </EmptyState>
        </AppCard>
      </section>

      <section id="layout" class="ds-section">
        <h2>App Layout</h2>
        <p class="ds-desc">
          这是 PC 站点，不是手机模拟器。Mobile First 只表示样式从窄屏写起：
          375–414 用顶栏 + 底栏；768 起换成桌面顶栏；1440 内容区 1280px 居中。
        </p>
        <div class="bp-row">
          <span v-for="bp in ['375', '390', '414', '768', '1440']" :key="bp" class="bp">{{ bp }}</span>
        </div>
        <div class="layout-preview">
          <div class="desktop">
            <div class="desktop-bar">
              <span />
              <span />
              <span />
            </div>
            <div class="desktop-header">
              <strong>FoodDeliverySimulator</strong>
              <span>首页</span>
              <span>订单</span>
              <span>购物车</span>
              <span class="is-on">视觉规范</span>
            </div>
            <div class="desktop-page">
              <p class="phone-kicker">Page Container · max 1280</p>
              <p class="phone-title">桌面内容区</p>
              <p>顶栏全宽，正文居中。底栏只在小于 768 时出现。</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </PageContainer>
</template>

<style scoped>
.ds {
  display: grid;
  gap: var(--space-7);
  padding-bottom: var(--space-10);
}

.ds-kicker {
  margin: 0 0 var(--space-3);
  color: var(--tomato-600);
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ds-toc {
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
  padding-bottom: var(--space-2);
  scrollbar-width: none;
}

.ds-toc-link {
  flex: none;
  padding: 8px 12px;
  border-radius: var(--radius-full);
  background: var(--paper-0);
  color: var(--ink-600);
  font-size: var(--fs-xs);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.ds-hero h1,
.ds-section h2 {
  margin: 0;
}

.ds-hero h1 {
  max-width: 12em;
  font-size: var(--fs-3xl);
}

.ds-lead,
.ds-desc,
.muted {
  color: var(--color-muted-foreground);
}

.ds-lead {
  max-width: 42em;
  margin: var(--space-4) 0 0;
  font-size: var(--fs-lg);
}

.ds-note {
  margin: var(--space-4) 0 0;
  color: var(--sage-700);
  font-size: var(--fs-sm);
  font-weight: 600;
}

.ds-section {
  display: grid;
  gap: var(--space-4);
  padding-top: var(--space-8);
  border-top: 1px solid var(--color-border);
}

.ds-section h2 {
  font-size: var(--fs-2xl);
}

.ds-desc {
  margin: 0;
  font-size: var(--fs-sm);
}

.swatch-grid,
.card-grid {
  display: grid;
  gap: var(--space-3);
}

.swatch {
  overflow: hidden;
  background: var(--paper-0);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xs);
}

.swatch-chip {
  height: 72px;
}

.swatch h3,
.card-copy h3 {
  margin: var(--space-3) var(--space-3) 0;
  font-size: var(--fs-md);
}

.swatch p {
  margin: 4px var(--space-3) 0;
  font-size: var(--fs-xs);
}

.swatch p:last-child {
  margin-bottom: var(--space-3);
}

.type-list,
.space-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.type-list li,
.space-list li {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: var(--space-3);
  align-items: end;
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-border);
}

.meta {
  color: var(--color-muted-foreground);
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.sample.font-display {
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-tight);
}

.bar {
  display: block;
  height: 12px;
  border-radius: var(--radius-full);
  background: var(--tomato-500);
}

.radius-row,
.shadow-row,
.row,
.icon-row,
.bp-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.icon-row {
  color: var(--ink-800);
}

.radius-box,
.shadow-card {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  background: var(--paper-0);
  font-size: var(--fs-xs);
  font-weight: 600;
}

.radius-box {
  border: 1px solid var(--color-border-strong);
}

.shadow-card {
  border-radius: var(--radius-md);
}

.card-copy {
  display: grid;
  gap: var(--space-2);
}

.card-copy h3 {
  margin: 0;
}

.card-copy p {
  margin: 0;
  color: var(--color-muted-foreground);
  font-size: var(--fs-sm);
}

.stack {
  display: grid;
  gap: var(--space-3);
  align-content: start;
}

.loading-stage {
  display: grid;
  gap: var(--space-3);
}

.loading-card {
  position: relative;
  min-height: 140px;
  padding: var(--space-4);
  overflow: hidden;
  background: var(--paper-0);
  border-radius: var(--radius-xl);
}

.layout-preview {
  display: flex;
}

.desktop {
  width: 100%;
  overflow: hidden;
  background: var(--ink-900);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}

.desktop-bar {
  display: flex;
  gap: 6px;
  padding: 10px 14px 6px;
}

.desktop-bar span {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: rgb(255 252 247 / 22%);
}

.desktop-header {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  margin: 0 10px;
  padding: 12px 18px;
  border-radius: 14px 14px 0 0;
  background: rgb(255 252 247 / 8%);
  color: rgb(255 252 247 / 55%);
  font-size: 12px;
  font-weight: 600;
}

.desktop-header strong {
  color: var(--paper-0);
  font-family: var(--font-display);
  font-size: 14px;
}

.desktop-header .is-on {
  color: var(--paper-0);
}

.desktop-page {
  min-height: 180px;
  margin: 0 10px 10px;
  padding: 28px 24px 32px;
  background: var(--paper-50);
  border-radius: 0 0 14px 14px;
}

.phone-kicker {
  margin: 0;
  color: var(--tomato-600);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.phone-title {
  margin: 8px 0 10px;
  font-family: var(--font-display);
  font-size: 28px;
}

.desktop-page p:last-child {
  margin: 0;
  color: var(--color-muted-foreground);
  font-size: 14px;
}

.bp {
  padding: 6px 10px;
  border-radius: var(--radius-full);
  background: var(--ink-900);
  color: var(--paper-0);
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
}

@media (min-width: 414px) {
  .swatch-grid,
  .card-grid,
  .loading-stage {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 768px) {
  .ds {
    grid-template-columns: 200px minmax(0, 1fr);
    align-items: start;
    gap: var(--space-9);
  }

  .ds-toc {
    position: sticky;
    top: calc(var(--header-h) + 24px);
    display: grid;
    gap: 4px;
    overflow: visible;
  }

  .ds-toc-link {
    background: transparent;
  }

  .ds-hero h1 {
    max-width: 14em;
    font-size: var(--fs-4xl);
  }

  .swatch-grid,
  .card-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .loading-stage {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1440px) {
  .ds {
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 64px;
  }
}
</style>
