<script setup lang="ts">
import AppShell from '@/layouts/AppShell.vue'
import { useDeliverySimulation } from '@/composables/useDeliverySimulation'

useDeliverySimulation()
</script>

<template>
  <AppShell />
</template>
