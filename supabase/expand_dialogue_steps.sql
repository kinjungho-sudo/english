-- Sync expanded Travel Quest dialogue with lib/scenarios/data.ts
-- Safe to re-run. Existing step rows keep their ids; missing steps get stable ids.

ALTER TABLE dialogue_steps ADD COLUMN IF NOT EXISTS npc_line_variants JSONB DEFAULT '[]';

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('11111111-1111-1111-1111-111111111111', 'Restaurant', 'A bustling restaurant in New York City', 'SARAH', 'Friendly and energetic waitress', '🍽️', 1)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('22222222-2222-2222-2222-222222222222', 'Airport Check-in', 'JFK International Airport check-in counter', 'MIKE', 'Professional and efficient airline staff', '✈️', 2)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('33333333-3333-3333-3333-333333333333', 'Hotel Check-in', 'Manhattan luxury hotel front desk', 'EMMA', 'Elegant and attentive hotel concierge', '🏨', 3)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('44444444-4444-4444-4444-444444444444', 'Café Order', 'A cozy café in Seattle', 'LUCY', 'Cheerful barista who loves helping customers', '☕', 4)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('55555555-5555-5555-5555-555555555555', 'Taxi Ride', 'New York City street', 'JAMES', 'Friendly and chatty taxi driver', '🚕', 5)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('66666666-6666-6666-6666-666666666666', 'Shopping', 'A department store in New York', 'KATE', 'Helpful and upbeat store clerk', '🛍️', 6)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('77777777-7777-7777-7777-777777777777', 'Pharmacy', 'A pharmacy in San Francisco', 'CHEN', 'Knowledgeable and caring pharmacist', '💊', 7)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('88888888-8888-8888-8888-888888888888', 'Takeout Pickup', 'A restaurant pickup counter in New York City', 'SARAH', 'Friendly and energetic waitress', '🥡', 8)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

INSERT INTO scenarios (id, name, location, npc_name, npc_personality, thumbnail, order_index)
VALUES ('99999999-9999-9999-9999-999999999999', 'Immigration', 'Airport immigration and customs', 'MIKE', 'Professional and efficient airline staff', '🛂', 9)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  npc_name = EXCLUDED.npc_name,
  npc_personality = EXCLUDED.npc_personality,
  thumbnail = EXCLUDED.thumbnail,
  order_index = EXCLUDED.order_index;

UPDATE dialogue_steps SET
  npc_line = 'Hi there! Welcome! Table for how many people?',
  hint_template = '몇 명인지 말해요 👉 "Table for two, please." / "Just one, thank you."',
  expected_keywords = ARRAY['table for', 'one', 'two', 'three', 'four', 'people', 'please', 'just'],
  tts_text = 'Hi there! Welcome! Table for how many people?',
  npc_line_variants = '["Hi there! Just you today, or are you expecting someone?","Good evening! Do you have a reservation with us?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000001', '11111111-1111-1111-1111-111111111111', 1, 'Hi there! Welcome! Table for how many people?', '몇 명인지 말해요 👉 "Table for two, please." / "Just one, thank you."', ARRAY['table for', 'one', 'two', 'three', 'four', 'people', 'please', 'just'], 'Hi there! Welcome! Table for how many people?', '["Hi there! Just you today, or are you expecting someone?","Good evening! Do you have a reservation with us?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'Here is your menu. What would you like to drink?',
  hint_template = '마실 것을 주문해요 👉 "Water, please." / "Can I have a Coke?"',
  expected_keywords = ARRAY['water', 'please', 'can i have', 'coffee', 'juice', 'coke', 'tea', 'i would like', 'i''d like'],
  tts_text = 'Here is your menu. What would you like to drink?',
  npc_line_variants = '["What can I get started for you today?","Can I take your order, or do you need another minute?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000002', '11111111-1111-1111-1111-111111111111', 2, 'Here is your menu. What would you like to drink?', '마실 것을 주문해요 👉 "Water, please." / "Can I have a Coke?"', ARRAY['water', 'please', 'can i have', 'coffee', 'juice', 'coke', 'tea', 'i would like', 'i''d like'], 'Here is your menu. What would you like to drink?', '["What can I get started for you today?","Can I take your order, or do you need another minute?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'Are you ready to order your food?',
  hint_template = '음식을 주문해요 👉 "I''ll have the pasta." / "Can I get a burger, please?"',
  expected_keywords = ARRAY['i''ll have', 'can i get', 'i''d like', 'the', 'please', 'order', 'i want'],
  tts_text = 'Are you ready to order your food?',
  npc_line_variants = '["Any allergies or dietary needs I should know about?","Do you have any food allergies or restrictions?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000003', '11111111-1111-1111-1111-111111111111', 3, 'Are you ready to order your food?', '음식을 주문해요 👉 "I''ll have the pasta." / "Can I get a burger, please?"', ARRAY['i''ll have', 'can i get', 'i''d like', 'the', 'please', 'order', 'i want'], 'Are you ready to order your food?', '["Any allergies or dietary needs I should know about?","Do you have any food allergies or restrictions?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'How is everything? Do you need anything?',
  hint_template = '필요한 게 있으면 말해요 👉 "More water, please." / 괜찮으면 "Everything is great, thank you!"',
  expected_keywords = ARRAY['more', 'please', 'thank you', 'fine', 'great', 'good', 'water', 'everything', 'okay'],
  tts_text = 'How is everything? Do you need anything?',
  npc_line_variants = '["How''s everything tasting so far?","Is everything coming out alright for you?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000004', '11111111-1111-1111-1111-111111111111', 4, 'How is everything? Do you need anything?', '필요한 게 있으면 말해요 👉 "More water, please." / 괜찮으면 "Everything is great, thank you!"', ARRAY['more', 'please', 'thank you', 'fine', 'great', 'good', 'water', 'everything', 'okay'], 'How is everything? Do you need anything?', '["How''s everything tasting so far?","Is everything coming out alright for you?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'I hope you enjoyed your meal! Can I get you anything else?',
  hint_template = '계산서를 요청해요 👉 "Check, please." / "Can I have the bill?"',
  expected_keywords = ARRAY['check', 'bill', 'please', 'can i have', 'that''s all', 'nothing else', 'just the check'],
  tts_text = 'I hope you enjoyed your meal! Can I get you anything else?',
  npc_line_variants = '["I''ll bring that right over. Will you be paying together or separately?","Absolutely! Cash or card today?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000005', '11111111-1111-1111-1111-111111111111', 5, 'I hope you enjoyed your meal! Can I get you anything else?', '계산서를 요청해요 👉 "Check, please." / "Can I have the bill?"', ARRAY['check', 'bill', 'please', 'can i have', 'that''s all', 'nothing else', 'just the check'], 'I hope you enjoyed your meal! Can I get you anything else?', '["I''ll bring that right over. Will you be paying together or separately?","Absolutely! Cash or card today?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like any dessert, or just the check?',
  hint_template = '디저트 여부를 말해요 👉 "No dessert, just the check, please."',
  expected_keywords = ARRAY['no', 'dessert', 'check', 'bill', 'please', 'just', 'nothing'],
  tts_text = 'Would you like any dessert, or just the check?',
  npc_line_variants = '["Any dessert tonight, or shall I bring the check?","Would you like to see the dessert menu?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000006', '11111111-1111-1111-1111-111111111111', 6, 'Would you like any dessert, or just the check?', '디저트 여부를 말해요 👉 "No dessert, just the check, please."', ARRAY['no', 'dessert', 'check', 'bill', 'please', 'just', 'nothing'], 'Would you like any dessert, or just the check?', '["Any dessert tonight, or shall I bring the check?","Would you like to see the dessert menu?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Will you be paying together, or separately?',
  hint_template = '계산 방식을 말해요 👉 "Together, please." / "Separately, please."',
  expected_keywords = ARRAY['together', 'separately', 'split', 'please', 'one', 'check'],
  tts_text = 'Will you be paying together, or separately?',
  npc_line_variants = '["One check, or split?","Together or separate checks today?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000007', '11111111-1111-1111-1111-111111111111', 7, 'Will you be paying together, or separately?', '계산 방식을 말해요 👉 "Together, please." / "Separately, please."', ARRAY['together', 'separately', 'split', 'please', 'one', 'check'], 'Will you be paying together, or separately?', '["One check, or split?","Together or separate checks today?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'Cash or card today?',
  hint_template = '결제 방법을 말해요 👉 "Card, please."',
  expected_keywords = ARRAY['card', 'cash', 'please', 'pay', 'credit'],
  tts_text = 'Cash or card today?',
  npc_line_variants = '["How would you like to pay?","Will that be cash or card?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000008', '11111111-1111-1111-1111-111111111111', 8, 'Cash or card today?', '결제 방법을 말해요 👉 "Card, please."', ARRAY['card', 'cash', 'please', 'pay', 'credit'], 'Cash or card today?', '["How would you like to pay?","Will that be cash or card?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 8
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like the receipt?',
  hint_template = '영수증 여부를 말해요 👉 "Yes, please."',
  expected_keywords = ARRAY['yes', 'please', 'receipt', 'no', 'thanks'],
  tts_text = 'Would you like the receipt?',
  npc_line_variants = '["Do you need a receipt for that?","Receipt today?"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 9;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000009', '11111111-1111-1111-1111-111111111111', 9, 'Would you like the receipt?', '영수증 여부를 말해요 👉 "Yes, please."', ARRAY['yes', 'please', 'receipt', 'no', 'thanks'], 'Would you like the receipt?', '["Do you need a receipt for that?","Receipt today?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 9
);

UPDATE dialogue_steps SET
  npc_line = 'Here''s your receipt. Have a wonderful evening!',
  hint_template = '작별 인사를 해요 👉 "Thank you, you too!"',
  expected_keywords = ARRAY['thank you', 'thanks', 'you too', 'great', 'wonderful'],
  tts_text = 'Here''s your receipt. Have a wonderful evening!',
  npc_line_variants = '["Thanks for coming in. Have a good night!","Enjoy the rest of your evening!"]'::jsonb
WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 10;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '11111111-1111-4111-a111-000000000010', '11111111-1111-1111-1111-111111111111', 10, 'Here''s your receipt. Have a wonderful evening!', '작별 인사를 해요 👉 "Thank you, you too!"', ARRAY['thank you', 'thanks', 'you too', 'great', 'wonderful'], 'Here''s your receipt. Have a wonderful evening!', '["Thanks for coming in. Have a good night!","Enjoy the rest of your evening!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '11111111-1111-1111-1111-111111111111' AND step_order = 10
);

UPDATE dialogue_steps SET
  npc_line = 'Good morning! How can I help you today?',
  hint_template = '체크인하러 왔다고 말해요 👉 "I''d like to check in, please."',
  expected_keywords = ARRAY['check in', 'please', 'flight', 'i''d like', 'i want', 'check'],
  tts_text = 'Good morning! How can I help you today?',
  npc_line_variants = '["Good morning! Passport and booking reference, please.","Hi, could I see your ID and reservation details?"]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000001', '22222222-2222-2222-2222-222222222222', 1, 'Good morning! How can I help you today?', '체크인하러 왔다고 말해요 👉 "I''d like to check in, please."', ARRAY['check in', 'please', 'flight', 'i''d like', 'i want', 'check'], 'Good morning! How can I help you today?', '["Good morning! Passport and booking reference, please.","Hi, could I see your ID and reservation details?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'Sure! Can I see your passport, please?',
  hint_template = '여권을 건네며 말해요 👉 "Here you go." / "Here it is."',
  expected_keywords = ARRAY['here', 'you go', 'here it is', 'sure', 'yes', 'of course'],
  tts_text = 'Sure! Can I see your passport, please?',
  npc_line_variants = '[]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000002', '22222222-2222-2222-2222-222222222222', 2, 'Sure! Can I see your passport, please?', '여권을 건네며 말해요 👉 "Here you go." / "Here it is."', ARRAY['here', 'you go', 'here it is', 'sure', 'yes', 'of course'], 'Sure! Can I see your passport, please?', '[]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'Do you have any bags to check?',
  hint_template = '짐 개수를 말해요 👉 "One bag, please." / 짐 없으면 "No bags, just carry-on."',
  expected_keywords = ARRAY['one', 'two', 'bag', 'bags', 'carry-on', 'no bags', 'just', 'please'],
  tts_text = 'Do you have any bags to check?',
  npc_line_variants = '["How many bags will you be checking today?","Are you checking any luggage?"]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000003', '22222222-2222-2222-2222-222222222222', 3, 'Do you have any bags to check?', '짐 개수를 말해요 👉 "One bag, please." / 짐 없으면 "No bags, just carry-on."', ARRAY['one', 'two', 'bag', 'bags', 'carry-on', 'no bags', 'just', 'please'], 'Do you have any bags to check?', '["How many bags will you be checking today?","Are you checking any luggage?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'Window or aisle seat — which do you prefer?',
  hint_template = '좌석을 선택해요 👉 "Window seat, please." / "Aisle, please." / "Either is fine."',
  expected_keywords = ARRAY['window', 'aisle', 'please', 'seat', 'either', 'fine', 'no preference'],
  tts_text = 'Window or aisle seat — which do you prefer?',
  npc_line_variants = '["Do you have a seat preference — window or aisle?","Any preference on where you''d like to sit?"]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000004', '22222222-2222-2222-2222-222222222222', 4, 'Window or aisle seat — which do you prefer?', '좌석을 선택해요 👉 "Window seat, please." / "Aisle, please." / "Either is fine."', ARRAY['window', 'aisle', 'please', 'seat', 'either', 'fine', 'no preference'], 'Window or aisle seat — which do you prefer?', '["Do you have a seat preference — window or aisle?","Any preference on where you''d like to sit?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'All set! Here is your boarding pass. Have a great flight!',
  hint_template = '감사 인사를 해요 👉 "Thank you so much!" / 게이트 물어보기 "Which gate is it?"',
  expected_keywords = ARRAY['thank you', 'thanks', 'gate', 'which', 'when', 'boarding', 'great', 'appreciate'],
  tts_text = 'All set! Here is your boarding pass. Have a great flight!',
  npc_line_variants = '["Here''s your boarding pass! Gate B12, boarding at 9:40 AM.","You''re all set! Boarding pass printed — Gate B12. Safe travels!"]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000005', '22222222-2222-2222-2222-222222222222', 5, 'All set! Here is your boarding pass. Have a great flight!', '감사 인사를 해요 👉 "Thank you so much!" / 게이트 물어보기 "Which gate is it?"', ARRAY['thank you', 'thanks', 'gate', 'which', 'when', 'boarding', 'great', 'appreciate'], 'All set! Here is your boarding pass. Have a great flight!', '["Here''s your boarding pass! Gate B12, boarding at 9:40 AM.","You''re all set! Boarding pass printed — Gate B12. Safe travels!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'Your gate is B12, and boarding starts at 9:40.',
  hint_template = '게이트 위치를 물어봐요 👉 "How do I get to gate B12?"',
  expected_keywords = ARRAY['gate', 'where', 'how', 'b12', 'boarding', 'find'],
  tts_text = 'Your gate is B12, and boarding starts at 9:40.',
  npc_line_variants = '["Boarding is at gate B12. Do you know the way?","Gate B12 is down the hall to the left."]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000006', '22222222-2222-2222-2222-222222222222', 6, 'Your gate is B12, and boarding starts at 9:40.', '게이트 위치를 물어봐요 👉 "How do I get to gate B12?"', ARRAY['gate', 'where', 'how', 'b12', 'boarding', 'find'], 'Your gate is B12, and boarding starts at 9:40.', '["Boarding is at gate B12. Do you know the way?","Gate B12 is down the hall to the left."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Your seat is 14A. Is that okay?',
  hint_template = '좌석을 확인해요 👉 "Yes, that is fine."',
  expected_keywords = ARRAY['yes', 'fine', 'okay', 'seat', 'good', 'perfect'],
  tts_text = 'Your seat is 14A. Is that okay?',
  npc_line_variants = '["14A, window. Does that work?","I have you in 14A."]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000007', '22222222-2222-2222-2222-222222222222', 7, 'Your seat is 14A. Is that okay?', '좌석을 확인해요 👉 "Yes, that is fine."', ARRAY['yes', 'fine', 'okay', 'seat', 'good', 'perfect'], 'Your seat is 14A. Is that okay?', '["14A, window. Does that work?","I have you in 14A."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'Boarding starts at 9:40. Please be at the gate 20 minutes early.',
  hint_template = '이해했다고 말해요 👉 "Okay, I will be there early."',
  expected_keywords = ARRAY['okay', 'early', 'gate', 'understand', 'will', 'thanks'],
  tts_text = 'Boarding starts at 9:40. Please be at the gate 20 minutes early.',
  npc_line_variants = '["Please arrive at the gate before boarding.","Boarding is at 9:40."]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000008', '22222222-2222-2222-2222-222222222222', 8, 'Boarding starts at 9:40. Please be at the gate 20 minutes early.', '이해했다고 말해요 👉 "Okay, I will be there early."', ARRAY['okay', 'early', 'gate', 'understand', 'will', 'thanks'], 'Boarding starts at 9:40. Please be at the gate 20 minutes early.', '["Please arrive at the gate before boarding.","Boarding is at 9:40."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 8
);

UPDATE dialogue_steps SET
  npc_line = 'Do you have any questions before you go?',
  hint_template = '질문을 하거나 없다고 말해요 👉 "No, that is all. Thank you."',
  expected_keywords = ARRAY['no', 'thank', 'question', 'where', 'gate', 'all'],
  tts_text = 'Do you have any questions before you go?',
  npc_line_variants = '["Anything else I can help with?","Are you all set?"]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 9;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000009', '22222222-2222-2222-2222-222222222222', 9, 'Do you have any questions before you go?', '질문을 하거나 없다고 말해요 👉 "No, that is all. Thank you."', ARRAY['no', 'thank', 'question', 'where', 'gate', 'all'], 'Do you have any questions before you go?', '["Anything else I can help with?","Are you all set?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 9
);

UPDATE dialogue_steps SET
  npc_line = 'Have a good flight!',
  hint_template = '작별 인사를 해요 👉 "Thank you, you too!"',
  expected_keywords = ARRAY['thank you', 'thanks', 'you too', 'great'],
  tts_text = 'Have a good flight!',
  npc_line_variants = '["Enjoy your flight!","Safe travels!"]'::jsonb
WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 10;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '22222222-1111-4111-a111-000000000010', '22222222-2222-2222-2222-222222222222', 10, 'Have a good flight!', '작별 인사를 해요 👉 "Thank you, you too!"', ARRAY['thank you', 'thanks', 'you too', 'great'], 'Have a good flight!', '["Enjoy your flight!","Safe travels!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '22222222-2222-2222-2222-222222222222' AND step_order = 10
);

UPDATE dialogue_steps SET
  npc_line = 'Good afternoon! Welcome! Do you have a reservation?',
  hint_template = '예약이 있다고 말해요 👉 "Yes, I have a reservation." / 이름 말하기 "Under [이름]."',
  expected_keywords = ARRAY['yes', 'reservation', 'have', 'name', 'under', 'booked'],
  tts_text = 'Good afternoon! Welcome! Do you have a reservation?',
  npc_line_variants = '["Welcome to The Grand Manhattan! Do you have a reservation with us today?","Good afternoon! Checking in today? I''d be happy to help."]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000001', '33333333-3333-3333-3333-333333333333', 1, 'Good afternoon! Welcome! Do you have a reservation?', '예약이 있다고 말해요 👉 "Yes, I have a reservation." / 이름 말하기 "Under [이름]."', ARRAY['yes', 'reservation', 'have', 'name', 'under', 'booked'], 'Good afternoon! Welcome! Do you have a reservation?', '["Welcome to The Grand Manhattan! Do you have a reservation with us today?","Good afternoon! Checking in today? I''d be happy to help."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'What name is the reservation under?',
  hint_template = '이름을 말해요 👉 "My name is ___." / 짧게 "It''s ___."',
  expected_keywords = ARRAY['my name is', 'name', 'it''s', 'under', 'reservation'],
  tts_text = 'What name is the reservation under?',
  npc_line_variants = '["Perfect, I have your booking right here. Could I take a credit card to hold on file?","Great news — your reservation is confirmed! May I swipe a card for incidentals?"]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000002', '33333333-3333-3333-3333-333333333333', 2, 'What name is the reservation under?', '이름을 말해요 👉 "My name is ___." / 짧게 "It''s ___."', ARRAY['my name is', 'name', 'it''s', 'under', 'reservation'], 'What name is the reservation under?', '["Perfect, I have your booking right here. Could I take a credit card to hold on file?","Great news — your reservation is confirmed! May I swipe a card for incidentals?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'Here is your key card. Your room is on the 3rd floor. The elevator is over there.',
  hint_template = '감사하거나 질문해요 👉 "Thank you!" / 와이파이 "What is the wifi password?"',
  expected_keywords = ARRAY['thank you', 'thanks', 'where', 'elevator', 'wifi', 'breakfast', 'great', 'wonderful'],
  tts_text = 'Here is your key card. Your room is on the 3rd floor. The elevator is over there.',
  npc_line_variants = '["You''re in a Deluxe King on the 15th floor — gorgeous city views from up there!","I''ve assigned you a King room on 15 with a lovely view of the skyline."]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000003', '33333333-3333-3333-3333-333333333333', 3, 'Here is your key card. Your room is on the 3rd floor. The elevator is over there.', '감사하거나 질문해요 👉 "Thank you!" / 와이파이 "What is the wifi password?"', ARRAY['thank you', 'thanks', 'where', 'elevator', 'wifi', 'breakfast', 'great', 'wonderful'], 'Here is your key card. Your room is on the 3rd floor. The elevator is over there.', '["You''re in a Deluxe King on the 15th floor — gorgeous city views from up there!","I''ve assigned you a King room on 15 with a lovely view of the skyline."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'Is there anything else I can help you with?',
  hint_template = '필요한 것을 물어봐요 👉 "What time is breakfast?" / "What is the wifi password?"',
  expected_keywords = ARRAY['wifi', 'password', 'breakfast', 'time', 'checkout', 'pool', 'gym', 'what', 'when'],
  tts_text = 'Is there anything else I can help you with?',
  npc_line_variants = '["Breakfast runs 6:30 to 10:30, and our fitness center is open around the clock. Anything else I can arrange?","The gym never closes and breakfast starts at 6:30 AM. Is there anything else you''d like to know?"]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000004', '33333333-3333-3333-3333-333333333333', 4, 'Is there anything else I can help you with?', '필요한 것을 물어봐요 👉 "What time is breakfast?" / "What is the wifi password?"', ARRAY['wifi', 'password', 'breakfast', 'time', 'checkout', 'pool', 'gym', 'what', 'when'], 'Is there anything else I can help you with?', '["Breakfast runs 6:30 to 10:30, and our fitness center is open around the clock. Anything else I can arrange?","The gym never closes and breakfast starts at 6:30 AM. Is there anything else you''d like to know?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'Breakfast is from 7 to 10 AM. Enjoy your stay!',
  hint_template = '마무리 인사를 해요 👉 "Thank you so much!" / "Have a great day!"',
  expected_keywords = ARRAY['thank you', 'thanks', 'great', 'wonderful', 'appreciate', 'good', 'bye'],
  tts_text = 'Breakfast is from 7 to 10 AM. Enjoy your stay!',
  npc_line_variants = '["Checkout is at 11 AM — just let us know if you''d like to extend. Enjoy your stay!","Standard checkout is 11 AM; late checkout is available upon request. We hope you love your stay!"]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000005', '33333333-3333-3333-3333-333333333333', 5, 'Breakfast is from 7 to 10 AM. Enjoy your stay!', '마무리 인사를 해요 👉 "Thank you so much!" / "Have a great day!"', ARRAY['thank you', 'thanks', 'great', 'wonderful', 'appreciate', 'good', 'bye'], 'Breakfast is from 7 to 10 AM. Enjoy your stay!', '["Checkout is at 11 AM — just let us know if you''d like to extend. Enjoy your stay!","Standard checkout is 11 AM; late checkout is available upon request. We hope you love your stay!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'The wifi password is printed on your key card sleeve.',
  hint_template = '이해했다고 말해요 👉 "Great, thank you."',
  expected_keywords = ARRAY['thank', 'thanks', 'great', 'okay', 'got it', 'password'],
  tts_text = 'The wifi password is printed on your key card sleeve.',
  npc_line_variants = '["You will find the wifi details on the sleeve.","The password is on the card holder."]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000006', '33333333-3333-3333-3333-333333333333', 6, 'The wifi password is printed on your key card sleeve.', '이해했다고 말해요 👉 "Great, thank you."', ARRAY['thank', 'thanks', 'great', 'okay', 'got it', 'password'], 'The wifi password is printed on your key card sleeve.', '["You will find the wifi details on the sleeve.","The password is on the card holder."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Checkout is at 11 AM. Would you like a wake-up call?',
  hint_template = '모닝콜 여부를 말해요 👉 "Yes, at 7 AM, please." / "No, thank you."',
  expected_keywords = ARRAY['yes', 'no', 'please', 'wake', 'call', 'morning', 'thank'],
  tts_text = 'Checkout is at 11 AM. Would you like a wake-up call?',
  npc_line_variants = '["Shall I arrange a wake-up call?","Would you like us to call your room in the morning?"]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000007', '33333333-3333-3333-3333-333333333333', 7, 'Checkout is at 11 AM. Would you like a wake-up call?', '모닝콜 여부를 말해요 👉 "Yes, at 7 AM, please." / "No, thank you."', ARRAY['yes', 'no', 'please', 'wake', 'call', 'morning', 'thank'], 'Checkout is at 11 AM. Would you like a wake-up call?', '["Shall I arrange a wake-up call?","Would you like us to call your room in the morning?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'The elevator is to your right. Do you need help with your bags?',
  hint_template = '짐 도움을 말해요 👉 "No, thank you. I can manage."',
  expected_keywords = ARRAY['no', 'thank', 'help', 'bags', 'okay', 'manage'],
  tts_text = 'The elevator is to your right. Do you need help with your bags?',
  npc_line_variants = '["Would you like a bellhop?","Can I help with your luggage?"]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000008', '33333333-3333-3333-3333-333333333333', 8, 'The elevator is to your right. Do you need help with your bags?', '짐 도움을 말해요 👉 "No, thank you. I can manage."', ARRAY['no', 'thank', 'help', 'bags', 'okay', 'manage'], 'The elevator is to your right. Do you need help with your bags?', '["Would you like a bellhop?","Can I help with your luggage?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 8
);

UPDATE dialogue_steps SET
  npc_line = 'If you need anything, just dial zero from your room.',
  hint_template = '이해했다고 말해요 👉 "Okay, thank you."',
  expected_keywords = ARRAY['okay', 'thank', 'thanks', 'got it', 'zero'],
  tts_text = 'If you need anything, just dial zero from your room.',
  npc_line_variants = '["Front desk is available anytime.","Just call the front desk if you need us."]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 9;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000009', '33333333-3333-3333-3333-333333333333', 9, 'If you need anything, just dial zero from your room.', '이해했다고 말해요 👉 "Okay, thank you."', ARRAY['okay', 'thank', 'thanks', 'got it', 'zero'], 'If you need anything, just dial zero from your room.', '["Front desk is available anytime.","Just call the front desk if you need us."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 9
);

UPDATE dialogue_steps SET
  npc_line = 'Enjoy your stay with us!',
  hint_template = '작별 인사를 해요 👉 "Thank you, I will!"',
  expected_keywords = ARRAY['thank you', 'thanks', 'will', 'great'],
  tts_text = 'Enjoy your stay with us!',
  npc_line_variants = '["Have a wonderful stay!","Please let us know if you need anything."]'::jsonb
WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 10;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '33333333-1111-4111-a111-000000000010', '33333333-3333-3333-3333-333333333333', 10, 'Enjoy your stay with us!', '작별 인사를 해요 👉 "Thank you, I will!"', ARRAY['thank you', 'thanks', 'will', 'great'], 'Enjoy your stay with us!', '["Have a wonderful stay!","Please let us know if you need anything."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '33333333-3333-3333-3333-333333333333' AND step_order = 10
);

UPDATE dialogue_steps SET
  npc_line = 'Hi there! Welcome in! What can I get started for you today?',
  hint_template = '음료를 주문해요 👉 "Can I have a latte, please?" / "I''d like a coffee."',
  expected_keywords = ARRAY['can i have', 'i''d like', 'i want', 'latte', 'coffee', 'americano', 'cappuccino', 'tea', 'please'],
  tts_text = 'Hi there! Welcome in! What can I get started for you today?',
  npc_line_variants = '["Hey! What can I get started for you?","Welcome in! What are you feeling today?"]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000001', '44444444-4444-4444-4444-444444444444', 1, 'Hi there! Welcome in! What can I get started for you today?', '음료를 주문해요 👉 "Can I have a latte, please?" / "I''d like a coffee."', ARRAY['can i have', 'i''d like', 'i want', 'latte', 'coffee', 'americano', 'cappuccino', 'tea', 'please'], 'Hi there! Welcome in! What can I get started for you today?', '["Hey! What can I get started for you?","Welcome in! What are you feeling today?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'Great choice! What size? Small, medium, or large?',
  hint_template = '사이즈를 말해요 👉 "Medium, please." / "Large, please."',
  expected_keywords = ARRAY['small', 'medium', 'large', 'please', 'size'],
  tts_text = 'Great choice! What size? Small, medium, or large?',
  npc_line_variants = '["What size were you thinking?","Did you want that in a small, medium, or large?"]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000002', '44444444-4444-4444-4444-444444444444', 2, 'Great choice! What size? Small, medium, or large?', '사이즈를 말해요 👉 "Medium, please." / "Large, please."', ARRAY['small', 'medium', 'large', 'please', 'size'], 'Great choice! What size? Small, medium, or large?', '["What size were you thinking?","Did you want that in a small, medium, or large?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'And would you like that hot or iced?',
  hint_template = '온도를 선택해요 👉 "Iced, please." / "Hot, please."',
  expected_keywords = ARRAY['hot', 'iced', 'cold', 'please', 'warm'],
  tts_text = 'And would you like that hot or iced?',
  npc_line_variants = '["For here or to go?","Will you be staying or taking it with you?"]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000003', '44444444-4444-4444-4444-444444444444', 3, 'And would you like that hot or iced?', '온도를 선택해요 👉 "Iced, please." / "Hot, please."', ARRAY['hot', 'iced', 'cold', 'please', 'warm'], 'And would you like that hot or iced?', '["For here or to go?","Will you be staying or taking it with you?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'Perfect! Can I get a name for the order?',
  hint_template = '이름을 알려줘요 👉 "It''s Chris." / "My name is Chris."',
  expected_keywords = ARRAY['it''s', 'my name is', 'name', 'i''m', 'the name is'],
  tts_text = 'Perfect! Can I get a name for the order?',
  npc_line_variants = '["Can I grab a name for the cup?","What name should I put on the order?"]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000004', '44444444-4444-4444-4444-444444444444', 4, 'Perfect! Can I get a name for the order?', '이름을 알려줘요 👉 "It''s Chris." / "My name is Chris."', ARRAY['it''s', 'my name is', 'name', 'i''m', 'the name is'], 'Perfect! Can I get a name for the order?', '["Can I grab a name for the cup?","What name should I put on the order?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'That''ll be $6.50. Cash or card today?',
  hint_template = '결제 방법을 말해요 👉 "Card, please." / "I''ll pay by card."',
  expected_keywords = ARRAY['card', 'cash', 'please', 'pay', 'credit', 'debit', 'by card'],
  tts_text = 'That''ll be $6.50. Cash or card today?',
  npc_line_variants = '["That comes to $6.50 — cash or card?","Your total is $6.50. How would you like to pay?"]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000005', '44444444-4444-4444-4444-444444444444', 5, 'That''ll be $6.50. Cash or card today?', '결제 방법을 말해요 👉 "Card, please." / "I''ll pay by card."', ARRAY['card', 'cash', 'please', 'pay', 'credit', 'debit', 'by card'], 'That''ll be $6.50. Cash or card today?', '["That comes to $6.50 — cash or card?","Your total is $6.50. How would you like to pay?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'Here''s your drink. Enjoy!',
  hint_template = '감사 인사를 해요 👉 "Thank you!"',
  expected_keywords = ARRAY['thank you', 'thanks', 'great'],
  tts_text = 'Here''s your drink. Enjoy!',
  npc_line_variants = '["Here you go. Enjoy your drink!","Your latte is ready."]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000006', '44444444-4444-4444-4444-444444444444', 6, 'Here''s your drink. Enjoy!', '감사 인사를 해요 👉 "Thank you!"', ARRAY['thank you', 'thanks', 'great'], 'Here''s your drink. Enjoy!', '["Here you go. Enjoy your drink!","Your latte is ready."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like a receipt with that?',
  hint_template = '영수증 여부를 말해요 👉 "Yes, please."',
  expected_keywords = ARRAY['yes', 'please', 'receipt', 'no', 'thanks'],
  tts_text = 'Would you like a receipt with that?',
  npc_line_variants = '["Receipt?","Do you want the receipt in the bag?"]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000007', '44444444-4444-4444-4444-444444444444', 7, 'Would you like a receipt with that?', '영수증 여부를 말해요 👉 "Yes, please."', ARRAY['yes', 'please', 'receipt', 'no', 'thanks'], 'Would you like a receipt with that?', '["Receipt?","Do you want the receipt in the bag?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'Your drink will be ready in about three minutes.',
  hint_template = '기다린다고 말해요 👉 "Okay, thank you. I will wait."',
  expected_keywords = ARRAY['okay', 'thank', 'wait', 'fine', 'sure'],
  tts_text = 'Your drink will be ready in about three minutes.',
  npc_line_variants = '["It will be just a few minutes.","We will call your name shortly."]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000008', '44444444-4444-4444-4444-444444444444', 8, 'Your drink will be ready in about three minutes.', '기다린다고 말해요 👉 "Okay, thank you. I will wait."', ARRAY['okay', 'thank', 'wait', 'fine', 'sure'], 'Your drink will be ready in about three minutes.', '["It will be just a few minutes.","We will call your name shortly."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 8
);

UPDATE dialogue_steps SET
  npc_line = 'Chris? Your iced latte is ready.',
  hint_template = '음료를 받으며 말해요 👉 "Thank you!"',
  expected_keywords = ARRAY['thank you', 'thanks', 'great'],
  tts_text = 'Chris? Your iced latte is ready.',
  npc_line_variants = '["Here you go!","Order for Chris!"]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 9;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000009', '44444444-4444-4444-4444-444444444444', 9, 'Chris? Your iced latte is ready.', '음료를 받으며 말해요 👉 "Thank you!"', ARRAY['thank you', 'thanks', 'great'], 'Chris? Your iced latte is ready.', '["Here you go!","Order for Chris!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 9
);

UPDATE dialogue_steps SET
  npc_line = 'Have a nice day!',
  hint_template = '작별 인사를 해요 👉 "You too!"',
  expected_keywords = ARRAY['you too', 'thank you', 'thanks', 'bye'],
  tts_text = 'Have a nice day!',
  npc_line_variants = '["See you next time!","Have a good one!"]'::jsonb
WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 10;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '44444444-1111-4111-a111-000000000010', '44444444-4444-4444-4444-444444444444', 10, 'Have a nice day!', '작별 인사를 해요 👉 "You too!"', ARRAY['you too', 'thank you', 'thanks', 'bye'], 'Have a nice day!', '["See you next time!","Have a good one!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '44444444-4444-4444-4444-444444444444' AND step_order = 10
);

UPDATE dialogue_steps SET
  npc_line = 'Hey! Where you headed?',
  hint_template = '목적지를 말해요 👉 "To Times Square, please." / "Can you take me to JFK Airport?"',
  expected_keywords = ARRAY['to', 'please', 'take me', 'airport', 'times square', 'downtown', 'hotel', 'station', 'can you'],
  tts_text = 'Hey! Where you headed?',
  npc_line_variants = '["Where to?","Hey! Where we headed?"]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000001', '55555555-5555-5555-5555-555555555555', 1, 'Hey! Where you headed?', '목적지를 말해요 👉 "To Times Square, please." / "Can you take me to JFK Airport?"', ARRAY['to', 'please', 'take me', 'airport', 'times square', 'downtown', 'hotel', 'station', 'can you'], 'Hey! Where you headed?', '["Where to?","Hey! Where we headed?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'Got it! Traffic''s a little heavy right now. Do you need to be there by a certain time?',
  hint_template = '도착 시간을 말해요 👉 "I need to be there by 3." / "I have a flight at 5."',
  expected_keywords = ARRAY['by', 'need', 'flight', 'time', 'o''clock', 'pm', 'am', 'at', 'before', 'hurry', 'asap', 'no rush'],
  tts_text = 'Got it! Traffic''s a little heavy right now. Do you need to be there by a certain time?',
  npc_line_variants = '[]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000002', '55555555-5555-5555-5555-555555555555', 2, 'Got it! Traffic''s a little heavy right now. Do you need to be there by a certain time?', '도착 시간을 말해요 👉 "I need to be there by 3." / "I have a flight at 5."', ARRAY['by', 'need', 'flight', 'time', 'o''clock', 'pm', 'am', 'at', 'before', 'hurry', 'asap', 'no rush'], 'Got it! Traffic''s a little heavy right now. Do you need to be there by a certain time?', '[]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'I can take the highway — it''s a bit faster. That okay with you?',
  hint_template = '동의하면 👉 "Sure, that works." / "Yes, please take the fastest route."',
  expected_keywords = ARRAY['sure', 'okay', 'fine', 'yes', 'that works', 'go ahead', 'of course', 'no problem', 'fastest', 'highway'],
  tts_text = 'I can take the highway — it''s a bit faster. That okay with you?',
  npc_line_variants = '["Any particular route you prefer, or should I just take the highway?","You want me to go the quick way, or you not in a rush?"]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000003', '55555555-5555-5555-5555-555555555555', 3, 'I can take the highway — it''s a bit faster. That okay with you?', '동의하면 👉 "Sure, that works." / "Yes, please take the fastest route."', ARRAY['sure', 'okay', 'fine', 'yes', 'that works', 'go ahead', 'of course', 'no problem', 'fastest', 'highway'], 'I can take the highway — it''s a bit faster. That okay with you?', '["Any particular route you prefer, or should I just take the highway?","You want me to go the quick way, or you not in a rush?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'Here we are! That''s $22.50.',
  hint_template = '요금을 내요 👉 "Here''s $25. Keep the change." / "Can I pay by card?"',
  expected_keywords = ARRAY['here', 'keep', 'change', 'card', 'cash', 'pay', 'thank you', 'thanks'],
  tts_text = 'Here we are! That''s $22.50.',
  npc_line_variants = '["Here you go! That''ll be $22.50.","We made it! The fare''s $22.50."]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000004', '55555555-5555-5555-5555-555555555555', 4, 'Here we are! That''s $22.50.', '요금을 내요 👉 "Here''s $25. Keep the change." / "Can I pay by card?"', ARRAY['here', 'keep', 'change', 'card', 'cash', 'pay', 'thank you', 'thanks'], 'Here we are! That''s $22.50.', '["Here you go! That''ll be $22.50.","We made it! The fare''s $22.50."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'Thank you! Do you need a receipt?',
  hint_template = '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."',
  expected_keywords = ARRAY['yes', 'please', 'no', 'thank you', 'thanks', 'receipt', 'need', 'want'],
  tts_text = 'Thank you! Do you need a receipt?',
  npc_line_variants = '["Want a receipt for that?","Can I print you a receipt?"]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000005', '55555555-5555-5555-5555-555555555555', 5, 'Thank you! Do you need a receipt?', '영수증 여부를 말해요 👉 "Yes, please." / "No, thank you."', ARRAY['yes', 'please', 'no', 'thank you', 'thanks', 'receipt', 'need', 'want'], 'Thank you! Do you need a receipt?', '["Want a receipt for that?","Can I print you a receipt?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'Do you want me to drop you at the main entrance?',
  hint_template = '내리는 곳을 말해요 👉 "Yes, the main entrance, please."',
  expected_keywords = ARRAY['yes', 'please', 'entrance', 'here', 'corner', 'front'],
  tts_text = 'Do you want me to drop you at the main entrance?',
  npc_line_variants = '["Main entrance okay?","Should I stop right here?"]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000006', '55555555-5555-5555-5555-555555555555', 6, 'Do you want me to drop you at the main entrance?', '내리는 곳을 말해요 👉 "Yes, the main entrance, please."', ARRAY['yes', 'please', 'entrance', 'here', 'corner', 'front'], 'Do you want me to drop you at the main entrance?', '["Main entrance okay?","Should I stop right here?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Do you have a preferred drop-off spot?',
  hint_template = '내리는 곳을 말해요 👉 "Near the corner, please."',
  expected_keywords = ARRAY['corner', 'please', 'here', 'front', 'near', 'entrance'],
  tts_text = 'Do you have a preferred drop-off spot?',
  npc_line_variants = '["Where should I stop?","Any particular spot?"]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000007', '55555555-5555-5555-5555-555555555555', 7, 'Do you have a preferred drop-off spot?', '내리는 곳을 말해요 👉 "Near the corner, please."', ARRAY['corner', 'please', 'here', 'front', 'near', 'entrance'], 'Do you have a preferred drop-off spot?', '["Where should I stop?","Any particular spot?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'The card machine is ready when you are.',
  hint_template = '카드로 낸다고 말해요 👉 "I will pay by card."',
  expected_keywords = ARRAY['card', 'pay', 'please', 'tap'],
  tts_text = 'The card machine is ready when you are.',
  npc_line_variants = '["You can tap your card here.","Card is fine."]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000008', '55555555-5555-5555-5555-555555555555', 8, 'The card machine is ready when you are.', '카드로 낸다고 말해요 👉 "I will pay by card."', ARRAY['card', 'pay', 'please', 'tap'], 'The card machine is ready when you are.', '["You can tap your card here.","Card is fine."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 8
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like me to wait while you get your bags?',
  hint_template = '기다림 여부를 말해요 👉 "No, thank you. This is fine."',
  expected_keywords = ARRAY['no', 'thank', 'fine', 'wait', 'okay'],
  tts_text = 'Would you like me to wait while you get your bags?',
  npc_line_variants = '["Should I wait?","Do you need a minute?"]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 9;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000009', '55555555-5555-5555-5555-555555555555', 9, 'Would you like me to wait while you get your bags?', '기다림 여부를 말해요 👉 "No, thank you. This is fine."', ARRAY['no', 'thank', 'fine', 'wait', 'okay'], 'Would you like me to wait while you get your bags?', '["Should I wait?","Do you need a minute?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 9
);

UPDATE dialogue_steps SET
  npc_line = 'Have a good one!',
  hint_template = '작별 인사를 해요 👉 "Thanks, you too!"',
  expected_keywords = ARRAY['thanks', 'thank you', 'you too'],
  tts_text = 'Have a good one!',
  npc_line_variants = '["Take care!","Have a good day!"]'::jsonb
WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 10;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '55555555-1111-4111-a111-000000000010', '55555555-5555-5555-5555-555555555555', 10, 'Have a good one!', '작별 인사를 해요 👉 "Thanks, you too!"', ARRAY['thanks', 'thank you', 'you too'], 'Have a good one!', '["Take care!","Have a good day!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '55555555-5555-5555-5555-555555555555' AND step_order = 10
);

UPDATE dialogue_steps SET
  npc_line = 'Hi! Welcome! Can I help you find something today?',
  hint_template = '찾는 것을 말해요 👉 "I''m looking for a jacket." / "Do you have any sneakers?"',
  expected_keywords = ARRAY['looking for', 'need', 'want', 'do you have', 'jacket', 'shirt', 'pants', 'shoes', 'sneakers', 'dress', 'i''m looking'],
  tts_text = 'Hi! Welcome! Can I help you find something today?',
  npc_line_variants = '["Hey, welcome in! Looking for anything in particular today?","Hi there! Let me know if you need help finding anything!"]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000001', '66666666-6666-6666-6666-666666666666', 1, 'Hi! Welcome! Can I help you find something today?', '찾는 것을 말해요 👉 "I''m looking for a jacket." / "Do you have any sneakers?"', ARRAY['looking for', 'need', 'want', 'do you have', 'jacket', 'shirt', 'pants', 'shoes', 'sneakers', 'dress', 'i''m looking'], 'Hi! Welcome! Can I help you find something today?', '["Hey, welcome in! Looking for anything in particular today?","Hi there! Let me know if you need help finding anything!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'Of course! What size are you?',
  hint_template = '사이즈를 말해요 👉 "I''m a medium." / "I wear a size 10."',
  expected_keywords = ARRAY['small', 'medium', 'large', 'xl', 'size', 'i''m a', 'i wear', 'i take', 'about'],
  tts_text = 'Of course! What size are you?',
  npc_line_variants = '["Do you know your size, or would you like help figuring it out?","What size do you usually go for?"]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000002', '66666666-6666-6666-6666-666666666666', 2, 'Of course! What size are you?', '사이즈를 말해요 👉 "I''m a medium." / "I wear a size 10."', ARRAY['small', 'medium', 'large', 'xl', 'size', 'i''m a', 'i wear', 'i take', 'about'], 'Of course! What size are you?', '["Do you know your size, or would you like help figuring it out?","What size do you usually go for?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'We have this in black, white, and navy. Any preference?',
  hint_template = '색상을 골라요 👉 "I''ll take the black one." / "Do you have it in blue?"',
  expected_keywords = ARRAY['black', 'white', 'navy', 'blue', 'red', 'color', 'one', 'that one', 'i''ll take', 'prefer', 'like'],
  tts_text = 'We have this in black, white, and navy. Any preference?',
  npc_line_variants = '["We''ve got it in black, white, and navy — do any of those work for you?","It comes in three colors: black, white, and navy. Got a preference?"]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000003', '66666666-6666-6666-6666-666666666666', 3, 'We have this in black, white, and navy. Any preference?', '색상을 골라요 👉 "I''ll take the black one." / "Do you have it in blue?"', ARRAY['black', 'white', 'navy', 'blue', 'red', 'color', 'one', 'that one', 'i''ll take', 'prefer', 'like'], 'We have this in black, white, and navy. Any preference?', '["We''ve got it in black, white, and navy — do any of those work for you?","It comes in three colors: black, white, and navy. Got a preference?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'Nice choice! Would you like to try it on? The fitting rooms are in the back.',
  hint_template = '피팅룸을 이용해요 👉 "Yes, please." / "Sure, I''d like to try it on."',
  expected_keywords = ARRAY['yes', 'please', 'sure', 'try', 'fitting room', 'on', 'i''d like', 'that would be', 'great'],
  tts_text = 'Nice choice! Would you like to try it on? The fitting rooms are in the back.',
  npc_line_variants = '["Great pick! Feel free to use one of the fitting rooms in the back.","Want to try that on? Fitting rooms are just around the corner."]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000004', '66666666-6666-6666-6666-666666666666', 4, 'Nice choice! Would you like to try it on? The fitting rooms are in the back.', '피팅룸을 이용해요 👉 "Yes, please." / "Sure, I''d like to try it on."', ARRAY['yes', 'please', 'sure', 'try', 'fitting room', 'on', 'i''d like', 'that would be', 'great'], 'Nice choice! Would you like to try it on? The fitting rooms are in the back.', '["Great pick! Feel free to use one of the fitting rooms in the back.","Want to try that on? Fitting rooms are just around the corner."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'How was the fit? Are you going to take it?',
  hint_template = '구매 의사를 말해요 👉 "I''ll take it! How much is it?" / "It fits great. I''ll buy it."',
  expected_keywords = ARRAY['take it', 'buy', 'i''ll', 'how much', 'price', 'fits', 'great', 'perfect', 'yes', 'purchase'],
  tts_text = 'How was the fit? Are you going to take it?',
  npc_line_variants = '["How''d it fit? Are you going to grab it?","Did it work out? Ready to take it home?"]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000005', '66666666-6666-6666-6666-666666666666', 5, 'How was the fit? Are you going to take it?', '구매 의사를 말해요 👉 "I''ll take it! How much is it?" / "It fits great. I''ll buy it."', ARRAY['take it', 'buy', 'i''ll', 'how much', 'price', 'fits', 'great', 'perfect', 'yes', 'purchase'], 'How was the fit? Are you going to take it?', '["How''d it fit? Are you going to grab it?","Did it work out? Ready to take it home?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'That will be $48. Cash or card?',
  hint_template = '결제 방법을 말해요 👉 "Card, please."',
  expected_keywords = ARRAY['card', 'cash', 'please', 'pay'],
  tts_text = 'That will be $48. Cash or card?',
  npc_line_variants = '["How would you like to pay?","Cash or card today?"]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000006', '66666666-6666-6666-6666-666666666666', 6, 'That will be $48. Cash or card?', '결제 방법을 말해요 👉 "Card, please."', ARRAY['card', 'cash', 'please', 'pay'], 'That will be $48. Cash or card?', '["How would you like to pay?","Cash or card today?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like a gift receipt?',
  hint_template = '선물 영수증 여부를 말해요 👉 "Yes, please."',
  expected_keywords = ARRAY['yes', 'please', 'receipt', 'gift', 'no'],
  tts_text = 'Would you like a gift receipt?',
  npc_line_variants = '["Gift receipt?","Do you need this wrapped?"]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000007', '66666666-6666-6666-6666-666666666666', 7, 'Would you like a gift receipt?', '선물 영수증 여부를 말해요 👉 "Yes, please."', ARRAY['yes', 'please', 'receipt', 'gift', 'no'], 'Would you like a gift receipt?', '["Gift receipt?","Do you need this wrapped?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like a bag for this?',
  hint_template = '봉투가 필요한지 말해요 👉 "Yes, please."',
  expected_keywords = ARRAY['yes', 'please', 'bag', 'no', 'thanks'],
  tts_text = 'Would you like a bag for this?',
  npc_line_variants = '["Bag?","Do you need a shopping bag?"]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000008', '66666666-6666-6666-6666-666666666666', 8, 'Would you like a bag for this?', '봉투가 필요한지 말해요 👉 "Yes, please."', ARRAY['yes', 'please', 'bag', 'no', 'thanks'], 'Would you like a bag for this?', '["Bag?","Do you need a shopping bag?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 8
);

UPDATE dialogue_steps SET
  npc_line = 'You can return this within 14 days with the receipt.',
  hint_template = '이해했다고 말해요 👉 "Okay, thank you. I will keep the receipt."',
  expected_keywords = ARRAY['okay', 'thank', 'receipt', 'understand', 'keep'],
  tts_text = 'You can return this within 14 days with the receipt.',
  npc_line_variants = '["Please keep the receipt for returns.","Returns are accepted within two weeks."]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 9;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000009', '66666666-6666-6666-6666-666666666666', 9, 'You can return this within 14 days with the receipt.', '이해했다고 말해요 👉 "Okay, thank you. I will keep the receipt."', ARRAY['okay', 'thank', 'receipt', 'understand', 'keep'], 'You can return this within 14 days with the receipt.', '["Please keep the receipt for returns.","Returns are accepted within two weeks."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 9
);

UPDATE dialogue_steps SET
  npc_line = 'Here''s your bag. Have a nice day!',
  hint_template = '작별 인사를 해요 👉 "Thank you!"',
  expected_keywords = ARRAY['thank you', 'thanks', 'you too'],
  tts_text = 'Here''s your bag. Have a nice day!',
  npc_line_variants = '["Enjoy it!","Have a good day!"]'::jsonb
WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 10;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '66666666-1111-4111-a111-000000000010', '66666666-6666-6666-6666-666666666666', 10, 'Here''s your bag. Have a nice day!', '작별 인사를 해요 👉 "Thank you!"', ARRAY['thank you', 'thanks', 'you too'], 'Here''s your bag. Have a nice day!', '["Enjoy it!","Have a good day!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '66666666-6666-6666-6666-666666666666' AND step_order = 10
);

UPDATE dialogue_steps SET
  npc_line = 'Hello! How can I help you today?',
  hint_template = '증상을 설명해요 👉 "I have a headache." / "I need something for a cold."',
  expected_keywords = ARRAY['headache', 'cold', 'fever', 'cough', 'pain', 'stomachache', 'sore throat', 'i have', 'i need', 'something for'],
  tts_text = 'Hello! How can I help you today?',
  npc_line_variants = '["Hi there! What can I help you with today?","Good afternoon! What brings you in today?"]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000001', '77777777-7777-7777-7777-777777777777', 1, 'Hello! How can I help you today?', '증상을 설명해요 👉 "I have a headache." / "I need something for a cold."', ARRAY['headache', 'cold', 'fever', 'cough', 'pain', 'stomachache', 'sore throat', 'i have', 'i need', 'something for'], 'Hello! How can I help you today?', '["Hi there! What can I help you with today?","Good afternoon! What brings you in today?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'I see. How long have you had these symptoms?',
  hint_template = '기간을 말해요 👉 "Since this morning." / "For about two days."',
  expected_keywords = ARRAY['since', 'morning', 'yesterday', 'days', 'hours', 'today', 'a few', 'for about', 'started'],
  tts_text = 'I see. How long have you had these symptoms?',
  npc_line_variants = '["How long have those symptoms been going on?","When did this start for you?"]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000002', '77777777-7777-7777-7777-777777777777', 2, 'I see. How long have you had these symptoms?', '기간을 말해요 👉 "Since this morning." / "For about two days."', ARRAY['since', 'morning', 'yesterday', 'days', 'hours', 'today', 'a few', 'for about', 'started'], 'I see. How long have you had these symptoms?', '["How long have those symptoms been going on?","When did this start for you?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'Are you currently taking any other medications?',
  hint_template = '복용 중인 약 여부를 말해요 👉 "No, I''m not taking anything." / "Just vitamins."',
  expected_keywords = ARRAY['no', 'not', 'nothing', 'none', 'just', 'vitamins', 'only', 'taking', 'medication', 'anything'],
  tts_text = 'Are you currently taking any other medications?',
  npc_line_variants = '["Are you taking any other medications at the moment?","Is there anything else you''re currently on — prescriptions, supplements?"]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000003', '77777777-7777-7777-7777-777777777777', 3, 'Are you currently taking any other medications?', '복용 중인 약 여부를 말해요 👉 "No, I''m not taking anything." / "Just vitamins."', ARRAY['no', 'not', 'nothing', 'none', 'just', 'vitamins', 'only', 'taking', 'medication', 'anything'], 'Are you currently taking any other medications?', '["Are you taking any other medications at the moment?","Is there anything else you''re currently on — prescriptions, supplements?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'I recommend this ibuprofen. Take one tablet every 8 hours with food. Does that work for you?',
  hint_template = '이해했다고 말해요 👉 "Yes, that works." / "Okay, thank you. How much is it?"',
  expected_keywords = ARRAY['yes', 'okay', 'sure', 'thank you', 'how much', 'price', 'cost', 'that works', 'understand', 'fine'],
  tts_text = 'I recommend this ibuprofen. Take one tablet every 8 hours with food. Does that work for you?',
  npc_line_variants = '["I''d suggest this ibuprofen — one tablet every 8 hours with food. Does that sound okay?","This ibuprofen should do the trick. One tablet every 8 hours with a meal. All good?"]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000004', '77777777-7777-7777-7777-777777777777', 4, 'I recommend this ibuprofen. Take one tablet every 8 hours with food. Does that work for you?', '이해했다고 말해요 👉 "Yes, that works." / "Okay, thank you. How much is it?"', ARRAY['yes', 'okay', 'sure', 'thank you', 'how much', 'price', 'cost', 'that works', 'understand', 'fine'], 'I recommend this ibuprofen. Take one tablet every 8 hours with food. Does that work for you?', '["I''d suggest this ibuprofen — one tablet every 8 hours with food. Does that sound okay?","This ibuprofen should do the trick. One tablet every 8 hours with a meal. All good?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'It''s $9.99. Is there anything else I can help you with today?',
  hint_template = '마무리해요 👉 "No, that''s all. Thank you!" / "That''s everything, thanks."',
  expected_keywords = ARRAY['no', 'that''s all', 'everything', 'thanks', 'thank you', 'nothing else', 'that''s it', 'all good'],
  tts_text = 'It''s $9.99. Is there anything else I can help you with today?',
  npc_line_variants = '["That''s $9.99. Is there anything else I can do for you?","Your total comes to $9.99. Anything else you need today?"]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000005', '77777777-7777-7777-7777-777777777777', 5, 'It''s $9.99. Is there anything else I can help you with today?', '마무리해요 👉 "No, that''s all. Thank you!" / "That''s everything, thanks."', ARRAY['no', 'that''s all', 'everything', 'thanks', 'thank you', 'nothing else', 'that''s it', 'all good'], 'It''s $9.99. Is there anything else I can help you with today?', '["That''s $9.99. Is there anything else I can do for you?","Your total comes to $9.99. Anything else you need today?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'Do you have any questions about how to take this?',
  hint_template = '이해했다고 말해요 👉 "No, I understand. Thank you."',
  expected_keywords = ARRAY['no', 'understand', 'thank', 'okay', 'clear'],
  tts_text = 'Do you have any questions about how to take this?',
  npc_line_variants = '["Any questions about the dosage?","Does that all make sense?"]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000006', '77777777-7777-7777-7777-777777777777', 6, 'Do you have any questions about how to take this?', '이해했다고 말해요 👉 "No, I understand. Thank you."', ARRAY['no', 'understand', 'thank', 'okay', 'clear'], 'Do you have any questions about how to take this?', '["Any questions about the dosage?","Does that all make sense?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Do not take more than the recommended dose. Is that clear?',
  hint_template = '이해했다고 말해요 👉 "Yes, that is clear."',
  expected_keywords = ARRAY['yes', 'clear', 'understand', 'okay', 'dose'],
  tts_text = 'Do not take more than the recommended dose. Is that clear?',
  npc_line_variants = '["Please follow the dose on the label.","Is the dosage clear?"]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000007', '77777777-7777-7777-7777-777777777777', 7, 'Do not take more than the recommended dose. Is that clear?', '이해했다고 말해요 👉 "Yes, that is clear."', ARRAY['yes', 'clear', 'understand', 'okay', 'dose'], 'Do not take more than the recommended dose. Is that clear?', '["Please follow the dose on the label.","Is the dosage clear?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like a bag for the medicine?',
  hint_template = '봉투가 필요한지 말해요 👉 "Yes, please."',
  expected_keywords = ARRAY['yes', 'please', 'bag', 'no'],
  tts_text = 'Would you like a bag for the medicine?',
  npc_line_variants = '["Bag?","Do you need a small bag?"]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000008', '77777777-7777-7777-7777-777777777777', 8, 'Would you like a bag for the medicine?', '봉투가 필요한지 말해요 👉 "Yes, please."', ARRAY['yes', 'please', 'bag', 'no'], 'Would you like a bag for the medicine?', '["Bag?","Do you need a small bag?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 8
);

UPDATE dialogue_steps SET
  npc_line = 'If the headache gets worse, please see a doctor.',
  hint_template = '알겠다고 말해요 👉 "Okay, I will. Thank you."',
  expected_keywords = ARRAY['okay', 'will', 'thank', 'doctor', 'understand'],
  tts_text = 'If the headache gets worse, please see a doctor.',
  npc_line_variants = '["Please get help if it gets worse.","See a doctor if the pain continues."]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 9;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000009', '77777777-7777-7777-7777-777777777777', 9, 'If the headache gets worse, please see a doctor.', '알겠다고 말해요 👉 "Okay, I will. Thank you."', ARRAY['okay', 'will', 'thank', 'doctor', 'understand'], 'If the headache gets worse, please see a doctor.', '["Please get help if it gets worse.","See a doctor if the pain continues."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 9
);

UPDATE dialogue_steps SET
  npc_line = 'Feel better soon!',
  hint_template = '작별 인사를 해요 👉 "Thank you, I will."',
  expected_keywords = ARRAY['thank you', 'thanks', 'will'],
  tts_text = 'Feel better soon!',
  npc_line_variants = '["Take care!","I hope you feel better soon."]'::jsonb
WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 10;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '77777777-1111-4111-a111-000000000010', '77777777-7777-7777-7777-777777777777', 10, 'Feel better soon!', '작별 인사를 해요 👉 "Thank you, I will."', ARRAY['thank you', 'thanks', 'will'], 'Feel better soon!', '["Take care!","I hope you feel better soon."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '77777777-7777-7777-7777-777777777777' AND step_order = 10
);

UPDATE dialogue_steps SET
  npc_line = 'Hi! Are you here to pick up an order?',
  hint_template = '픽업하러 왔다고 말해요 👉 "Yes, I am here to pick up an order."',
  expected_keywords = ARRAY['yes', 'pick up', 'order', 'here', 'pickup'],
  tts_text = 'Hi! Are you here to pick up an order?',
  npc_line_variants = '["Pickup?","Are you collecting a takeout order?"]'::jsonb
WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '88888888-1111-4111-a111-000000000001', '88888888-8888-8888-8888-888888888888', 1, 'Hi! Are you here to pick up an order?', '픽업하러 왔다고 말해요 👉 "Yes, I am here to pick up an order."', ARRAY['yes', 'pick up', 'order', 'here', 'pickup'], 'Hi! Are you here to pick up an order?', '["Pickup?","Are you collecting a takeout order?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'What name is the order under?',
  hint_template = '이름을 말해요 👉 "It is under Kim."',
  expected_keywords = ARRAY['under', 'kim', 'name', 'it''s', 'order'],
  tts_text = 'What name is the order under?',
  npc_line_variants = '["Name for the order?","Whose order is it?"]'::jsonb
WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '88888888-1111-4111-a111-000000000002', '88888888-8888-8888-8888-888888888888', 2, 'What name is the order under?', '이름을 말해요 👉 "It is under Kim."', ARRAY['under', 'kim', 'name', 'it''s', 'order'], 'What name is the order under?', '["Name for the order?","Whose order is it?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'Let me check. Did you order pasta or a burger?',
  hint_template = '주문한 음식을 말해요 👉 "I ordered the pasta."',
  expected_keywords = ARRAY['pasta', 'burger', 'ordered', 'order'],
  tts_text = 'Let me check. Did you order pasta or a burger?',
  npc_line_variants = '["Pasta or burger?","What did you order?"]'::jsonb
WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '88888888-1111-4111-a111-000000000003', '88888888-8888-8888-8888-888888888888', 3, 'Let me check. Did you order pasta or a burger?', '주문한 음식을 말해요 👉 "I ordered the pasta."', ARRAY['pasta', 'burger', 'ordered', 'order'], 'Let me check. Did you order pasta or a burger?', '["Pasta or burger?","What did you order?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like any sauce or extra napkins?',
  hint_template = '필요한 것을 말해요 👉 "Yes, extra napkins, please."',
  expected_keywords = ARRAY['yes', 'please', 'sauce', 'napkins', 'no'],
  tts_text = 'Would you like any sauce or extra napkins?',
  npc_line_variants = '["Sauce or napkins?","Anything else with that?"]'::jsonb
WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '88888888-1111-4111-a111-000000000004', '88888888-8888-8888-8888-888888888888', 4, 'Would you like any sauce or extra napkins?', '필요한 것을 말해요 👉 "Yes, extra napkins, please."', ARRAY['yes', 'please', 'sauce', 'napkins', 'no'], 'Would you like any sauce or extra napkins?', '["Sauce or napkins?","Anything else with that?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'That will be $16.40. Cash or card?',
  hint_template = '결제 방법을 말해요 👉 "Card, please."',
  expected_keywords = ARRAY['card', 'cash', 'please', 'pay'],
  tts_text = 'That will be $16.40. Cash or card?',
  npc_line_variants = '["How would you like to pay?","Cash or card?"]'::jsonb
WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '88888888-1111-4111-a111-000000000005', '88888888-8888-8888-8888-888888888888', 5, 'That will be $16.40. Cash or card?', '결제 방법을 말해요 👉 "Card, please."', ARRAY['card', 'cash', 'please', 'pay'], 'That will be $16.40. Cash or card?', '["How would you like to pay?","Cash or card?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'Would you like a receipt?',
  hint_template = '영수증 여부를 말해요 👉 "Yes, please."',
  expected_keywords = ARRAY['yes', 'please', 'receipt', 'no'],
  tts_text = 'Would you like a receipt?',
  npc_line_variants = '["Receipt?","Do you need a receipt?"]'::jsonb
WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '88888888-1111-4111-a111-000000000006', '88888888-8888-8888-8888-888888888888', 6, 'Would you like a receipt?', '영수증 여부를 말해요 👉 "Yes, please."', ARRAY['yes', 'please', 'receipt', 'no'], 'Would you like a receipt?', '["Receipt?","Do you need a receipt?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Please check the bag before you leave.',
  hint_template = '확인했다고 말해요 👉 "Okay, thank you. It looks good."',
  expected_keywords = ARRAY['okay', 'thank', 'good', 'check', 'looks'],
  tts_text = 'Please check the bag before you leave.',
  npc_line_variants = '["Make sure everything is in the bag.","Is the order complete?"]'::jsonb
WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '88888888-1111-4111-a111-000000000007', '88888888-8888-8888-8888-888888888888', 7, 'Please check the bag before you leave.', '확인했다고 말해요 👉 "Okay, thank you. It looks good."', ARRAY['okay', 'thank', 'good', 'check', 'looks'], 'Please check the bag before you leave.', '["Make sure everything is in the bag.","Is the order complete?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'Enjoy your meal! Have a nice day!',
  hint_template = '작별 인사를 해요 👉 "Thank you, you too!"',
  expected_keywords = ARRAY['thank you', 'thanks', 'you too'],
  tts_text = 'Enjoy your meal! Have a nice day!',
  npc_line_variants = '["Enjoy!","Have a good one!"]'::jsonb
WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '88888888-1111-4111-a111-000000000008', '88888888-8888-8888-8888-888888888888', 8, 'Enjoy your meal! Have a nice day!', '작별 인사를 해요 👉 "Thank you, you too!"', ARRAY['thank you', 'thanks', 'you too'], 'Enjoy your meal! Have a nice day!', '["Enjoy!","Have a good one!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '88888888-8888-8888-8888-888888888888' AND step_order = 8
);

UPDATE dialogue_steps SET
  npc_line = 'Good afternoon. Passport, please.',
  hint_template = '여권을 건네며 말해요 👉 "Here is my passport."',
  expected_keywords = ARRAY['here', 'passport', 'please'],
  tts_text = 'Good afternoon. Passport, please.',
  npc_line_variants = '["May I see your passport?","Passport, please."]'::jsonb
WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 1;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '99999999-1111-4111-a111-000000000001', '99999999-9999-9999-9999-999999999999', 1, 'Good afternoon. Passport, please.', '여권을 건네며 말해요 👉 "Here is my passport."', ARRAY['here', 'passport', 'please'], 'Good afternoon. Passport, please.', '["May I see your passport?","Passport, please."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 1
);

UPDATE dialogue_steps SET
  npc_line = 'What is the purpose of your visit?',
  hint_template = '방문 목적을 말해요 👉 "I am here for tourism."',
  expected_keywords = ARRAY['tourism', 'travel', 'visit', 'vacation', 'business', 'here'],
  tts_text = 'What is the purpose of your visit?',
  npc_line_variants = '["Business or tourism?","Why are you visiting?"]'::jsonb
WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 2;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '99999999-1111-4111-a111-000000000002', '99999999-9999-9999-9999-999999999999', 2, 'What is the purpose of your visit?', '방문 목적을 말해요 👉 "I am here for tourism."', ARRAY['tourism', 'travel', 'visit', 'vacation', 'business', 'here'], 'What is the purpose of your visit?', '["Business or tourism?","Why are you visiting?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 2
);

UPDATE dialogue_steps SET
  npc_line = 'How long will you stay?',
  hint_template = '체류 기간을 말해요 👉 "For one week."',
  expected_keywords = ARRAY['week', 'days', 'stay', 'for', 'one', 'two'],
  tts_text = 'How long will you stay?',
  npc_line_variants = '["How many days?","Length of stay?"]'::jsonb
WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 3;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '99999999-1111-4111-a111-000000000003', '99999999-9999-9999-9999-999999999999', 3, 'How long will you stay?', '체류 기간을 말해요 👉 "For one week."', ARRAY['week', 'days', 'stay', 'for', 'one', 'two'], 'How long will you stay?', '["How many days?","Length of stay?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 3
);

UPDATE dialogue_steps SET
  npc_line = 'Where will you be staying?',
  hint_template = '숙소를 말해요 👉 "At a hotel in Manhattan."',
  expected_keywords = ARRAY['hotel', 'manhattan', 'stay', 'at', 'address'],
  tts_text = 'Where will you be staying?',
  npc_line_variants = '["Where are you staying?","Hotel or with friends?"]'::jsonb
WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 4;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '99999999-1111-4111-a111-000000000004', '99999999-9999-9999-9999-999999999999', 4, 'Where will you be staying?', '숙소를 말해요 👉 "At a hotel in Manhattan."', ARRAY['hotel', 'manhattan', 'stay', 'at', 'address'], 'Where will you be staying?', '["Where are you staying?","Hotel or with friends?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 4
);

UPDATE dialogue_steps SET
  npc_line = 'Do you have anything to declare?',
  hint_template = '신고할 물건이 없다고 말해요 👉 "No, nothing to declare."',
  expected_keywords = ARRAY['no', 'nothing', 'declare', 'none'],
  tts_text = 'Do you have anything to declare?',
  npc_line_variants = '["Anything to declare?","Are you bringing in any food or goods?"]'::jsonb
WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 5;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '99999999-1111-4111-a111-000000000005', '99999999-9999-9999-9999-999999999999', 5, 'Do you have anything to declare?', '신고할 물건이 없다고 말해요 👉 "No, nothing to declare."', ARRAY['no', 'nothing', 'declare', 'none'], 'Do you have anything to declare?', '["Anything to declare?","Are you bringing in any food or goods?"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 5
);

UPDATE dialogue_steps SET
  npc_line = 'Please look at the camera.',
  hint_template = '알겠다고 말해요 👉 "Okay."',
  expected_keywords = ARRAY['okay', 'sure', 'yes', 'camera'],
  tts_text = 'Please look at the camera.',
  npc_line_variants = '["Look this way, please.","Face the camera."]'::jsonb
WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 6;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '99999999-1111-4111-a111-000000000006', '99999999-9999-9999-9999-999999999999', 6, 'Please look at the camera.', '알겠다고 말해요 👉 "Okay."', ARRAY['okay', 'sure', 'yes', 'camera'], 'Please look at the camera.', '["Look this way, please.","Face the camera."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 6
);

UPDATE dialogue_steps SET
  npc_line = 'Here is your passport. Welcome.',
  hint_template = '감사 인사를 해요 👉 "Thank you."',
  expected_keywords = ARRAY['thank you', 'thanks'],
  tts_text = 'Here is your passport. Welcome.',
  npc_line_variants = '["Welcome.","You are all set."]'::jsonb
WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 7;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '99999999-1111-4111-a111-000000000007', '99999999-9999-9999-9999-999999999999', 7, 'Here is your passport. Welcome.', '감사 인사를 해요 👉 "Thank you."', ARRAY['thank you', 'thanks'], 'Here is your passport. Welcome.', '["Welcome.","You are all set."]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 7
);

UPDATE dialogue_steps SET
  npc_line = 'Baggage claim is downstairs. Enjoy your trip!',
  hint_template = '작별 인사를 해요 👉 "Thank you, I will."',
  expected_keywords = ARRAY['thank you', 'thanks', 'will'],
  tts_text = 'Baggage claim is downstairs. Enjoy your trip!',
  npc_line_variants = '["Have a good trip!","Enjoy your stay!"]'::jsonb
WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 8;

INSERT INTO dialogue_steps (id, scenario_id, step_order, npc_line, hint_template, expected_keywords, tts_text, npc_line_variants)
SELECT '99999999-1111-4111-a111-000000000008', '99999999-9999-9999-9999-999999999999', 8, 'Baggage claim is downstairs. Enjoy your trip!', '작별 인사를 해요 👉 "Thank you, I will."', ARRAY['thank you', 'thanks', 'will'], 'Baggage claim is downstairs. Enjoy your trip!', '["Have a good trip!","Enjoy your stay!"]'::jsonb
WHERE NOT EXISTS (
  SELECT 1 FROM dialogue_steps WHERE scenario_id = '99999999-9999-9999-9999-999999999999' AND step_order = 8
);
