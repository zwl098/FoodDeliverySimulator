import { onMounted, onUnmounted, ref, type Ref } from 'vue'

export function useNow(intervalMs = 400): Ref<number> {
  const now = ref(Date.now())
  let timer = 0

  onMounted(() => {
    timer = window.setInterval(() => {
      now.value = Date.now()
    }, intervalMs)
  })

  onUnmounted(() => {
    window.clearInterval(timer)
  })

  return now
}
