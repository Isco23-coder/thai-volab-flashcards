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
          'กิน': [['ข้าวผัด', 'fried rice'], ['ส้มตำ', 'papaya salad'], ['ต้มยำ', 'tom yum'], ['ผัดไทย', 'pad thai'], ['ก๋วยเตี๋ยว', 'noodles'], ['ข้าวเหนียว', 'sticky rice'], ['ผลไม้', 'fruit'], ['ขนมปัง', 'bread'], ['ข้าวมันไก่', 'chicken rice'], ['ผัดกะเพรา', 'holy basil stir-fry'], ['ข้าวเหนียวมะม่วง', 'mango sticky rice'], ['ไอศกรีม', 'ice cream']],
          'ดื่ม': [['น้ำ', 'water'], ['กาแฟ', 'coffee'], ['ชา', 'tea'], ['เบียร์', 'beer'], ['น้ำส้ม', 'orange juice'], ['นม', 'milk'], ['น้ำเปล่า', 'plain water'], ['ชาเย็น', 'Thai iced tea'], ['กาแฟเย็น', 'iced coffee'], ['น้ำมะพร้าว', 'coconut water']],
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
      place: { label: 'PLACE', opts: [['ห้องน้ำ', 'the toilet'], ['สถานี', 'the station'], ['ตลาด', 'the market'], ['โรงแรม', 'the hotel'], ['ร้านขายยา', 'the pharmacy'], ['ธนาคาร', 'the bank'], ['ทางออก', 'the exit'], ['ร้านสะดวกซื้อ', 'the convenience store'], ['โรงพยาบาล', 'the hospital'], ['ลิฟต์', 'the lift'], ['ไปรษณีย์', 'the post office'], ['ป้ายรถเมล์', 'the bus stop'], ['สถานทูต', 'the embassy'], ['สถานีตำรวจ', 'the police station']] }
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
      item: { label: 'ORDER', opts: [['กาแฟ', 'coffee'], ['ชา', 'tea'], ['น้ำ', 'water'], ['เบียร์', 'beer'], ['ข้าวผัด', 'fried rice'], ['ส้มตำ', 'papaya salad'], ['ก๋วยเตี๋ยว', 'noodles'], ['ชาเย็น', 'Thai iced tea'], ['ข้าวมันไก่', 'chicken rice']] },
      num: { label: 'HOW MANY', opts: [['หนึ่ง', 'one'], ['สอง', 'two'], ['สาม', 'three']] },
      cls: {
        by: 'item', labels: {},
        opts: {
          'กาแฟ': [['แก้ว', 'glass(es) of']], 'ชา': [['แก้ว', 'glass(es) of']], 'น้ำ': [['ขวด', 'bottle(s) of']], 'เบียร์': [['ขวด', 'bottle(s) of']],
          'ข้าวผัด': [['จาน', 'plate(s) of']], 'ส้มตำ': [['จาน', 'plate(s) of']], 'ก๋วยเตี๋ยว': [['ชาม', 'bowl(s) of']], 'ชาเย็น': [['แก้ว', 'glass(es) of']], 'ข้าวมันไก่': [['จาน', 'plate(s) of']]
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
  },
  {
    chip: 'I feel…', en: 'I feel {f}.',
    parts: ['@S', 'รู้สึก', { s: 'f' }, '@P'],
    slots: { f: { label: 'FEELING', opts: [['ดีใจ', 'glad'], ['มีความสุข', 'happy'], ['เหงา', 'lonely'], ['เบื่อ', 'bored'], ['กังวล', 'worried'], ['ตื่นเต้น', 'excited'], ['สับสน', 'confused'], ['โล่งใจ', 'relieved'], ['เหนื่อย', 'tired']] } }
  },
  {
    chip: "I'm interested in…", en: "I'm interested in {t}.",
    parts: ['@S', 'สนใจ', { s: 't' }, '@P'],
    slots: { t: { label: 'WHAT', opts: [['ภาษาไทย', 'Thai'], ['อาหาร ไทย', 'Thai food'], ['กีฬา', 'sport'], ['ทำอาหาร', 'cooking'], ['ถ่ายรูป', 'photography'], ['เล่นเกม', 'games']] } }
  },
  {
    chip: "I'm … years old", en: "I'm {n} years old.",
    parts: ['@S', 'อายุ', { s: 'n' }, 'ปี', '@P'],
    slots: { n: { label: 'AGE', opts: [['ยี่สิบ', '20'], ['ยี่สิบ ห้า', '25'], ['สามสิบ', '30'], ['สามสิบ ห้า', '35'], ['สี่สิบ', '40'], ['ห้าสิบ', '50']] } }
  },
  {
    chip: "I've been here for…", en: "I've been here for {d}.",
    parts: ['@S', 'อยู่', 'ที่นี่', { s: 'd' }, 'แล้ว', '@P'],
    slots: { d: { label: 'HOW LONG', opts: [['สอง อาทิตย์', 'two weeks'], ['หนึ่ง เดือน', 'one month'], ['สาม เดือน', 'three months'], ['หนึ่ง ปี', 'one year'], ['สอง ปี', 'two years']] } }
  },
  {
    chip: 'Have you ever…?', en: 'Have you ever {act}?', q: true,
    parts: ['คุณ', 'เคย', { s: 'act' }, 'ไหม', '@P'],
    slots: { act: { label: 'WHAT', opts: [['ไป เชียงใหม่', 'been to Chiang Mai'], ['ไป ภูเก็ต', 'been to Phuket'], ['กิน ทุเรียน', 'eaten durian'], ['กิน ส้มตำ', 'eaten papaya salad'], ['ขี่ ช้าง', 'ridden an elephant'], ['ไป ญี่ปุ่น', 'been to Japan']] } }
  },
  {
    chip: "I've never…", en: "I've never {act}.",
    parts: ['@S', 'ไม่เคย', { s: 'act' }, '@P'],
    slots: { act: { label: 'WHAT', opts: [['ไป เชียงใหม่', 'been to Chiang Mai'], ['ไป ภูเก็ต', 'been to Phuket'], ['กิน ทุเรียน', 'eaten durian'], ['กิน ส้มตำ', 'eaten papaya salad'], ['ขี่ ช้าง', 'ridden an elephant'], ['ไป ญี่ปุ่น', 'been to Japan']] } }
  },
  {
    chip: 'Do you like…?', en: 'Do you like {thing}?', q: true,
    parts: ['คุณ', 'ชอบ', { s: 'thing' }, 'ไหม', '@P'],
    slots: { thing: { label: 'WHAT', opts: [['อาหาร ไทย', 'Thai food'], ['อาหาร เผ็ด', 'spicy food'], ['กาแฟ', 'coffee'], ['ทะเล', 'the sea'], ['หมา', 'dogs'], ['แมว', 'cats'], ['ฟังเพลง', 'listening to music'], ['ดูหนัง', 'watching films']] } }
  },
  {
    chip: 'Not sweet / no ice…', en: '{t}, please.',
    parts: ['ขอ', { s: 't' }, '@P'],
    slots: { t: { label: 'HOW', opts: [['ไม่หวาน', 'not sweet'], ['หวานน้อย', 'less sweet'], ['ไม่เผ็ด', 'not spicy'], ['เผ็ดนิดหน่อย', 'a little spicy'], ['ไม่ใส่ น้ำแข็ง', 'no ice']] } }
  },
  {
    chip: 'Eat here / to go', en: '{x}, please.',
    parts: [{ s: 'x' }, '@P'],
    slots: { x: { label: 'CHOOSE', opts: [['กินที่นี่', 'for here'], ['ใส่ถุง', 'in a bag'], ['ห่อกลับบ้าน', 'to take home']] } }
  },
  {
    chip: 'Can I pay by…?', en: 'Can I pay by {m}?', q: true,
    parts: ['จ่าย', 'ด้วย', { s: 'm' }, 'ได้', 'ไหม', '@P'],
    slots: { m: { label: 'HOW', opts: [['เงินสด', 'cash'], ['บัตรเครดิต', 'credit card'], ['บัตร', 'card']] } }
  },
  {
    chip: 'Where can I buy…?', en: 'Where can I buy {x}?', q: true,
    parts: ['ซื้อ', { s: 'x' }, 'ได้', 'ที่ไหน', '@P'],
    slots: { x: { label: 'WHAT', opts: [['ตั๋ว', 'a ticket'], ['ยา', 'medicine'], ['ร่ม', 'an umbrella'], ['ของฝาก', 'souvenirs'], ['น้ำ', 'water'], ['ยาสีฟัน', 'toothpaste']] } }
  },
  {
    chip: 'It’s opposite / next to…', en: '{place} is {pos} {mark}.',
    parts: [{ s: 'place' }, 'อยู่', { s: 'pos' }, { s: 'mark' }, '@P'],
    slots: {
      place: { label: 'PLACE', opts: [['ร้านขายยา', 'the pharmacy'], ['ธนาคาร', 'the bank'], ['ร้านกาแฟ', 'the café'], ['ป้ายรถเมล์', 'the bus stop']] },
      pos: { label: 'WHERE', opts: [['ตรงข้าม', 'opposite'], ['ติดกับ', 'next to'], ['ข้างหลัง', 'behind'], ['ใกล้', 'near']] },
      mark: { label: 'LANDMARK', opts: [['โรงแรม', 'the hotel'], ['ตลาด', 'the market'], ['สถานี', 'the station'], ['วัด', 'the temple'], ['ร้านสะดวกซื้อ', 'the convenience store']] }
    }
  },
  {
    chip: 'Turn left / stop… (taxi)', en: '{act} {when}, please.',
    parts: [{ s: 'act' }, { s: 'when' }, '@P'],
    slots: {
      act: { label: 'WHAT', opts: [['เลี้ยวซ้าย', 'turn left'], ['เลี้ยวขวา', 'turn right'], ['จอด', 'stop']] },
      when: { label: 'WHERE', opts: [['ตรง นี้', 'here'], ['ข้างหน้า', 'up ahead'], ['ที่ สี่แยก', 'at the intersection'], ['ที่ ไฟแดง', 'at the traffic light']] }
    }
  },
  {
    chip: 'Is it far to…?', en: 'Is it far to {place}?', q: true,
    parts: ['ไป', { s: 'place' }, 'ไกล', 'ไหม', '@P'],
    slots: { place: { label: 'PLACE', opts: [['สนามบิน', 'the airport'], ['สถานี', 'the station'], ['ทะเล', 'the sea'], ['ตลาด', 'the market'], ['โรงแรม', 'the hotel'], ['ห้าง', 'the mall']] } }
  },
  {
    chip: 'Do you have a room…?', en: 'Do you have {room} free?', q: true,
    parts: ['มี', { s: 'room' }, 'ว่าง', 'ไหม', '@P'],
    slots: { room: { label: 'ROOM', opts: [['ห้องพัก', 'a room'], ['ห้องเดี่ยว', 'a single room'], ['ห้องคู่', 'a double room']] } }
  },
  {
    chip: 'Tomorrow I will…', en: '{time} I will {act}.',
    parts: [{ s: 'time' }, '@S', 'จะ', { s: 'act' }, '@P'],
    slots: {
      time: { label: 'WHEN', opts: [['พรุ่งนี้', 'tomorrow'], ['คืน นี้', 'tonight'], ['วันเสาร์', 'on Saturday'], ['อาทิตย์หน้า', 'next week'], ['เดือนหน้า', 'next month']] },
      act: { label: 'WHAT', opts: [['ไป ทะเล', 'go to the sea'], ['ไปเที่ยว', 'go on a trip'], ['ทำงาน', 'work'], ['พักผ่อน', 'rest'], ['กลับ บ้าน', 'go home'], ['เรียน ภาษาไทย', 'study Thai']] }
    }
  },
  {
    chip: 'Every day I…', en: 'I {act} {freq}.',
    parts: ['@S', { s: 'act' }, { s: 'freq' }, '@P'],
    slots: {
      act: { label: 'WHAT', opts: [['ดื่ม กาแฟ', 'drink coffee'], ['เล่นกีฬา', 'play sport'], ['อ่านหนังสือ', 'read'], ['ทำอาหาร', 'cook'], ['เรียน ภาษาไทย', 'study Thai'], ['ฟังเพลง', 'listen to music']] },
      freq: { label: 'HOW OFTEN', opts: [['ทุกวัน', 'every day'], ['ทุกเช้า', 'every morning'], ['ทุกคืน', 'every night'], ['ทุก อาทิตย์', 'every week']] }
    }
  },
  {
    chip: 'I have a fever / cold…', en: 'I have {ill}.',
    parts: ['@S', 'เป็น', { s: 'ill' }, '@P'],
    slots: { ill: { label: 'ILLNESS', opts: [['ไข้', 'a fever'], ['ไข้สูง', 'a high fever'], ['หวัด', 'a cold'], ['ผื่น', 'a rash'], ['เบาหวาน', 'diabetes']] } }
  },
  {
    chip: "I'm allergic to…", en: "I'm allergic to {x}.",
    parts: ['@S', 'แพ้', { s: 'x' }, '@P'],
    slots: { x: { label: 'WHAT', opts: [['กุ้ง', 'shrimp'], ['ถั่ว', 'peanuts'], ['อาหาร ทะเล', 'seafood'], ['นม', 'milk'], ['ไข่', 'eggs'], ['ยา', 'medicine']] } }
  }
];

// Situations for the pattern picker. Every chip above appears in exactly one group
// (tools/check_sentences.js verifies this); ‹ › in the app steps through them in this order.
window.PAT_GROUPS = [
  { name: 'Meeting people', icon: '👋', chips: ['Nice to meet…', "I'm from…", 'I study / work…', 'Can you speak…?', 'I am / am not…', 'I like…', "I'm … years old", "I've been here for…", "I'm interested in…", "Do you like…?", "Have you ever…?"] },
  { name: 'Food & shops', icon: '🍜', chips: ['I want…', 'Can I have…?', "I'll have…", 'Please don’t add…', 'Do you have…?', 'How much…?', 'Is it…or…?', 'A bit too…', "Not sweet / no ice…", "Eat here / to go", "Can I pay by…?", "Where can I buy…?"] },
  { name: 'Getting around', icon: '🚕', chips: ['Where is…?', 'Is there…nearby?', 'How do I get to…?', 'Take me to… (taxi)', "I'm going…", "I'm looking for…", "It’s opposite / next to…", "Turn left / stop… (taxi)", "Is it far to…?", "Do you have a room…?"] },
  { name: 'Time & plans', icon: '⏰', chips: ['What time…?', 'When…?', 'Have you…yet?', 'I already…', "Let's…", "Tomorrow I will…", "Every day I…", "I've never…"] },
  { name: 'Help & problems', icon: '🆘', chips: ['I lost…', 'It hurts…', 'I need…', 'Could you…?', 'Don’t…', "I have a fever / cold…", "I'm allergic to…"] },
  { name: 'Everyday', icon: '💬', chips: ['I have…', 'I can / can’t…', 'Can I…?', 'It’s very…', 'Is it…?', "I feel…"] }
];
