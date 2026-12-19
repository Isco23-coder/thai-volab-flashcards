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
  }
];
