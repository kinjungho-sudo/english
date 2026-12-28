export type Scenario = {
  id: string
  name: string
  location: string
  npc_name: string
  npc_personality: string
  thumbnail: string
  order_index: number
}

export const SCENARIO_KO: Record<string, { name: string; location: string }> = {
  '11111111-1111-1111-1111-111111111111': { name: '식당', location: '뉴욕의 붐비는 식당' },
  '22222222-2222-2222-2222-222222222222': { name: '공항 체크인', location: '공항 체크인 카운터' },
  '33333333-3333-3333-3333-333333333333': { name: '호텔 체크인', location: '맨해튼 호텔 프런트' },
  '44444444-4444-4444-4444-444444444444': { name: '카페 주문', location: '시애틀의 아늑한 카페' },
  '55555555-5555-5555-5555-555555555555': { name: '택시', location: '뉴욕 거리의 택시' },
  '66666666-6666-6666-6666-666666666666': { name: '쇼핑', location: '뉴욕 백화점' },
  '77777777-7777-7777-7777-777777777777': { name: '약국', location: '샌프란시스코 약국' },
  '88888888-8888-8888-8888-888888888888': { name: '포장 픽업', location: '뉴욕 식당 픽업 카운터' },
  '99999999-9999-9999-9999-999999999999': { name: '입국 심사', location: '공항 입국·세관 안내' },
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa': { name: '탑승 게이트', location: '공항 출발 게이트' },
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb': { name: '호텔 체크아웃', location: '맨해튼 호텔 프런트' },
  'cccccccc-cccc-cccc-cccc-cccccccccccc': { name: '수하물 찾기', location: '공항 수하물 찾는 곳' },
  'dddddddd-dddd-dddd-dddd-dddddddddddd': { name: '호텔 객실 요청', location: '맨해튼 호텔 프런트' },
  'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee': { name: '공항 보안 검색', location: '공항 보안 검색대' },
  'ffffffff-ffff-ffff-ffff-ffffffffffff': { name: '쇼핑 반품', location: '뉴욕 백화점' },
  '12121212-1212-1212-1212-121212121212': { name: '식당 예약', location: '뉴욕 식당 전화 예약' },
  '13131313-1313-1313-1313-131313131313': { name: '카페 픽업', location: '시애틀 카페 픽업대' },
  '14141414-1414-1414-1414-141414141414': { name: '공항 가는 택시', location: '뉴욕에서 공항으로 가는 택시' },
  '15151515-1515-1515-1515-151515151515': { name: '호텔 조식', location: '맨해튼 호텔 조식당' },
  '16161616-1616-1616-1616-161616161616': { name: '분실물 찾기', location: '공항 분실물 센터' },
  '17171717-1717-1717-1717-171717171717': { name: '공항 안내', location: '공항 안내 데스크' },
  '18181818-1818-1818-1818-181818181818': { name: '호텔 룸서비스', location: '맨해튼 호텔 객실' },
  '19191919-1919-1919-1919-191919191919': { name: '카페 주문 실수', location: '시애틀 카페 픽업대' },
  '20202020-2020-2020-2020-202020202020': { name: '택시 분실물', location: '뉴욕 거리의 택시' },
  '21212121-2121-2121-2121-212121212121': { name: '환전', location: '공항 환전 창구' },
  '23232323-2323-2323-2323-232323232323': { name: '늦은 체크아웃', location: '맨해튼 호텔 프런트' },
  '24242424-2424-2424-2424-242424242424': { name: '편의점', location: '뉴욕 거리의 편의점' },
  '25252525-2525-2525-2525-252525252525': { name: '식당 알레르기', location: '뉴욕의 붐비는 식당' },
  '26262626-2626-2626-2626-262626262626': { name: '공항 유심', location: '공항 유심 판매대' },
  '27272727-2727-2727-2727-272727272727': { name: '호텔 세탁', location: '맨해튼 호텔 프런트' },
  '28282828-2828-2828-2828-282828282828': { name: '호텔 키 분실', location: '맨해튼 호텔 프런트' },
  '29292929-2929-2929-2929-292929292929': { name: '공항 환승', location: '공항 환승 안내' },
  '30303030-3030-3030-3030-303030303030': { name: '택시 목적지 변경', location: '뉴욕 거리의 택시' },
  '31313131-3131-3131-3131-313131313131': { name: '호텔 짐 찾기', location: '맨해튼 호텔 프런트' },
  '32323232-3232-3232-3232-323232323232': { name: '식당 음식 문제', location: '뉴욕의 붐비는 식당' },
  '34343434-3434-3434-3434-343434343434': { name: '호텔 길 안내', location: '맨해튼 호텔 프런트' },
  '35353535-3535-3535-3535-353535353535': { name: '카페 와이파이', location: '시애틀의 아늑한 카페' },
  '36363636-3636-3636-3636-363636363636': { name: '택시 ATM 정차', location: '뉴욕 거리의 택시' },
  '37373737-3737-3737-3737-373737373737': { name: '항공편 지연', location: '공항 출발 게이트' },
  '38383838-3838-3838-3838-383838383838': { name: '식당 계산 나누기', location: '뉴욕의 붐비는 식당' },
  '39393939-3939-3939-3939-393939393939': { name: '약국 멀미약', location: '샌프란시스코 약국' },
  '40404040-4040-4040-4040-404040404040': { name: '호텔 모닝콜', location: '맨해튼 호텔 프런트' },
}

export type DialogueStep = {
  id: string
  scenario_id: string
  step_order: number
  npc_line: string
  npc_line_variants: string[]
  hint_template: string | null
  expected_keywords: string[]
  tts_text: string | null
  natural_expression: string | null
}

export type UserMistake = {
  id: string
  user_id: string
  scenario_id: string
  step_id: string
  wrong_input: string
  correct_expression: string
  context: string | null
  mistake_count: number
  mastered_at: string | null
  created_at: string
  updated_at: string
}

export type UserProgress = {
  id: string
  user_id: string
  scenario_id: string
  completed_at: string | null
  total_score: number
  steps_completed: number
}

export type AIEvaluation = {
  score: number
  is_correct: boolean
  praise: string
  correction: string | null
  correct_expression: string
  needs_retry: boolean
  npc_response: string
}

// Fallback static data (used when DB is unavailable)
export const STATIC_SCENARIOS: Scenario[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    name: 'Restaurant',
    location: 'A bustling restaurant in New York City',
    npc_name: 'SARAH',
    npc_personality: 'Friendly and energetic waitress',
    thumbnail: '🍽️',
    order_index: 1,
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    name: 'Airport Check-in',
    location: 'JFK International Airport check-in counter',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '✈️',
    order_index: 2,
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    name: 'Hotel Check-in',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🏨',
    order_index: 3,
  },
  {
    id: '44444444-4444-4444-4444-444444444444',
    name: 'Café Order',
    location: 'A cozy café in Seattle',
    npc_name: 'LUCY',
    npc_personality: 'Cheerful barista who loves helping customers',
    thumbnail: '☕',
    order_index: 4,
  },
  {
    id: '55555555-5555-5555-5555-555555555555',
    name: 'Taxi Ride',
    location: 'New York City street',
    npc_name: 'JAMES',
    npc_personality: 'Friendly and chatty taxi driver',
    thumbnail: '🚕',
    order_index: 5,
  },
  {
    id: '66666666-6666-6666-6666-666666666666',
    name: 'Shopping',
    location: 'A department store in New York',
    npc_name: 'KATE',
    npc_personality: 'Helpful and upbeat store clerk',
    thumbnail: '🛍️',
    order_index: 6,
  },
  {
    id: '77777777-7777-7777-7777-777777777777',
    name: 'Pharmacy',
    location: 'A pharmacy in San Francisco',
    npc_name: 'CHEN',
    npc_personality: 'Knowledgeable and caring pharmacist',
    thumbnail: '💊',
    order_index: 7,
  },
  {
    id: '88888888-8888-8888-8888-888888888888',
    name: 'Takeout Pickup',
    location: 'A restaurant pickup counter in New York City',
    npc_name: 'SARAH',
    npc_personality: 'Friendly and energetic waitress',
    thumbnail: '🥡',
    order_index: 8,
  },
  {
    id: '99999999-9999-9999-9999-999999999999',
    name: 'Immigration',
    location: 'Airport immigration and customs',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '🛂',
    order_index: 9,
  },
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    name: 'Boarding Gate',
    location: 'JFK departure gate',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '🛫',
    order_index: 10,
  },
  {
    id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    name: 'Hotel Checkout',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🧳',
    order_index: 11,
  },
  {
    id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
    name: 'Baggage Claim',
    location: 'Airport baggage claim area',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '🛄',
    order_index: 12,
  },
  {
    id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
    name: 'Hotel Room Help',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🛎️',
    order_index: 13,
  },
  {
    id: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
    name: 'Airport Security',
    location: 'JFK security checkpoint',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '🛃',
    order_index: 14,
  },
  {
    id: 'ffffffff-ffff-ffff-ffff-ffffffffffff',
    name: 'Shopping Return',
    location: 'A department store in New York',
    npc_name: 'KATE',
    npc_personality: 'Helpful and upbeat store clerk',
    thumbnail: '↩️',
    order_index: 15,
  },
  {
    id: '12121212-1212-1212-1212-121212121212',
    name: 'Restaurant Reservation',
    location: 'A bustling restaurant in New York City',
    npc_name: 'SARAH',
    npc_personality: 'Friendly and energetic waitress',
    thumbnail: '📞',
    order_index: 16,
  },
  {
    id: '13131313-1313-1313-1313-131313131313',
    name: 'Cafe Pickup',
    location: 'A cozy café in Seattle',
    npc_name: 'LUCY',
    npc_personality: 'Cheerful barista who loves helping customers',
    thumbnail: '🥤',
    order_index: 17,
  },
  {
    id: '14141414-1414-1414-1414-141414141414',
    name: 'Taxi to Airport',
    location: 'New York City street',
    npc_name: 'JAMES',
    npc_personality: 'Friendly and chatty taxi driver',
    thumbnail: '🛫',
    order_index: 18,
  },
  {
    id: '15151515-1515-1515-1515-151515151515',
    name: 'Hotel Breakfast',
    location: 'Manhattan luxury hotel breakfast room',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🥐',
    order_index: 19,
  },
  {
    id: '16161616-1616-1616-1616-161616161616',
    name: 'Lost and Found',
    location: 'JFK International Airport',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '🔎',
    order_index: 20,
  },
  {
    id: '17171717-1717-1717-1717-171717171717',
    name: 'Airport Information',
    location: 'JFK International Airport information desk',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: 'ℹ️',
    order_index: 21,
  },
  {
    id: '18181818-1818-1818-1818-181818181818',
    name: 'Hotel Room Service',
    location: 'Manhattan luxury hotel guest room',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🍽️',
    order_index: 22,
  },
  {
    id: '19191919-1919-1919-1919-191919191919',
    name: 'Cafe Wrong Order',
    location: 'A cozy café in Seattle',
    npc_name: 'LUCY',
    npc_personality: 'Cheerful barista who loves helping customers',
    thumbnail: '☕',
    order_index: 23,
  },
  {
    id: '20202020-2020-2020-2020-202020202020',
    name: 'Taxi Lost Item',
    location: 'New York City street',
    npc_name: 'JAMES',
    npc_personality: 'Friendly and chatty taxi driver',
    thumbnail: '🚕',
    order_index: 24,
  },
  {
    id: '21212121-2121-2121-2121-212121212121',
    name: 'Currency Exchange',
    location: 'JFK International Airport currency exchange',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '💱',
    order_index: 25,
  },
  {
    id: '23232323-2323-2323-2323-232323232323',
    name: 'Late Checkout',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🕚',
    order_index: 26,
  },
  {
    id: '24242424-2424-2424-2424-242424242424',
    name: 'Convenience Store',
    location: 'A convenience store in New York City',
    npc_name: 'KATE',
    npc_personality: 'Helpful and upbeat store clerk',
    thumbnail: '🏪',
    order_index: 27,
  },
  {
    id: '25252525-2525-2525-2525-252525252525',
    name: 'Restaurant Allergy',
    location: 'A bustling restaurant in New York City',
    npc_name: 'SARAH',
    npc_personality: 'Friendly and energetic waitress',
    thumbnail: '🥗',
    order_index: 28,
  },
  {
    id: '26262626-2626-2626-2626-262626262626',
    name: 'Airport SIM Card',
    location: 'JFK International Airport SIM card counter',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '📱',
    order_index: 29,
  },
  {
    id: '27272727-2727-2727-2727-272727272727',
    name: 'Hotel Laundry',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '👔',
    order_index: 30,
  },
  {
    id: '28282828-2828-2828-2828-282828282828',
    name: 'Hotel Lost Key',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🔑',
    order_index: 31,
  },
  {
    id: '29292929-2929-2929-2929-292929292929',
    name: 'Airport Connection',
    location: 'JFK International Airport connection desk',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '🔁',
    order_index: 32,
  },
  {
    id: '30303030-3030-3030-3030-303030303030',
    name: 'Taxi Change Destination',
    location: 'New York City taxi',
    npc_name: 'JAMES',
    npc_personality: 'Chatty and friendly taxi driver',
    thumbnail: '🗺️',
    order_index: 33,
  },
  {
    id: '31313131-3131-3131-3131-313131313131',
    name: 'Hotel Luggage Pickup',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🧳',
    order_index: 34,
  },
  {
    id: '32323232-3232-3232-3232-323232323232',
    name: 'Restaurant Complaint',
    location: 'A bustling restaurant in New York City',
    npc_name: 'SARAH',
    npc_personality: 'Friendly and energetic waitress',
    thumbnail: '🍽️',
    order_index: 35,
  },
  {
    id: '34343434-3434-3434-3434-343434343434',
    name: 'Hotel Directions',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '🧭',
    order_index: 36,
  },
  {
    id: '35353535-3535-3535-3535-353535353535',
    name: 'Cafe Wifi',
    location: 'A cozy cafe in Seattle',
    npc_name: 'LUCY',
    npc_personality: 'Warm and welcoming barista',
    thumbnail: '📶',
    order_index: 37,
  },
  {
    id: '36363636-3636-3636-3636-363636363636',
    name: 'Taxi ATM Stop',
    location: 'New York City taxi',
    npc_name: 'JAMES',
    npc_personality: 'Chatty and friendly taxi driver',
    thumbnail: '🏧',
    order_index: 38,
  },
  {
    id: '37373737-3737-3737-3737-373737373737',
    name: 'Flight Delay',
    location: 'JFK International Airport departure gate',
    npc_name: 'MIKE',
    npc_personality: 'Professional and efficient airline staff',
    thumbnail: '⏱️',
    order_index: 39,
  },
  {
    id: '38383838-3838-3838-3838-383838383838',
    name: 'Restaurant Split Bill',
    location: 'A bustling restaurant in New York City',
    npc_name: 'SARAH',
    npc_personality: 'Friendly and energetic waitress',
    thumbnail: '🧾',
    order_index: 40,
  },
  {
    id: '39393939-3939-3939-3939-393939393939',
    name: 'Pharmacy Motion Sickness',
    location: 'A pharmacy in San Francisco',
    npc_name: 'CHEN',
    npc_personality: 'Calm and knowledgeable pharmacist',
    thumbnail: '🚌',
    order_index: 41,
  },
  {
    id: '40404040-4040-4040-4040-404040404040',
    name: 'Hotel Wake-up Call',
    location: 'Manhattan luxury hotel front desk',
    npc_name: 'EMMA',
    npc_personality: 'Elegant and attentive hotel concierge',
    thumbnail: '⏰',
    order_index: 42,
  },
]

function step(
  scenarioId: string,
  stepOrder: number,
  npcLine: string,
  hint: string,
  keywords: string[],
  variants: string[] = [],
  naturalExpression = '',
): DialogueStep {
  return {
    id: `${scenarioId.slice(0, 8)}-step-${stepOrder}`,
    scenario_id: scenarioId,
    step_order: stepOrder,
    npc_line: npcLine,
    npc_line_variants: variants,
    hint_template: hint,
    expected_keywords: keywords,
    tts_text: npcLine,
    natural_expression: naturalExpression || null,
  }
}

const R = '11111111-1111-1111-1111-111111111111'
const A = '22222222-2222-2222-2222-222222222222'
const H = '33333333-3333-3333-3333-333333333333'
const C = '44444444-4444-4444-4444-444444444444'
const T = '55555555-5555-5555-5555-555555555555'
const S = '66666666-6666-6666-6666-666666666666'
const P = '77777777-7777-7777-7777-777777777777'
const K = '88888888-8888-8888-8888-888888888888'
const I = '99999999-9999-9999-9999-999999999999'
const G = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
const O = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
const L = 'cccccccc-cccc-cccc-cccc-cccccccccccc'
const M = 'dddddddd-dddd-dddd-dddd-dddddddddddd'
const Y = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'
const U = 'ffffffff-ffff-ffff-ffff-ffffffffffff'
const V = '12121212-1212-1212-1212-121212121212'
const W = '13131313-1313-1313-1313-131313131313'
const X = '14141414-1414-1414-1414-141414141414'
const Z = '15151515-1515-1515-1515-151515151515'
const F = '16161616-1616-1616-1616-161616161616'
const N = '17171717-1717-1717-1717-171717171717'
const Q = '18181818-1818-1818-1818-181818181818'
const B = '19191919-1919-1919-1919-191919191919'
const J = '20202020-2020-2020-2020-202020202020'
const E = '21212121-2121-2121-2121-212121212121'
const D = '23232323-2323-2323-2323-232323232323'
const CSTORE = '24242424-2424-2424-2424-242424242424'
const ALLERGY = '25252525-2525-2525-2525-252525252525'
const SIM = '26262626-2626-2626-2626-262626262626'
const LAUNDRY = '27272727-2727-2727-2727-272727272727'
const LOSTKEY = '28282828-2828-2828-2828-282828282828'
const CONNECT = '29292929-2929-2929-2929-292929292929'
const TAXICHANGE = '30303030-3030-3030-3030-303030303030'
const BAGPICKUP = '31313131-3131-3131-3131-313131313131'
const COMPLAINT = '32323232-3232-3232-3232-323232323232'
const DIRECTIONS = '34343434-3434-3434-3434-343434343434'
const CAFEWIFI = '35353535-3535-3535-3535-353535353535'
const TAXIATM = '36363636-3636-3636-3636-363636363636'
const DELAY = '37373737-3737-3737-3737-373737373737'
const SPLIT = '38383838-3838-3838-3838-383838383838'
const MOTION = '39393939-3939-3939-3939-393939393939'
const WAKEUP = '40404040-4040-4040-4040-404040404040'

export const STATIC_STEPS: DialogueStep[] = [
  step(R, 1, 'Hi there! Welcome! Table for how many people?', '몇 명인지 말해요 👉 "Table for two, please." / "Just one, thank you."', ['table for', 'one', 'two', 'three', 'four', 'people', 'please', 'just'], ['Hi there! Just you today, or are you expecting someone?', 'Good evening! Do you have a reservation with us?'], 'A table for two, please.'),
  step(R, 2, 'Here is your menu. What would you like to drink?', '마실 것을 주문해요 👉 "Water, please." / "Can I have a Coke?"', ['water', 'please', 'can i have', 'coffee', 'juice', 'coke', 'tea', 'i would like', "i'd like"], ['Anything to drink while you look at the menu?', 'Can I start you with something to drink?'], 'Can I have a glass of water, please?'),
  step(R, 3, 'Are you ready to order your food?', '음식을 주문해요 👉 "I\'ll have the pasta." / "Can I get a burger, please?"', ["i'll have", 'can i get', "i'd like", 'the', 'please', 'order', 'i want'], ['Any allergies or dietary needs I should know about?', 'Do you have any food allergies or restrictions?'], "I'll have the pasta, please."),
  step(R, 4, 'How is everything? Do you need anything?', '필요한 게 있으면 말해요 👉 "More water, please." / 괜찮으면 "Everything is great, thank you!"', ['more', 'please', 'thank you', 'fine', 'great', 'good', 'water', 'everything', 'okay'], ["How's everything tasting so far?", 'Is everything coming out alright for you?'], 'Everything is great, thank you.'),
  step(R, 5, 'If you need the restroom, it is past the bar, on your left.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'restroom', 'thanks'], ['Restrooms are this way.', 'The restroom is on the left.'], 'Okay, thank you. That helps.'),
  step(R, 6, 'Would you like any dessert tonight?', '디저트 여부를 말해요 👉 "No dessert, thank you." / "Yes, the cake, please."', ['no', 'dessert', 'cake', 'please', 'thank', 'yes'], ['Any dessert tonight?', 'Would you like to see the dessert menu?'], 'No dessert for me, thank you.'),
  step(R, 7, 'Would you like a box for any leftovers?', '남은 음식을 포장할지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'box', 'leftover', 'no', 'thank'], ['Any leftovers to pack?', 'Should I box that up?'], 'Yes, please. Could I get a box?'),
  step(R, 8, 'Can I get you anything else?', '더 필요한 것이 없는지 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all", 'else'], ['Anything else tonight?', 'Are you all set?'], "No, that's all. Thank you."),
  step(R, 9, 'Would you like the check now?', '계산서를 받겠다고 말해요 👉 "Yes, please." / "Together, please."', ['yes', 'please', 'check', 'together', 'separately', 'bill'], ['Here is the check.', 'Ready for the bill?'], 'Yes, please. The check, please.'),
  step(R, 10, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please."', ['card', 'cash', 'please', 'pay', 'credit'], ['How would you like to pay?', 'Will that be cash or card?'], "I'll pay by card, please."),
  step(R, 11, 'Would you like the receipt?', '영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'no', 'thanks'], ['Do you need a receipt for that?', 'Receipt today?'], 'Yes, please. A receipt would be great.'),
  step(R, 12, 'Here is your receipt. Do you need a taxi?', '택시가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'taxi', 'no', 'thank', 'hotel'], ['Can I call a cab for you?', 'Do you need a ride back?'], 'Yes, please. Could you call a taxi?'),
  step(R, 13, 'Is there anything else before you go?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else tonight?', 'Are you all set?'], "No, that's all. Thank you."),
  step(R, 14, 'The coat check is by the door if you left a jacket.', '알겠다고 말해요 👉 "Okay, thank you." / "No, I did not leave a jacket."', ['okay', 'thank', 'coat', 'jacket', 'no'], ['Coat check is by the entrance.', 'You can pick up a jacket by the door.'], 'Okay, thank you. I did not leave a jacket.'),
  step(R, 15, 'The exit is just behind you, whenever you are ready.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'exit', 'ready'], ['The door is right behind you.', 'You can leave whenever you are ready.'], 'Okay, thank you. I am ready to go.'),
  step(R, 16, 'Have a wonderful evening!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too', 'great', 'wonderful'], ['Thanks for coming in. Have a good night!', 'Enjoy the rest of your evening!'], 'Thank you so much. You too!'),

  step(A, 1, "Good morning! How can I help you today?", '체크인하러 왔다고 말해요 👉 "I\'d like to check in, please."', ['check in', 'please', 'flight', "i'd like", 'i want', 'check'], ['Good morning! Passport and booking reference, please.', 'Hi, could I see your ID and reservation details?'], "I'd like to check in for my flight, please."),
  step(A, 2, 'Sure! Can I see your passport, please?', '여권을 건네며 말해요 👉 "Here you go." / "Here it is."', ['here', 'you go', 'here it is', 'sure', 'yes', 'of course'], [], 'Here is my passport.'),
  step(A, 3, 'Do you have any bags to check?', '짐 개수를 말해요 👉 "One bag, please." / 짐 없으면 "No bags, just carry-on."', ['one', 'two', 'bag', 'bags', 'carry-on', 'no bags', 'just', 'please'], ['How many bags will you be checking today?', 'Are you checking any luggage?'], "I'd like to check one bag, please."),
  step(A, 4, 'If you have liquids over 100 milliliters, they cannot go in your carry-on.', '알겠다고 말해요 👉 "Okay, I understand."', ['okay', 'understand', 'liquid', 'carry-on', 'thank'], ['Please check large liquids.', 'Liquids over 100 ml cannot go in your carry-on.'], 'Okay, I understand. Large liquids cannot go in my carry-on.'),
  step(A, 5, 'Window or aisle seat — which do you prefer?', '좌석을 선택해요 👉 "Window seat, please." / "Aisle, please." / "Either is fine."', ['window', 'aisle', 'please', 'seat', 'either', 'fine', 'no preference'], ['Do you have a seat preference — window or aisle?', "Any preference on where you'd like to sit?"], 'Could I get a window seat, please?'),
  step(A, 6, 'Your seat is 14A. Is that okay?', '좌석을 확인해요 👉 "Yes, that is fine."', ['yes', 'fine', 'okay', 'seat', 'good', 'perfect'], ['14A, window. Does that work?', 'I have you in 14A.'], 'Yes, 14A is perfect. Thank you.'),
  step(A, 7, 'Here is your boarding pass. Your gate is B12.', '감사하거나 게이트를 물어봐요 👉 "Thank you. How do I get to gate B12?"', ['thank you', 'thanks', 'gate', 'how', 'b12', 'boarding'], ["Here's your boarding pass.", "You're all set. Gate B12."], 'Thank you. How do I get to gate B12?'),
  step(A, 8, 'Boarding starts at 9:40. Please be at the gate 20 minutes early.', '이해했다고 말해요 👉 "Okay, I will be there early."', ['okay', 'early', 'gate', 'understand', 'will', 'thanks'], ['Please arrive at the gate before boarding.', 'Boarding is at 9:40.'], 'Okay, I will be at the gate early.'),
  step(A, 9, 'If you checked a bag, please keep the stub.', '알겠다고 말해요 👉 "Okay, I will keep the stub."', ['okay', 'keep', 'stub', 'tag', 'thank'], ['Hold on to the bag stub if you have one.', 'The claim stub is attached to your pass.'], 'Okay, I will keep the bag stub.'),
  step(A, 10, 'Would you like a printed receipt for your check-in?', '영수증이 필요한지 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'check'], ['Do you need a receipt?', 'Would you like a copy of the check-in receipt?'], 'Yes, please. Could I have the receipt?'),
  step(A, 11, 'Please keep that receipt with your travel documents.', '알겠다고 말해요 👉 "Okay, I will keep the receipt."', ['okay', 'will', 'keep', 'receipt'], ['Hold on to the receipt.', 'You may need it later.'], 'Okay, I will keep the receipt.'),
  step(A, 12, 'Please keep your passport with you until boarding.', '알겠다고 말해요 👉 "Okay, I will keep it with me."', ['okay', 'will', 'passport', 'keep', 'thank'], ['Keep your passport handy.', 'You will need your passport at the gate.'], 'Okay, I will keep my passport with me.'),
  step(A, 13, 'Security is on the left, after the check-in counters.', '길을 확인해요 👉 "Thank you. Security is on the left?"', ['thank', 'security', 'left', 'where'], ['Security is just past these counters.', 'Follow the signs to security.'], 'Thank you. Is security on the left?'),
  step(A, 14, 'The gate is down the hall to the left, after security.', '알겠다고 말해요 👉 "Okay, thank you. I will follow the signs."', ['okay', 'thank', 'left', 'gate', 'hall', 'signs'], ['Follow the signs to gate B12.', 'Gate B12 is to the left after security.'], 'Okay, thank you. I will follow the signs.'),
  step(A, 15, 'Do you have any questions before you go?', '질문을 하거나 없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'question', 'where', 'gate', 'all'], ['Anything else I can help with?', 'Are you all set?'], "No, that's all. Thank you for your help."),
  step(A, 16, 'Have a good flight!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too', 'great'], ['Enjoy your flight!', 'Safe travels!'], 'Thank you, have a good day!'),

  step(H, 1, 'Good afternoon! Welcome! Do you have a reservation?', '예약이 있다고 말해요 👉 "Yes, I have a reservation." / 이름 말하기 "Under [이름]."', ['yes', 'reservation', 'have', 'name', 'under', 'booked'], ['Welcome to The Grand Manhattan! Do you have a reservation with us today?', "Good afternoon! Checking in today? I'd be happy to help."], 'Yes, I have a reservation under Kim.'),
  step(H, 2, 'What name is the reservation under?', '이름을 말해요 👉 "My name is ___." / 짧게 "It\'s ___."', ['my name is', 'name', "it's", 'under', 'reservation'], ['Could I have the last name on the booking?', 'What name should I look up?'], 'The reservation is under Kim.'),
  step(H, 3, 'Here is your key card. Your room is on the 3rd floor. The elevator is over there.', '감사하거나 질문해요 👉 "Thank you!" / 와이파이 "What is the wifi password?"', ['thank you', 'thanks', 'where', 'elevator', 'wifi', 'breakfast', 'great', 'wonderful'], ["You're in a room on the 3rd floor.", "I've assigned you a room on the 3rd floor."], 'Thank you. What is the wifi password?'),
  step(H, 4, 'Is there anything else I can help you with?', '필요한 것을 물어봐요 👉 "What time is breakfast?" / "What is the wifi password?"', ['wifi', 'password', 'breakfast', 'time', 'checkout', 'pool', 'gym', 'what', 'when'], ['Breakfast runs 6:30 to 10:30, and our fitness center is open around the clock. Anything else I can arrange?', "The gym never closes and breakfast starts at 6:30 AM. Is there anything else you'd like to know?"], 'What time is breakfast tomorrow?'),
  step(H, 5, 'Breakfast is from 7 to 10 AM, on the second floor.', '시간을 확인해요 👉 "Thank you. Where is breakfast served?"', ['thank', 'breakfast', 'where', 'time', 'okay', 'floor'], ['Breakfast starts at 7 AM on the second floor.', 'Breakfast is served from 7 to 10 upstairs.'], 'Thank you. Is breakfast on the second floor?'),
  step(H, 6, 'The wifi password is printed on your key card sleeve.', '이해했다고 말해요 👉 "Great, thank you."', ['thank', 'thanks', 'great', 'okay', 'got it', 'password'], ['You will find the wifi details on the sleeve.', 'The password is on the card holder.'], 'Perfect, thank you for letting me know.'),
  step(H, 7, 'Checkout is at 11 AM. Would you like a wake-up call?', '모닝콜 여부를 말해요 👉 "Yes, at 7 AM, please." / "No, thank you."', ['yes', 'no', 'please', 'wake', 'call', 'morning', 'thank'], ['Shall I arrange a wake-up call?', 'Would you like us to call your room in the morning?'], 'Yes, please. A wake-up call at 7 AM.'),
  step(H, 8, 'Do you need help with your bags?', '짐 도움을 말해요 👉 "No, thank you. I can manage."', ['no', 'thank', 'help', 'bags', 'okay', 'manage'], ['Would you like a bellhop?', 'Can I help with your luggage?'], "No, thank you. I can manage my bags."),
  step(H, 9, 'If you need anything, just dial zero from your room.', '이해했다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'thanks', 'got it', 'zero'], ['Front desk is available anytime.', 'Just call the front desk if you need us.'], 'Okay, thank you. I will call if I need anything.'),
  step(H, 10, 'The ice machine is on your floor, next to the elevators.', '위치를 확인해요 👉 "Thank you. Is the ice machine by the elevators?"', ['thank', 'ice', 'elevator', 'floor', 'where'], ['Ice is just down the hall.', 'You will find the ice machine by the elevators.'], 'Thank you. Is the ice machine by the elevators?'),
  step(H, 11, 'Would you like a late checkout tomorrow?', '늦은 체크아웃 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'late', 'checkout', 'no', 'thank'], ['Late checkout is available until 1 PM.', 'Would you like to leave later tomorrow?'], 'Yes, please. A late checkout would help.'),
  step(H, 12, 'The pool is open until 9 PM.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'pool', 'thanks'], ['The pool closes at 9.', 'You can use the pool until 9 PM.'], 'Okay, thank you. I will remember that.'),
  step(H, 13, 'Would you like us to hold your luggage after checkout?', '짐 보관 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'luggage', 'hold', 'no', 'thank'], ['We can store your bags after checkout.', 'Shall we hold your luggage tomorrow?'], 'Yes, please. Please hold my luggage after checkout.'),
  step(H, 14, 'The gym is on the second floor, next to breakfast.', '위치를 확인해요 👉 "Thank you. Is the gym open now?"', ['thank', 'gym', 'open', 'where'], ['The gym is next to the breakfast room.', 'You will find the gym on level two.'], 'Thank you. Is the gym open now?'),
  step(H, 15, 'The gym is open all day.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'gym', 'thanks'], ['It never closes.', 'You can use the gym anytime.'], 'Okay, thank you. That is helpful.'),
  step(H, 16, 'Enjoy your stay with us!', '작별 인사를 해요 👉 "Thank you, I will!"', ['thank you', 'thanks', 'will', 'great'], ['Have a wonderful stay!', 'Please let us know if you need anything.'], "Thank you. I'm sure I will."),

  step(C, 1, 'Hi there! Welcome in! What can I get started for you today?', '음료를 주문해요 👉 "Can I have a latte, please?" / "I\'d like a coffee."', ['can i have', "i'd like", 'i want', 'latte', 'coffee', 'americano', 'cappuccino', 'tea', 'please'], ['Hey! What can I get started for you?', 'Welcome in! What are you feeling today?'], 'Can I have a latte, please?'),
  step(C, 2, 'Great choice! What size? Small, medium, or large?', '사이즈를 말해요 👉 "Medium, please." / "Large, please."', ['small', 'medium', 'large', 'please', 'size'], ['What size were you thinking?', 'Did you want that in a small, medium, or large?'], 'Could I get a medium, please?'),
  step(C, 3, 'And would you like that hot or iced?', '온도를 선택해요 👉 "Iced, please." / "Hot, please."', ['hot', 'iced', 'cold', 'please', 'warm'], ['Hot or iced today?', 'Would you like that hot or iced?'], 'Iced, please.'),
  step(C, 4, 'Would you like milk in your drink?', '우유 여부를 말해요 👉 "Oat milk, please." / "Regular milk, please." / "No milk, please."', ['oat', 'regular', 'milk', 'please', 'no'], ['Any milk preference?', 'Milk is available if you want it.'], 'Oat milk, please.'),
  step(C, 5, 'Is that for here, or to go?', '매장 이용 여부를 말해요 👉 "To go, please." / "For here, please."', ['to go', 'for here', 'please', 'here'], ['For here or to go?', 'Will you be staying or taking it with you?'], 'To go, please.'),
  step(C, 6, 'Would you like a pastry with your drink?', '디저트 여부를 말해요 👉 "Yes, a croissant, please." / "No, thank you."', ['yes', 'please', 'croissant', 'pastry', 'no', 'thank'], ['Any pastry today?', 'We have croissants and muffins.'], 'Yes, a croissant, please.'),
  step(C, 7, 'Perfect! Can I get a name for the order?', '이름을 알려줘요 👉 "It\'s Chris." / "My name is Chris."', ["it's", 'my name is', 'name', "i'm", 'the name is'], ['Can I grab a name for the cup?', 'What name should I put on the order?'], 'My name is Chris.'),
  step(C, 8, 'Do you need a cup sleeve or a lid?', '필요한 것을 말해요 👉 "A lid, please." / "A sleeve, please."', ['lid', 'sleeve', 'please', 'yes', 'no'], ['Lid or sleeve?', 'Would you like a lid?'], 'A lid, please.'),
  step(C, 9, 'Would you like a straw or a stirrer?', '필요한 것을 말해요 👉 "A straw, please." / "No, thank you."', ['straw', 'stirrer', 'please', 'no', 'thank'], ['Straw?', 'Do you need a stirrer?'], 'A straw, please.'),
  step(C, 10, "That'll be $6.50. Cash or card today?", '결제 방법을 말해요 👉 "Card, please." / "I\'ll pay by card."', ['card', 'cash', 'please', 'pay', 'credit', 'debit', 'by card'], ['That comes to $6.50 — cash or card?', 'Your total is $6.50. How would you like to pay?'], "I'll pay by card, please."),
  step(C, 11, 'Would you like a receipt with that?', '영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'no', 'thanks'], ['Receipt?', 'Do you want the receipt in the bag?'], 'Yes, please. Could I have the receipt?'),
  step(C, 12, 'Your drink will be ready in about three minutes. The pickup shelf is on your right.', '기다린다고 말해요 👉 "Okay, thank you. I will wait."', ['okay', 'thank', 'wait', 'fine', 'sure', 'shelf'], ['It will be just a few minutes.', 'Please wait by the pickup shelf.'], 'Okay, thank you. I will wait by the shelf.'),
  step(C, 13, 'Your drink is ready.', '음료를 받으며 말해요 👉 "Thank you!"', ['thank you', 'thanks', 'great'], ['Here you go!', 'Your order is ready.'], 'Thank you so much!'),
  step(C, 14, 'Please check the name on the cup.', '확인했다고 말해요 👉 "Okay, the name is correct."', ['okay', 'name', 'correct', 'check', 'thank'], ['Is the name right?', 'Please make sure it is your cup.'], 'Okay, the name is correct. Thank you.'),
  step(C, 15, 'The restroom is in the back, and the wifi password is on the board.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'wifi', 'restroom', 'thanks'], ['Wifi details are on the board.', 'Restrooms are just past the counter.'], 'Okay, thank you. That helps.'),
  step(C, 16, 'Have a nice day!', '작별 인사를 해요 👉 "You too!"', ['you too', 'thank you', 'thanks', 'bye'], ['See you next time!', 'Have a good one!'], 'Thanks, you too. Have a good one!'),

  step(T, 1, 'Hey! Where you headed?', '목적지를 말해요 👉 "To the hotel, please." / "Can you take me to the Grand Hotel?"', ['to', 'please', 'take me', 'hotel', 'downtown', 'station', 'can you'], ['Where to?', 'Hey! Where we headed?'], 'Can you take me to the hotel, please?'),
  step(T, 2, "Got it! Traffic's a little heavy right now. Do you need to be there by a certain time?", '도착 시간을 말해요 👉 "I need to be there by 3." / "I have a flight at 5."', ['by', 'need', 'flight', 'time', "o'clock", 'pm', 'am', 'at', 'before', 'hurry', 'asap', 'no rush'], [], 'I need to be there by 3, please.'),
  step(T, 3, "I can take the highway — it's a bit faster. That okay with you?", '동의하면 👉 "Sure, that works." / "Yes, please take the fastest route."', ['sure', 'okay', 'fine', 'yes', 'that works', 'go ahead', 'of course', 'no problem', 'fastest', 'highway'], ['Any particular route you prefer, or should I just take the highway?', 'You want me to go the quick way, or you not in a rush?'], 'Yes, please take the fastest route.'),
  step(T, 4, 'Would you like the air conditioning on?', '에어컨 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'air', 'no', 'thank', 'fine'], ['AC okay?', 'Want it cooler back there?'], 'Yes, please. A little cooler is fine.'),
  step(T, 5, 'Is this your first time in New York?', '짧게 대답해요 👉 "Yes, it is my first time."', ['yes', 'first', 'time', 'no', 'visit'], ['First visit?', 'Have you been here before?'], 'Yes, this is my first time here.'),
  step(T, 6, 'Your destination is just ahead on the right.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'right', 'destination'], ['It is on the right.', 'We are almost there.'], 'Okay, thank you. I can see it.'),
  step(T, 7, 'Do you want me to drop you at the main entrance?', '내리는 곳을 말해요 👉 "Yes, the main entrance, please."', ['yes', 'please', 'entrance', 'here', 'corner', 'front'], ['Main entrance okay?', 'Should I stop right here?'], 'Yes, the main entrance is fine, please.'),
  step(T, 8, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please." / "Cash, please."', ['card', 'cash', 'please', 'pay', 'tap'], ['You can tap your card here.', 'Cash or card?'], "I'll pay by card, please."),
  step(T, 9, "Here we are! That's $22.50.", '요금을 내요 👉 "Here you go." / "Please charge the card."', ['here', 'keep', 'change', 'card', 'cash', 'pay', 'thank you', 'thanks', 'charge'], ["Here you go! That'll be $22.50.", "We made it! The fare's $22.50."], 'Here you go. Thank you.'),
  step(T, 10, 'Thank you. You are all set with the fare.', '확인했다고 말해요 👉 "Great, thank you."', ['great', 'thank', 'okay', 'thanks'], ['Payment is complete.', 'You are all set with the fare.'], 'Great, thank you for confirming.'),
  step(T, 11, 'Do you need a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'no', 'thank you', 'thanks', 'receipt', 'need', 'want'], ['Want a receipt for that?', 'Can I print you a receipt?'], 'Yes, a receipt please.'),
  step(T, 12, 'Would you like me to open the trunk if you have bags?', '트렁크를 부탁해요 👉 "Yes, please." / "No, thank you. I have no bags."', ['yes', 'please', 'trunk', 'open', 'no', 'bags'], ['Want the trunk open?', 'Do you have bags in the trunk?'], 'Yes, please open the trunk.'),
  step(T, 13, 'Would you like help with any bags?', '짐 도움 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'bags', 'help', 'no', 'thank'], ['Want a hand with the bags?', 'I can help with your luggage.'], 'Yes, please. Could you help with my bags?'),
  step(T, 14, 'Do you have everything with you?', '확인했다고 말해요 👉 "Yes, I have everything."', ['yes', 'have', 'everything', 'bags'], ['All set?', 'Did you get everything?'], 'Yes, I have everything. Thank you.'),
  step(T, 15, 'Please check the seat before you go.', '확인했다고 말해요 👉 "Okay, thank you. I have everything."', ['okay', 'thank', 'everything', 'check', 'have'], ['Make sure you have your phone and bags.', 'Did you leave anything behind?'], 'Okay, thank you. I have everything.'),
  step(T, 16, 'Have a good one!', '작별 인사를 해요 👉 "Thanks, you too!"', ['thanks', 'thank you', 'you too'], ['Take care!', 'Have a good day!'], 'Thank you, have a good day!'),

  step(S, 1, 'Hi! Welcome! Can I help you find something today?', '찾는 것을 말해요 👉 "I\'m looking for a jacket." / "Do you have any sneakers?"', ['looking for', 'need', 'want', 'do you have', 'jacket', 'shirt', 'pants', 'shoes', 'sneakers', 'dress', "i'm looking"], ['Hey, welcome in! Looking for anything in particular today?', 'Hi there! Let me know if you need help finding anything!'], "I'm looking for a jacket, please."),
  step(S, 2, 'Of course! What size are you?', '사이즈를 말해요 👉 "I\'m a medium." / "I wear a size 10."', ['small', 'medium', 'large', 'xl', 'size', "i'm a", 'i wear', 'i take', 'about'], ['Do you know your size, or would you like help figuring it out?', 'What size do you usually go for?'], "I'm a medium."),
  step(S, 3, 'We have this in black, white, and navy. Any preference?', '색상을 골라요 👉 "I\'ll take the black one." / "Do you have it in blue?"', ['black', 'white', 'navy', 'blue', 'red', 'color', 'one', 'that one', "i'll take", 'prefer', 'like'], ["We've got it in black, white, and navy — do any of those work for you?", 'It comes in three colors: black, white, and navy. Got a preference?'], "I'll take the black one, please."),
  step(S, 4, 'Nice choice! Would you like to try it on? The fitting rooms are in the back.', '피팅룸을 이용해요 👉 "Yes, please." / "Sure, I\'d like to try it on."', ['yes', 'please', 'sure', 'try', 'fitting room', 'on', "i'd like", 'that would be', 'great'], ['Great pick! Feel free to use one of the fitting rooms in the back.', 'Want to try that on? Fitting rooms are just around the corner.'], "Yes, I'd like to try it on."),
  step(S, 5, 'How was the fit? Are you going to take it?', '구매 의사를 말해요 👉 "I\'ll take it! How much is it?" / "It fits great. I\'ll buy it."', ['take it', 'buy', "i'll", 'how much', 'price', 'fits', 'great', 'perfect', 'yes', 'purchase'], ["How'd it fit? Are you going to grab it?", 'Did it work out? Ready to take it home?'], "It fits great. I'll take it."),
  step(S, 6, 'Would you like this gift wrapped?', '포장 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'wrap', 'gift', 'no', 'thank'], ['Gift wrap?', 'Shall I wrap this for you?'], 'Yes, please. Could you gift wrap it?'),
  step(S, 7, 'Would you like me to remove the price tag?', '가격표를 떼 달라고 해요 👉 "Yes, please."', ['yes', 'please', 'tag', 'remove'], ['Shall I take the tag off?', 'Want the price tag removed?'], 'Yes, please remove the price tag.'),
  step(S, 8, 'That will be $48. Cash or card?', '결제 방법을 말해요 👉 "Card, please."', ['card', 'cash', 'please', 'pay'], ['How would you like to pay?', 'Cash or card today?'], "I'll pay by card, please."),
  step(S, 9, 'Would you like a gift receipt?', '선물 영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'gift', 'no'], ['Gift receipt?', 'Do you need a gift receipt?'], 'Yes, please. A gift receipt would help.'),
  step(S, 10, 'Would you like a bag for this?', '봉투가 필요한지 말해요 👉 "Yes, please."', ['yes', 'please', 'bag', 'no', 'thanks'], ['Bag?', 'Do you need a shopping bag?'], 'Yes, please. Could I have a bag?'),
  step(S, 11, 'You can return or exchange this within 14 days with the receipt.', '이해했다고 말해요 👉 "Okay, thank you. I will keep the receipt."', ['okay', 'thank', 'receipt', 'return', 'exchange', 'keep'], ['Please keep the receipt for returns.', 'Returns and exchanges are accepted within two weeks.'], 'Okay, thank you. I will keep the receipt.'),
  step(S, 12, 'The care label is inside the item.', '알겠다고 말해요 👉 "Okay, thank you. I will check it."', ['okay', 'thank', 'label', 'check', 'care'], ['Please read the care label.', 'Washing instructions are on the label.'], 'Okay, thank you. I will check the care label.'),
  step(S, 13, "Here's your bag.", '받으며 말해요 👉 "Thank you. I have the bag."', ['thank', 'have', 'bag', 'thanks'], ['Here is your purchase.', 'Your bag is ready.'], 'Thank you. I have the bag.'),
  step(S, 14, 'Is there anything else I can help you find?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else today?', 'Are you all set?'], "No, that's all. Thank you."),
  step(S, 15, 'The exit is to your left. Please come back if the size does not work.', '알겠다고 말해요 👉 "Okay, thank you. I will."', ['okay', 'thank', 'will', 'size', 'exit', 'left'], ['Come back if you need a different size.', 'The door is on the left.'], 'Okay, thank you. I will come back if needed.'),
  step(S, 16, 'Have a nice day!', '작별 인사를 해요 👉 "Thank you!"', ['thank you', 'thanks', 'you too'], ['Enjoy it!', 'Have a good day!'], 'Thank you, have a good day!'),

  step(P, 1, 'Hello! How can I help you today?', '증상을 설명해요 👉 "I have a headache." / "I need something for a cold."', ['headache', 'cold', 'fever', 'cough', 'pain', 'stomachache', 'sore throat', 'i have', 'i need', 'something for'], ['Hi there! What can I help you with today?', 'Good afternoon! What brings you in today?'], 'I have a headache. Do you have something for that?'),
  step(P, 2, 'I see. How long have you had these symptoms?', '기간을 말해요 👉 "Since this morning." / "For about two days."', ['since', 'morning', 'yesterday', 'days', 'hours', 'today', 'a few', 'for about', 'started'], ['How long have those symptoms been going on?', 'When did this start for you?'], "I've had it since this morning."),
  step(P, 3, 'Are you currently taking any other medications?', '복용 중인 약 여부를 말해요 👉 "No, I\'m not taking anything." / "Just vitamins."', ['no', 'not', 'nothing', 'none', 'just', 'vitamins', 'only', 'taking', 'medication', 'anything'], ['Are you taking any other medications at the moment?', "Is there anything else you're currently on — prescriptions, supplements?"], "No, I'm not taking anything else."),
  step(P, 4, 'Are you allergic to any medicine?', '알레르기 여부를 말해요 👉 "No, I am not allergic."', ['no', 'not', 'allergic', 'allergy', 'yes'], ['Any medicine allergies?', 'Are you allergic to any common medicine?'], "No, I'm not allergic to any medicine."),
  step(P, 5, 'I recommend this medicine. Please follow the dose on the label. Does that work for you?', '이해했다고 말해요 👉 "Yes, that works." / "Okay, thank you."', ['yes', 'okay', 'sure', 'thank you', 'that works', 'understand', 'fine'], ['Please follow the dose on the label.', 'Does this medicine work for you?'], 'Yes, that works. Thank you.'),
  step(P, 6, 'Do you have any questions about how to take it?', '이해했다고 말해요 👉 "No, I understand. Thank you." / "Yes, please explain again."', ['no', 'understand', 'thank', 'okay', 'yes', 'explain'], ['Any questions about the medicine?', 'Should I explain it again?'], 'No, I understand. Thank you for explaining.'),
  step(P, 7, 'Please read the label before the first dose. Is that clear?', '이해했다고 말해요 👉 "Yes, that is clear."', ['yes', 'clear', 'understand', 'okay', 'label'], ['Please read the label first.', 'Is that clear?'], 'Yes, that is clear. Thank you.'),
  step(P, 8, 'Please take this with food if the label says so.', '이해했다고 말해요 👉 "Okay, I will follow the label. Thank you."', ['okay', 'label', 'food', 'thank', 'follow'], ['Check the label before you eat.', 'Take it with food if needed.'], 'Okay, I will follow the label. Thank you.'),
  step(P, 9, 'Please take it with a full glass of water.', '알겠다고 말해요 👉 "Okay, I will take it with water."', ['okay', 'will', 'water', 'thank'], ['Drink water with each dose.', 'Take it with water, please.'], 'Okay, I will take it with water.'),
  step(P, 10, 'Do not take this with alcohol.', '알겠다고 말해요 👉 "Okay, I will not drink alcohol."', ['okay', 'will', 'alcohol', 'not'], ['Please avoid alcohol with this medicine.', 'No alcohol while you take this.'], 'Okay, I will not drink alcohol.'),
  step(P, 11, 'You can take the next dose as the label says if you still need it.', '이해했다고 말해요 👉 "Okay, I will follow the label. Thank you."', ['okay', 'label', 'thank', 'understand', 'next'], ['Wait as the label says.', 'Follow the timing on the label.'], 'Okay, I will follow the label. Thank you.'),
  step(P, 12, 'If you do not feel better, please see a doctor.', '알겠다고 말해요 👉 "Okay, I will. Thank you."', ['okay', 'will', 'thank', 'doctor', 'understand'], ['Please get help if it gets worse.', 'See a doctor if you still feel unwell.'], 'Okay, I will. Thank you for the advice.'),
  step(P, 13, "It's $9.99. Cash or card?", '결제 방법을 말해요 👉 "Card, please."', ['card', 'cash', 'please', 'pay', 'how much'], ["That's $9.99. How would you like to pay?", 'Your total comes to $9.99.'], "I'll pay by card, please."),
  step(P, 14, 'Would you like a bag for the medicine?', '봉투가 필요한지 말해요 👉 "Yes, please."', ['yes', 'please', 'bag', 'no'], ['Bag?', 'Do you need a small bag?'], 'Yes, please. A small bag is fine.'),
  step(P, 15, 'Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'no'], ['Receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have the receipt?'),
  step(P, 16, 'Feel better soon!', '작별 인사를 해요 👉 "Thank you, I will."', ['thank you', 'thanks', 'will'], ['Take care!', 'I hope you feel better soon.'], 'Thank you, I will.'),

  step(K, 1, 'Hi! Are you here to pick up an order?', '픽업하러 왔다고 말해요 👉 "Yes, I am here to pick up an order."', ['yes', 'pick up', 'order', 'here', 'pickup'], ['Pickup?', 'Are you collecting a takeout order?'], "Yes, I'm here to pick up an order."),
  step(K, 2, 'What name is the order under?', '이름을 말해요 👉 "It is under Kim."', ['under', 'kim', 'name', "it's", 'order'], ['Name for the order?', 'Whose order is it?'], 'The order is under Kim.'),
  step(K, 3, 'I found it. Is this your order?', '주문한 음식을 확인해요 👉 "Yes, that is my order."', ['yes', 'order', 'right', 'pasta', 'burger'], ['Is this the right order?', 'Does this look like yours?'], 'Yes, that is my order. Thank you.'),
  step(K, 4, 'Would you like any sauce?', '소스 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'sauce', 'no', 'thank'], ['Any sauce with that?', 'Sauce today?'], 'Yes, sauce, please.'),
  step(K, 5, 'Would you like anything packed separately?', '따로 담을지 말해요 👉 "Yes, on the side, please." / "No, thank you."', ['yes', 'side', 'please', 'separately', 'no', 'thank'], ['Pack anything separately?', 'Should I keep anything on the side?'], 'Yes, please pack it separately.'),
  step(K, 6, 'Do you need utensils or extra napkins?', '필요한 것을 말해요 👉 "Yes, utensils, please."', ['yes', 'please', 'utensils', 'napkins', 'no'], ['Forks or napkins?', 'Anything else for the meal?'], 'Yes, utensils, please.'),
  step(K, 7, 'Would you like a drink with your order?', '음료 여부를 말해요 👉 "Yes, water, please." / "No, thank you."', ['yes', 'water', 'please', 'drink', 'no', 'thank'], ['Any drink today?', 'Water or soda?'], 'Yes, water, please.'),
  step(K, 8, 'This order is already paid. Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have the receipt?'),
  step(K, 9, 'Your order is ready. Please take the bag from the counter.', '받으며 말해요 👉 "Thank you. I have the bag."', ['thank', 'have', 'bag', 'thanks'], ['Here is your order.', 'Your bag is ready.'], 'Thank you. I have the bag.'),
  step(K, 10, 'Please check the bag before you leave.', '확인했다고 말해요 👉 "Okay, thank you. It looks good."', ['okay', 'thank', 'good', 'check', 'looks'], ['Make sure everything is in the bag.', 'Is the order complete?'], 'Okay, thank you. Everything looks good.'),
  step(K, 11, 'The napkins and utensils are in the bag if you asked for them.', '확인했다고 말해요 👉 "Okay, thank you. I see them."', ['okay', 'thank', 'napkins', 'utensils', 'see'], ['Utensils are inside if you asked.', 'Napkins are in the bag.'], 'Okay, thank you. I see them.'),
  step(K, 12, 'Please come back to this counter if anything is missing.', '알겠다고 말해요 👉 "Okay, thank you. I will check."', ['okay', 'thank', 'check', 'missing', 'will'], ['Come back if something is missing.', 'Let me know if the order is incomplete.'], 'Okay, thank you. I will check the bag.'),
  step(K, 13, 'The door is just behind you when you are ready to leave.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'door', 'leave', 'ready'], ['You can leave this way.', 'The exit is right behind you.'], 'Okay, thank you. I am ready to leave.'),
  step(K, 14, 'Enjoy your meal! Have a nice day!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy!', 'Have a good one!'], 'Thank you so much. You too!'),

  step(I, 1, 'Good afternoon. Passport, please.', '여권을 건네며 말해요 👉 "Here is my passport."', ['here', 'passport', 'please'], ['May I see your passport?', 'Passport, please.'], 'Here is my passport.'),
  step(I, 2, 'What is the purpose of your visit?', '방문 목적을 말해요 👉 "I am here for tourism."', ['tourism', 'travel', 'visit', 'vacation', 'business', 'here'], ['Business or tourism?', 'Why are you visiting?'], "I'm here for tourism."),
  step(I, 3, 'How long will you stay?', '체류 기간을 말해요 👉 "For one week."', ['week', 'days', 'stay', 'for', 'one', 'two'], ['How many days?', 'Length of stay?'], "I'll stay for one week."),
  step(I, 4, 'Where will you be staying?', '숙소를 말해요 👉 "At a hotel in Manhattan."', ['hotel', 'manhattan', 'stay', 'at', 'address'], ['Where are you staying?', 'Hotel or with friends?'], "I'll be staying at a hotel in Manhattan."),
  step(I, 5, 'What is the hotel address?', '주소를 말해요 👉 "It is 100 Main Street in Manhattan."', ['main', 'street', 'manhattan', 'address', 'hotel'], ['Can you tell me the street address?', 'What is the full hotel address?'], 'It is 100 Main Street in Manhattan.'),
  step(I, 6, 'Is this your first visit?', '첫 방문인지 말해요 👉 "Yes, this is my first visit."', ['yes', 'first', 'visit', 'no'], ['Have you been here before?', 'First time visiting?'], 'Yes, this is my first visit.'),
  step(I, 7, 'Do you have a return ticket?', '왕복표를 보여 주며 말해요 👉 "Yes, here is my return ticket."', ['yes', 'return', 'ticket', 'here', 'flight'], ['May I see your return flight?', 'Do you have a ticket home?'], 'Yes, here is my return ticket.'),
  step(I, 8, 'Please look at the camera.', '알겠다고 말해요 👉 "Okay."', ['okay', 'sure', 'yes', 'camera'], ['Look this way, please.', 'Face the camera.'], 'Okay, sure.'),
  step(I, 9, 'Here is your passport. Welcome.', '감사 인사를 해요 👉 "Thank you."', ['thank you', 'thanks'], ['Welcome.', 'You are all set.'], 'Thank you very much.'),
  step(I, 10, 'Please keep this arrival form with your passport.', '알겠다고 말해요 👉 "Okay, I will keep it."', ['okay', 'will', 'keep', 'form', 'passport'], ['Hold on to this form.', 'Keep the arrival form with you.'], 'Okay, I will keep the form with my passport.'),
  step(I, 11, 'Do you have anything to declare?', '신고할 물건이 없다고 말해요 👉 "No, nothing to declare."', ['no', 'nothing', 'declare', 'none'], ['Anything to declare?', 'Are you bringing in any food or goods?'], 'No, I have nothing to declare.'),
  step(I, 12, 'Baggage claim is downstairs.', '길을 확인해요 👉 "Thank you. Where is baggage claim?"', ['thank', 'baggage', 'claim', 'where', 'downstairs'], ['Follow the signs to baggage claim.', 'Baggage claim is one floor down.'], 'Thank you. Where is baggage claim?'),
  step(I, 13, 'Taxis are outside, to the right of the exit.', '길을 확인해요 👉 "Thank you. Taxis are on the right?"', ['thank', 'taxi', 'right', 'outside'], ['Follow the signs to the taxi stand.', 'The taxi line is outside.'], 'Thank you. Are the taxis on the right?'),
  step(I, 14, 'Enjoy your trip!', '작별 인사를 해요 👉 "Thank you, I will."', ['thank you', 'thanks', 'will'], ['Have a good trip!', 'Enjoy your stay!'], 'Thank you, I will.'),

  step(G, 1, 'Good morning. Boarding pass, please.', '탑승권을 건네며 말해요 👉 "Here is my boarding pass."', ['here', 'boarding', 'pass', 'please'], ['May I see your boarding pass?', 'Boarding pass, please.'], 'Here is my boarding pass.'),
  step(G, 2, 'You are in seat 14A. Is that correct?', '좌석을 확인해요 👉 "Yes, 14A is correct."', ['yes', '14a', 'correct', 'seat', 'right'], ['Seat 14A, right?', 'Does 14A look right?'], 'Yes, 14A is correct. Thank you.'),
  step(G, 3, 'You are in boarding group 3.', '알겠다고 말해요 👉 "Okay, group 3. Thank you."', ['okay', 'group', 'thank', 'three', '3'], ['Group 3 will board soon.', 'Please wait for group 3.'], 'Okay, I am in group 3. Thank you.'),
  step(G, 4, 'Is that bag small enough for the overhead bin?', '기내 가방이라고 말해요 👉 "Yes, it is a carry-on."', ['yes', 'carry-on', 'bag', 'small', 'overhead'], ['Will that bag fit overhead?', 'Is this your carry-on?'], 'Yes, this is my carry-on bag.'),
  step(G, 5, 'This is the correct gate. Please stay nearby.', '알겠다고 말해요 👉 "Okay, I will stay near the gate."', ['okay', 'stay', 'gate', 'near', 'thank'], ['Please remain near this gate.', 'Do not leave the gate area.'], 'Okay, I will stay near the gate.'),
  step(G, 6, 'Boarding will start in about fifteen minutes.', '알겠다고 말해요 👉 "Okay, thank you. I will wait."', ['okay', 'thank', 'wait', 'fifteen', 'boarding'], ['We will board shortly.', 'Boarding begins in fifteen minutes.'], 'Okay, thank you. I will wait here.'),
  step(G, 7, 'Please have your passport ready when you board.', '알겠다고 말해요 👉 "Okay, my passport is ready."', ['okay', 'passport', 'ready', 'will'], ['Passport out, please.', 'Have your passport ready.'], 'Okay, my passport is ready.'),
  step(G, 8, 'Please wait until group 3 is called.', '알겠다고 말해요 👉 "Okay, I will wait for group 3."', ['okay', 'wait', 'group', 'called'], ['Group 3 is next.', 'Please wait for your group.'], 'Okay, I will wait for group 3.'),
  step(G, 9, 'Do you need a gate check tag for that bag?', '필요한지 말해요 👉 "No, thank you. It will fit."', ['no', 'thank', 'fit', 'yes', 'please', 'tag'], ['Should I gate-check that bag?', 'Will that bag fit overhead?'], 'No, thank you. It will fit overhead.'),
  step(G, 10, 'Families and group 1 will board first.', '알겠다고 말해요 👉 "Okay, I will wait for group 3."', ['okay', 'wait', 'group', 'first'], ['We will call the groups in order.', 'Please wait until your group is called.'], 'Okay, I will wait for my group.'),
  step(G, 11, 'Group 2 is boarding now. Group 3 will be next.', '알겠다고 말해요 👉 "Okay, I will wait for group 3."', ['okay', 'wait', 'group', 'next'], ['Group 2 is boarding.', 'Please wait until group 3 is called.'], 'Okay, I will wait for group 3.'),
  step(G, 12, 'Enjoy your flight!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Have a good flight!', 'Safe travels!'], 'Thank you, have a good day!'),

  step(O, 1, 'Good morning. Are you checking out today?', '체크아웃한다고 말해요 👉 "Yes, I am checking out."', ['yes', 'checking out', 'checkout', 'today'], ['Checking out?', 'Are you leaving today?'], "Yes, I'm checking out today."),
  step(O, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204, please."', ['room', '1204', 'number'], ['Room number, please.', 'Which room were you in?'], 'My room number is 1204.'),
  step(O, 3, 'Did you use anything from the minibar?', '미니바 이용 여부를 말해요 👉 "No, I did not use the minibar." / "Yes, I used the minibar."', ['no', 'minibar', 'nothing', 'did not', 'yes'], ['Any minibar charges?', 'Did you take anything from the minibar?'], 'No, I did not use the minibar.'),
  step(O, 4, 'The total is $186. Would you like to pay by card?', '카드로 낸다고 말해요 👉 "Yes, by card, please."', ['yes', 'card', 'please', 'pay'], ['Card okay?', 'Shall I charge the card on file?'], 'Yes, please charge my card.'),
  step(O, 5, 'The payment went through. Would you like a printed receipt?', '영수증이 필요한지 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'printed'], ['Receipt?', 'Do you need a copy of the bill?'], 'Yes, please. Could I have a printed receipt?'),
  step(O, 6, 'Here is your receipt. Please return your key cards.', '키를 돌려주며 말해요 👉 "Here are the key cards."', ['here', 'key', 'cards', 'please'], ['May I have the key cards?', 'Keys, please.'], 'Here are the key cards.'),
  step(O, 7, 'How was your stay with us?', '숙박 소감을 말해요 👉 "It was great, thank you."', ['great', 'good', 'wonderful', 'thank', 'stay'], ['Did you enjoy your stay?', 'Was everything comfortable?'], 'It was great, thank you.'),
  step(O, 8, 'Can we help with your luggage?', '짐 도움 여부를 말해요 👉 "No, thank you. I can manage."', ['no', 'thank', 'luggage', 'manage', 'help'], ['Shall I call a bellhop?', 'Do you need help with your bags?'], 'No, thank you. I can manage my luggage.'),
  step(O, 9, 'Would you like us to call a taxi?', '택시가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'taxi', 'no', 'thank'], ['Taxi to the airport?', 'Shall I arrange a cab?'], 'Yes, please. Could you call a taxi?'),
  step(O, 10, 'Would you like us to hold your bags until you leave?', '짐 보관 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'bags', 'hold', 'no', 'thank'], ['We can keep your bags here.', 'Shall we hold the luggage?'], 'Yes, please. Please hold my bags.'),
  step(O, 11, 'The taxi stand is outside the main entrance.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'taxi', 'entrance'], ['You can wait by the front door.', 'The cab will stop at the entrance.'], 'Okay, thank you. I will wait at the entrance.'),
  step(O, 12, 'Thank you for staying with us. Safe travels!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['We hope to see you again.', 'Have a safe trip home!'], 'Thank you so much. You too!'),

  step(L, 1, 'Hi. Which flight were you on?', '항공편을 말해요 👉 "I was on flight SL204."', ['flight', 'sl204', 'was', 'on'], ['What flight did you arrive on?', 'Flight number, please.'], 'I was on flight SL204.'),
  step(L, 2, 'Can you describe your bag?', '가방을 설명해요 👉 "It is a large blue suitcase."', ['blue', 'suitcase', 'large', 'bag', 'black'], ['What does the bag look like?', 'Color and size, please.'], 'It is a large blue suitcase.'),
  step(L, 3, 'Do you have your baggage claim tag?', '태그를 보여 주며 말해요 👉 "Yes, here is my claim tag."', ['yes', 'here', 'tag', 'claim'], ['May I see the claim tag?', 'Do you still have the tag?'], 'Yes, here is my claim tag.'),
  step(L, 4, 'Your carousel is number 4.', '알겠다고 말해요 👉 "Okay, carousel 4. Thank you."', ['okay', 'carousel', '4', 'thank', 'four'], ['Bags for your flight are on carousel 4.', 'Please go to carousel 4.'], 'Okay, I will go to carousel 4. Thank you.'),
  step(L, 5, 'I do not see your bag on the carousel yet.', '아직 없다고 말해요 👉 "No, not yet. I am still waiting."', ['no', 'not yet', 'waiting', 'bag', 'missing'], ['The bag is not here yet.', 'It has not come out on the belt.'], 'No, not yet. I am still waiting.'),
  step(L, 6, 'If it is missing, we can file a report.', '신고가 필요한지 말해요 👉 "Yes, please. I want to file a report."', ['yes', 'please', 'report', 'missing', 'file'], ['Would you like to report a missing bag?', 'We can start a missing-bag report.'], 'Yes, please. I want to file a report.'),
  step(L, 7, 'Please write your hotel address on this form.', '주소를 적겠다고 말해요 👉 "Okay, I will write my hotel address."', ['okay', 'will', 'hotel', 'address', 'write'], ['Hotel address, please.', 'Where should we deliver the bag?'], 'Okay, I will write my hotel address.'),
  step(L, 8, 'What phone number should we call?', '전화번호를 말해요 👉 "My number is 010-1234-5678."', ['number', 'phone', 'call'], ['Best number to reach you?', 'Phone number, please.'], 'You can call me at this number.'),
  step(L, 9, 'We usually deliver missing bags within one day.', '알겠다고 말해요 👉 "Okay, thank you. I will wait for the call."', ['okay', 'thank', 'wait', 'call', 'day'], ['Delivery is usually within a day.', 'We will call when it arrives.'], 'Okay, thank you. I will wait for the call.'),
  step(L, 10, 'Please keep this report number.', '번호를 받으며 말해요 👉 "Okay, I will keep the report number."', ['okay', 'keep', 'report', 'number'], ['Here is your report number.', 'Please save this number.'], 'Okay, I will keep the report number.'),
  step(L, 11, 'You can also check the status online with that number.', '알겠다고 말해요 👉 "Okay, thank you. I will check online."', ['okay', 'thank', 'online', 'check'], ['The website can show the bag status.', 'Use the report number online.'], 'Okay, thank you. I will check the status online.'),
  step(L, 12, 'We will call you when the bag arrives.', '감사 인사를 해요 👉 "Thank you for your help."', ['thank you', 'thanks', 'help', 'call'], ['We will contact you soon.', 'Please keep your phone on.'], 'Thank you for your help.'),

  step(M, 1, 'Front desk. How can I help you?', '필요한 것을 말해요 👉 "I need extra towels, please."', ['towels', 'please', 'need', 'help', 'room'], ['How may I help?', 'What can I send up?'], 'Could I get extra towels, please?'),
  step(M, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204."', ['room', '1204', 'number'], ['Room number, please.', 'Which room are you in?'], 'My room number is 1204.'),
  step(M, 3, 'What do you need for the room?', '필요한 것을 말해요 👉 "Two towels, please." / "The air conditioning is not working."', ['two', 'towels', 'please', 'air', 'conditioning', 'pillows'], ['Towels or something else?', 'What should I send up?'], 'Two towels, please.'),
  step(M, 4, 'Is anything else wrong in the room, like the air conditioning?', '점검을 부탁해요 👉 "Yes, the air conditioning is not working."', ['yes', 'air', 'conditioning', 'not working', 'please', 'check'], ['Anything else I should know about the room?', 'Is the air conditioning working?'], 'Yes, the air conditioning is not working. Could someone check it?'),
  step(M, 5, 'Someone can come in about twenty minutes. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'twenty'], ['Twenty minutes okay?', 'Is that time all right?'], 'Yes, twenty minutes is okay.'),
  step(M, 6, 'Would you like extra pillows as well?', '베개 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'pillows', 'no', 'thank'], ['Extra pillows?', 'Shall I send pillows too?'], 'Yes, please. One extra pillow.'),
  step(M, 7, 'We will send someone up shortly.', '감사하다고 말해요 👉 "Thank you. That helps."', ['thank', 'thanks', 'help', 'great'], ['They will be up soon.', 'Housekeeping is on the way.'], 'Thank you. That helps.'),
  step(M, 8, 'Would you like housekeeping to come after 3 PM?', '시간을 말해요 👉 "Yes, after 3 PM, please."', ['yes', 'after', 'please', '3'], ['Is after 3 okay?', 'When should housekeeping come?'], 'Yes, after 3 PM, please.'),
  step(M, 9, 'Housekeeping will knock before entering.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'knock'], ['They will knock first.', 'Please expect a knock.'], 'Okay, thank you. I will listen for the knock.'),
  step(M, 10, 'Is there anything else for your room?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(M, 11, 'Please call the front desk if help does not arrive.', '알겠다고 말해요 👉 "Okay, thank you. I will call."', ['okay', 'thank', 'call', 'help', 'will'], ['Call us if they are late.', 'Let us know if you still need help.'], 'Okay, thank you. I will call if help does not arrive.'),
  step(M, 12, 'Thank you for calling. Have a good evening.', '감사 인사를 해요 👉 "Thank you for your help."', ['thank you', 'thanks', 'help'], ['Have a good night.', 'We are here if you need us.'], 'Thank you for your help.'),

  step(Y, 1, 'Please have your boarding pass and passport ready.', '준비됐다고 말해요 👉 "Here they are."', ['here', 'ready', 'passport', 'boarding'], ['Boarding pass and passport, please.', 'Documents ready?'], 'Here they are.'),
  step(Y, 2, 'Please place your liquids in a clear bag.', '알겠다고 말해요 👉 "Okay, I will put them in the bag."', ['okay', 'will', 'liquids', 'bag'], ['Liquids in the clear bag, please.', 'Please take out your liquids.'], 'Okay, I will put the liquids in the bag.'),
  step(Y, 3, 'Please take your laptop out of the bag.', '알겠다고 말해요 👉 "Okay, here is my laptop."', ['okay', 'laptop', 'here'], ['Laptop out, please.', 'Please remove your laptop.'], 'Okay, here is my laptop.'),
  step(Y, 4, 'Please remove your shoes and belt.', '알겠다고 말해요 👉 "Okay, I will take them off."', ['okay', 'will', 'shoes', 'belt'], ['Shoes and belt, please.', 'Please take off your shoes.'], 'Okay, I will take off my shoes and belt.'),
  step(Y, 5, 'Do you have any coins or keys in your pockets?', '없다고 말해요 👉 "No, my pockets are empty."', ['no', 'empty', 'pockets', 'nothing'], ['Empty your pockets, please.', 'Anything metal in your pockets?'], 'No, my pockets are empty.'),
  step(Y, 6, 'Please step through the scanner.', '알겠다고 말해요 👉 "Okay."', ['okay', 'sure', 'yes'], ['Walk through, please.', 'Step forward.'], 'Okay, sure.'),
  step(Y, 7, 'Please wait here for a moment.', '알겠다고 말해요 👉 "Okay, I will wait."', ['okay', 'wait', 'here'], ['One moment, please.', 'Please stand by.'], 'Okay, I will wait here.'),
  step(Y, 8, 'You may go. Please collect all your items on the other side.', '확인했다고 말해요 👉 "Okay, thank you. I have everything."', ['okay', 'thank', 'everything', 'have', 'collect'], ['Make sure you have your laptop and liquids.', 'Please take all your belongings.'], 'Okay, thank you. I have everything.'),
  step(Y, 9, 'Please check that you have your laptop and liquids.', '확인했다고 말해요 👉 "Yes, I have my laptop and liquids."', ['yes', 'laptop', 'liquids', 'have', 'thank'], ['Do you have your laptop?', 'Please take your liquids too.'], 'Yes, I have my laptop and liquids.'),
  step(Y, 10, 'You are all set.', '알겠다고 말해요 👉 "Thank you."', ['thank you', 'thanks', 'okay'], ['All clear.', 'You may go.'], 'Thank you very much.'),
  step(Y, 11, 'Your gate is to the left after this checkpoint.', '길을 확인해요 👉 "Thank you. Is the gate to the left?"', ['thank', 'gate', 'left', 'where'], ['Follow the signs to your gate.', 'Gates are down the hall to the left.'], 'Thank you. Is the gate to the left?'),
  step(Y, 12, 'Please keep your boarding pass out until you board. Have a good flight.', '알겠다고 말해요 👉 "Okay, I will keep it out."', ['okay', 'keep', 'boarding', 'pass', 'will'], ['Keep your boarding pass handy.', 'You will need it again at the gate.'], 'Okay, I will keep my boarding pass out.'),

  step(U, 1, 'Hi. Are you here to return something?', '반품하러 왔다고 말해요 👉 "Yes, I want to return this jacket."', ['yes', 'return', 'jacket', 'want'], ['Return?', 'Are you returning an item?'], 'Yes, I want to return this jacket.'),
  step(U, 2, 'Do you have the receipt?', '영수증을 보여 주며 말해요 👉 "Yes, here is the receipt."', ['yes', 'here', 'receipt'], ['Receipt, please.', 'May I see the receipt?'], 'Yes, here is the receipt.'),
  step(U, 3, 'Is there a problem with the item?', '이유를 말해요 👉 "It is the wrong size."', ['size', 'wrong', 'small', 'large', 'problem'], ['What seems to be the issue?', 'Why are you returning it?'], 'It is the wrong size.'),
  step(U, 4, 'Would you like a refund or an exchange?', '교환을 원한다고 말해요 👉 "An exchange, please." / "A refund, please."', ['exchange', 'refund', 'please'], ['Refund or exchange?', 'Which would you prefer?'], 'An exchange, please.'),
  step(U, 5, 'I can help with the option you chose. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'help'], ['Does that work?', 'Shall I continue?'], 'Yes, that is okay.'),
  step(U, 6, 'Would you like to check the item before we finish?', '확인할지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'check', 'no', 'thank'], ['Want to check it first?', 'Should we look at it together?'], 'Yes, please. I would like to check it.'),
  step(U, 7, 'Does everything look right?', '맞는다고 말해요 👉 "Yes, it looks right. Thank you."', ['yes', 'right', 'thank', 'looks'], ['How does it look?', 'Is everything okay?'], 'Yes, it looks right. Thank you.'),
  step(U, 8, 'Great. I will finish this now. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'finish'], ['Ready to complete this?', 'Does that work?'], 'Yes, that is okay.'),
  step(U, 9, 'Would you like a new receipt?', '영수증이 필요한지 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt'], ['New receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have a new receipt?'),
  step(U, 10, 'Here is your return.', '받으며 말해요 👉 "Thank you. I have it."', ['thank', 'have', 'thanks'], ['Here you go.', 'Your return is ready.'], 'Thank you. I have it.'),
  step(U, 11, 'Please keep the new receipt in case you need it later.', '알겠다고 말해요 👉 "Okay, I will keep the receipt."', ['okay', 'keep', 'receipt'], ['Hold on to the new receipt.', 'You may need it later.'], 'Okay, I will keep the new receipt.'),
  step(U, 12, 'The exit is to your left. Have a nice day!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Have a good day!', 'Please come back if you need help.'], 'Thank you, have a good day!'),

  step(V, 1, 'Hello, Bella Vista. How can I help you?', '예약하고 싶다고 말해요 👉 "I would like to make a reservation."', ['reservation', 'book', 'table', 'would like'], ['Reservations?', 'Would you like to book a table?'], 'I would like to make a reservation, please.'),
  step(V, 2, 'For how many people?', '인원을 말해요 👉 "For two people, please."', ['two', 'people', 'for', 'please'], ['Party size?', 'How many in your party?'], 'A table for two, please.'),
  step(V, 3, 'What day would you like to come?', '날짜를 말해요 👉 "This Friday, please."', ['friday', 'today', 'tomorrow', 'please'], ['Which day?', 'What date works for you?'], 'This Friday, please.'),
  step(V, 4, 'What time would you like?', '시간을 말해요 👉 "At 7 PM, please."', ['7', 'pm', 'time', 'please', 'seven'], ['What time?', 'Seven or eight?'], 'At 7 PM, please.'),
  step(V, 5, 'What name should I put on the reservation?', '이름을 말해요 👉 "Under Kim, please."', ['kim', 'under', 'name', 'please'], ['Name for the booking?', 'Whose name should I use?'], 'The reservation is under Kim.'),
  step(V, 6, 'Could I have a phone number?', '전화번호를 말해요 👉 "My number is 010-1234-5678."', ['number', 'phone'], ['Best number?', 'Phone number, please.'], 'You can reach me at this number.'),
  step(V, 7, 'Let me confirm the reservation. Is that correct?', '맞다고 말해요 👉 "Yes, that is correct."', ['yes', 'correct', 'right'], ['Does that sound right?', 'Can you confirm?'], 'Yes, that is correct. Thank you.'),
  step(V, 8, 'Would you like a window table if one is free?', '창가 자리를 부탁해요 👉 "Yes, please. A window table."', ['yes', 'please', 'window', 'table'], ['Window seat okay?', 'We can try for a window table.'], 'Yes, please. A window table would be nice.'),
  step(V, 9, 'I will note the window request. Please arrive a few minutes early.', '알겠다고 말해요 👉 "Okay, thank you. I will arrive early."', ['okay', 'thank', 'early', 'arrive'], ['Please come a little early.', 'We will hold the table for 15 minutes.'], 'Okay, thank you. I will arrive a few minutes early.'),
  step(V, 10, 'We look forward to seeing you.', '감사 인사를 해요 👉 "Thank you. See you then."', ['thank you', 'thanks', 'see you'], ['See you Friday.', 'Thank you for calling.'], 'Thank you. See you then.'),
  step(V, 11, 'Would you like a reminder call on the day of your reservation?', '리마인드 전화 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'call', 'reminder', 'no', 'thank'], ['Shall I call to remind you?', 'Would you like a reminder?'], 'Yes, please. A reminder call would help.'),
  step(V, 12, 'Thank you for calling Bella Vista. Goodbye.', '작별 인사를 해요 👉 "Thank you. Goodbye."', ['thank you', 'thanks', 'goodbye', 'bye'], ['Goodbye.', 'Have a good evening.'], 'Thank you. Goodbye.'),

  step(W, 1, 'Hi! Are you here to pick up a mobile order?', '픽업하러 왔다고 말해요 👉 "Yes, I am here to pick up an order."', ['yes', 'pick up', 'order', 'here'], ['Pickup?', 'Mobile order?'], "Yes, I'm here to pick up an order."),
  step(W, 2, 'What name is the order under?', '이름을 말해요 👉 "It is under Kim."', ['under', 'kim', 'name', "it's"], ['Name, please.', 'Whose order is it?'], 'The order is under Kim.'),
  step(W, 3, 'Is this your order?', '맞다고 말해요 👉 "Yes, that is my order."', ['yes', 'order', 'latte', 'drink'], ['Is this the right drink?', 'Does this look like yours?'], 'Yes, that is my order. Thank you.'),
  step(W, 4, 'Would you like a sleeve for the cup?', '슬리브가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'sleeve', 'no', 'thank'], ['Sleeve?', 'Do you want a cup sleeve?'], 'Yes, please. A sleeve would help.'),
  step(W, 5, 'The lids are on the counter if you need one.', '뚜껑이 필요한지 말해요 👉 "Yes, please. I need a lid." / "No, thank you."', ['yes', 'please', 'lid', 'need', 'no', 'thank'], ['Need a lid?', 'Lids are right here.'], 'Yes, please. I need a lid.'),
  step(W, 6, 'Would you like a straw?', '빨대가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'straw', 'no', 'thank'], ['Straw?', 'Do you need a straw?'], 'Yes, please. A straw would help.'),
  step(W, 7, 'Here is your drink. Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'no'], ['Receipt?', 'Do you need the receipt?'], 'Yes, please. Could I have the receipt?'),
  step(W, 8, 'Please check the name on the cup.', '확인했다고 말해요 👉 "Okay, the name is correct."', ['okay', 'name', 'correct', 'check'], ['Is the name right?', 'Please make sure it is your cup.'], 'Okay, the name is correct. Thank you.'),
  step(W, 9, 'Is the drink the right temperature?', '맞다고 말해요 👉 "Yes, it is fine. Thank you."', ['yes', 'fine', 'thank', 'hot', 'cold', 'right'], ['Is it okay?', 'Does the temperature look right?'], 'Yes, it is fine. Thank you.'),
  step(W, 10, 'The pickup counter is clear if you need a moment.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'counter', 'moment'], ['You can stand here for a second.', 'Take a moment if you need it.'], 'Okay, thank you. I will take a moment.'),
  step(W, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(W, 12, 'Enjoy your drink! Have a nice day!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy!', 'Have a good one!'], 'Thank you, you too!'),

  step(X, 1, 'Hey! Where to?', '공항으로 가 달라고 해요 👉 "To JFK Airport, please."', ['airport', 'jfk', 'please', 'to'], ['Airport?', 'Where are we headed?'], 'Can you take me to JFK Airport, please?'),
  step(X, 2, 'Which terminal?', '터미널을 말해요 👉 "Terminal 4, please."', ['terminal', '4', 'please', 'four'], ['What terminal?', 'Terminal 4 or 5?'], 'Terminal 4, please.'),
  step(X, 3, 'What time is your flight?', '출발 시간을 말해요 👉 "My flight is at 6 PM."', ['flight', 'pm', '6', 'time'], ['When do you fly?', 'What time is departure?'], 'My flight is at 6 PM.'),
  step(X, 4, 'Would you like the air conditioning on?', '에어컨 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'air', 'no', 'thank'], ['AC okay?', 'Want it cooler back there?'], 'Yes, please. A little cooler is fine.'),
  step(X, 5, 'We should leave now to make it. Ready?', '준비됐다고 말해요 👉 "Yes, I am ready."', ['yes', 'ready', 'okay'], ['Shall we go?', 'Ready to leave?'], 'Yes, I am ready. Please go now.'),
  step(X, 6, 'Do you have your passport and boarding pass?', '가지고 있다고 말해요 👉 "Yes, I have both."', ['yes', 'passport', 'boarding', 'have'], ['Got your documents?', 'Passport and boarding pass?'], 'Yes, I have my passport and boarding pass.'),
  step(X, 7, 'I will drop you at departures. Is that okay?', '괜찮다고 말해요 👉 "Yes, departures is fine."', ['yes', 'departures', 'fine', 'okay'], ['Departures entrance okay?', 'Should I stop at departures?'], 'Yes, the departures entrance is fine.'),
  step(X, 8, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please." / "Cash, please."', ['card', 'cash', 'please', 'pay'], ['You can tap your card here.', 'Cash or card?'], "I'll pay by card, please."),
  step(X, 9, "Here we are. That's $48.", '요금을 내요 👉 "Here you go." / "Please charge the card."', ['here', 'card', 'pay', 'cash', 'charge', 'thank'], ['That will be $48.', 'The fare is $48.'], 'Here you go. Thank you.'),
  step(X, 10, 'Do you need a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Want a receipt for that?'], 'Yes, please. Could I have the receipt?'),
  step(X, 11, 'Please check the seat before you go.', '확인했다고 말해요 👉 "Okay, thank you. I have everything."', ['okay', 'thank', 'everything', 'check', 'have'], ['Make sure you have your bags.', 'Did you leave anything behind?'], 'Okay, thank you. I have everything.'),
  step(X, 12, 'Have a good flight!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Safe travels!', 'Have a good one!'], 'Thank you, have a good day!'),

  step(Z, 1, 'Good morning. Are you here for breakfast?', '아침을 먹으러 왔다고 말해요 👉 "Yes, I am here for breakfast."', ['yes', 'breakfast', 'here'], ['Breakfast?', 'Table for breakfast?'], 'Yes, I am here for breakfast.'),
  step(Z, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204."', ['room', '1204', 'number'], ['Room number, please.', 'Which room are you in?'], 'My room number is 1204.'),
  step(Z, 3, 'Breakfast is included with your room. Is that okay?', '포함이라고 확인해요 👉 "Yes, that is okay. Thank you."', ['yes', 'okay', 'thank', 'included'], ['No extra charge.', 'Breakfast is included.'], 'Yes, that is okay. Thank you.'),
  step(Z, 4, 'Would you like a table by the window?', '창가 자리를 부탁해요 👉 "Yes, please."', ['yes', 'please', 'window', 'table'], ['Window table?', 'Where would you like to sit?'], 'Yes, please. A window table.'),
  step(Z, 5, 'Coffee or tea?', '마실 것을 골라요 👉 "Coffee, please." / "Tea, please."', ['coffee', 'tea', 'please'], ['Something to drink?', 'Coffee or tea this morning?'], 'Coffee, please.'),
  step(Z, 6, 'Would you like eggs or oatmeal?', '음식을 골라요 👉 "Eggs, please." / "Oatmeal, please."', ['eggs', 'oatmeal', 'please'], ['What would you like to eat?', 'Eggs or oatmeal today?'], 'Eggs, please.'),
  step(Z, 7, 'Would you like water or juice with breakfast?', '마실 것을 더 골라요 👉 "Water, please." / "Juice, please."', ['water', 'juice', 'please', 'no', 'thank'], ['Anything else to drink?', 'Water or juice?'], 'Water, please.'),
  step(Z, 8, 'Your food will be ready in about ten minutes.', '기다린다고 말해요 👉 "Okay, thank you. I will wait."', ['okay', 'thank', 'wait'], ['It will be just a few minutes.', 'We will bring it to your table.'], 'Okay, thank you. I will wait here.'),
  step(Z, 9, 'Here is your breakfast. Is everything okay?', '괜찮다고 말해요 👉 "Yes, everything is okay. Thank you."', ['yes', 'okay', 'thank', 'everything', 'great'], ['How is everything?', 'Does that look right?'], 'Yes, everything is okay. Thank you.'),
  step(Z, 10, 'Would you like a refill?', '더 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'refill', 'more', 'no', 'thank', 'coffee', 'tea'], ['More to drink?', 'Would you like another cup?'], 'Yes, please. A refill would help.'),
  step(Z, 11, 'You can charge extra items to your room. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'room', 'charge'], ['Shall I put extras on the room bill?', 'Room charge okay?'], 'Yes, please charge it to my room.'),
  step(Z, 12, 'Enjoy your breakfast!', '작별 인사를 해요 👉 "Thank you!"', ['thank you', 'thanks'], ['Enjoy!', 'Have a good morning!'], 'Thank you, have a good morning!'),

  step(F, 1, 'Lost and found. How can I help you?', '잃어버린 물건을 말해요 👉 "I lost my phone."', ['lost', 'phone', 'bag', 'passport', 'help'], ['What did you lose?', 'How can I help?'], 'I lost my phone. Can you help me?'),
  step(F, 2, 'Where did you last have it?', '장소를 말해요 👉 "At the security checkpoint."', ['security', 'checkpoint', 'gate', 'last'], ['Where did you see it last?', 'Which area were you in?'], 'I last had it at the security checkpoint.'),
  step(F, 3, 'What does it look like?', '특징을 말해요 👉 "It is a black phone."', ['black', 'phone', 'case'], ['Color and case?', 'Can you describe it?'], 'It is a black phone with a blue case.'),
  step(F, 4, 'When did you lose it?', '잃어버린 때를 말해요 👉 "About an hour ago."', ['hour', 'ago', 'morning', 'today', 'lost'], ['When did you last see it?', 'Was it this morning?'], 'I lost it about an hour ago.'),
  step(F, 5, 'What is your name and phone number?', '이름과 연락처를 말해요 👉 "My name is Kim."', ['name', 'kim', 'number', 'phone'], ['Name, please.', 'How can we reach you?'], 'My name is Kim. You can call this number.'),
  step(F, 6, 'We have an item that matches. Is this yours?', '맞다고 말해요 👉 "Yes, that is mine."', ['yes', 'mine', 'phone', 'bag'], ['Does this look like yours?', 'Is this the one?'], 'Yes, that is mine. Thank you.'),
  step(F, 7, 'Can I see your ID, please?', '여권을 보여 주며 말해요 👉 "Yes, here is my passport."', ['yes', 'here', 'passport', 'id'], ['ID, please.', 'May I see identification?'], 'Yes, here is my passport.'),
  step(F, 8, 'Please sign this form.', '서명하겠다고 말해요 👉 "Okay, I will sign it."', ['okay', 'sign', 'form', 'will'], ['Sign here, please.', 'Please sign to collect it.'], 'Okay, I will sign the form.'),
  step(F, 9, 'Here is your item. Please check that it is yours.', '확인했다고 말해요 👉 "Yes, this is mine. Thank you."', ['yes', 'mine', 'thank', 'check', 'works'], ['Please make sure it is yours.', 'Does this look right?'], 'Yes, this is mine. Thank you.'),
  step(F, 10, 'Please keep this claim slip.', '알겠다고 말해요 👉 "Okay, I will keep the slip."', ['okay', 'keep', 'slip', 'claim'], ['Hold on to this slip.', 'Please save the claim slip.'], 'Okay, I will keep the claim slip.'),
  step(F, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(F, 12, 'Have a good day!', '감사 인사를 해요 👉 "Thank you for your help."', ['thank you', 'thanks', 'help'], ['All set.', 'Glad we found it.'], 'Thank you for your help.'),

  step(N, 1, 'Airport information. How can I help you?', '필요한 안내를 말해요 👉 "Where is baggage claim?" / "Where is the taxi stand?"', ['where', 'baggage', 'claim', 'taxi', 'gate', 'help', 'please'], ['Can I help you find something?', 'What are you looking for?'], 'Where is baggage claim, please?'),
  step(N, 2, 'Are you arriving or departing today?', '도착인지 출발인지 말해요 👉 "I am arriving." / "I am departing."', ['arriving', 'departing', 'arrival', 'departure', 'arrive'], ['Arrival or departure?', 'Are you flying out today?'], 'I am arriving today.'),
  step(N, 3, 'Where do you need to go?', '가려는 곳을 말해요 👉 "Baggage claim, please." / "The taxi stand, please."', ['baggage', 'claim', 'taxi', 'gate', 'please', 'where'], ['Baggage claim or a taxi?', 'What place are you looking for?'], 'Baggage claim, please.'),
  step(N, 4, 'I can point you to the place you asked about. Is that okay?', '괜찮다고 말해요 👉 "Yes, please. Thank you."', ['yes', 'please', 'thank', 'okay'], ['Shall I give you directions?', 'I can help you find it.'], 'Yes, please. Thank you.'),
  step(N, 5, 'Which airline are you flying with?', '항공사를 말해요 👉 "I am flying with Korean Air."', ['flying', 'airline', 'korean', 'air', 'with'], ['Which airline?', 'What airline is on your ticket?'], 'I am flying with Korean Air.'),
  step(N, 6, 'It is a short walk if you follow the signs.', '알겠다고 말해요 👉 "Okay, thank you. I will follow the signs."', ['okay', 'thank', 'walk', 'signs', 'follow'], ['It is not far.', 'The signs will take you there.'], 'Okay, thank you. I will follow the signs.'),
  step(N, 7, 'Would you like a free airport map?', '지도가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'map', 'no', 'thank'], ['Map?', 'Do you want a map of the airport?'], 'Yes, please. A map would help.'),
  step(N, 8, 'The restrooms are behind this desk, on the left.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'restroom', 'left'], ['Restrooms are just behind the desk.', 'You will see the restrooms on the left.'], 'Okay, thank you. That helps.'),
  step(N, 9, 'The airport wifi name is JFK Free WiFi.', '알겠다고 말해요 👉 "Okay, thank you. I will connect."', ['okay', 'thank', 'wifi', 'connect'], ['Free wifi is available.', 'You can join JFK Free WiFi.'], 'Okay, thank you. I will connect to the wifi.'),
  step(N, 10, 'Do you have any other questions?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(N, 11, 'Please follow the signs for the place you asked about.', '알겠다고 말해요 👉 "Okay, thank you. I will follow the signs."', ['okay', 'thank', 'signs', 'follow'], ['The signs will guide you.', 'Follow the signs from here.'], 'Okay, thank you. I will follow the signs.'),
  step(N, 12, 'Have a good trip!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy your stay!', 'Safe travels!'], 'Thank you, have a good day!'),

  step(Q, 1, 'Room service. How can I help you?', '룸서비스를 부탁해요 👉 "I would like to order room service."', ['room service', 'order', 'would like', 'please', 'food'], ['What can I bring up?', 'Would you like to order something?'], 'I would like to order room service, please.'),
  step(Q, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204."', ['room', '1204', 'number'], ['Room number, please.', 'Which room should I send it to?'], 'My room number is 1204.'),
  step(Q, 3, 'What would you like to order?', '음식을 주문해요 👉 "A sandwich, please." / "The pasta, please."', ['sandwich', 'pasta', 'please', 'order', "i'd like", 'can i have'], ['What would you like tonight?', 'Are you ready to order?'], 'A sandwich, please.'),
  step(Q, 4, 'Would you like a drink with that?', '음료를 주문해요 👉 "Water, please." / "No, thank you."', ['water', 'please', 'drink', 'no', 'thank', 'coffee'], ['Anything to drink?', 'Water or coffee?'], 'Water, please.'),
  step(Q, 5, 'Would you like anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else for the order?', 'Is that everything?'], "No, that's all. Thank you."),
  step(Q, 6, 'It will arrive in about twenty-five minutes. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'twenty'], ['Twenty-five minutes okay?', 'Is that time all right?'], 'Yes, twenty-five minutes is okay.'),
  step(Q, 7, 'Would you like to charge this to your room?', '객실 청구를 말해요 👉 "Yes, please charge it to my room."', ['yes', 'please', 'charge', 'room'], ['Charge to the room?', 'Shall I put this on the room bill?'], 'Yes, please charge it to my room.'),
  step(Q, 8, 'Please call again if you need anything else.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'call', 'thanks'], ['We are here if you need us.', 'Just call room service again.'], 'Okay, thank you. I will call if I need anything.'),
  step(Q, 9, 'Someone will knock before leaving the tray.', '알겠다고 말해요 👉 "Okay, thank you. I will listen for the knock."', ['okay', 'thank', 'knock', 'tray'], ['They will knock first.', 'Please expect a knock at the door.'], 'Okay, thank you. I will listen for the knock.'),
  step(Q, 10, 'Would you like us to pick up the tray later?', '트레이 수거 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'tray', 'pick', 'no', 'thank'], ['Shall we collect the tray later?', 'Pickup later okay?'], 'Yes, please. Please pick up the tray later.'),
  step(Q, 11, 'You can leave the tray outside the door.', '알겠다고 말해요 👉 "Okay, I will leave it outside."', ['okay', 'leave', 'tray', 'outside', 'door'], ['Please put the tray outside.', 'Leave it by the door when you are done.'], 'Okay, I will leave the tray outside the door.'),
  step(Q, 12, 'Enjoy your meal!', '작별 인사를 해요 👉 "Thank you!"', ['thank you', 'thanks'], ['Enjoy!', 'Have a good evening!'], 'Thank you, have a good evening!'),

  step(B, 1, 'Hi! Is something wrong with your drink?', '주문 실수를 말해요 👉 "Yes, this is not my drink."', ['yes', 'wrong', 'drink', 'not', 'order'], ['Is this the wrong drink?', 'What seems to be the problem?'], 'Yes, this is not my drink.'),
  step(B, 2, 'What name is the order under?', '이름을 말해요 👉 "It is under Kim."', ['under', 'kim', 'name', "it's"], ['Name, please.', 'Whose order is it?'], 'The order is under Kim.'),
  step(B, 3, 'What did you order?', '주문한 음료를 말해요 👉 "I ordered an iced latte."', ['ordered', 'iced', 'latte', 'order'], ['What was the drink?', 'Can you tell me the order?'], 'I ordered an iced latte.'),
  step(B, 4, 'What drink did you receive?', '받은 음료를 말해요 👉 "I received a hot coffee."', ['received', 'hot', 'coffee', 'got'], ['What is in the cup?', 'Which drink did you get?'], 'I received a hot coffee.'),
  step(B, 5, 'I am sorry. Would you like me to remake it?', '다시 만들어 달라고 해요 👉 "Yes, please remake it."', ['yes', 'please', 'remake', 'again'], ['Shall I make it again?', 'Want a new one?'], 'Yes, please remake it.'),
  step(B, 6, 'It will take about three minutes. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'three'], ['Three minutes okay?', 'Can you wait a moment?'], 'Yes, three minutes is okay.'),
  step(B, 7, 'Here is your remade drink. Is this correct now?', '맞다고 말해요 👉 "Yes, this is correct. Thank you."', ['yes', 'correct', 'thank', 'drink'], ['Is this the right drink?', 'Does this look right?'], 'Yes, this is correct. Thank you.'),
  step(B, 8, 'Please check the name on the cup.', '확인했다고 말해요 👉 "Okay, the name is correct."', ['okay', 'name', 'correct', 'check'], ['Is the name right?', 'Please make sure it is your cup.'], 'Okay, the name is correct. Thank you.'),
  step(B, 9, 'Would you like a receipt for the remake?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Do you need a new receipt?'], 'Yes, please. Could I have the receipt?'),
  step(B, 10, 'I am sorry again for the mix-up.', '괜찮다고 말해요 👉 "That is okay. Thank you."', ['okay', 'thank', 'fine', 'sorry'], ['Sorry about that.', 'Thanks for waiting.'], 'That is okay. Thank you for fixing it.'),
  step(B, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(B, 12, 'Enjoy your drink! Have a nice day!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy!', 'Have a good one!'], 'Thank you, you too!'),

  step(J, 1, 'Hey, did you leave something in the cab?', '잃어버린 물건을 말해요 👉 "Yes, I left my phone in the taxi."', ['yes', 'left', 'phone', 'taxi', 'bag'], ['Missing something?', 'Did you forget an item?'], 'Yes, I left my phone in the taxi.'),
  step(J, 2, 'What did you leave behind?', '물건을 말해요 👉 "My phone." / "A black bag."', ['phone', 'bag', 'wallet', 'left'], ['What item?', 'Phone or bag?'], 'My phone.'),
  step(J, 3, 'What does it look like?', '특징을 말해요 👉 "It is a black phone."', ['black', 'phone', 'case'], ['Color?', 'Can you describe it?'], 'It is a black phone with a blue case.'),
  step(J, 4, 'Where were you sitting?', '자리를 말해요 👉 "In the back seat."', ['back', 'seat', 'behind'], ['Back seat?', 'Left or right side?'], 'I was sitting in the back seat.'),
  step(J, 5, 'What is your phone number?', '연락처를 말해요 👉 "My number is 010-1234-5678."', ['number', 'phone', 'call'], ['Best number?', 'How can I reach you?'], 'You can call me at this number.'),
  step(J, 6, 'I found an item that matches. Is this yours?', '맞다고 말해요 👉 "Yes, that is mine."', ['yes', 'mine', 'phone', 'bag'], ['Does this look like yours?', 'Is this the one?'], 'Yes, that is mine. Thank you.'),
  step(J, 7, 'Can you come back to the hotel entrance?', '돌아갈 수 있다고 말해요 👉 "Yes, I can come back."', ['yes', 'come', 'back', 'hotel', 'entrance'], ['Can you meet me there?', 'Are you nearby?'], 'Yes, I can come back to the hotel entrance.'),
  step(J, 8, 'I can be there in about ten minutes. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'ten'], ['Ten minutes okay?', 'Is that time all right?'], 'Yes, ten minutes is okay.'),
  step(J, 9, 'Please bring your ID when you come.', '알겠다고 말해요 👉 "Okay, I will bring my passport."', ['okay', 'bring', 'passport', 'id', 'will'], ['Bring identification.', 'Please have your ID ready.'], 'Okay, I will bring my passport.'),
  step(J, 10, 'Here is your item. Please check that it is yours.', '확인했다고 말해요 👉 "Yes, this is mine. Thank you."', ['yes', 'mine', 'thank', 'check'], ['Please make sure it is yours.', 'Does this look right?'], 'Yes, this is mine. Thank you.'),
  step(J, 11, 'Do you need a ride anywhere else?', '없다고 말해요 👉 "No, thank you. That is all."', ['no', 'thank', 'all', "that's all"], ['Need another ride?', 'Are you all set?'], 'No, thank you. That is all.'),
  step(J, 12, 'Glad you got it back. Have a good one!', '감사 인사를 해요 👉 "Thank you for your help."', ['thank you', 'thanks', 'help'], ['Take care!', 'Have a good day!'], 'Thank you for your help.'),

  step(E, 1, 'Currency exchange. How can I help you?', '환전하고 싶다고 말해요 👉 "I would like to exchange money."', ['exchange', 'money', 'change', 'would like', 'please'], ['Need to change money?', 'How can I help with currency?'], 'I would like to exchange money, please.'),
  step(E, 2, 'Which currency do you have?', '가진 돈을 말해요 👉 "I have Korean won." / "I have US dollars."', ['won', 'dollars', 'korean', 'have', 'currency'], ['Won or dollars?', 'What currency are you changing?'], 'I have Korean won.'),
  step(E, 3, 'Which currency do you need?', '필요한 돈을 말해요 👉 "US dollars, please."', ['dollars', 'euros', 'please', 'need', 'us'], ['Dollars or euros?', 'What do you need today?'], 'US dollars, please.'),
  step(E, 4, 'How much would you like to exchange?', '금액을 말해요 👉 "One hundred dollars, please."', ['hundred', 'dollars', 'fifty', 'please', 'exchange'], ['How much?', 'What amount?'], 'One hundred dollars, please.'),
  step(E, 5, 'Can I see your passport, please?', '여권을 건네며 말해요 👉 "Here is my passport."', ['here', 'passport', 'please'], ['Passport, please.', 'May I see your ID?'], 'Here is my passport.'),
  step(E, 6, 'The rate today is 1,350 won to the dollar. Is that okay?', '환율을 확인해요 👉 "Yes, that is okay."', ['yes', 'okay', 'rate', 'fine'], ['Does that rate work?', 'Is the rate okay?'], 'Yes, that rate is okay.'),
  step(E, 7, 'There is a small fee of two dollars. Is that okay?', '수수료를 확인해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fee', 'fine'], ['The fee is two dollars.', 'Is the fee okay?'], 'Yes, the fee is okay.'),
  step(E, 8, 'Please count the cash before you leave.', '세어 봤다고 말해요 👉 "Okay, I will count it."', ['okay', 'count', 'cash', 'will'], ['Please check the amount.', 'Count it here, please.'], 'Okay, I will count the cash.'),
  step(E, 9, 'Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have the receipt?'),
  step(E, 10, 'Please keep the receipt with your cash.', '알겠다고 말해요 👉 "Okay, I will keep the receipt."', ['okay', 'keep', 'receipt', 'cash'], ['Hold on to the receipt.', 'Keep it with the money.'], 'Okay, I will keep the receipt with the cash.'),
  step(E, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(E, 12, 'Have a good trip!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy your stay!', 'Safe travels!'], 'Thank you, have a good day!'),

  step(D, 1, 'Front desk. How can I help you?', '늦은 체크아웃을 부탁해요 👉 "I would like a late checkout."', ['late', 'checkout', 'would like', 'please'], ['Late checkout?', 'How can I help?'], 'I would like a late checkout, please.'),
  step(D, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204."', ['room', '1204', 'number'], ['Room number, please.', 'Which room are you in?'], 'My room number is 1204.'),
  step(D, 3, 'What time would you like to check out?', '시간을 말해요 👉 "At 1 PM, please." / "At 2 PM, please."', ['1', '2', 'pm', 'please', 'time'], ['One or two?', 'What time works for you?'], 'At 1 PM, please.'),
  step(D, 4, 'I can set late checkout for the time you asked. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'time'], ['Does that time work?', 'Is that checkout time all right?'], 'Yes, that time is okay.'),
  step(D, 5, 'There is an extra charge of twenty dollars. Is that okay?', '추가요금을 확인해요 👉 "Yes, that is okay."', ['yes', 'okay', 'charge', 'fine', 'twenty'], ['The extra charge is twenty dollars.', 'Is the fee okay?'], 'Yes, the extra charge is okay.'),
  step(D, 6, 'Would you like us to hold your bags after checkout?', '짐 보관 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'bags', 'hold', 'no', 'thank'], ['Shall we hold your luggage?', 'Bag storage okay?'], 'Yes, please. Please hold my bags.'),
  step(D, 7, 'Would you like a reminder call before checkout?', '알림 전화 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'call', 'reminder', 'no', 'thank'], ['Shall I call to remind you?', 'Would you like a reminder?'], 'Yes, please. A reminder call would help.'),
  step(D, 8, 'Please return the key cards by your checkout time.', '알겠다고 말해요 👉 "Okay, I will return them by checkout."', ['okay', 'return', 'key', 'will', 'checkout'], ['Keys are due at checkout.', 'Please bring the keys back by then.'], 'Okay, I will return the key cards by checkout.'),
  step(D, 9, 'Would you like us to call a taxi for your checkout time?', '택시가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'taxi', 'no', 'thank'], ['Taxi at checkout?', 'Shall I arrange a cab?'], 'Yes, please. Could you call a taxi for checkout?'),
  step(D, 10, 'I will note the late checkout on your reservation.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'note', 'checkout'], ['It is on your booking now.', 'Late checkout is confirmed.'], 'Okay, thank you. That helps.'),
  step(D, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(D, 12, 'Enjoy the rest of your stay.', '작별 인사를 해요 👉 "Thank you, I will."', ['thank you', 'thanks', 'will'], ['Have a good day.', 'Please let us know if you need anything.'], 'Thank you, I will.'),

  step(CSTORE, 1, 'Hi! Can I help you find something?', '찾는 것을 말해요 👉 "I need water, please." / "Where is the snacks?"', ['water', 'snack', 'need', 'where', 'please', 'find'], ['Looking for something?', 'Can I help you?'], 'I need water, please.'),
  step(CSTORE, 2, 'The fridge is on the left, and snacks are by the counter.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'fridge', 'snack', 'left'], ['Drinks are in the fridge on the left.', 'Snacks are by the counter, and drinks are in the fridge.'], 'Okay, thank you. I will look there.'),
  step(CSTORE, 3, 'Would you like anything else?', '더 필요한지 말해요 👉 "A snack, please." / "No, thank you."', ['snack', 'please', 'no', 'thank', 'else'], ['Anything else I can get you?', 'Would you like a drink too?'], 'No, thank you. That is all.'),
  step(CSTORE, 4, 'Would you like me to heat anything up?', '데워 달라고 할지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'heat', 'no', 'thank'], ['Want anything heated?', 'I can warm something up.'], 'No, thank you. This is fine.'),
  step(CSTORE, 5, 'Would you like a bag?', '봉투가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'bag', 'no', 'thank'], ['Bag?', 'Do you need a bag?'], 'Yes, please. A bag would help.'),
  step(CSTORE, 6, 'That will be $3.50. Cash or card?', '결제 방법을 말해요 👉 "Card, please." / "Cash, please."', ['card', 'cash', 'please', 'pay'], ['Cash or card?', 'How would you like to pay?'], "I'll pay by card, please."),
  step(CSTORE, 7, 'Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have the receipt?'),
  step(CSTORE, 8, 'Please check your payment before you leave.', '확인했다고 말해요 👉 "Okay, thank you. It is correct."', ['okay', 'thank', 'payment', 'correct', 'change'], ['Is the payment right?', 'Please check the total.'], 'Okay, thank you. The payment is correct.'),
  step(CSTORE, 9, 'The restroom is for customers only. Do you need the code?', '코드가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'code', 'restroom', 'no', 'thank'], ['Need the restroom code?', 'The restroom code is on the receipt.'], 'Yes, please. I need the restroom code.'),
  step(CSTORE, 10, 'The restroom code is at the register if you need it.', '알겠다고 말해요 👉 "Okay, thank you. I see it."', ['okay', 'thank', 'code', 'register', 'see'], ['Ask at the register for the code.', 'The code is here at the counter.'], 'Okay, thank you. I see the code.'),
  step(CSTORE, 11, 'Please take your bag with you.', '알겠다고 말해요 👉 "Okay, thank you. I have the bag."', ['okay', 'thank', 'bag', 'have'], ['Your bag is ready.', 'Please take everything with you.'], 'Okay, thank you. I have the bag.'),
  step(CSTORE, 12, 'Have a nice day!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['See you next time!', 'Have a good one!'], 'Thank you, you too!'),

  step(ALLERGY, 1, 'Hi there! Welcome! Table for how many people?', '몇 명인지 말해요 👉 "Table for two, please."', ['table for', 'two', 'one', 'please'], ['Just you today?', 'Do you have a reservation?'], 'A table for two, please.'),
  step(ALLERGY, 2, 'Do you have any food allergies?', '알레르기를 말해요 👉 "I have a nut allergy." / "No, I do not have any food allergies."', ['allergy', 'nut', 'no', 'allergies', 'food'], ['Any allergies I should know about?', 'Do you have dietary restrictions?'], 'I have a nut allergy.'),
  step(ALLERGY, 3, 'Thank you. I will let the kitchen know if needed.', '알겠다고 말해요 👉 "Thank you. Please tell the kitchen."', ['thank', 'kitchen', 'note', 'please'], ['I will let the kitchen know.', 'We will be careful.'], 'Thank you. Please tell the kitchen.'),
  step(ALLERGY, 4, 'What would you like to drink?', '마실 것을 주문해요 👉 "Water, please."', ['water', 'please', 'juice', 'soda'], ['Anything to drink?', 'Can I start you with a drink?'], 'Water, please.'),
  step(ALLERGY, 5, 'Are you ready to order?', '음식을 주문해요 👉 "The pasta, please." / "The salad, please."', ['pasta', 'salad', 'please', "i'll have"], ['Ready to order?', 'What would you like?'], 'The pasta, please.'),
  step(ALLERGY, 6, 'I will make sure the kitchen follows your request. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'kitchen', 'fine'], ['The kitchen will follow your request.', 'Does that work for you?'], 'Yes, that is okay. Thank you.'),
  step(ALLERGY, 7, 'I will ask the kitchen to keep it separate. Is that okay?', '괜찮다고 말해요 👉 "Yes, please. Thank you."', ['yes', 'please', 'thank', 'separate'], ['We can prepare it separately.', 'Is that okay?'], 'Yes, please. Thank you.'),
  step(ALLERGY, 8, 'Your food will be ready in about fifteen minutes.', '기다린다고 말해요 👉 "Okay, thank you. I will wait."', ['okay', 'thank', 'wait'], ['It will be a few minutes.', 'We will bring it out soon.'], 'Okay, thank you. I will wait.'),
  step(ALLERGY, 9, 'Here is your food. Please tell me if anything looks wrong.', '확인했다고 말해요 👉 "Okay, thank you. It looks fine."', ['okay', 'thank', 'fine', 'looks'], ['Does this look okay?', 'Please check the dish.'], 'Okay, thank you. It looks fine.'),
  step(ALLERGY, 10, 'How is everything?', '괜찮다고 말해요 👉 "Everything is great, thank you."', ['great', 'good', 'thank', 'everything'], ['Is the food okay?', 'How is the pasta?'], 'Everything is great, thank you.'),
  step(ALLERGY, 11, 'Would you like the check?', '계산서를 요청해요 👉 "Yes, please. The check."', ['yes', 'please', 'check'], ['Ready for the check?', 'Shall I bring the bill?'], 'Yes, please. The check.'),
  step(ALLERGY, 12, 'Thank you for coming in. Have a good evening!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Have a good night!', 'Thanks for coming in.'], 'Thank you so much. You too!'),

  step(SIM, 1, 'SIM card counter. How can I help you?', '유심을 사고 싶다고 말해요 👉 "I need a SIM card, please."', ['sim', 'card', 'need', 'please', 'phone'], ['Need a SIM card?', 'How can I help with your phone?'], 'I need a SIM card, please.'),
  step(SIM, 2, 'Do you need data only, or calls too?', '필요한 기능을 말해요 👉 "Data only, please." / "Calls too, please."', ['data', 'calls', 'only', 'please'], ['Data or calls?', 'What do you need on the plan?'], 'Data only, please.'),
  step(SIM, 3, 'How many days will you stay?', '체류 기간을 말해요 👉 "For one week."', ['week', 'days', 'stay', 'for'], ['How long?', 'One week or two?'], "I'll stay for one week."),
  step(SIM, 4, 'This plan is twenty dollars. Is that okay?', '가격을 확인해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'twenty'], ['Twenty dollars okay?', 'Does that price work?'], 'Yes, that is okay.'),
  step(SIM, 5, 'Can I see your passport, please?', '여권을 건네며 말해요 👉 "Here is my passport."', ['here', 'passport', 'please'], ['Passport, please.', 'May I see your ID?'], 'Here is my passport.'),
  step(SIM, 6, 'Would you like me to install it for you?', '설치를 부탁할지 말해요 👉 "Yes, please." / "No, thank you. I can do it."', ['yes', 'please', 'install', 'no', 'thank'], ['Shall I put it in?', 'Do you want help installing it?'], 'Yes, please install it.'),
  step(SIM, 7, 'Please turn off your phone so the SIM card can go in.', '알겠다고 말해요 👉 "Okay, I will turn it off."', ['okay', 'turn', 'off', 'phone'], ['Power it off, please.', 'Please turn the phone off for a moment.'], 'Okay, I will turn off my phone.'),
  step(SIM, 8, 'Please make sure the SIM card is in, then turn your phone back on.', '켰다고 말해요 👉 "Okay, it is on."', ['okay', 'on', 'phone', 'thank'], ['Please power it on.', 'Check that it connects.'], 'Okay, my phone is on.'),
  step(SIM, 9, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please." / "Cash, please."', ['card', 'cash', 'please', 'pay'], ['How would you like to pay?', 'Cash or card?'], "I'll pay by card, please."),
  step(SIM, 10, 'Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have the receipt?'),
  step(SIM, 11, 'Please keep the receipt in case you need help later.', '알겠다고 말해요 👉 "Okay, I will keep the receipt."', ['okay', 'keep', 'receipt', 'help'], ['Hold on to the receipt.', 'You may need it later.'], 'Okay, I will keep the receipt.'),
  step(SIM, 12, 'Have a good trip!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy your stay!', 'Safe travels!'], 'Thank you, have a good day!'),

  step(LAUNDRY, 1, 'Front desk. How can I help you?', '세탁을 부탁해요 👉 "I need laundry service, please."', ['laundry', 'need', 'please', 'service'], ['Laundry?', 'How can I help?'], 'I need laundry service, please.'),
  step(LAUNDRY, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204."', ['room', '1204', 'number'], ['Room number, please.', 'Which room are you in?'], 'My room number is 1204.'),
  step(LAUNDRY, 3, 'What would you like cleaned?', '세탁할 옷을 말해요 👉 "Two shirts, please." / "A jacket, please."', ['shirts', 'jacket', 'please', 'pants'], ['Shirts or a jacket?', 'What items do you have?'], 'Two shirts, please.'),
  step(LAUNDRY, 4, 'Would you like regular service or express service?', '속도를 골라요 👉 "Regular service, please." / "Express service, please."', ['regular', 'express', 'please', 'service'], ['Regular or express?', 'How soon do you need it?'], 'Regular service, please.'),
  step(LAUNDRY, 5, 'I will have it ready for the service you chose. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'ready', 'service'], ['Does that timing work?', 'Is that time all right?'], 'Yes, that is okay.'),
  step(LAUNDRY, 6, 'Please put the clothes in the laundry bag in your room.', '알겠다고 말해요 👉 "Okay, I will use the laundry bag."', ['okay', 'laundry', 'bag', 'will'], ['Use the bag in the closet.', 'Please put the items in the bag.'], 'Okay, I will use the laundry bag.'),
  step(LAUNDRY, 7, 'Please fill out the laundry form.', '작성하겠다고 말해요 👉 "Okay, I will fill out the form."', ['okay', 'form', 'fill', 'will'], ['The form is in the bag.', 'Please write the items on the form.'], 'Okay, I will fill out the form.'),
  step(LAUNDRY, 8, 'Housekeeping can pick it up before 10 AM. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'pick', '10'], ['Pickup before 10 okay?', 'Is that time all right?'], 'Yes, before 10 AM is okay.'),
  step(LAUNDRY, 9, 'Would you like the clothes returned to your room?', '방으로 돌려받을지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'room', 'return', 'no', 'thank'], ['Return to the room?', 'Shall we bring them back upstairs?'], 'Yes, please. Please return them to my room.'),
  step(LAUNDRY, 10, 'The charge will go on your room bill. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'charge', 'room'], ['Room charge okay?', 'Shall I put this on the bill?'], 'Yes, please charge it to my room.'),
  step(LAUNDRY, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(LAUNDRY, 12, 'Thank you. We will take care of it.', '감사 인사를 해요 👉 "Thank you for your help."', ['thank you', 'thanks', 'help'], ['We will handle it.', 'Have a good day.'], 'Thank you for your help.'),

  step(LOSTKEY, 1, 'Front desk. How can I help you?', '키 문제를 말해요 👉 "I lost my key card." / "I need an extra key card."', ['lost', 'key', 'card', 'extra', 'need', 'please'], ['Key card trouble?', 'How can I help with your key?'], 'I lost my key card.'),
  step(LOSTKEY, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204."', ['room', '1204', 'number'], ['Room number, please.', 'Which room are you in?'], 'My room number is 1204.'),
  step(LOSTKEY, 3, 'I can help with that. Is the room number correct?', '맞다고 말해요 👉 "Yes, that is correct."', ['yes', 'correct', 'room', 'right'], ['Is that the right room?', 'Can you confirm the room?'], 'Yes, that is correct. Thank you.'),
  step(LOSTKEY, 4, 'Can I see your ID, please?', '여권을 보여 주며 말해요 👉 "Yes, here is my passport."', ['yes', 'here', 'passport', 'id'], ['ID, please.', 'May I see identification?'], 'Yes, here is my passport.'),
  step(LOSTKEY, 5, 'I can make the key card you asked for. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'key', 'card'], ['Shall I make the card?', 'Is that all right?'], 'Yes, please make the key card.'),
  step(LOSTKEY, 6, 'Please keep this key card safe. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'keep', 'safe'], ['Please hold on to the card.', 'Is that all right?'], 'Yes, that is okay.'),
  step(LOSTKEY, 7, 'Here is your key card. Please try it before you leave the desk.', '확인하겠다고 말해요 👉 "Okay, I will try it."', ['okay', 'try', 'key', 'will'], ['Please test the card.', 'Try it once before you go up.'], 'Okay, I will try the key card.'),
  step(LOSTKEY, 8, 'Does the key card work?', '작동한다고 말해요 👉 "Yes, it works. Thank you."', ['yes', 'works', 'thank', 'key'], ['Did it work?', 'Is the card okay?'], 'Yes, it works. Thank you.'),
  step(LOSTKEY, 9, 'Would you like a second key card as well?', '추가 키 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'second', 'key', 'no', 'thank'], ['Need another card?', 'Would a spare help?'], 'No, thank you. One key card is enough.'),
  step(LOSTKEY, 10, 'Please keep the key card with you.', '알겠다고 말해요 👉 "Okay, I will keep it with me."', ['okay', 'keep', 'key', 'will'], ['Hold on to the card.', 'Please do not leave it in the room.'], 'Okay, I will keep the key card with me.'),
  step(LOSTKEY, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(LOSTKEY, 12, 'Have a good evening.', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy the rest of your stay.', 'Please let us know if you need anything.'], 'Thank you, you too!'),

  step(CONNECT, 1, 'Airport information. How can I help you?', '환승을 말해요 👉 "I have a connecting flight."', ['connecting', 'connection', 'flight', 'help', 'please'], ['Connecting flight?', 'How can I help you today?'], 'I have a connecting flight.'),
  step(CONNECT, 2, 'What time is your next flight?', '출발 시간을 말해요 👉 "My next flight is at 4 PM."', ['flight', 'pm', '4', 'time', 'next'], ['When is the next flight?', 'What time do you fly?'], 'My next flight is at 4 PM.'),
  step(CONNECT, 3, 'What is your next flight number?', '항공편을 말해요 👉 "My next flight is SL318."', ['flight', 'sl318', 'next', 'number'], ['Next flight number?', 'What flight are you connecting to?'], 'My next flight is SL318.'),
  step(CONNECT, 4, 'Which gate is on your boarding pass?', '게이트를 말해요 👉 "It says gate C18."', ['gate', 'c18', 'boarding', 'pass'], ['What gate is printed?', 'Which gate do you see?'], 'It says gate C18.'),
  step(CONNECT, 5, 'Your next gate is C18. Is that the gate you have?', '맞다고 말해요 👉 "Yes, that is the gate."', ['yes', 'gate', 'c18', 'correct'], ['Does C18 match?', 'Is that the right gate?'], 'Yes, that is the gate. Thank you.'),
  step(CONNECT, 6, 'You will need to go through security again. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'security', 'again'], ['Security is required again.', 'Is that all right?'], 'Yes, that is okay. I will go through security.'),
  step(CONNECT, 7, 'Please follow the signs for connecting flights.', '알겠다고 말해요 👉 "Okay, I will follow the signs."', ['okay', 'follow', 'signs', 'connecting'], ['Follow the connection signs.', 'The signs will take you there.'], 'Okay, I will follow the signs for connecting flights.'),
  step(CONNECT, 8, 'The walk is about fifteen minutes. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fifteen', 'walk'], ['Fifteen minutes okay?', 'Is that time all right?'], 'Yes, fifteen minutes is okay.'),
  step(CONNECT, 9, 'Would you like a map?', '지도가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'map', 'no', 'thank'], ['Map?', 'Do you want a map?'], 'Yes, please. A map would help.'),
  step(CONNECT, 10, 'Please keep your passport and boarding pass ready.', '알겠다고 말해요 👉 "Okay, I will keep them ready."', ['okay', 'passport', 'boarding', 'ready', 'will'], ['Have your documents out.', 'You will need them at security.'], 'Okay, I will keep my passport and boarding pass ready.'),
  step(CONNECT, 11, 'Do you have any other questions?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(CONNECT, 12, 'Have a good flight!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Safe travels!', 'Have a good one!'], 'Thank you, have a good day!'),

  step(TAXICHANGE, 1, 'Hey! Where you headed?', '목적지를 말해요 👉 "To the hotel, please." / "To Times Square, please."', ['hotel', 'times square', 'please', 'to'], ['Where to?', 'Where are we headed?'], 'To the hotel, please.'),
  step(TAXICHANGE, 2, 'Got it. We are on the way.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'way'], ['We are heading there.', 'On our way.'], 'Okay, thank you.'),
  step(TAXICHANGE, 3, 'Would you like to change the destination?', '바꿀지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'change', 'destination', 'no', 'thank'], ['Change of plans?', 'Still going to the same place?'], 'Yes, please. I need to change the destination.'),
  step(TAXICHANGE, 4, 'Where should I go instead?', '새 목적지를 말해요 👉 "To the airport, please." / "To the train station, please."', ['airport', 'station', 'please', 'instead', 'to'], ['New destination?', 'Where now?'], 'To the airport, please.'),
  step(TAXICHANGE, 5, 'That may take a little longer. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'longer', 'fine'], ['A bit farther okay?', 'Is the extra time all right?'], 'Yes, that is okay.'),
  step(TAXICHANGE, 6, 'I can take the fastest route. Is that okay?', '괜찮다고 말해요 👉 "Yes, please take the fastest route."', ['yes', 'please', 'fastest', 'route', 'okay'], ['Fastest way okay?', 'Should I take the quick route?'], 'Yes, please take the fastest route.'),
  step(TAXICHANGE, 7, 'Would you like the air conditioning on?', '에어컨 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'air', 'no', 'thank'], ['AC okay?', 'Want it cooler back there?'], 'Yes, please. A little cooler is fine.'),
  step(TAXICHANGE, 8, 'We are almost there.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'almost'], ['Just a few more minutes.', 'We are close now.'], 'Okay, thank you.'),
  step(TAXICHANGE, 9, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please." / "Cash, please."', ['card', 'cash', 'please', 'pay'], ['How would you like to pay?', 'Cash or card?'], "I'll pay by card, please."),
  step(TAXICHANGE, 10, "Here we are. That's $28.", '요금을 내요 👉 "Here you go." / "Please charge the card."', ['here', 'card', 'pay', 'cash', 'charge', 'thank'], ['That will be $28.', 'The fare is $28.'], 'Here you go. Thank you.'),
  step(TAXICHANGE, 11, 'Do you need a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Want a receipt for that?'], 'Yes, please. Could I have the receipt?'),
  step(TAXICHANGE, 12, 'Have a good one!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Take care!', 'Have a good day!'], 'Thank you, you too!'),

  step(BAGPICKUP, 1, 'Front desk. How can I help you?', '짐을 찾으러 왔다고 말해요 👉 "I would like to pick up my bags."', ['bags', 'luggage', 'pick', 'please', 'would like'], ['Luggage pickup?', 'How can I help?'], 'I would like to pick up my bags, please.'),
  step(BAGPICKUP, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204."', ['room', '1204', 'number'], ['Room number, please.', 'Which room were you in?'], 'My room number is 1204.'),
  step(BAGPICKUP, 3, 'What name is on the luggage tag?', '이름을 말해요 👉 "It is under Kim."', ['kim', 'under', 'name', 'tag'], ['Name on the tag?', 'Whose bags are they?'], 'The bags are under Kim.'),
  step(BAGPICKUP, 4, 'How many bags did you leave with us?', '개수를 말해요 👉 "Two bags, please." / "One bag, please."', ['one', 'two', 'bags', 'please'], ['One or two?', 'How many bags?'], 'Two bags, please.'),
  step(BAGPICKUP, 5, 'Can I see your claim ticket, please?', '표를 보여 주며 말해요 👉 "Yes, here is my claim ticket."', ['yes', 'here', 'ticket', 'claim'], ['Claim ticket, please.', 'May I see the ticket?'], 'Yes, here is my claim ticket.'),
  step(BAGPICKUP, 6, 'I found your bags. Is this the right luggage?', '맞다고 말해요 👉 "Yes, that is my luggage."', ['yes', 'luggage', 'bags', 'right'], ['Does this look right?', 'Are these your bags?'], 'Yes, that is my luggage. Thank you.'),
  step(BAGPICKUP, 7, 'Would you like help taking the bags outside?', '도움이 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'help', 'bags', 'no', 'thank'], ['Need help with the bags?', 'Shall I call a bellhop?'], 'No, thank you. I can manage the bags.'),
  step(BAGPICKUP, 8, 'Would you like us to call a taxi?', '택시가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'taxi', 'no', 'thank'], ['Taxi?', 'Shall I arrange a cab?'], 'Yes, please. Could you call a taxi?'),
  step(BAGPICKUP, 9, 'The main entrance is just ahead if you need a taxi.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'taxi', 'entrance'], ['You can wait by the front door.', 'The entrance is this way.'], 'Okay, thank you. I will go to the entrance.'),
  step(BAGPICKUP, 10, 'Please check that you have all your bags.', '확인했다고 말해요 👉 "Okay, thank you. I have everything."', ['okay', 'thank', 'everything', 'bags', 'have'], ['Make sure every bag is here.', 'Is anything missing?'], 'Okay, thank you. I have everything.'),
  step(BAGPICKUP, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(BAGPICKUP, 12, 'Thank you for staying with us. Safe travels!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Have a safe trip.', 'We hope to see you again.'], 'Thank you so much. You too!'),

  step(COMPLAINT, 1, 'Hi there! How is everything?', '음식 문제를 말해요 👉 "This food is cold." / "This is not what I ordered."', ['cold', 'wrong', 'ordered', 'food', 'not'], ['Is everything okay?', 'How is the food?'], 'This food is cold.'),
  step(COMPLAINT, 2, 'Thank you for telling me. I will check with the kitchen if needed.', '알겠다고 말해요 👉 "Thank you. Please check with the kitchen."', ['thank', 'kitchen', 'check', 'please'], ['I will ask the kitchen if needed.', 'Let me check that for you.'], 'Thank you. Please check with the kitchen.'),
  step(COMPLAINT, 3, 'Would you like me to take this back to the kitchen?', '다시 해 달라고 해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'kitchen', 'back', 'no', 'thank'], ['Shall I send it back?', 'Want a new plate?'], 'Yes, please. Please take it back.'),
  step(COMPLAINT, 4, 'Would you like the same dish, or something else?', '원하는 것을 말해요 👉 "The same dish, please." / "Something else, please."', ['same', 'else', 'please', 'dish'], ['Same dish or a different one?', 'What would you like instead?'], 'The same dish, please.'),
  step(COMPLAINT, 5, 'It will take about ten minutes. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'fine', 'ten'], ['Ten minutes okay?', 'Can you wait a moment?'], 'Yes, ten minutes is okay.'),
  step(COMPLAINT, 6, 'Would you like a drink while you wait?', '음료가 필요한지 말해요 👉 "Water, please." / "No, thank you."', ['water', 'please', 'drink', 'no', 'thank'], ['Anything to drink?', 'Water while you wait?'], 'Water, please.'),
  step(COMPLAINT, 7, 'Here is your food. Is this better now?', '괜찮다고 말해요 👉 "Yes, this is better. Thank you."', ['yes', 'better', 'thank', 'okay'], ['Does this look right?', 'Is it okay now?'], 'Yes, this is better. Thank you.'),
  step(COMPLAINT, 8, 'I am sorry again for the trouble.', '괜찮다고 말해요 👉 "That is okay. Thank you."', ['okay', 'thank', 'fine', 'sorry'], ['Sorry about that.', 'Thanks for waiting.'], 'That is okay. Thank you for fixing it.'),
  step(COMPLAINT, 9, 'How is everything now?', '괜찮다고 말해요 👉 "Everything is good, thank you."', ['good', 'great', 'thank', 'everything'], ['Is the food okay now?', 'How is it?'], 'Everything is good, thank you.'),
  step(COMPLAINT, 10, 'Would you like the check?', '계산서를 요청해요 👉 "Yes, please. The check."', ['yes', 'please', 'check'], ['Ready for the check?', 'Shall I bring the bill?'], 'Yes, please. The check.'),
  step(COMPLAINT, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(COMPLAINT, 12, 'Thank you for telling us. Have a good evening!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Have a good night!', 'Thanks for coming in.'], 'Thank you so much. You too!'),

  step(DIRECTIONS, 1, 'Front desk. How can I help you?', '길을 물어봐요 👉 "How do I get to the subway?" / "How do I get to the museum?"', ['subway', 'museum', 'how', 'get', 'where', 'please'], ['Need directions?', 'Where would you like to go?'], 'How do I get to the subway?'),
  step(DIRECTIONS, 2, 'I can help with directions. Is that the place you want?', '맞다고 말해요 👉 "Yes, that is the place."', ['yes', 'place', 'correct', 'right'], ['Is that where you want to go?', 'Can you confirm the place?'], 'Yes, that is the place. Thank you.'),
  step(DIRECTIONS, 3, 'Would you like to walk, or take a taxi?', '이동 방법을 골라요 👉 "I would like to walk." / "I would like a taxi."', ['walk', 'taxi', 'please', 'would like'], ['Walk or taxi?', 'How would you like to go?'], 'I would like to walk.'),
  step(DIRECTIONS, 4, 'I can give you directions for the way you chose. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'directions', 'fine'], ['Shall I explain the way?', 'Does that work?'], 'Yes, please give me directions.'),
  step(DIRECTIONS, 5, 'It is a short trip from the hotel. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'short', 'hotel'], ['It is not far.', 'Is that all right?'], 'Yes, that is okay.'),
  step(DIRECTIONS, 6, 'Please follow the main street outside the hotel.', '알겠다고 말해요 👉 "Okay, I will follow the main street."', ['okay', 'follow', 'street', 'main'], ['Go out the front door.', 'Follow the main street.'], 'Okay, I will follow the main street.'),
  step(DIRECTIONS, 7, 'Would you like a small map?', '지도가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'map', 'no', 'thank'], ['Map?', 'Do you want a map?'], 'Yes, please. A map would help.'),
  step(DIRECTIONS, 8, 'Would you like me to write the directions down?', '적어 달라고 할지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'write', 'directions', 'no', 'thank'], ['Shall I write it down?', 'Want this on paper?'], 'Yes, please. Please write the directions down.'),
  step(DIRECTIONS, 9, 'Please ask again if you get lost.', '알겠다고 말해요 👉 "Okay, thank you. I will ask if I get lost."', ['okay', 'thank', 'ask', 'lost', 'will'], ['Come back if you need help.', 'You can call the front desk too.'], 'Okay, thank you. I will ask if I get lost.'),
  step(DIRECTIONS, 10, 'Would you like us to call a taxi if you change your mind?', '택시가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'taxi', 'no', 'thank'], ['Taxi if you change your mind?', 'Shall I arrange a cab?'], 'No, thank you. I will go the way I chose.'),
  step(DIRECTIONS, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(DIRECTIONS, 12, 'Have a good trip!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy your day!', 'Safe travels!'], 'Thank you, you too!'),

  step(CAFEWIFI, 1, 'Hi! How can I help you?', '와이파이를 물어봐요 👉 "What is the wifi password?"', ['wifi', 'password', 'what', 'please'], ['Need the wifi?', 'How can I help?'], 'What is the wifi password, please?'),
  step(CAFEWIFI, 2, 'I can give you the wifi details. Is that okay?', '괜찮다고 말해요 👉 "Yes, please."', ['yes', 'please', 'wifi', 'okay'], ['Shall I share the wifi details?', 'Want the wifi information?'], 'Yes, please. Could I have the wifi details?'),
  step(CAFEWIFI, 3, 'The password is on the board behind me. Can you see it?', '보이는지 말해요 👉 "Yes, I can see it." / "No, I cannot see it."', ['yes', 'see', 'board', 'no', 'cannot'], ['Is it clear?', 'Can you read the board?'], 'Yes, I can see it. Thank you.'),
  step(CAFEWIFI, 4, 'Would you like me to write the password down?', '적어 달라고 할지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'write', 'password', 'no', 'thank'], ['Shall I write it down?', 'Want it on a napkin?'], 'Yes, please. Please write it down.'),
  step(CAFEWIFI, 5, 'The wifi is free. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'free'], ['No extra charge.', 'It is free today.'], 'Yes, that is okay. Thank you.'),
  step(CAFEWIFI, 6, 'Would you like a drink while you use the wifi?', '음료를 주문해요 👉 "A latte, please." / "No, thank you."', ['latte', 'coffee', 'please', 'no', 'thank'], ['Anything to drink?', 'Can I get you a coffee?'], 'A latte, please.'),
  step(CAFEWIFI, 7, 'The outlets are by the window. Do you need one?', '콘센트가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'outlet', 'window', 'no', 'thank'], ['Need a charger?', 'Outlets are by the window.'], 'Yes, please. I need an outlet.'),
  step(CAFEWIFI, 8, 'Please ask if the wifi does not connect.', '알겠다고 말해요 👉 "Okay, thank you. I will ask."', ['okay', 'thank', 'ask', 'wifi', 'will'], ['Come back if it fails.', 'Let me know if you cannot connect.'], 'Okay, thank you. I will ask if it does not connect.'),
  step(CAFEWIFI, 9, 'The restroom is in the back if you need it.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'restroom', 'back'], ['Restrooms are in the back.', 'You will see the restroom sign.'], 'Okay, thank you. That helps.'),
  step(CAFEWIFI, 10, 'Would you like anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(CAFEWIFI, 11, 'Please keep your belongings with you.', '알겠다고 말해요 👉 "Okay, I will keep them with me."', ['okay', 'keep', 'belongings', 'will'], ['Watch your bag.', 'Please do not leave items unattended.'], 'Okay, I will keep my belongings with me.'),
  step(CAFEWIFI, 12, 'Enjoy your time here!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Have a good day!', 'Enjoy!'], 'Thank you, you too!'),

  step(TAXIATM, 1, 'Hey! Where you headed?', '목적지를 말해요 👉 "To the hotel, please."', ['hotel', 'please', 'to'], ['Where to?', 'Where are we headed?'], 'To the hotel, please.'),
  step(TAXIATM, 2, 'Got it. We are on the way.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'way'], ['We are heading there.', 'On our way.'], 'Okay, thank you.'),
  step(TAXIATM, 3, 'Do you need to stop anywhere on the way?', '정차를 부탁해요 👉 "Yes, please stop at an ATM." / "No, thank you."', ['yes', 'please', 'stop', 'atm', 'no', 'thank'], ['Any stop on the way?', 'Need to stop somewhere?'], 'Yes, please stop at an ATM.'),
  step(TAXIATM, 4, 'I can follow the plan you chose. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'plan', 'fine'], ['Does that work?', 'Shall I continue that way?'], 'Yes, that is okay. Thank you.'),
  step(TAXIATM, 5, 'This may change the trip time a little. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'time', 'fine'], ['A little extra time okay?', 'Is that all right?'], 'Yes, that is okay.'),
  step(TAXIATM, 6, 'Please keep your belongings with you.', '알겠다고 말해요 👉 "Okay, I will keep them with me."', ['okay', 'keep', 'belongings', 'will'], ['Hold on to your things.', 'Please take your bag if you step out.'], 'Okay, I will keep my belongings with me.'),
  step(TAXIATM, 7, 'We can continue when you are ready.', '알겠다고 말해요 👉 "Okay, thank you. I am ready."', ['okay', 'thank', 'ready', 'continue'], ['Tell me when to go.', 'We can continue soon.'], 'Okay, thank you. I am ready.'),
  step(TAXIATM, 8, 'Are you ready to continue?', '준비됐다고 말해요 👉 "Yes, I am ready."', ['yes', 'ready', 'continue'], ['Ready to go?', 'Shall we continue?'], 'Yes, I am ready. Please continue.'),
  step(TAXIATM, 9, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please." / "Cash, please."', ['card', 'cash', 'please', 'pay'], ['How would you like to pay?', 'Cash or card?'], "I'll pay by card, please."),
  step(TAXIATM, 10, "Here we are. That's $24.", '요금을 내요 👉 "Here you go." / "Please charge the card."', ['here', 'card', 'pay', 'cash', 'charge', 'thank'], ['That will be $24.', 'The fare is $24.'], 'Here you go. Thank you.'),
  step(TAXIATM, 11, 'Do you need a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Want a receipt for that?'], 'Yes, please. Could I have the receipt?'),
  step(TAXIATM, 12, 'Have a good one!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Take care!', 'Have a good day!'], 'Thank you, you too!'),

  step(DELAY, 1, 'Good afternoon. How can I help you?', '지연을 물어봐요 👉 "Is my flight delayed?"', ['flight', 'delayed', 'delay', 'late', 'please'], ['Flight delay?', 'How can I help?'], 'Is my flight delayed?'),
  step(DELAY, 2, 'What is your flight number?', '항공편을 말해요 👉 "My flight is SL204."', ['flight', 'sl204', 'number'], ['Flight number, please.', 'Which flight are you on?'], 'My flight is SL204.'),
  step(DELAY, 3, 'Your flight is delayed. Is that the flight you asked about?', '맞다고 말해요 👉 "Yes, that is my flight."', ['yes', 'flight', 'delayed', 'mine'], ['Is that your flight?', 'Does that match?'], 'Yes, that is my flight. Thank you.'),
  step(DELAY, 4, 'The new departure time is on the board. Can you see it?', '보이는지 말해요 👉 "Yes, I can see it." / "No, I cannot see it."', ['yes', 'see', 'board', 'no', 'cannot'], ['Is the board clear?', 'Can you read the new time?'], 'Yes, I can see the new time.'),
  step(DELAY, 5, 'Please stay near this gate. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'gate', 'stay'], ['Please remain nearby.', 'Is that all right?'], 'Yes, that is okay. I will stay near the gate.'),
  step(DELAY, 6, 'Would you like a meal voucher?', '식사권이 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'voucher', 'meal', 'no', 'thank'], ['Meal voucher?', 'Do you want a food voucher?'], 'Yes, please. A meal voucher would help.'),
  step(DELAY, 7, 'If you need food, the food court is upstairs. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'food', 'upstairs'], ['Food is one floor up if you need it.', 'Is that all right?'], 'Yes, that is okay. Thank you.'),
  step(DELAY, 8, 'Would you like me to check for a later update?', '업데이트를 부탁해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'update', 'check', 'no', 'thank'], ['Shall I check again?', 'Want another update?'], 'Yes, please. Please check for an update.'),
  step(DELAY, 9, 'Please keep your boarding pass ready.', '알겠다고 말해요 👉 "Okay, I will keep it ready."', ['okay', 'boarding', 'pass', 'ready', 'will'], ['Have your boarding pass out.', 'You will need it when we board.'], 'Okay, I will keep my boarding pass ready.'),
  step(DELAY, 10, 'Do you have any other questions?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(DELAY, 11, 'We will announce boarding when it starts.', '알겠다고 말해요 👉 "Okay, thank you. I will listen."', ['okay', 'thank', 'boarding', 'listen', 'will'], ['Listen for the announcement.', 'We will call boarding soon.'], 'Okay, thank you. I will listen for boarding.'),
  step(DELAY, 12, 'Thank you for waiting. Have a good flight!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Safe travels!', 'Have a good one!'], 'Thank you, have a good day!'),

  step(SPLIT, 1, 'Hi there! Would you like the check?', '계산서를 요청해요 👉 "Yes, please. The check."', ['yes', 'please', 'check'], ['Ready for the check?', 'Shall I bring the bill?'], 'Yes, please. The check.'),
  step(SPLIT, 2, 'Would you like to pay together or separately?', '계산 방법을 골라요 👉 "Together, please." / "Separately, please."', ['together', 'separately', 'split', 'please'], ['One check or separate checks?', 'Together or split?'], 'Separately, please.'),
  step(SPLIT, 3, 'I can set up the payment the way you chose. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'payment', 'fine'], ['Does that work?', 'Shall I do it that way?'], 'Yes, that is okay.'),
  step(SPLIT, 4, 'How many people are paying?', '인원을 말해요 👉 "Two people, please." / "One person, please."', ['two', 'one', 'people', 'please'], ['How many checks?', 'How many people?'], 'Two people, please.'),
  step(SPLIT, 5, 'The total is $64. Is that okay?', '금액을 확인해요 👉 "Yes, that is okay."', ['yes', 'okay', 'total', 'fine'], ['Does the total look right?', 'Is that amount okay?'], 'Yes, that is okay.'),
  step(SPLIT, 6, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please." / "Cash, please."', ['card', 'cash', 'please', 'pay'], ['How would you like to pay?', 'Cash or card?'], "I'll pay by card, please."),
  step(SPLIT, 7, 'Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have the receipt?'),
  step(SPLIT, 8, 'Please check the payment before you leave.', '확인했다고 말해요 👉 "Okay, thank you. It is correct."', ['okay', 'thank', 'payment', 'correct'], ['Is the payment right?', 'Please check the total.'], 'Okay, thank you. The payment is correct.'),
  step(SPLIT, 9, 'Would you like a box for any leftovers?', '남은 음식 포장 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'box', 'no', 'thank'], ['Any leftovers to go?', 'Want a box?'], 'No, thank you. We finished everything.'),
  step(SPLIT, 10, 'Do you need a taxi?', '택시가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'taxi', 'no', 'thank'], ['Taxi?', 'Shall I call a cab?'], 'No, thank you. We will walk.'),
  step(SPLIT, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(SPLIT, 12, 'Thank you for coming in. Have a good evening!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Have a good night!', 'Thanks for coming in.'], 'Thank you so much. You too!'),

  step(MOTION, 1, 'Hello! How can I help you today?', '멀미약을 부탁해요 👉 "I need something for motion sickness."', ['motion', 'sickness', 'need', 'please', 'medicine'], ['What can I help you with?', 'Are you looking for medicine?'], 'I need something for motion sickness, please.'),
  step(MOTION, 2, 'Are you taking a bus, a boat, or a flight?', '이동 수단을 말해요 👉 "A flight, please." / "A bus, please."', ['flight', 'bus', 'boat', 'please'], ['How are you traveling?', 'Bus, boat, or plane?'], 'A flight, please.'),
  step(MOTION, 3, 'How long is the trip?', '여행 시간을 말해요 👉 "About three hours."', ['hours', 'three', 'trip', 'long'], ['How long will you travel?', 'A few hours?'], 'About three hours.'),
  step(MOTION, 4, 'Are you allergic to any medicine?', '알레르기 여부를 말해요 👉 "No, I am not allergic."', ['no', 'not', 'allergic', 'allergy'], ['Any medicine allergies?', 'Are you allergic to anything?'], 'No, I am not allergic.'),
  step(MOTION, 5, 'I recommend this motion sickness medicine. Does that work for you?', '괜찮다고 말해요 👉 "Yes, that works."', ['yes', 'works', 'okay', 'medicine'], ['Does this medicine work for you?', 'Is that okay?'], 'Yes, that works. Thank you.'),
  step(MOTION, 6, 'Please take it before the trip, as the label says. Is that clear?', '이해했다고 말해요 👉 "Yes, that is clear."', ['yes', 'clear', 'label', 'before'], ['Take it before you travel.', 'Is that clear?'], 'Yes, that is clear. Thank you.'),
  step(MOTION, 7, 'This medicine may make you sleepy. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'sleepy', 'fine'], ['It can cause drowsiness.', 'Is that all right?'], 'Yes, that is okay.'),
  step(MOTION, 8, 'Please do not drive after you take it.', '알겠다고 말해요 👉 "Okay, I will not drive."', ['okay', 'drive', 'will', 'not'], ['Avoid driving after this.', 'Please do not drive.'], 'Okay, I will not drive.'),
  step(MOTION, 9, "It's $8.50. Cash or card?", '결제 방법을 말해요 👉 "Card, please." / "Cash, please."', ['card', 'cash', 'please', 'pay'], ['How would you like to pay?', 'Cash or card?'], "I'll pay by card, please."),
  step(MOTION, 10, 'Would you like a bag?', '봉투가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'bag', 'no', 'thank'], ['Bag?', 'Do you need a bag?'], 'Yes, please. A small bag is fine.'),
  step(MOTION, 11, 'Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'receipt', 'no', 'thank'], ['Receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have the receipt?'),
  step(MOTION, 12, 'Have a safe trip!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Take care!', 'Feel better on the trip.'], 'Thank you, you too!'),

  step(WAKEUP, 1, 'Front desk. How can I help you?', '모닝콜을 부탁해요 👉 "I would like a wake-up call."', ['wake', 'call', 'would like', 'please'], ['Wake-up call?', 'How can I help?'], 'I would like a wake-up call, please.'),
  step(WAKEUP, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204."', ['room', '1204', 'number'], ['Room number, please.', 'Which room are you in?'], 'My room number is 1204.'),
  step(WAKEUP, 3, 'What time would you like the wake-up call?', '시간을 말해요 👉 "At 7 AM, please." / "At 8 AM, please."', ['7', '8', 'am', 'please', 'time'], ['What time?', 'Seven or eight?'], 'At 7 AM, please.'),
  step(WAKEUP, 4, 'I can set the wake-up call for the time you asked. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'time', 'fine'], ['Does that time work?', 'Is that all right?'], 'Yes, that time is okay.'),
  step(WAKEUP, 5, 'Would you like a second call if you do not answer?', '두 번째 전화 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'second', 'call', 'no', 'thank'], ['Second call okay?', 'Shall I call again?'], 'Yes, please. A second call would help.'),
  step(WAKEUP, 6, 'Would you like breakfast after the wake-up call?', '아침 식사 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'breakfast', 'no', 'thank'], ['Breakfast after that?', 'Want breakfast in the morning?'], 'Yes, please. Breakfast would help.'),
  step(WAKEUP, 7, 'Breakfast is on the second floor. Is that okay?', '괜찮다고 말해요 👉 "Yes, that is okay."', ['yes', 'okay', 'breakfast', 'floor'], ['Breakfast is upstairs.', 'Is that all right?'], 'Yes, that is okay. Thank you.'),
  step(WAKEUP, 8, 'Would you like us to call a taxi in the morning?', '택시가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'taxi', 'no', 'thank'], ['Taxi in the morning?', 'Shall I arrange a cab?'], 'No, thank you. I do not need a taxi.'),
  step(WAKEUP, 9, 'I will note the wake-up call on your reservation.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'note', 'call'], ['It is on your booking now.', 'The wake-up call is confirmed.'], 'Okay, thank you. That helps.'),
  step(WAKEUP, 10, 'Please call the front desk if you need to change the time.', '알겠다고 말해요 👉 "Okay, I will call if I need to change it."', ['okay', 'call', 'change', 'time', 'will'], ['Call us if the time changes.', 'You can update the time later.'], 'Okay, I will call if I need to change the time.'),
  step(WAKEUP, 11, 'Do you need anything else?', '없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'all', "that's all"], ['Anything else?', 'Are you all set?'], "No, that's all. Thank you."),
  step(WAKEUP, 12, 'Have a good night.', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Sleep well.', 'Good night.'], 'Thank you, you too!'),
]

export function getStaticScenario(id: string) {
  return STATIC_SCENARIOS.find(s => s.id === id) ?? null
}

export function getStaticSteps(scenarioId: string) {
  return STATIC_STEPS.filter(s => s.scenario_id === scenarioId)
}

export function getStaticStep(stepId: string) {
  return STATIC_STEPS.find(s => s.id === stepId) ?? null
}

export function mergeScenarioCatalog(dbScenarios: Scenario[] | null | undefined) {
  const byId = new Map((dbScenarios ?? []).map(scenario => [scenario.id, scenario]))
  const merged = STATIC_SCENARIOS.map(scenario => ({
    ...(byId.get(scenario.id) ?? {}),
    ...scenario,
  }))
  const extras = (dbScenarios ?? []).filter(scenario => !STATIC_SCENARIOS.some(item => item.id === scenario.id))
  return [...merged, ...extras].sort((a, b) => a.order_index - b.order_index)
}

function stableDialogueStepId(scenarioId: string, stepOrder: number) {
  const prefix = scenarioId.slice(0, 8)
  return `${prefix}-1111-4111-a111-${String(stepOrder).padStart(12, '0')}`
}

export function resolveDialogueSteps(
  scenarioId: string,
  dbSteps: Array<Partial<DialogueStep> & Pick<DialogueStep, 'id' | 'scenario_id' | 'step_order' | 'npc_line'>> | null | undefined,
) {
  const staticSteps = getStaticSteps(scenarioId)
  if (!dbSteps?.length) return staticSteps
  if (!staticSteps.length) {
    return dbSteps.map(step => ({
      npc_line_variants: [],
      hint_template: null,
      expected_keywords: [],
      tts_text: step.npc_line,
      natural_expression: null,
      ...step,
    })) as DialogueStep[]
  }

  const dbByOrder = new Map(dbSteps.map(step => [step.step_order, step]))
  return staticSteps.map(staticStep => {
    const dbStep = dbByOrder.get(staticStep.step_order)
    return {
      ...staticStep,
      id: dbStep?.id ?? stableDialogueStepId(scenarioId, staticStep.step_order),
    }
  })
}
