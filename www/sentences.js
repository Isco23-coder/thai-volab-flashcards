// Sentence patterns for the Sentences tab.
// parts: a Thai word from the deck (several words separated by spaces), '@S' (subject: ผม or ฉัน),
//        '@P' (polite particle: ครับ, or ค่ะ / คะ), or {s: 'slotName'}.
// slot options: [thai, english]; Thai may be several deck words separated by spaces.
// A slot with `by` takes its options (and label) from the choice made in another slot.
// Every Thai word here must exist in the deck: tools/check_sentences.js verifies it.
window.PATTERNS = [
  {
    chip: 'I want…', en: 'I want to {verb} {obj}.',
    parts: ['@S', 'อยาก', { s: 'verb' }, { s: 'obj' }, '@P'],
    slots: {
      verb: { label: 'VERB', opts: [['กิน', 'eat'], ['ดื่ม', 'drink'], ['ไป', 'go'], ['ซื้อ', 'buy']] },
      obj: {
        by: 'verb',
        labels: { 'กิน': 'FOOD', 'ดื่ม': 'DRINK', 'ไป': 'PLACE', 'ซื้อ': 'THING' },
        opts: {
          'กิน': [['ข้าวผัด', 'fried rice'], ['ส้มตำ', 'papaya salad'], ['ต้มยำ', 'tom yum'], ['ผัดไทย', 'pad thai'], ['ก๋วยเตี๋ยว', 'noodles'], ['ข้าวเหนียว', 'sticky rice'], ['ผลไม้', 'fruit'], ['ขนมปัง', 'bread']],
          'ดื่ม': [['น้ำ', 'water'], ['กาแฟ', 'coffee'], ['ชา', 'tea'], ['เบียร์', 'beer'], ['น้ำส้ม', 'orange juice'], ['นม', 'milk'], ['น้ำเปล่า', 'plain water']],
          'ไป': [['ทะเล', 'to the sea'], ['ตลาด', 'to the market'], ['ห้าง', 'to the mall'], ['สนามบิน', 'to the airport'], ['โรงพยาบาล', 'to the hospital'], ['บ้าน', 'home']],
          'ซื้อ': [['เสื้อ', 'a shirt'], ['รองเท้า', 'shoes'], ['ของฝาก', 'souvenirs'], ['ร่ม', 'an umbrella'], ['ตั๋ว', 'a ticket'], ['กระเป๋า', 'a bag']]
        }
      }
    }
  },
  {
    chip: 'Where is…?', en: 'Where is {place}?', q: true,
    parts: [{ s: 'place' }, 'อยู่ที่ไหน', '@P'],
    slots: {
      place: { label: 'PLACE', opts: [['ห้องน้ำ', 'the toilet'], ['สถานี', 'the station'], ['ตลาด', 'the market'], ['โรงแรม', 'the hotel'], ['ร้านขายยา', 'the pharmacy'], ['ธนาคาร', 'the bank'], ['ทางออก', 'the exit'], ['ร้านสะดวกซื้อ', 'the convenience store'], ['โรงพยาบาล', 'the hospital'], ['ลิฟต์', 'the lift']] }
    }
  },
  {
    chip: 'Do you have…?', en: 'Do you have {thing}?', q: true,
    parts: ['มี', { s: 'thing' }, 'ไหม', '@P'],
    slots: {
      thing: { label: 'THING', opts: [['น้ำ', 'water'], ['ห้องพัก', 'a room'], ['ไวไฟ', 'wifi'], ['เมนู', 'a menu'], ['ถุง', 'a bag'], ['เงินทอน', 'change'], ['ร่ม', 'an umbrella'], ['ยา', 'medicine']] }
    }
  },
  {
    chip: 'I like…', en: 'I {feel} {thing}.',
    parts: ['@S', { s: 'feel' }, { s: 'thing' }, '@P'],
    slots: {
      feel: { label: 'FEELING', opts: [['ชอบ', 'like'], ['ไม่ชอบ', "don't like"], ['รัก', 'love']] },
      thing: { label: 'WHAT', opts: [['อาหาร ไทย', 'Thai food'], ['อาหาร เผ็ด', 'spicy food'], ['กาแฟ', 'coffee'], ['ทะเล', 'the sea'], ['หมา', 'dogs'], ['แมว', 'cats'], ['ฝน', 'the rain'], ['ฟังเพลง', 'listening to music']] }
    }
  },
  {
    chip: 'Can I have…?', en: 'Can I have {thing}, please?',
    parts: ['ขอ', { s: 'thing' }, 'หน่อย', '@P'],
    slots: {
      thing: { label: 'THING', opts: [['น้ำ', 'some water'], ['น้ำแข็ง', 'some ice'], ['เมนู', 'the menu'], ['ช้อน', 'a spoon'], ['ตะเกียบ', 'chopsticks'], ['น้ำเปล่า', 'plain water'], ['ข้าว', 'rice'], ['กาแฟ', 'a coffee']] }
    }
  },
  {
    chip: 'How much…?', en: 'How much is {thing}?', q: true,
    parts: [{ s: 'thing' }, 'เท่าไหร่', '@P'],
    slots: {
      thing: { label: 'THING', opts: [['อัน นี้', 'this one'], ['เสื้อ ตัว นี้', 'this shirt'], ['ห้องพัก', 'the room'], ['ตั๋ว', 'a ticket'], ['ค่าโดยสาร', 'the fare'], ['ค่าเช่า', 'the rent']] }
    }
  },
  {
    chip: "I'm going…", en: "{when}, I'm going {place}.",
    parts: [{ s: 'when' }, '@S', 'จะ', 'ไป', { s: 'place' }, '@P'],
    slots: {
      when: { label: 'WHEN', opts: [['พรุ่งนี้', 'Tomorrow'], ['วันนี้', 'Today'], ['ตอนนี้', 'Now'], ['ตอนเย็น', 'This evening']] },
      place: { label: 'WHERE', opts: [['ตลาด', 'to the market'], ['ชายหาด', 'to the beach'], ['ทำงาน', 'to work'], ['โรงเรียน', 'to school'], ['เชียงใหม่', 'to Chiang Mai'], ['กรุงเทพ', 'to Bangkok'], ['บ้าน', 'home']] }
    }
  },
  {
    chip: 'Have you…yet?', en: 'Have you {act} yet?', q: true,
    parts: [{ s: 'act' }, 'หรือ', 'ยัง', '@P'],
    slots: {
      act: { label: 'ACTION', opts: [['กิน ข้าว', 'eaten'], ['อาบน้ำ', 'showered'], ['ถึง', 'arrived'], ['ตื่น', 'woken up'], ['เสร็จ', 'finished'], ['จ่าย เงิน', 'paid']] }
    }
  },
  {
    chip: 'I can / can’t…', en: 'I {mod} {act}.',
    parts: ['@S', { s: 'act' }, { s: 'mod' }, '@P'],
    slots: {
      act: { label: 'ACTION', opts: [['พูด ภาษาไทย', 'speak Thai'], ['กิน เผ็ด', 'eat spicy food'], ['ขับ รถ', 'drive'], ['ว่ายน้ำ', 'swim'], ['ไป', 'go'], ['นอน', 'sleep']] },
      mod: { label: 'CAN?', opts: [['ได้', 'can'], ['ไม่ได้', "can't"]] }
    }
  },
  {
    chip: 'It’s very…', en: '{thing} is very {adj}.',
    parts: [{ s: 'thing' }, { s: 'adj' }, 'มาก', '@P'],
    slots: {
      thing: { label: 'WHAT', opts: [['อาหาร', 'The food'], ['อากาศ', 'The weather'], ['ห้อง นี้', 'This room'], ['ที่นี่', 'This place']] },
      adj: {
        by: 'thing', labels: {},
        opts: {
          'อาหาร': [['อร่อย', 'delicious'], ['เผ็ด', 'spicy'], ['แพง', 'expensive'], ['ถูก', 'cheap'], ['หวาน', 'sweet'], ['เค็ม', 'salty']],
          'อากาศ': [['ร้อน', 'hot'], ['หนาว', 'cold'], ['ดี', 'nice']],
          'ห้อง นี้': [['สะอาด', 'clean'], ['สวย', 'beautiful'], ['ใหญ่', 'big'], ['เล็ก', 'small'], ['แพง', 'expensive']],
          'ที่นี่': [['สวย', 'beautiful'], ['สนุก', 'fun'], ['เงียบ', 'quiet'], ['ไกล', 'far'], ['ร้อน', 'hot']]
        }
      }
    }
  },
  {
    chip: 'I have…', en: 'I {mod} {thing}.',
    parts: ['@S', { s: 'mod' }, { s: 'thing' }, '@P'],
    slots: {
      mod: { label: 'HAVE?', opts: [['มี', 'have'], ['ไม่มี', "don't have"]] },
      thing: { label: 'WHAT', opts: [['เวลา', 'time'], ['เงิน', 'money'], ['แฟน', 'a girlfriend / boyfriend'], ['พี่ชาย', 'an older brother'], ['ลูก', 'children'], ['รถ', 'a car'], ['หมา', 'a dog']] }
    }
  },
  {
    chip: "Let's…", en: "Let's {act}!",
    parts: [{ s: 'act' }, 'กัน', 'เถอะ', '@P'],
    slots: {
      act: { label: 'ACTION', opts: [['ไป', 'go'], ['กิน ข้าว', 'eat'], ['ไปเที่ยว', 'go out'], ['กลับ บ้าน', 'go home'], ['ดูหนัง', 'watch a movie'], ['เดิน', 'walk']] }
    }
  },
  {
    chip: 'Don’t…', en: "Don't {act}!",
    parts: ['อย่า', { s: 'act' }, 'นะ', '@P'],
    slots: {
      act: { label: 'ACTION', opts: [['ลืม', 'forget'], ['ห่วง', 'worry'], ['กลัว', 'be afraid'], ['ร้องไห้', 'cry'], ['ไป', 'go'], ['ขับ รถ เร็ว', 'drive fast']] }
    }
  },
  {
    chip: 'Could you…?', en: 'Could you {act}, please?',
    parts: ['ช่วย', { s: 'act' }, 'หน่อย', '@P'],
    slots: {
      act: { label: 'ACTION', opts: [['พูดช้าๆ', 'speak slowly'], ['พูดอีกที', 'say it again'], ['ถ่ายรูป', 'take a photo'], ['เปิด แอร์', 'turn on the air-con'], ['ปิดไฟ', 'turn off the light'], ['รอ', 'wait'], ['ลดราคา', 'lower the price']] }
    }
  },
  {
    chip: 'Is it…?', en: 'Is it {adj}?', q: true,
    parts: [{ s: 'adj' }, 'ไหม', '@P'],
    slots: {
      adj: { label: 'DESCRIBE', opts: [['เผ็ด', 'spicy'], ['ไกล', 'far'], ['แพง', 'expensive'], ['อร่อย', 'delicious'], ['ร้อน', 'hot'], ['ยาก', 'difficult'], ['ใกล้', 'near']] }
    }
  },
  {
    chip: 'I am / am not…', en: 'I {neg} {state}.',
    parts: ['@S', { s: 'neg' }, { s: 'state' }, '@P'],
    slots: {
      neg: { label: 'YES / NOT', opts: [['', 'am'], ['ไม่', 'am not']] },
      state: { label: 'HOW YOU FEEL', opts: [['หิว', 'hungry'], ['อิ่ม', 'full'], ['เหนื่อย', 'tired'], ['ง่วง', 'sleepy'], ['ป่วย', 'sick'], ['ดีใจ', 'happy'], ['หนาว', 'cold'], ['ร้อน', 'hot'], ['ยุ่ง', 'busy'], ['ว่าง', 'free'], ['แน่ใจ', 'sure']] }
    }
  },
  {
    chip: 'I need…', en: 'I need {thing}.',
    parts: ['@S', 'ต้องการ', { s: 'thing' }, '@P'],
    slots: {
      thing: { label: 'WHAT', opts: [['ยา', 'medicine'], ['หมอ', 'a doctor'], ['แท็กซี่', 'a taxi'], ['ห้องพัก', 'a room'], ['เวลา', 'time'], ['ถุง', 'a bag'], ['เงินทอน', 'change']] }
    }
  },
  {
    chip: "I'll have…", en: "I'll have {num} {cls} {item}.",
    parts: ['เอา', { s: 'item' }, { s: 'num' }, { s: 'cls' }, '@P'],
    slots: {
      item: { label: 'ORDER', opts: [['กาแฟ', 'coffee'], ['ชา', 'tea'], ['น้ำ', 'water'], ['เบียร์', 'beer'], ['ข้าวผัด', 'fried rice'], ['ส้มตำ', 'papaya salad'], ['ก๋วยเตี๋ยว', 'noodles']] },
      num: { label: 'HOW MANY', opts: [['หนึ่ง', 'one'], ['สอง', 'two'], ['สาม', 'three']] },
      cls: {
        by: 'item', labels: {},
        opts: {
          'กาแฟ': [['แก้ว', 'glass(es) of']], 'ชา': [['แก้ว', 'glass(es) of']], 'น้ำ': [['ขวด', 'bottle(s) of']], 'เบียร์': [['ขวด', 'bottle(s) of']],
          'ข้าวผัด': [['จาน', 'plate(s) of']], 'ส้มตำ': [['จาน', 'plate(s) of']], 'ก๋วยเตี๋ยว': [['ชาม', 'bowl(s) of']]
        }
      }
    }
  },
  {
    chip: 'Is there…nearby?', en: 'Is there {place} around here?', q: true,
    parts: ['แถวนี้', 'มี', { s: 'place' }, 'ไหม', '@P'],
    slots: {
      place: { label: 'PLACE', opts: [['ร้านขายยา', 'a pharmacy'], ['ร้านอาหาร', 'a restaurant'], ['ธนาคาร', 'a bank'], ['ตู้เอทีเอ็ม', 'an ATM'], ['ห้องน้ำ', 'a toilet'], ['ร้านสะดวกซื้อ', 'a convenience store'], ['โรงแรม', 'a hotel']] }
    }
  },
  {
    chip: 'How do I get to…?', en: 'How do I get to {place}?', q: true,
    parts: ['ไป', { s: 'place' }, 'ยังไง', '@P'],
    slots: {
      place: { label: 'PLACE', opts: [['สถานี', 'the station'], ['สนามบิน', 'the airport'], ['ตลาด', 'the market'], ['ทะเล', 'the sea'], ['โรงแรม', 'the hotel'], ['โรงพยาบาล', 'the hospital']] }
    }
  },
  {
    chip: 'Take me to… (taxi)', en: 'To {place}, please.',
    parts: ['ไป', { s: 'place' }, '@P'],
    slots: {
      place: { label: 'PLACE', opts: [['สนามบิน', 'the airport'], ['สถานี', 'the station'], ['โรงแรม', 'the hotel'], ['ห้าง', 'the mall'], ['โรงพยาบาล', 'the hospital'], ['ตลาด', 'the market']] }
    }
  },
  {
    chip: 'What time…?', en: 'What time does {thing} {act}?', q: true,
    parts: [{ s: 'thing' }, { s: 'act' }, 'กี่โมง', '@P'],
    slots: {
      thing: { label: 'WHAT', opts: [['ร้าน', 'the shop'], ['ห้าง', 'the mall'], ['ตลาด', 'the market'], ['ธนาคาร', 'the bank'], ['ร้านอาหาร', 'the restaurant']] },
      act: { label: 'OPEN / CLOSE', opts: [['เปิด', 'open'], ['ปิด', 'close']] }
    }
  },
  {
    chip: 'When…?', en: 'When {act}?', q: true,
    parts: [{ s: 'act' }, 'เมื่อไหร่', '@P'],
    slots: {
      act: { label: 'WHAT', opts: [['ถึง', 'do we arrive'], ['ไป', 'are we going'], ['กลับ', 'are you going back'], ['เริ่ม', 'does it start'], ['เสร็จ', 'will it be finished']] }
    }
  },
  {
    chip: "I'm from…", en: "I'm from {country}.",
    parts: ['@S', 'มา', 'จาก', { s: 'country' }, '@P'],
    slots: {
      country: { label: 'COUNTRY', opts: [['พม่า', 'Myanmar'], ['จีน', 'China'], ['ญี่ปุ่น', 'Japan'], ['เกาหลี', 'Korea'], ['ลาว', 'Laos'], ['เวียดนาม', 'Vietnam'], ['อินเดีย', 'India'], ['อเมริกา', 'America'], ['อังกฤษ', 'England']] }
    }
  },
  {
    chip: 'Can you speak…?', en: 'Can you speak {lang}?', q: true,
    parts: ['คุณ', 'พูด', 'ภาษา', { s: 'lang' }, 'ได้', 'ไหม', '@P'],
    slots: {
      lang: { label: 'LANGUAGE', opts: [['อังกฤษ', 'English'], ['ไทย', 'Thai'], ['จีน', 'Chinese'], ['ญี่ปุ่น', 'Japanese'], ['พม่า', 'Burmese'], ['เกาหลี', 'Korean']] }
    }
  },
  {
    chip: 'Can I…?', en: 'Can I {act}?', q: true,
    parts: [{ s: 'act' }, 'ได้', 'ไหม', '@P'],
    slots: {
      act: { label: 'ACTION', opts: [['ลอง', 'try it'], ['จ่าย ด้วย บัตร', 'pay by card'], ['ถ่ายรูป', 'take a photo'], ['เข้า', 'come in'], ['จอด รถ', 'park'], ['นั่ง', 'sit down']] }
    }
  },
  {
    chip: "I'm looking for…", en: "I'm looking for {thing}.",
    parts: ['@S', 'หา', { s: 'thing' }, 'อยู่', '@P'],
    slots: {
      thing: { label: 'WHAT', opts: [['ห้องน้ำ', 'the toilet'], ['กระเป๋าเงิน', 'my wallet'], ['กุญแจ', 'my keys'], ['มือถือ', 'my phone'], ['ที่พัก', 'a place to stay'], ['งาน', 'a job']] }
    }
  },
  {
    chip: 'I lost…', en: 'I lost {thing}.',
    parts: ['@S', 'ทำ', { s: 'thing' }, 'หาย', '@P'],
    slots: {
      thing: { label: 'WHAT', opts: [['กระเป๋าเงิน', 'my wallet'], ['มือถือ', 'my phone'], ['กุญแจ', 'my keys'], ['หนังสือเดินทาง', 'my passport'], ['บัตร', 'my card']] }
    }
  },
  {
    chip: 'It hurts…', en: 'I have {body}.',
    parts: ['@S', 'ปวด', { s: 'body' }, '@P'],
    slots: {
      body: { label: 'WHERE', opts: [['หัว', 'a headache'], ['ท้อง', 'a stomachache'], ['ฟัน', 'a toothache'], ['หลัง', 'back pain'], ['ขา', 'a sore leg']] }
    }
  },
  {
    chip: 'A bit too…', en: "It's a bit too {adj}.",
    parts: [{ s: 'adj' }, 'ไป', 'หน่อย', '@P'],
    slots: {
      adj: { label: 'DESCRIBE', opts: [['แพง', 'expensive'], ['เผ็ด', 'spicy'], ['หวาน', 'sweet'], ['ใหญ่', 'big'], ['เล็ก', 'small'], ['ไกล', 'far'], ['ร้อน', 'hot']] }
    }
  },
  {
    chip: 'I already…', en: "I've already {act}.",
    parts: ['@S', { s: 'act' }, 'แล้ว', '@P'],
    slots: {
      act: { label: 'ACTION', opts: [['กิน ข้าว', 'eaten'], ['จ่าย เงิน', 'paid'], ['จอง', 'booked'], ['ถึง', 'arrived'], ['เสร็จ', 'finished']] }
    }
  },
  {
    chip: 'Is it…or…?', en: 'Is it {a} or {b}?', q: true,
    parts: [{ s: 'a' }, 'หรือ', { s: 'b' }, '@P'],
    slots: {
      a: { label: 'FIRST', opts: [['ร้อน', 'hot'], ['เผ็ด', 'spicy'], ['ใกล้', 'near'], ['ถูก', 'cheap'], ['ใหม่', 'new']] },
      b: {
        by: 'a', labels: {},
        opts: { 'ร้อน': [['เย็น', 'cold']], 'เผ็ด': [['ไม่เผ็ด', 'not spicy']], 'ใกล้': [['ไกล', 'far']], 'ถูก': [['แพง', 'expensive']], 'ใหม่': [['เก่า', 'old']] }
      }
    }
  },
  {
    chip: 'Please don’t add…', en: "Please don't add {thing}.",
    parts: ['ไม่ใส่', { s: 'thing' }, '@P'],
    slots: {
      thing: { label: 'INGREDIENT', opts: [['พริก', 'chili'], ['น้ำตาล', 'sugar'], ['น้ำแข็ง', 'ice'], ['ผักชี', 'coriander'], ['กระเทียม', 'garlic'], ['หมู', 'pork'], ['ถั่ว', 'peanuts']] }
    }
  },
  {
    chip: 'I study / work…', en: 'I {act} {where}.',
    parts: ['@S', { s: 'act' }, 'ที่', { s: 'where' }, '@P'],
    slots: {
      act: { label: 'WHAT', opts: [['ทำงาน', 'work'], ['เรียน', 'study'], ['อยู่', 'live']] },
      where: { label: 'WHERE', opts: [['กรุงเทพ', 'in Bangkok'], ['เชียงใหม่', 'in Chiang Mai'], ['ภูเก็ต', 'in Phuket'], ['บริษัท', 'at a company'], ['โรงเรียน', 'at a school'], ['โรงแรม', 'at a hotel'], ['ร้านอาหาร', 'at a restaurant']] }
    }
  },
  {
    chip: 'Nice to meet…', en: '{greet}',
    parts: [{ s: 'greet' }, '@P'],
    slots: {
      greet: { label: 'SAY', opts: [['สวัสดี', 'Hello.'], ['ยินดีที่ได้รู้จัก', 'Nice to meet you.'], ['ขอบคุณ', 'Thank you.'], ['ขอโทษ', 'Sorry.'], ['ไม่เป็นไร', "It's okay."], ['ลาก่อน', 'Goodbye.']] }
    }
  }
];

// Situations for the pattern picker. Every chip above appears in exactly one group
// (tools/check_sentences.js verifies this); ‹ › in the app steps through them in this order.
window.PAT_GROUPS = [
  { name: 'Meeting people', icon: '👋', chips: ['Nice to meet…', "I'm from…", 'I study / work…', 'Can you speak…?', 'I am / am not…', 'I like…'] },
  { name: 'Food & shops', icon: '🍜', chips: ['I want…', 'Can I have…?', "I'll have…", 'Please don’t add…', 'Do you have…?', 'How much…?', 'Is it…or…?', 'A bit too…'] },
  { name: 'Getting around', icon: '🚕', chips: ['Where is…?', 'Is there…nearby?', 'How do I get to…?', 'Take me to… (taxi)', "I'm going…", "I'm looking for…"] },
  { name: 'Time & plans', icon: '⏰', chips: ['What time…?', 'When…?', 'Have you…yet?', 'I already…', "Let's…"] },
  { name: 'Help & problems', icon: '🆘', chips: ['I lost…', 'It hurts…', 'I need…', 'Could you…?', 'Don’t…'] },
  { name: 'Everyday', icon: '💬', chips: ['I have…', 'I can / can’t…', 'Can I…?', 'It’s very…', 'Is it…?'] }
];
