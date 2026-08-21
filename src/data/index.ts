import { addresses } from './addresses'
import { categories } from './categories'
import { drivers } from './drivers'
import { foods as foodRows } from './foods'
import { recipes } from './recipes'
import { restaurants } from './restaurants'
import type { Address, Driver, Food, FoodCategory, Recipe, Restaurant } from '@/types'

export { addresses } from './addresses'
export { categories } from './categories'
export {
  PACKING_FEE_FEN,
  STAGE_CONFIG,
  STAGE_SEQUENCE,
  STANDARD_DELIVERY_MODE,
  VIRTUAL_PAY_DURATION_MS,
} from './delivery'
export { drivers } from './drivers'
export { imageUrl } from './images'
export { recipes } from './recipes'
export { restaurants } from './restaurants'

export const foods: Food[] = foodRows.map((food) => ({
  ...food,
  recipeIds: recipes.filter((recipe) => recipe.foodIds.includes(food.id)).map((recipe) => recipe.id),
}))

export function getCategory(id: string): FoodCategory | undefined {
  return categories.find((item) => item.id === id)
}

export function getRestaurant(id: string): Restaurant | undefined {
  return restaurants.find((item) => item.id === id)
}

export function getFood(id: string): Food | undefined {
  return foods.find((item) => item.id === id)
}

export function getDriver(id: string): Driver | undefined {
  return drivers.find((item) => item.id === id)
}

export function getAddress(id: string): Address | undefined {
  return addresses.find((item) => item.id === id)
}

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((item) => item.id === id)
}

export function foodsByRestaurant(restaurantId: string): Food[] {
  return foods.filter((item) => item.restaurantId === restaurantId)
}

export function restaurantsByCategory(categoryId: string): Restaurant[] {
  return restaurants.filter((item) => item.categoryIds.includes(categoryId))
}

export function recipesForFood(foodId: string): Recipe[] {
  return recipes.filter((item) => item.foodIds.includes(foodId))
}

export function foodsForRecipe(recipeId: string): Food[] {
  const recipe = getRecipe(recipeId)
  if (!recipe) return []
  return recipe.foodIds
    .map((id) => getFood(id))
    .filter((item): item is Food => item !== undefined)
}

export function pickDriverId(seed: string): string {
  let hash = 0
  for (const char of seed) hash = (hash + char.charCodeAt(0)) % drivers.length
  const driver = drivers[hash]
  if (!driver) throw new Error('drivers catalog is empty')
  return driver.id
}
