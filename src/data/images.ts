import { LOCAL_PHOTOS } from './local-photos'

const DEFAULT_PHOTO = 'photo-1504674900247-0877df9cc836'

const PHOTOS: Record<string, string> = {
  'cover-noodle': 'photo-1557872943-16a5ac26437e',
  'cover-bao': 'photo-1496116218417-1a781b1c416c',
  'cover-grill': 'photo-1555939594-58d7cb561ad1',
  'cover-sushi': 'photo-1579871494447-9811cf80d66c',
  'cover-sweet': 'photo-1563805042-7684c019e1cb',
  'cover-burger': 'photo-1550547660-d9450f859349',
  'food-ramen': 'photo-1591814468924-caf88d1232e1',
  'food-dan-dan': 'photo-1585032226651-759b368d7246',
  'food-wonton': 'photo-1569718212165-3a8278d5f624',
  'food-bao': 'photo-1534422298391-e4f8c172dddb',
  'food-soup-dumpling': 'photo-1496116218417-1a781b1c416c',
  'food-skewer': 'photo-1555939594-58d7cb561ad1',
  'food-fried-rice': 'photo-1603133872878-684f208fb84b',
  'food-sushi': 'photo-1579584425555-c3ce17fd4351',
  'food-sashimi': 'photo-1583623025817-d180a2221d0a',
  'food-cake': 'photo-1578985545062-69928b1d9587',
  'food-mango': 'photo-1471943311424-646960669fbc',
  'food-burger': 'photo-1550547660-d9450f859349',
  'food-fries': 'photo-1573080496219-bb080dd4f877',
  'food-milk-tea': 'photo-1572490122747-3968b75cc699',
  'food-cola': 'photo-1629203851122-3726ecdf080e',
  'avatar-1': 'photo-1507003211169-0a1dd7228f2d',
  'avatar-2': 'photo-1500648767791-00dcc994a43e',
  'avatar-3': 'photo-1438761681033-6461ffad8d80',
  'recipe-noodle': 'photo-1617093727343-374698b1b08d',
  'recipe-bao': 'photo-1496116218417-1a781b1c416c',
  'recipe-rice': 'photo-1512058564366-18510be2db19',
}

export function imageUrl(imageId: string, width = 800): string {
  const photo = PHOTOS[imageId] ?? DEFAULT_PHOTO
  const local = LOCAL_PHOTOS[photo]
  if (local) return import.meta.env.BASE_URL + local
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=80`
}
