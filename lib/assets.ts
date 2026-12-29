// 시나리오 ID → 에셋 슬러그 매핑
export const SCENARIO_SLUG: Record<string, string> = {
  '11111111-1111-1111-1111-111111111111': 'restaurant',
  '22222222-2222-2222-2222-222222222222': 'airport',
  '33333333-3333-3333-3333-333333333333': 'hotel',
  '44444444-4444-4444-4444-444444444444': 'cafe',
  '55555555-5555-5555-5555-555555555555': 'taxi',
  '66666666-6666-6666-6666-666666666666': 'shopping',
  '77777777-7777-7777-7777-777777777777': 'pharmacy',
  '88888888-8888-8888-8888-888888888888': 'takeout',
  '99999999-9999-9999-9999-999999999999': 'immigration',
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa': 'boarding',
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb': 'checkout',
  'cccccccc-cccc-cccc-cccc-cccccccccccc': 'baggage',
  'dddddddd-dddd-dddd-dddd-dddddddddddd': 'roomhelp',
  'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee': 'security',
  'ffffffff-ffff-ffff-ffff-ffffffffffff': 'return',
  '12121212-1212-1212-1212-121212121212': 'reservation',
  '13131313-1313-1313-1313-131313131313': 'cafepickup',
  '14141414-1414-1414-1414-141414141414': 'airporttaxi',
  '15151515-1515-1515-1515-151515151515': 'breakfast',
  '16161616-1616-1616-1616-161616161616': 'lostfound',
  '17171717-1717-1717-1717-171717171717': 'airportinfo',
  '18181818-1818-1818-1818-181818181818': 'roomservice',
  '19191919-1919-1919-1919-191919191919': 'cafewrong',
  '20202020-2020-2020-2020-202020202020': 'taxilost',
  '21212121-2121-2121-2121-212121212121': 'exchange',
  '23232323-2323-2323-2323-232323232323': 'latecheckout',
  '24242424-2424-2424-2424-242424242424': 'cstore',
  '25252525-2525-2525-2525-252525252525': 'allergy',
  '26262626-2626-2626-2626-262626262626': 'sim',
  '27272727-2727-2727-2727-272727272727': 'laundry',
  '28282828-2828-2828-2828-282828282828': 'lostkey',
  '29292929-2929-2929-2929-292929292929': 'connection',
  '30303030-3030-3030-3030-303030303030': 'taxichange',
  '31313131-3131-3131-3131-313131313131': 'bagpickup',
  '32323232-3232-3232-3232-323232323232': 'complaint',
  '34343434-3434-3434-3434-343434343434': 'directions',
  '35353535-3535-3535-3535-353535353535': 'cafewifi',
  '36363636-3636-3636-3636-363636363636': 'taxiatm',
  '37373737-3737-3737-3737-373737373737': 'delay',
  '38383838-3838-3838-3838-383838383838': 'split',
  '39393939-3939-3939-3939-393939393939': 'motion',
  '40404040-4040-4040-4040-404040404040': 'wakeup',
  '41414141-4141-4141-4141-414141414141': 'earlycheck',
  '42424242-4242-4242-4242-424242424242': 'sunscreen',
  '43434343-4343-4343-4343-434343434343': 'veg',
  '45454545-4545-4545-4545-454545454545': 'shuttle',
  '46464646-4646-4646-4646-464646464646': 'taxrefund',
  '47474747-4747-4747-4747-474747474747': 'refill',
  '48484848-4848-4848-4848-484848484848': 'parking',
  '49494949-4949-4949-4949-494949494949': 'bandage',
  '50505050-5050-5050-5050-505050505050': 'waitlist',
  '51515151-5151-5151-5151-515151515151': 'quiet',
  '52525252-5252-5252-5252-525252525252': 'duty',
  '53535353-5353-5353-5353-535353535353': 'prescription',
}

export const NPC_SLUG: Record<string, string> = {
  SARAH: 'sarah',
  MIKE:  'mike',
  EMMA:  'emma',
  LUCY:  'lucy',
  JAMES: 'james',
  KATE:  'kate',
  CHEN:  'chen',
}

export type Expression = 'neutral' | 'happy' | 'okay' | 'surprised' | 'thinking' | 'sad'

// ─── Restaurant: combined scene images (character + background) ─────────────
function getRestaurantScene(stepOrder: number, expression: Expression): string {
  // Expression state (after AI feedback) takes priority
  if (expression === 'okay' || expression === 'happy' || expression === 'surprised') return 'order-done'
  if (expression === 'thinking' || expression === 'sad') return 'order-mistake'

  // Neutral — pick by dialogue step context
  if (stepOrder >= 8) return 'bill'          // check / payment / goodbye
  if (stepOrder >= 5) return 'cafe'          // restroom / dessert / leftovers
  if (stepOrder === 4) return 'order-change' // dietary / modification
  return 'order'                             // greeting + ordering (steps 1-3)
}

// ─── Airport: combined scene images (character + background) ───────────────
function getAirportScene(stepOrder: number, expression: Expression): string {
  if (expression === 'thinking' || expression === 'sad') return 'mistake'

  if (stepOrder === 3 || stepOrder === 4) return 'bags'  // baggage / liquids
  if (stepOrder >= 5) return 'boarding'       // seat preference / boarding pass
  return 'main'                               // greeting / passport (steps 1-2)
}

// ─── Scenarios with flat main/okay images (etc.) ────────────────────
const FLAT_IMAGE_SCENARIOS = new Set<string>(['hotel', 'cafe', 'taxi', 'shopping', 'pharmacy'])

function getFlatSceneUrl(slug: string, expression: Expression): string {
  // Background stays still. Face and gesture live on the portrait layer.
  void expression
  return `/assets/${slug}/main.webp`
}

export const PORTRAIT_GESTURES = ['smile', 'nod', 'guide', 'praise', 'puzzled', 'listen'] as const
export type PortraitGesture = (typeof PORTRAIT_GESTURES)[number]

/** Character bust whose face and hands change with the current reaction. */
export function getPortraitUrl(npcName: string, gesture: string): string | null {
  const npcSlug = NPC_SLUG[npcName]
  if (!npcSlug) return null
  const pose = (PORTRAIT_GESTURES as readonly string[]).includes(gesture) ? gesture : 'listen'
  return `/assets/portraits/${npcSlug}/${pose}.webp`
}

/**
 * Returns a combined scene image URL (character + background in one).
 * Returns null for scenarios that don't yet have scene images.
 */
export function getSceneUrl(
  scenarioId: string,
  stepOrder: number,
  expression: Expression,
): string | null {
  const slug = SCENARIO_SLUG[scenarioId]
  if (!slug) return null

  if (slug === 'restaurant') {
    const scene = getRestaurantScene(stepOrder, expression)
    return `/assets/restaurant/${scene}.webp`
  }

  if (slug === 'airport') {
    const scene = getAirportScene(stepOrder, expression)
    return `/assets/airport/${scene}.webp`
  }

  if (slug === 'takeout') return '/assets/restaurant/take-out.webp'
  if (slug === 'immigration') return '/assets/airport/carrier.webp'
  if (slug === 'boarding') return '/assets/airport/boarding.webp'
  if (slug === 'checkout') return '/assets/hotel/main.webp'
  if (slug === 'baggage') return '/assets/airport/bags.webp'
  if (slug === 'roomhelp') return '/assets/hotel/main.webp'
  if (slug === 'security') return '/assets/airport/main.webp'
  if (slug === 'return') return '/assets/shopping/main.webp'
  if (slug === 'reservation') return '/assets/restaurant/order.webp'
  if (slug === 'cafepickup') return '/assets/cafe/main.webp'
  if (slug === 'airporttaxi') return '/assets/taxi/main.webp'
  if (slug === 'breakfast') return '/assets/hotel/main.webp'
  if (slug === 'lostfound') return '/assets/airport/main.webp'
  if (slug === 'airportinfo') return '/assets/airport/main.webp'
  if (slug === 'roomservice') return '/assets/hotel/main.webp'
  if (slug === 'cafewrong') return '/assets/cafe/main.webp'
  if (slug === 'taxilost') return '/assets/taxi/main.webp'
  if (slug === 'exchange') return '/assets/airport/main.webp'
  if (slug === 'latecheckout') return '/assets/hotel/main.webp'
  if (slug === 'cstore') return '/assets/shopping/main.webp'
  if (slug === 'allergy') return '/assets/restaurant/order.webp'
  if (slug === 'sim') return '/assets/airport/main.webp'
  if (slug === 'laundry') return '/assets/hotel/main.webp'
  if (slug === 'lostkey') return '/assets/hotel/main.webp'
  if (slug === 'connection') return '/assets/airport/main.webp'
  if (slug === 'taxichange') return '/assets/taxi/main.webp'
  if (slug === 'bagpickup') return '/assets/hotel/main.webp'
  if (slug === 'complaint') return '/assets/restaurant/order.webp'
  if (slug === 'directions') return '/assets/hotel/main.webp'
  if (slug === 'cafewifi') return '/assets/cafe/main.webp'
  if (slug === 'taxiatm') return '/assets/taxi/main.webp'
  if (slug === 'delay') return '/assets/airport/boarding.webp'
  if (slug === 'split') return '/assets/restaurant/bill.webp'
  if (slug === 'motion') return '/assets/pharmacy/main.webp'
  if (slug === 'wakeup') return '/assets/hotel/main.webp'
  if (slug === 'earlycheck') return '/assets/hotel/main.webp'
  if (slug === 'sunscreen') return '/assets/pharmacy/main.webp'
  if (slug === 'veg') return '/assets/restaurant/order.webp'
  if (slug === 'shuttle') return '/assets/airport/main.webp'
  if (slug === 'taxrefund') return '/assets/shopping/main.webp'
  if (slug === 'refill') return '/assets/cafe/main.webp'
  if (slug === 'parking') return '/assets/hotel/main.webp'
  if (slug === 'bandage') return '/assets/pharmacy/main.webp'
  if (slug === 'waitlist') return '/assets/restaurant/order.webp'
  if (slug === 'quiet') return '/assets/hotel/main.webp'
  if (slug === 'duty') return '/assets/airport/main.webp'
  if (slug === 'prescription') return '/assets/pharmacy/main.webp'

  if (FLAT_IMAGE_SCENARIOS.has(slug) || ['hotel', 'cafe', 'taxi', 'shopping', 'pharmacy'].includes(slug)) {
    return getFlatSceneUrl(slug, expression)
  }

  return null
}

// ─── Legacy helpers (kept for non-restaurant scenarios) ─────────────────────
export function getBackgroundUrl(scenarioId: string, variant = 'main') {
  const slug = SCENARIO_SLUG[scenarioId]
  if (!slug) return null
  return `/assets/${slug}/backgrounds/${variant}.png`
}

export function getCharacterUrl(
  scenarioId: string,
  npcName: string,
  expression: Expression = 'neutral',
) {
  const scenarioSlug = SCENARIO_SLUG[scenarioId]
  const npcSlug = NPC_SLUG[npcName]
  if (!scenarioSlug || !npcSlug) return null
  return `/assets/${scenarioSlug}/characters/${npcSlug}/expressions/${expression}.png`
}

// AI 평가 점수 → 표정 매핑 (binary: pass → okay, wrong → neutral)
export function scoreToExpression(score: number, goalAchieved: boolean): Expression {
  if (!goalAchieved) return 'thinking'
  if (score >= 88) return 'happy'
  return 'okay'
}
