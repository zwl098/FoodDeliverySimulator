import { useUiStore } from '@/stores/ui'

/** UI feedback only; callers first commit their cart operation. */
export function useCartFeedback() {
  const ui = useUiStore()
  function added(imageId: string, event?: MouseEvent): void {
    const element = event?.currentTarget
    const box = element instanceof HTMLElement ? element.getBoundingClientRect() : null
    ui.showCartFeedback(imageId, box ? box.x + box.width / 2 : innerWidth / 2, box ? box.y + box.height / 2 : innerHeight / 2)
  }
  return { added }
}
