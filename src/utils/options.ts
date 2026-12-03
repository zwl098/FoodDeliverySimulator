import type { Food, SelectedFoodOption } from '@/types'

export function optionKey(selected: SelectedFoodOption[]): string {
  return [...selected]
    .map((item) => `${item.groupId}:${[...item.choiceIds].sort().join(',')}`)
    .sort()
    .join('|')
}

export function lineUnitFen(food: Food, selected: SelectedFoodOption[]): number {
  let extra = 0
  for (const group of food.optionGroups) {
    const chosen = selected.find((item) => item.groupId === group.id)
    const ids = chosen?.choiceIds ?? []
    for (const choiceId of ids) {
      const choice = group.choices.find((item) => item.id === choiceId)
      if (choice) extra += choice.extraFen
    }
  }
  return food.priceFen + extra
}

export function optionSummary(food: Food, selected: SelectedFoodOption[]): string {
  const names: string[] = []
  for (const group of food.optionGroups) {
    const chosen = selected.find((item) => item.groupId === group.id)
    for (const choiceId of chosen?.choiceIds ?? []) {
      const choice = group.choices.find((item) => item.id === choiceId)
      if (choice) names.push(choice.name)
    }
  }
  return names.join('、')
}

export function defaultSelections(food: Food): SelectedFoodOption[] {
  return food.optionGroups.map((group) => {
    const first = group.choices[0]
    const choiceIds = group.min > 0 && first ? [first.id] : []
    return { groupId: group.id, choiceIds }
  })
}

export function areOptionsValid(food: Food, selected: SelectedFoodOption[]): boolean {
  const groups = new Set<string>()
  for (const option of selected) {
    if (groups.has(option.groupId) || !food.optionGroups.some(group => group.id === option.groupId) || new Set(option.choiceIds).size !== option.choiceIds.length) return false
    groups.add(option.groupId)
  }
  return food.optionGroups.every((group) => {
    const ids = selected.find((item) => item.groupId === group.id)?.choiceIds ?? []
    if (ids.length < group.min || ids.length > group.max) return false
    return ids.every((id) => group.choices.some((choice) => choice.id === id))
  })
}

export function setGroupChoices(
  selected: SelectedFoodOption[],
  groupId: string,
  choiceIds: string[],
): SelectedFoodOption[] {
  return [
    ...selected.filter((item) => item.groupId !== groupId),
    { groupId, choiceIds },
  ]
}
