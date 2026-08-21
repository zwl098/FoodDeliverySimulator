<script setup lang="ts">
import { useRoute } from 'vue-router'
import PagePlaceholder from '@/components/common/PagePlaceholder.vue'

const route = useRoute()
</script>

<template>
  <PagePlaceholder :title="`食谱 ${String(route.params.id)}`" />
</template>
