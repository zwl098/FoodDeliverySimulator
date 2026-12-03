/**
 * Domain model — not Vue/Pinia/UI.
 *
 * Money is integer fen. IDs are stable strings.
 * Relations use IDs; Order/Cart snapshots copy prices so history does not drift.
 */

/** Geographic point for mock map / route (not a real map SDK). */
export interface GeoPoint {
  lat: number
  lng: number
}

export interface Address {
  id: string
  label: string
  detail: string
  point: GeoPoint
}

/** Browse / cuisine category (面食、日料…). Restaurant N:N, Food N:1. */
export interface FoodCategory {
  id: string
  name: string
  emoji: string
}

export interface Restaurant {
  id: string
  name: string
  coverImageId: string
  /** FoodCategory.id[] */
  categoryIds: string[]
  rating: number
  reviewCount: number
  monthlySales: number
  deliveryFeeFen: number
  minOrderFen: number
  etaMin: number
  etaMax: number
  tags: string[]
  point: GeoPoint
}

/** A single add-on / spice choice under a group. */
export interface FoodOption {
  id: string
  name: string
  extraFen: number
}

/**
 * Option group on a Food (辣度、加料).
 * Not collapsed into FoodOption: min/max/required belong to the group.
 */
export interface FoodOptionGroup {
  id: string
  name: string
  required: boolean
  min: number
  max: number
  choices: FoodOption[]
}

export interface Food {
  id: string
  restaurantId: string
  /** FoodCategory.id */
  categoryId: string
  /** Menu section label inside one restaurant (招牌 / 饮品). */
  section: string
  name: string
  description: string
  imageId: string
  priceFen: number
  originalPriceFen?: number
  monthlySales: number
  optionGroups: FoodOptionGroup[]
  /** Recipe.id[] — inverse of Recipe.foodIds */
  recipeIds: string[]
}

/** User picks inside a FoodOptionGroup (cart / order snapshot). */
export interface SelectedFoodOption {
  groupId: string
  choiceIds: string[]
}

export interface CartItem {
  id: string
  foodId: string
  restaurantId: string
  quantity: number
  selectedOptions: SelectedFoodOption[]
  unitPriceFen: number
}

/** One restaurant per cart (platform rule). */
export interface Cart {
  restaurantId: string | null
  items: CartItem[]
}

export interface Recipe {
  id: string
  title: string
  summary: string
  imageId: string
  minutes: number
  ingredients: string[]
  steps: string[]
  /** Food.id[] */
  foodIds: string[]
}

export interface Driver {
  id: string
  name: string
  avatarImageId: string
  vehicle: string
  rating: number
}

/**
 * Current simulation step of a Delivery.
 *
 * Union, not enum:
 * - Closed string set; `switch` is exhaustive without runtime TS enum object
 * - No numeric enum reverse-mapping
 * - Values are serializable as-is in localStorage
 * - New modes add their own status unions later (see DeliveryModeId)
 */
export type DeliveryStatus =
  | 'ORDER_PLACED'
  | 'PREPARING'
  | 'READY_FOR_PICKUP'
  | 'DRIVER_PICKING_UP'
  | 'ON_THE_WAY'
  | 'NEARBY'
  | 'DELIVERED'

/** How a delivery is simulated. Add `priority` | `scheduled` later without changing Order. */
export type DeliveryModeId = 'standard'

export interface DeliveryMode {
  id: DeliveryModeId
  name: string
  /** Ordered statuses for this mode. */
  sequence: readonly DeliveryStatus[]
}

/** Config for one status in a mode (timing, copy). Not the current position. */
export interface DeliveryStage {
  id: DeliveryStatus
  label: string
  durationMs: number
}

export interface DeliveryRoute {
  origin: GeoPoint
  destination: GeoPoint
  modeId: DeliveryModeId
}

/** Serializable clock sampled from DeliverySimulationEngine. */
export interface DeliverySimulationClock {
  sampledAt?: number
  elapsedMs: number
  speed: number
  paused: boolean
  /** Overall 0~1. SVG path uses `routeProgress`. */
  progress: number
  routeProgress: number | null
}

export interface Delivery {
  status: DeliveryStatus
  statusStartedAt: number
  modeId: DeliveryModeId
  /** Driver.id — assigned when status reaches DRIVER_PICKING_UP */
  driverId: string | null
  route: DeliveryRoute
  clock: DeliverySimulationClock
}

export type VirtualPayMethod = 'wechat' | 'alipay' | 'balance' | 'free'

export interface VirtualPayment {
  method: VirtualPayMethod
  paidAt: number
}

export interface OrderItem {
  imageId: string
  optionSummary: string
  id: string
  foodId: string
  foodName: string
  quantity: number
  selectedOptions: SelectedFoodOption[]
  unitPriceFen: number
}

export interface Order {
  pricingVersion: 2
  discounts: DiscountSnapshot[]
  totalDiscountFen: number
  id: string
  restaurantId: string
  restaurantName: string
  addressId: string
  addressSnapshot: Address
  items: OrderItem[]
  note: string
  subtotalFen: number
  deliveryFeeFen: number
  packingFeeFen: number
  totalFen: number
  payment: VirtualPayment
  delivery: Delivery
  placedAt: number
}

export interface UserProfile {
  displayName: string
  addressId: string
}

/** @deprecated Name alias — use FoodCategory */
export type Category = FoodCategory
/** @deprecated Name alias — use FoodOption */
export type OptionChoice = FoodOption
/** @deprecated Name alias — use FoodOptionGroup */
export type OptionGroup = FoodOptionGroup
/** @deprecated Name alias — use SelectedFoodOption */
export type SelectedOption = SelectedFoodOption
/** @deprecated Name alias — use CartItem */
export type CartLine = CartItem

/** Coupon amounts are integer fen; a rate of 7000 means paying 70%. */
export type CouponKind = 'fixed' | 'percent' | 'delivery' | 'waiver'
export interface CouponBase { id: string; name: string; minSpendFen: number; restaurantId?: string }
export interface FixedCoupon extends CouponBase { kind: 'fixed'; amountFen: number }
export interface PercentCoupon extends CouponBase { kind: 'percent'; rateBps: number; capFen: number }
export interface DeliveryCoupon extends CouponBase { kind: 'delivery'; capFen: number }
export interface WaiverCoupon extends CouponBase { kind: 'waiver'; capFen: number }
export type CouponDefinition = FixedCoupon | PercentCoupon | DeliveryCoupon | WaiverCoupon
export interface WalletCoupon {
  id: string
  definition: CouponDefinition
  claimedAt: number
  expiresAt: number
  usedAt: number | null
  usedByOrderId: string | null
}
export interface CouponSelection {
  mode: 'auto' | 'manual' | 'none'
  productCouponId: string | null
  deliveryCouponId: string | null
  waiverCouponId: string | null
}
export interface MerchantPromotion { id: string; restaurantId: string; minSpendFen: number; amountFen: number; label: string }
export interface PricingInput { restaurantId: string; subtotalFen: number; deliveryFeeFen: number; packingFeeFen: number; minOrderFen: number }
export interface DiscountSnapshot { id: string; label: string; kind: 'merchant' | CouponKind; amountFen: number; couponId: string | null }
export interface PricingQuote {
  subtotalFen: number
  deliveryFeeFen: number
  packingFeeFen: number
  discounts: DiscountSnapshot[]
  totalDiscountFen: number
  totalFen: number
  selectedCouponIds: string[]
  eligible: boolean
  error: string | null
}
export interface UserPreferences { soundEnabled: boolean }
