export type Scenario = {
  id: string
  name: string
  location: string
  npc_name: string
  npc_personality: string
  thumbnail: string
  order_index: number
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

export const STATIC_STEPS: DialogueStep[] = [
  step(R, 1, 'Hi there! Welcome! Table for how many people?', '몇 명인지 말해요 👉 "Table for two, please." / "Just one, thank you."', ['table for', 'one', 'two', 'three', 'four', 'people', 'please', 'just'], ['Hi there! Just you today, or are you expecting someone?', 'Good evening! Do you have a reservation with us?'], 'A table for two, please.'),
  step(R, 2, 'Here is your menu. What would you like to drink?', '마실 것을 주문해요 👉 "Water, please." / "Can I have a Coke?"', ['water', 'please', 'can i have', 'coffee', 'juice', 'coke', 'tea', 'i would like', "i'd like"], ['What can I get started for you today?', 'Can I take your order, or do you need another minute?'], 'Can I have a glass of water, please?'),
  step(R, 3, 'Are you ready to order your food?', '음식을 주문해요 👉 "I\'ll have the pasta." / "Can I get a burger, please?"', ["i'll have", 'can i get', "i'd like", 'the', 'please', 'order', 'i want'], ['Any allergies or dietary needs I should know about?', 'Do you have any food allergies or restrictions?'], "I'll have the pasta, please."),
  step(R, 4, 'How is everything? Do you need anything?', '필요한 게 있으면 말해요 👉 "More water, please." / 괜찮으면 "Everything is great, thank you!"', ['more', 'please', 'thank you', 'fine', 'great', 'good', 'water', 'everything', 'okay'], ["How's everything tasting so far?", 'Is everything coming out alright for you?'], 'Everything is great, thank you. Could I get some more water?'),
  step(R, 5, 'I hope you enjoyed your meal! Can I get you anything else?', '계산서를 요청해요 👉 "Check, please." / "Can I have the bill?"', ['check', 'bill', 'please', 'can i have', "that's all", 'nothing else', 'just the check'], ["I'll bring that right over. Will you be paying together or separately?", 'Absolutely! Cash or card today?'], 'Could I have the check, please?'),
  step(R, 6, 'Would you like any dessert, or just the check?', '디저트 여부를 말해요 👉 "No dessert, just the check, please."', ['no', 'dessert', 'check', 'bill', 'please', 'just', 'nothing'], ['Any dessert tonight, or shall I bring the check?', 'Would you like to see the dessert menu?'], 'No dessert for me, just the check, please.'),
  step(R, 7, 'Will you be paying together, or separately?', '계산 방식을 말해요 👉 "Together, please." / "Separately, please."', ['together', 'separately', 'split', 'please', 'one', 'check'], ['One check, or split?', 'Together or separate checks today?'], 'Together, please. One check is fine.'),
  step(R, 8, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please."', ['card', 'cash', 'please', 'pay', 'credit'], ['How would you like to pay?', 'Will that be cash or card?'], "I'll pay by card, please."),
  step(R, 9, 'Would you like the receipt?', '영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'no', 'thanks'], ['Do you need a receipt for that?', 'Receipt today?'], 'Yes, please. A receipt would be great.'),
  step(R, 10, 'Would you like a box for any leftovers?', '남은 음식을 포장할지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'box', 'leftover', 'no', 'thank'], ['Any leftovers to pack?', 'Should I box that up?'], 'Yes, please. Could I get a box?'),
  step(R, 11, 'Do you need directions or a taxi after dinner?', '필요한 도움을 말해요 👉 "A taxi, please." / "No, thank you."', ['taxi', 'please', 'directions', 'no', 'thank', 'hotel'], ['Can I call a cab for you?', 'Do you need help getting back?'], 'Yes, please. Could you call a taxi?'),
  step(R, 12, "Here's your receipt. Have a wonderful evening!", '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too', 'great', 'wonderful'], ['Thanks for coming in. Have a good night!', 'Enjoy the rest of your evening!'], 'Thank you so much. You too!'),

  step(A, 1, "Good morning! How can I help you today?", '체크인하러 왔다고 말해요 👉 "I\'d like to check in, please."', ['check in', 'please', 'flight', "i'd like", 'i want', 'check'], ['Good morning! Passport and booking reference, please.', 'Hi, could I see your ID and reservation details?'], "I'd like to check in for my flight, please."),
  step(A, 2, 'Sure! Can I see your passport, please?', '여권을 건네며 말해요 👉 "Here you go." / "Here it is."', ['here', 'you go', 'here it is', 'sure', 'yes', 'of course'], [], 'Here is my passport.'),
  step(A, 3, 'Do you have any bags to check?', '짐 개수를 말해요 👉 "One bag, please." / 짐 없으면 "No bags, just carry-on."', ['one', 'two', 'bag', 'bags', 'carry-on', 'no bags', 'just', 'please'], ['How many bags will you be checking today?', 'Are you checking any luggage?'], "I'd like to check one bag, please."),
  step(A, 4, 'Window or aisle seat — which do you prefer?', '좌석을 선택해요 👉 "Window seat, please." / "Aisle, please." / "Either is fine."', ['window', 'aisle', 'please', 'seat', 'either', 'fine', 'no preference'], ['Do you have a seat preference — window or aisle?', "Any preference on where you'd like to sit?"], 'Could I get a window seat, please?'),
  step(A, 5, 'All set! Here is your boarding pass. Have a great flight!', '감사 인사를 해요 👉 "Thank you so much!" / 게이트 물어보기 "Which gate is it?"', ['thank you', 'thanks', 'gate', 'which', 'when', 'boarding', 'great', 'appreciate'], ["Here's your boarding pass! Gate B12, boarding at 9:40 AM.", "You're all set! Boarding pass printed — Gate B12. Safe travels!"], 'Thank you so much. Which gate is it?'),
  step(A, 6, 'Your gate is B12, and boarding starts at 9:40.', '게이트 위치를 물어봐요 👉 "How do I get to gate B12?"', ['gate', 'where', 'how', 'b12', 'boarding', 'find'], ['Boarding is at gate B12. Do you know the way?', 'Gate B12 is down the hall to the left.'], 'Thank you. How do I get to gate B12?'),
  step(A, 7, 'Your seat is 14A. Is that okay?', '좌석을 확인해요 👉 "Yes, that is fine."', ['yes', 'fine', 'okay', 'seat', 'good', 'perfect'], ['14A, window. Does that work?', 'I have you in 14A.'], 'Yes, 14A is perfect. Thank you.'),
  step(A, 8, 'Boarding starts at 9:40. Please be at the gate 20 minutes early.', '이해했다고 말해요 👉 "Okay, I will be there early."', ['okay', 'early', 'gate', 'understand', 'will', 'thanks'], ['Please arrive at the gate before boarding.', 'Boarding is at 9:40.'], 'Okay, I will be at the gate early.'),
  step(A, 9, 'Do you have any questions before you go?', '질문을 하거나 없다고 말해요 👉 "No, that is all. Thank you."', ['no', 'thank', 'question', 'where', 'gate', 'all'], ['Anything else I can help with?', 'Are you all set?'], "No, that's all. Thank you for your help."),
  step(A, 10, 'Baggage claim will be on the arrival screens.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'baggage', 'claim', 'understand'], ['Watch the screens for your carousel.', 'Baggage claim is downstairs after arrival.'], 'Okay, thank you. I will check the screens.'),
  step(A, 11, 'Please keep your passport with you until boarding.', '알겠다고 말해요 👉 "Okay, I will keep it with me."', ['okay', 'will', 'passport', 'keep', 'thank'], ['Keep your passport handy.', 'You will need your passport at the gate.'], 'Okay, I will keep my passport with me.'),
  step(A, 12, 'Have a good flight!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too', 'great'], ['Enjoy your flight!', 'Safe travels!'], 'Thank you, have a good day!'),

  step(H, 1, 'Good afternoon! Welcome! Do you have a reservation?', '예약이 있다고 말해요 👉 "Yes, I have a reservation." / 이름 말하기 "Under [이름]."', ['yes', 'reservation', 'have', 'name', 'under', 'booked'], ['Welcome to The Grand Manhattan! Do you have a reservation with us today?', "Good afternoon! Checking in today? I'd be happy to help."], 'Yes, I have a reservation under Kim.'),
  step(H, 2, 'What name is the reservation under?', '이름을 말해요 👉 "My name is ___." / 짧게 "It\'s ___."', ['my name is', 'name', "it's", 'under', 'reservation'], ['Perfect, I have your booking right here. Could I take a credit card to hold on file?', 'Great news — your reservation is confirmed! May I swipe a card for incidentals?'], 'The reservation is under Kim.'),
  step(H, 3, 'Here is your key card. Your room is on the 3rd floor. The elevator is over there.', '감사하거나 질문해요 👉 "Thank you!" / 와이파이 "What is the wifi password?"', ['thank you', 'thanks', 'where', 'elevator', 'wifi', 'breakfast', 'great', 'wonderful'], ["You're in a Deluxe King on the 15th floor — gorgeous city views from up there!", "I've assigned you a King room on 15 with a lovely view of the skyline."], 'Thank you. What is the wifi password?'),
  step(H, 4, 'Is there anything else I can help you with?', '필요한 것을 물어봐요 👉 "What time is breakfast?" / "What is the wifi password?"', ['wifi', 'password', 'breakfast', 'time', 'checkout', 'pool', 'gym', 'what', 'when'], ['Breakfast runs 6:30 to 10:30, and our fitness center is open around the clock. Anything else I can arrange?', "The gym never closes and breakfast starts at 6:30 AM. Is there anything else you'd like to know?"], 'What time is breakfast tomorrow?'),
  step(H, 5, 'Breakfast is from 7 to 10 AM. Enjoy your stay!', '마무리 인사를 해요 👉 "Thank you so much!" / "Have a great day!"', ['thank you', 'thanks', 'great', 'wonderful', 'appreciate', 'good', 'bye'], ["Checkout is at 11 AM — just let us know if you'd like to extend. Enjoy your stay!", 'Standard checkout is 11 AM; late checkout is available upon request. We hope you love your stay!'], 'Thank you so much. Have a great day!'),
  step(H, 6, 'The wifi password is printed on your key card sleeve.', '이해했다고 말해요 👉 "Great, thank you."', ['thank', 'thanks', 'great', 'okay', 'got it', 'password'], ['You will find the wifi details on the sleeve.', 'The password is on the card holder.'], 'Perfect, thank you for letting me know.'),
  step(H, 7, 'Checkout is at 11 AM. Would you like a wake-up call?', '모닝콜 여부를 말해요 👉 "Yes, at 7 AM, please." / "No, thank you."', ['yes', 'no', 'please', 'wake', 'call', 'morning', 'thank'], ['Shall I arrange a wake-up call?', 'Would you like us to call your room in the morning?'], 'Yes, please. A wake-up call at 7 AM.'),
  step(H, 8, 'The elevator is to your right. Do you need help with your bags?', '짐 도움을 말해요 👉 "No, thank you. I can manage."', ['no', 'thank', 'help', 'bags', 'okay', 'manage'], ['Would you like a bellhop?', 'Can I help with your luggage?'], "No, thank you. I can manage my bags."),
  step(H, 9, 'If you need anything, just dial zero from your room.', '이해했다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'thanks', 'got it', 'zero'], ['Front desk is available anytime.', 'Just call the front desk if you need us.'], 'Okay, thank you. I will call if I need anything.'),
  step(H, 10, 'Breakfast is served on the second floor.', '위치를 확인해요 👉 "Thank you. Where is the elevator?"', ['thank', 'where', 'elevator', 'breakfast', 'floor'], ['Breakfast is upstairs on the second floor.', 'The breakfast room is on level two.'], 'Thank you. How do I get to the second floor?'),
  step(H, 11, 'Would you like a late checkout tomorrow?', '늦은 체크아웃 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'late', 'checkout', 'no', 'thank'], ['Late checkout is available until 1 PM.', 'Would you like to leave later tomorrow?'], 'Yes, please. A late checkout would help.'),
  step(H, 12, 'Enjoy your stay with us!', '작별 인사를 해요 👉 "Thank you, I will!"', ['thank you', 'thanks', 'will', 'great'], ['Have a wonderful stay!', 'Please let us know if you need anything.'], "Thank you. I'm sure I will."),

  step(C, 1, 'Hi there! Welcome in! What can I get started for you today?', '음료를 주문해요 👉 "Can I have a latte, please?" / "I\'d like a coffee."', ['can i have', "i'd like", 'i want', 'latte', 'coffee', 'americano', 'cappuccino', 'tea', 'please'], ['Hey! What can I get started for you?', 'Welcome in! What are you feeling today?'], 'Can I have a latte, please?'),
  step(C, 2, 'Great choice! What size? Small, medium, or large?', '사이즈를 말해요 👉 "Medium, please." / "Large, please."', ['small', 'medium', 'large', 'please', 'size'], ['What size were you thinking?', 'Did you want that in a small, medium, or large?'], 'Medium, please.'),
  step(C, 3, 'And would you like that hot or iced?', '온도를 선택해요 👉 "Iced, please." / "Hot, please."', ['hot', 'iced', 'cold', 'please', 'warm'], ['For here or to go?', 'Will you be staying or taking it with you?'], 'Iced, please.'),
  step(C, 4, 'Perfect! Can I get a name for the order?', '이름을 알려줘요 👉 "It\'s Chris." / "My name is Chris."', ["it's", 'my name is', 'name', "i'm", 'the name is'], ['Can I grab a name for the cup?', 'What name should I put on the order?'], "It's Chris."),
  step(C, 5, "That'll be $6.50. Cash or card today?", '결제 방법을 말해요 👉 "Card, please." / "I\'ll pay by card."', ['card', 'cash', 'please', 'pay', 'credit', 'debit', 'by card'], ['That comes to $6.50 — cash or card?', 'Your total is $6.50. How would you like to pay?'], "I'll pay by card, please."),
  step(C, 6, "Here's your drink. Enjoy!", '감사 인사를 해요 👉 "Thank you!"', ['thank you', 'thanks', 'great'], ['Here you go. Enjoy your drink!', 'Your latte is ready.'], 'Thank you so much!'),
  step(C, 7, 'Would you like a receipt with that?', '영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'no', 'thanks'], ['Receipt?', 'Do you want the receipt in the bag?'], 'Yes, please. Could I have the receipt?'),
  step(C, 8, 'Your drink will be ready in about three minutes.', '기다린다고 말해요 👉 "Okay, thank you. I will wait."', ['okay', 'thank', 'wait', 'fine', 'sure'], ['It will be just a few minutes.', 'We will call your name shortly.'], 'Okay, thank you. I will wait here.'),
  step(C, 9, 'Chris? Your iced latte is ready.', '음료를 받으며 말해요 👉 "Thank you!"', ['thank you', 'thanks', 'great'], ['Here you go!', 'Order for Chris!'], 'Thank you so much!'),
  step(C, 10, 'Would you like a pastry with your drink?', '디저트 여부를 말해요 👉 "Yes, a croissant, please." / "No, thank you."', ['yes', 'please', 'croissant', 'pastry', 'no', 'thank'], ['Any pastry today?', 'We have croissants and muffins.'], 'Yes, a croissant, please.'),
  step(C, 11, 'The restroom is in the back, and the wifi password is on the board.', '알겠다고 말해요 👉 "Okay, thank you."', ['okay', 'thank', 'wifi', 'restroom', 'thanks'], ['Wifi details are on the board.', 'Restrooms are just past the counter.'], 'Okay, thank you. That helps.'),
  step(C, 12, 'Have a nice day!', '작별 인사를 해요 👉 "You too!"', ['you too', 'thank you', 'thanks', 'bye'], ['See you next time!', 'Have a good one!'], 'Thanks, you too. Have a good one!'),

  step(T, 1, 'Hey! Where you headed?', '목적지를 말해요 👉 "To Times Square, please." / "Can you take me to JFK Airport?"', ['to', 'please', 'take me', 'airport', 'times square', 'downtown', 'hotel', 'station', 'can you'], ['Where to?', 'Hey! Where we headed?'], 'Can you take me to Times Square, please?'),
  step(T, 2, "Got it! Traffic's a little heavy right now. Do you need to be there by a certain time?", '도착 시간을 말해요 👉 "I need to be there by 3." / "I have a flight at 5."', ['by', 'need', 'flight', 'time', "o'clock", 'pm', 'am', 'at', 'before', 'hurry', 'asap', 'no rush'], [], 'I need to be there by 3, please.'),
  step(T, 3, "I can take the highway — it's a bit faster. That okay with you?", '동의하면 👉 "Sure, that works." / "Yes, please take the fastest route."', ['sure', 'okay', 'fine', 'yes', 'that works', 'go ahead', 'of course', 'no problem', 'fastest', 'highway'], ['Any particular route you prefer, or should I just take the highway?', 'You want me to go the quick way, or you not in a rush?'], 'Yes, please take the fastest route.'),
  step(T, 4, "Here we are! That's $22.50.", '요금을 내요 👉 "Here\'s $25. Keep the change." / "Can I pay by card?"', ['here', 'keep', 'change', 'card', 'cash', 'pay', 'thank you', 'thanks'], ["Here you go! That'll be $22.50.", "We made it! The fare's $22.50."], "Here's twenty-five. Keep the change."),
  step(T, 5, 'Thank you! Do you need a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'no', 'thank you', 'thanks', 'receipt', 'need', 'want'], ['Want a receipt for that?', 'Can I print you a receipt?'], 'Yes, a receipt please.'),
  step(T, 6, 'Do you want me to drop you at the main entrance?', '내리는 곳을 말해요 👉 "Yes, the main entrance, please."', ['yes', 'please', 'entrance', 'here', 'corner', 'front'], ['Main entrance okay?', 'Should I stop right here?'], 'Yes, the main entrance is fine, please.'),
  step(T, 7, 'Do you have a preferred drop-off spot?', '내리는 곳을 말해요 👉 "Near the corner, please."', ['corner', 'please', 'here', 'front', 'near', 'entrance'], ['Where should I stop?', 'Any particular spot?'], 'Near the corner is fine, please.'),
  step(T, 8, 'The card machine is ready when you are.', '카드로 낸다고 말해요 👉 "I will pay by card."', ['card', 'pay', 'please', 'tap'], ['You can tap your card here.', 'Card is fine.'], "I'll pay by card, please."),
  step(T, 9, 'Would you like me to wait while you get your bags?', '기다림 여부를 말해요 👉 "No, thank you. This is fine."', ['no', 'thank', 'fine', 'wait', 'okay'], ['Should I wait?', 'Do you need a minute?'], "No, thank you. This is fine."),
  step(T, 10, 'Would you like help with your bags?', '짐 도움 여부를 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'bags', 'help', 'no', 'thank'], ['Want a hand with the trunk?', 'I can help with your luggage.'], 'Yes, please. The trunk is fine.'),
  step(T, 11, 'Your card payment went through.', '확인했다고 말해요 👉 "Great, thank you."', ['great', 'thank', 'okay', 'card', 'thanks'], ['Payment is complete.', 'The card charge went through.'], 'Great, thank you for confirming.'),
  step(T, 12, 'Have a good one!', '작별 인사를 해요 👉 "Thanks, you too!"', ['thanks', 'thank you', 'you too'], ['Take care!', 'Have a good day!'], 'Thank you, have a good day!'),

  step(S, 1, 'Hi! Welcome! Can I help you find something today?', '찾는 것을 말해요 👉 "I\'m looking for a jacket." / "Do you have any sneakers?"', ['looking for', 'need', 'want', 'do you have', 'jacket', 'shirt', 'pants', 'shoes', 'sneakers', 'dress', "i'm looking"], ['Hey, welcome in! Looking for anything in particular today?', 'Hi there! Let me know if you need help finding anything!'], "I'm looking for a jacket, please."),
  step(S, 2, 'Of course! What size are you?', '사이즈를 말해요 👉 "I\'m a medium." / "I wear a size 10."', ['small', 'medium', 'large', 'xl', 'size', "i'm a", 'i wear', 'i take', 'about'], ['Do you know your size, or would you like help figuring it out?', 'What size do you usually go for?'], "I'm a medium."),
  step(S, 3, 'We have this in black, white, and navy. Any preference?', '색상을 골라요 👉 "I\'ll take the black one." / "Do you have it in blue?"', ['black', 'white', 'navy', 'blue', 'red', 'color', 'one', 'that one', "i'll take", 'prefer', 'like'], ["We've got it in black, white, and navy — do any of those work for you?", 'It comes in three colors: black, white, and navy. Got a preference?'], "I'll take the black one, please."),
  step(S, 4, 'Nice choice! Would you like to try it on? The fitting rooms are in the back.', '피팅룸을 이용해요 👉 "Yes, please." / "Sure, I\'d like to try it on."', ['yes', 'please', 'sure', 'try', 'fitting room', 'on', "i'd like", 'that would be', 'great'], ['Great pick! Feel free to use one of the fitting rooms in the back.', 'Want to try that on? Fitting rooms are just around the corner.'], "Yes, I'd like to try it on."),
  step(S, 5, 'How was the fit? Are you going to take it?', '구매 의사를 말해요 👉 "I\'ll take it! How much is it?" / "It fits great. I\'ll buy it."', ['take it', 'buy', "i'll", 'how much', 'price', 'fits', 'great', 'perfect', 'yes', 'purchase'], ["How'd it fit? Are you going to grab it?", 'Did it work out? Ready to take it home?'], "It fits great. I'll take it."),
  step(S, 6, 'That will be $48. Cash or card?', '결제 방법을 말해요 👉 "Card, please."', ['card', 'cash', 'please', 'pay'], ['How would you like to pay?', 'Cash or card today?'], "I'll pay by card, please."),
  step(S, 7, 'Would you like a gift receipt?', '선물 영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'gift', 'no'], ['Gift receipt?', 'Do you need this wrapped?'], 'Yes, please. A gift receipt would help.'),
  step(S, 8, 'Would you like a bag for this?', '봉투가 필요한지 말해요 👉 "Yes, please."', ['yes', 'please', 'bag', 'no', 'thanks'], ['Bag?', 'Do you need a shopping bag?'], 'Yes, please. Could I have a bag?'),
  step(S, 9, 'You can return this within 14 days with the receipt.', '이해했다고 말해요 👉 "Okay, thank you. I will keep the receipt."', ['okay', 'thank', 'receipt', 'understand', 'keep'], ['Please keep the receipt for returns.', 'Returns are accepted within two weeks.'], 'Okay, thank you. I will keep the receipt.'),
  step(S, 10, 'If the size is wrong, you can exchange it within 14 days.', '알겠다고 말해요 👉 "Okay, thank you. I will keep the receipt."', ['okay', 'thank', 'exchange', 'receipt', 'size'], ['Exchanges are accepted with the receipt.', 'Bring it back within two weeks for a different size.'], 'Okay, thank you. I will keep the receipt for an exchange.'),
  step(S, 11, 'Would you like me to hold a different size at the counter?', '다른 사이즈가 필요한지 말해요 👉 "No, thank you. This size is fine."', ['no', 'thank', 'size', 'fine', 'yes', 'please'], ['I can hold another size if you want.', 'Should I keep a different size for you?'], 'No, thank you. This size is fine.'),
  step(S, 12, "Here's your bag. Have a nice day!", '작별 인사를 해요 👉 "Thank you!"', ['thank you', 'thanks', 'you too'], ['Enjoy it!', 'Have a good day!'], 'Thank you, have a good day!'),

  step(P, 1, 'Hello! How can I help you today?', '증상을 설명해요 👉 "I have a headache." / "I need something for a cold."', ['headache', 'cold', 'fever', 'cough', 'pain', 'stomachache', 'sore throat', 'i have', 'i need', 'something for'], ['Hi there! What can I help you with today?', 'Good afternoon! What brings you in today?'], 'I have a headache. Do you have something for that?'),
  step(P, 2, 'I see. How long have you had these symptoms?', '기간을 말해요 👉 "Since this morning." / "For about two days."', ['since', 'morning', 'yesterday', 'days', 'hours', 'today', 'a few', 'for about', 'started'], ['How long have those symptoms been going on?', 'When did this start for you?'], "I've had it since this morning."),
  step(P, 3, 'Are you currently taking any other medications?', '복용 중인 약 여부를 말해요 👉 "No, I\'m not taking anything." / "Just vitamins."', ['no', 'not', 'nothing', 'none', 'just', 'vitamins', 'only', 'taking', 'medication', 'anything'], ['Are you taking any other medications at the moment?', "Is there anything else you're currently on — prescriptions, supplements?"], "No, I'm not taking anything else."),
  step(P, 4, 'I recommend this ibuprofen. Take one tablet every 8 hours with food. Does that work for you?', '이해했다고 말해요 👉 "Yes, that works." / "Okay, thank you. How much is it?"', ['yes', 'okay', 'sure', 'thank you', 'how much', 'price', 'cost', 'that works', 'understand', 'fine'], ["I'd suggest this ibuprofen — one tablet every 8 hours with food. Does that sound okay?", 'This ibuprofen should do the trick. One tablet every 8 hours with a meal. All good?'], 'Yes, that works. Thank you.'),
  step(P, 5, "It's $9.99. Is there anything else I can help you with today?", '마무리해요 👉 "No, that\'s all. Thank you!" / "That\'s everything, thanks."', ['no', "that's all", 'everything', 'thanks', 'thank you', 'nothing else', "that's it", 'all good'], ["That's $9.99. Is there anything else I can do for you?", 'Your total comes to $9.99. Anything else you need today?'], "No, that's all. Thank you!"),
  step(P, 6, 'Do you have any questions about how to take this?', '이해했다고 말해요 👉 "No, I understand. Thank you."', ['no', 'understand', 'thank', 'okay', 'clear'], ['Any questions about the dosage?', 'Does that all make sense?'], 'No, I understand. Thank you for explaining.'),
  step(P, 7, 'Do not take more than the recommended dose. Is that clear?', '이해했다고 말해요 👉 "Yes, that is clear."', ['yes', 'clear', 'understand', 'okay', 'dose'], ['Please follow the dose on the label.', 'Is the dosage clear?'], 'Yes, that is clear. Thank you.'),
  step(P, 8, 'Would you like a bag for the medicine?', '봉투가 필요한지 말해요 👉 "Yes, please."', ['yes', 'please', 'bag', 'no'], ['Bag?', 'Do you need a small bag?'], 'Yes, please. A small bag is fine.'),
  step(P, 9, 'If the headache gets worse, please see a doctor.', '알겠다고 말해요 👉 "Okay, I will. Thank you."', ['okay', 'will', 'thank', 'doctor', 'understand'], ['Please get help if it gets worse.', 'See a doctor if the pain continues.'], 'Okay, I will. Thank you for the advice.'),
  step(P, 10, 'Are you allergic to any medicine?', '알레르기 여부를 말해요 👉 "No, I am not allergic."', ['no', 'not', 'allergic', 'allergy', 'yes'], ['Any medicine allergies?', 'Are you allergic to ibuprofen or aspirin?'], "No, I'm not allergic to any medicine."),
  step(P, 11, 'Take this after meals, in the morning and at night.', '이해했다고 말해요 👉 "Okay, after meals. Thank you."', ['okay', 'after', 'meals', 'morning', 'night', 'thank'], ['Morning and night, after food.', 'Take it twice a day after eating.'], 'Okay, I will take it after meals. Thank you.'),
  step(P, 12, 'Feel better soon!', '작별 인사를 해요 👉 "Thank you, I will."', ['thank you', 'thanks', 'will'], ['Take care!', 'I hope you feel better soon.'], 'Thank you, I will.'),

  step(K, 1, 'Hi! Are you here to pick up an order?', '픽업하러 왔다고 말해요 👉 "Yes, I am here to pick up an order."', ['yes', 'pick up', 'order', 'here', 'pickup'], ['Pickup?', 'Are you collecting a takeout order?'], "Yes, I'm here to pick up an order."),
  step(K, 2, 'What name is the order under?', '이름을 말해요 👉 "It is under Kim."', ['under', 'kim', 'name', "it's", 'order'], ['Name for the order?', 'Whose order is it?'], 'The order is under Kim.'),
  step(K, 3, 'Let me check. Did you order pasta or a burger?', '주문한 음식을 말해요 👉 "I ordered the pasta."', ['pasta', 'burger', 'ordered', 'order'], ['Pasta or burger?', 'What did you order?'], 'I ordered the pasta, please.'),
  step(K, 4, 'Would you like any sauce or extra napkins?', '필요한 것을 말해요 👉 "Yes, extra napkins, please."', ['yes', 'please', 'sauce', 'napkins', 'no'], ['Sauce or napkins?', 'Anything else with that?'], 'Yes, extra napkins, please.'),
  step(K, 5, 'That will be $16.40. Cash or card?', '결제 방법을 말해요 👉 "Card, please."', ['card', 'cash', 'please', 'pay'], ['How would you like to pay?', 'Cash or card?'], "I'll pay by card, please."),
  step(K, 6, 'Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'no'], ['Receipt?', 'Do you need a receipt?'], 'Yes, please. Could I have the receipt?'),
  step(K, 7, 'Please check the bag before you leave.', '확인했다고 말해요 👉 "Okay, thank you. It looks good."', ['okay', 'thank', 'good', 'check', 'looks'], ['Make sure everything is in the bag.', 'Is the order complete?'], 'Okay, thank you. Everything looks good.'),
  step(K, 8, 'Do you need utensils or extra napkins?', '필요한 것을 말해요 👉 "Yes, utensils, please."', ['yes', 'please', 'utensils', 'napkins', 'no'], ['Forks or napkins?', 'Anything else for the meal?'], 'Yes, utensils, please.'),
  step(K, 9, 'Please come back to this counter if anything is missing.', '알겠다고 말해요 👉 "Okay, thank you. I will check."', ['okay', 'thank', 'check', 'missing', 'will'], ['Come back if something is missing.', 'Let me know if the order is incomplete.'], 'Okay, thank you. I will check the bag.'),
  step(K, 10, 'Enjoy your meal! Have a nice day!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Enjoy!', 'Have a good one!'], 'Thank you so much. You too!'),

  step(I, 1, 'Good afternoon. Passport, please.', '여권을 건네며 말해요 👉 "Here is my passport."', ['here', 'passport', 'please'], ['May I see your passport?', 'Passport, please.'], 'Here is my passport.'),
  step(I, 2, 'What is the purpose of your visit?', '방문 목적을 말해요 👉 "I am here for tourism."', ['tourism', 'travel', 'visit', 'vacation', 'business', 'here'], ['Business or tourism?', 'Why are you visiting?'], "I'm here for tourism."),
  step(I, 3, 'How long will you stay?', '체류 기간을 말해요 👉 "For one week."', ['week', 'days', 'stay', 'for', 'one', 'two'], ['How many days?', 'Length of stay?'], "I'll stay for one week."),
  step(I, 4, 'Where will you be staying?', '숙소를 말해요 👉 "At a hotel in Manhattan."', ['hotel', 'manhattan', 'stay', 'at', 'address'], ['Where are you staying?', 'Hotel or with friends?'], "I'll be staying at a hotel in Manhattan."),
  step(I, 5, 'Do you have anything to declare?', '신고할 물건이 없다고 말해요 👉 "No, nothing to declare."', ['no', 'nothing', 'declare', 'none'], ['Anything to declare?', 'Are you bringing in any food or goods?'], 'No, I have nothing to declare.'),
  step(I, 6, 'Please look at the camera.', '알겠다고 말해요 👉 "Okay."', ['okay', 'sure', 'yes', 'camera'], ['Look this way, please.', 'Face the camera.'], 'Okay, sure.'),
  step(I, 7, 'Here is your passport. Welcome.', '감사 인사를 해요 👉 "Thank you."', ['thank you', 'thanks'], ['Welcome.', 'You are all set.'], 'Thank you very much.'),
  step(I, 8, 'Do you have a return ticket?', '왕복표를 보여 주며 말해요 👉 "Yes, here is my return ticket."', ['yes', 'return', 'ticket', 'here', 'flight'], ['May I see your return flight?', 'Do you have a ticket home?'], 'Yes, here is my return ticket.'),
  step(I, 9, 'Please keep this arrival form with your passport.', '알겠다고 말해요 👉 "Okay, I will keep it."', ['okay', 'will', 'keep', 'form', 'passport'], ['Hold on to this form.', 'Keep the arrival form with you.'], 'Okay, I will keep the form with my passport.'),
  step(I, 10, 'Baggage claim is downstairs. Enjoy your trip!', '작별 인사를 해요 👉 "Thank you, I will."', ['thank you', 'thanks', 'will'], ['Have a good trip!', 'Enjoy your stay!'], 'Thank you, I will.'),

  step(G, 1, 'Good morning. Boarding pass, please.', '탑승권을 건네며 말해요 👉 "Here is my boarding pass."', ['here', 'boarding', 'pass', 'please'], ['May I see your boarding pass?', 'Boarding pass, please.'], 'Here is my boarding pass.'),
  step(G, 2, 'You are in seat 14A. Is that correct?', '좌석을 확인해요 👉 "Yes, 14A is correct."', ['yes', '14a', 'correct', 'seat', 'right'], ['Seat 14A, right?', 'Does 14A look right?'], 'Yes, 14A is correct. Thank you.'),
  step(G, 3, 'You are in boarding group 3.', '알겠다고 말해요 👉 "Okay, group 3. Thank you."', ['okay', 'group', 'thank', 'three', '3'], ['Group 3 will board soon.', 'Please wait for group 3.'], 'Okay, I am in group 3. Thank you.'),
  step(G, 4, 'Is that bag small enough for the overhead bin?', '기내 가방이라고 말해요 👉 "Yes, it is a carry-on."', ['yes', 'carry-on', 'bag', 'small', 'overhead'], ['Will that bag fit overhead?', 'Is this your carry-on?'], 'Yes, this is my carry-on bag.'),
  step(G, 5, 'This is the correct gate. Please stay nearby.', '알겠다고 말해요 👉 "Okay, I will stay near the gate."', ['okay', 'stay', 'gate', 'near', 'thank'], ['Please remain near this gate.', 'Do not leave the gate area.'], 'Okay, I will stay near the gate.'),
  step(G, 6, 'Boarding will start in about fifteen minutes.', '알겠다고 말해요 👉 "Okay, thank you. I will wait."', ['okay', 'thank', 'wait', 'fifteen', 'boarding'], ['We will board shortly.', 'Boarding begins in fifteen minutes.'], 'Okay, thank you. I will wait here.'),
  step(G, 7, 'Please have your passport ready when you board.', '알겠다고 말해요 👉 "Okay, my passport is ready."', ['okay', 'passport', 'ready', 'will'], ['Passport out, please.', 'Have your passport ready.'], 'Okay, my passport is ready.'),
  step(G, 8, 'Enjoy your flight!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['Have a good flight!', 'Safe travels!'], 'Thank you, have a good day!'),

  step(O, 1, 'Good morning. Are you checking out today?', '체크아웃한다고 말해요 👉 "Yes, I am checking out."', ['yes', 'checking out', 'checkout', 'today'], ['Checking out?', 'Are you leaving today?'], "Yes, I'm checking out today."),
  step(O, 2, 'What is your room number?', '방 번호를 말해요 👉 "Room 1204, please."', ['room', '1204', 'number'], ['Room number, please.', 'Which room were you in?'], 'My room number is 1204.'),
  step(O, 3, 'Did you use anything from the minibar?', '미니바 이용 여부를 말해요 👉 "No, I did not use the minibar."', ['no', 'minibar', 'nothing', 'did not', 'yes'], ['Any minibar charges?', 'Did you take anything from the minibar?'], 'No, I did not use the minibar.'),
  step(O, 4, 'Would you like a printed receipt?', '영수증이 필요한지 말해요 👉 "Yes, please."', ['yes', 'please', 'receipt', 'printed'], ['Receipt?', 'Do you need a copy of the bill?'], 'Yes, please. Could I have a printed receipt?'),
  step(O, 5, 'Can we help with your luggage?', '짐 도움 여부를 말해요 👉 "No, thank you. I can manage."', ['no', 'thank', 'luggage', 'manage', 'help'], ['Shall I call a bellhop?', 'Do you need help with your bags?'], 'No, thank you. I can manage my luggage.'),
  step(O, 6, 'How was your stay with us?', '숙박 소감을 말해요 👉 "It was great, thank you."', ['great', 'good', 'wonderful', 'thank', 'stay'], ['Did you enjoy your stay?', 'Was everything comfortable?'], 'It was great, thank you.'),
  step(O, 7, 'Would you like us to call a taxi?', '택시가 필요한지 말해요 👉 "Yes, please." / "No, thank you."', ['yes', 'please', 'taxi', 'no', 'thank'], ['Taxi to the airport?', 'Shall I arrange a cab?'], 'Yes, please. Could you call a taxi?'),
  step(O, 8, 'Thank you for staying with us. Safe travels!', '작별 인사를 해요 👉 "Thank you, you too!"', ['thank you', 'thanks', 'you too'], ['We hope to see you again.', 'Have a safe trip home!'], 'Thank you so much. You too!'),

  step(L, 1, 'Hi. Which flight were you on?', '항공편을 말해요 👉 "I was on flight SL204."', ['flight', 'sl204', 'was', 'on'], ['What flight did you arrive on?', 'Flight number, please.'], 'I was on flight SL204.'),
  step(L, 2, 'Can you describe your bag?', '가방을 설명해요 👉 "It is a large blue suitcase."', ['blue', 'suitcase', 'large', 'bag', 'black'], ['What does the bag look like?', 'Color and size, please.'], 'It is a large blue suitcase.'),
  step(L, 3, 'Do you have your baggage claim tag?', '태그를 보여 주며 말해요 👉 "Yes, here is my claim tag."', ['yes', 'here', 'tag', 'claim'], ['May I see the claim tag?', 'Do you still have the tag?'], 'Yes, here is my claim tag.'),
  step(L, 4, 'Your carousel is number 4.', '알겠다고 말해요 👉 "Okay, carousel 4. Thank you."', ['okay', 'carousel', '4', 'thank', 'four'], ['Bags for your flight are on carousel 4.', 'Please go to carousel 4.'], 'Okay, I will go to carousel 4. Thank you.'),
  step(L, 5, 'Has your bag arrived yet?', '가방을 찾았는지 말해요 👉 "No, not yet." / "Yes, I found it."', ['no', 'not yet', 'yes', 'found', 'bag'], ['Any luck finding it?', 'Is your suitcase here?'], 'No, not yet. I am still waiting.'),
  step(L, 6, 'If it is missing, we can file a report.', '신고가 필요한지 말해요 👉 "Yes, please. I want to file a report."', ['yes', 'please', 'report', 'missing', 'file'], ['Would you like to report a missing bag?', 'We can start a missing-bag report.'], 'Yes, please. I want to file a report.'),
  step(L, 7, 'Please write your hotel address on this form.', '주소를 적겠다고 말해요 👉 "Okay, I will write my hotel address."', ['okay', 'will', 'hotel', 'address', 'write'], ['Hotel address, please.', 'Where should we deliver the bag?'], 'Okay, I will write my hotel address.'),
  step(L, 8, 'We will call you when the bag arrives.', '감사 인사를 해요 👉 "Thank you for your help."', ['thank you', 'thanks', 'help', 'call'], ['We will contact you soon.', 'Please keep your phone on.'], 'Thank you for your help.'),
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
