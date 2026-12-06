import { BREAKFAST } from './breakfast'
import { DESSERT } from './dessert'
import { DINNER } from './dinner'
import { REFRESHING_DRINKS } from './refreshing-drinks'

import { GRILL } from './grill'

import { HEALTHY } from './healthy'
import { SALADS } from './salads'
import { SNACKS } from './snacks'

import { SUPPER } from './supper'
import { NEW_YEAR } from './new-year'
import { HOMEMADE_ALCOHOL } from './homemade-alcohol'
import { BAKING } from './baking'
import { SAUCES } from './sauces'
import { PASTA_NOODLES } from './pasta-noodles'
import { LENTEN } from './lenten'
import { QUICK } from './quick'
import { OVEN } from './oven'
import { SIDE_DISHES } from './side-dishes'
import { PRESERVES } from './preserves'
import type { RecipeEquipment } from './recipeEquipments'
import type { RecipeIngredient } from './recipeIngredients'

export enum RecipeCategories {
  BREAKFAST = 'breakfast',
  DINNER = 'dinner',
  SUPPER = 'supper',
  HEALTHY = 'healthy',
  DESSERT = 'dessert',
  SNACKS = 'snacks',
  GRILL = 'grill',
  NEW_YEAR = 'newYear',
  SALADS = 'salads',
  REFRESHING_DRINKS = 'refreshing-drinks',
  ALCOHOLIC_DRINKS = 'alcoholic-drinks',
  HOMEMADE_ALCOHOL = 'homemade-alcohol',
  BAKING = 'baking',
  SAUCES = 'sauces',
  PASTA_NOODLES = 'pasta-noodles',
  LENTEN = 'lenten',
  QUICK = 'quick',
  OVEN = 'oven',
  SIDE_DISHES = 'side-dishes',
  PRESERVES = 'preserves',
}

export interface MetaSeo {
  title: string
  description: string
  keywords: string[]
  'og:title': string
  'og:description': string
  'og:url': string
  'og:image'?: string
  twitterTitle?: string
  twitterDescription?: string
  twitterImage?: string
  twitterUrl?: string
  'twitter:card'?: string
  canonicalUrl?: string
  robots?: string
  googlebot?: string
  yandex?: string
  selfwork?: string
  'max-image-preview'?: string
  viewport?: string
  author?: string
  'theme-color'?: string
}

export interface Recipe {
  metaSeo: MetaSeo
  searchRequests?: string[]
  categories: { name: string }[]
  key: string
  name: string
  img: string | null
  title: string
  description: string
  warning?: string
  calories: number | null
  preparation: number | null
  time: number
  level: number
  rating: number
  portions: number
  used: number[] | null
  ingredients: RecipeIngredient[]
  equipments: RecipeEquipment[]
  cookingRecipe: {
    img?: string | null
    video?: string | null
    description: string
    ingredients: RecipeIngredient[]
  }[]
  historyDescription?: string
  tips?: string[]
  serving?: string
  variations?: { name: string; changes: string }[]
  comments?: {
    id: string
    name: string
    text: string
    rating: number
    avatar: string | null
  }[]
}

export const RECIPES_OBJ: {
  [key: string]: Recipe[]
} = {
  breakfast: [...BREAKFAST],
  dinner: [...DINNER],
  supper: [...SUPPER],
  healthy: [...HEALTHY],
  dessert: [...DESSERT],
  snacks: [...SNACKS],
  grill: [...GRILL],
  'new-year': [...NEW_YEAR],
  salads: [...SALADS],
  'homemade-alcohol': [...HOMEMADE_ALCOHOL],
  'refreshing-drinks': [...REFRESHING_DRINKS],
  baking: [...BAKING],
  sauces: [...SAUCES],
  'pasta-noodles': [...PASTA_NOODLES],
  lenten: [...LENTEN],
  quick: [...QUICK],
  oven: [...OVEN],
  'side-dishes': [...SIDE_DISHES],
  preserves: [...PRESERVES],
}

export const getAllRecipes = (): Recipe[] => {
  const recipesByKey = new Map<string, Recipe>()

  for (const recipe of Object.values(RECIPES_OBJ).flat()) {
    if (!recipe.key || recipesByKey.has(recipe.key)) continue

    recipesByKey.set(recipe.key, recipe)
  }

  return [...recipesByKey.values()]
}
