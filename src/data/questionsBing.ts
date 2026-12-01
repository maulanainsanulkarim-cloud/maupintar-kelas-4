import type { RawQuestion } from './questionsBank';

export const BING_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // BAB 1 (UNIT 1–2): ACTIVITIES NOW (PRESENT CONTINUOUS) & NUMBERS 50–100 — SOAL 1–8
  // =========================================================================
  {
    id: 'bing-1',
    number: 1,
    question:
      'Read the short dialogue between Joshua and Made (My Next Words Unit 1: What Are You Doing?):\nJoshua: "Hi Made, what is Cici doing in the school library right now?"\nMade: "She ... a colorful storybook with her classmates."\nThe correct Present Continuous Tense form to complete Made\'s sentence is ....',
    options: [
      'is reading a colorful storybook',
      'are reading a colorful storybook',
      'am reading a colorful storybook',
      'reads a colorful storybook every'
    ],
    correctIndex: 0,
    explanation:
      'Dalam Present Continuous Tense (kejadian sedang berlangsung saat ini), subjek tunggal "She" berpasangan dengan to be "is" diikuti kata kerja -ing (is reading).'
  },
  {
    id: 'bing-2',
    number: 2,
    question:
      'Look at the school yard during break time! Made, Joshua, and Udin are wearing their sports jerseys and kicking a ball together. The best English sentence to describe what they are doing right now is ....',
    options: [
      'They is playing football together',
      'They are playing football together',
      'They am playing football together',
      'They plays football together now'
    ],
    correctIndex: 1,
    explanation:
      'Untuk subjek jamak "They", Present Continuous Tense menggunakan to be "are" + Verb-ing: "They are playing football together".'
  },
  {
    id: 'bing-3',
    number: 3,
    question:
      'Read the short story from My Next Words Unit 2 (There Are 67 English Books):\n"Miss Rahma counts the new storybooks on the fourth-grade shelf. There are seventy-eight English storybooks neatly arranged there."\nThe correct numeral for the English number "seventy-eight" is ....',
    options: [
      '67 (sixty-seven)',
      '87 (eighty-seven)',
      '78 (seventy-eight)',
      '79 (seventy-nine)'
    ],
    correctIndex: 2,
    explanation:
      'Dalam bahasa Inggris, "seventy" berarti 70 dan "eight" berarti 8, sehingga "seventy-eight" adalah lambang bilangan 78.'
  },
  {
    id: 'bing-4',
    number: 4,
    question:
      'Look at the English Number Operations table from Unit 2 below!\nIn the school cooperative store, there are fifty-five red pens and twenty-seven blue pens in the box. To complete row 3 of the table, fifty-five plus twenty-seven equals ....',
    table: {
      caption: 'Table 1. English Number Operations (Unit 2: Numbers 50–100)',
      headers: ['No', 'Math Expression', 'English Reading', 'Final Result'],
      rows: [
        ['1', '50 + 17 = 67', 'Fifty plus seventeen equals ...', 'sixty-seven (67)'],
        ['2', '94 - 30 = 64', 'Ninety-four minus thirty equals ...', 'sixty-four (64)'],
        ['3', '55 + 27 = ?', 'Fifty-five plus twenty-seven equals ...', '[ ... ]'],
        ['4', '84 - 29 = 55', 'Eighty-four minus twenty-nine equals ...', 'fifty-five (55)']
      ]
    },
    options: [
      'seventy-two (72) total pens',
      'ninety-two (92) total pens',
      'eighty-three (83) total pens',
      'eighty-two (82) total pens'
    ],
    correctIndex: 3,
    explanation:
      'Kata "plus" berarti ditambah (+) dan "equals" berarti sama dengan (=). Jadi 55 + 27 = 82, yang dibaca "eighty-two".'
  },
  {
    id: 'bing-5',
    number: 5,
    question:
      'Cici enters the school hall and asks Aisyah about the chairs prepared for parents\' meeting: "... chairs are there in the hall?" Aisyah counts them and answers, "There are sixty-five chairs." The right question words to ask the quantity of countable chairs are ....',
    options: [
      'How many chairs are there',
      'What time is it now',
      'Where is the chair now',
      'Who sits on the chair'
    ],
    correctIndex: 0,
    explanation:
      'Untuk menanyakan jumlah benda yang dapat dihitung (seperti chairs, books, pens), digunakan kata tanya "How many" diikuti kata benda jamak.'
  },
  {
    id: 'bing-6',
    number: 6,
    question:
      'Read Joshua\'s morning story carefully:\n"Every morning before going to school, Joshua wakes up at five o\'clock, tidies his blanket and pillow neatly, and sweeps his bedroom floor."\nThe English phrase that best describes the activity of tidying the blanket and pillow after waking up is ....',
    options: [
      'take a shower in the bathroom',
      'make the bed every morning',
      'have breakfast with his family',
      'recheck books in the bag'
    ],
    correctIndex: 1,
    explanation:
      'Ungkapan "make the bed" berarti merapikan tempat tidur (melipat selimut dan menata bantal) setelah bangun tidur.'
  },
  {
    id: 'bing-7',
    number: 7,
    question:
      'Look at the following list of daily activities: (1) Brush the teeth, (2) Comb the hair, (3) Have dinner, (4) Put on uniform. Among those four activities, the activity that is NOT part of a student\'s morning routine is ....',
    options: [
      'put on uniform before school',
      'comb the hair before school',
      'have dinner in the evening',
      'brush the teeth after bathing'
    ],
    correctIndex: 2,
    explanation:
      'Kata "NOT" berarti bukan. Kegiatan "have dinner" (makan malam) dilakukan pada malam hari, bukan rutinitas pagi hari (morning routine).'
  },
  {
    id: 'bing-8',
    number: 8,
    question:
      'Read the short dialogue between Made and Cici carefully:\nMade: "What does Joshua usually do at six o\'clock in the morning?"\nCici: "He ... breakfast with his parents in the dining room."\nThe correct verb form to complete Cici\'s sentence in Simple Present Tense is ....',
    options: [
      'have breakfast with his parents',
      'having breakfast with his parents',
      'to have breakfast with his parents',
      'has breakfast with his parents'
    ],
    correctIndex: 3,
    explanation:
      'Dalam Simple Present Tense untuk kebiasaan, subjek orang ketiga tunggal (He, She, It, atau satu nama orang) menggunakan kata kerja "has", bukan "have".'
  },

  // =========================================================================
  // BAB 2 (UNIT 3–5): ROOMS IN THE HOUSE, PREPOSITIONS, & HOUSEHOLD ACTIVITIES — SOAL 9–16
  // =========================================================================
  {
    id: 'bing-9',
    number: 9,
    question:
      'In My Next Words Unit 3 (My Living Room is Beside the Kitchen), students learn the rooms of a house. The room where family members gather to welcome guests, sit on the sofa, and watch television together is called the ....',
    options: [
      'living room for welcoming guests',
      'bathroom for taking a shower',
      'garage for parking the car',
      'kitchen for cooking hot food'
    ],
    correctIndex: 0,
    explanation:
      'Ruang tamu atau ruang keluarga tempat menerima tamu, duduk di sofa, dan berkumpul bersama disebut "living room".'
  },
  {
    id: 'bing-10',
    number: 10,
    question:
      'Look at Cici\'s House Floor Plan table below (Unit 3 & Unit 5)!\nOn the floor plan, the dining room is located right in the middle with the living room on its left side and the kitchen on its right side. The correct preposition of place to complete row 3 in the table is ....',
    table: {
      caption: 'Table 2. Prepositions of Place in the House (Units 3 & 5)',
      headers: ['No', 'Sentence Example', 'Preposition', 'Indonesian Meaning'],
      rows: [
        ['1', 'The living room is beside the kitchen.', 'beside', 'di samping'],
        ['2', 'The garden is in front of the house.', 'in front of', 'di depan'],
        ['3', 'The dining room is ... the living room and the kitchen.', '[ ... ]', 'di antara dua benda'],
        ['4', 'The garage is behind the kitchen.', 'behind', 'di belakang']
      ]
    },
    options: [
      'under two big rooms',
      'between the two rooms',
      'behind the front door',
      'on top of the roof'
    ],
    correctIndex: 1,
    explanation:
      'Kata depan (preposition) "between" berarti di antara dua tempat atau dua benda (the living room and the kitchen).'
  },
  {
    id: 'bing-11',
    number: 11,
    question:
      'Read the short story about Cici\'s bedroom:\n"Cici always sweeps the floor, folds her clothes, and arranges her books neatly on the desk. There is no trash anywhere in her room."\nBased on the description, Cici\'s bedroom is very ....',
    options: [
      'dirty and very messy',
      'crowded and very dark',
      'clean and very tidy',
      'noisy and very dusty'
    ],
    correctIndex: 2,
    explanation:
      'Dalam Unit 3, kata sifat "clean" berarti bersih dan "tidy" berarti rapi (lawannya adalah "dirty" = kotor dan "messy" = berantakan).'
  },
  {
    id: 'bing-12',
    number: 12,
    question:
      'Read the sentence from My Next Words Unit 4 (Cici Cooks in the Kitchen):\n"Every Sunday morning, Cici\'s mother ... fried rice and sunny-side-up eggs in the kitchen."\nTo match the singular subject "Cici\'s mother" in Simple Present Tense, the blank should be filled with ....',
    options: [
      'cooking in the clean kitchen',
      'cook in the clean kitchen',
      'to cook in the clean kitchen',
      'cooks in the clean kitchen'
    ],
    correctIndex: 3,
    explanation:
      'Dalam Simple Present Tense (kebiasaan), kata kerja untuk subjek tunggal "Cici\'s mother" (She) harus ditambah akhiran -s menjadi "cooks".'
  },
  {
    id: 'bing-13',
    number: 13,
    question:
      'Read the dialogue from Unit 5 (Where is My Pencil?):\nJoshua: "Mom, I cannot find my pencil case and my shoes!"\nMom: "Look! Your pencil case is ... the study desk, and your shoes are ... the bed."\nThe correct pair of prepositions meaning \'di atas permukaan\' and \'di bawah\' is ....',
    options: [
      'on the desk and under the bed',
      'in the desk and behind the bed',
      'under the desk and on the bed',
      'beside the desk and inside the bed'
    ],
    correctIndex: 0,
    explanation:
      'Kata depan "on" berarti di atas menempel permukaan meja (on the desk), sedangkan "under" berarti di bawah kolong tempat tidur (under the bed).'
  },
  {
    id: 'bing-14',
    number: 14,
    question:
      'Look at the dialogue about household activities in Unit 4:\nAisyah: "Does Made watch television in the bathroom?"\nCici: "No, he .... He usually watches television in the living room."\nThe right negative auxiliary verb to complete Cici\'s short answer is ....',
    options: [
      'don\'t watch television there',
      'doesn\'t watch television there',
      'isn\'t watch television there',
      'aren\'t watch television there'
    ],
    correctIndex: 1,
    explanation:
      'Untuk kalimat tanya yang diawali "Does" dengan subjek tunggal "he", jawaban negatif singkatnya menggunakan "doesn\'t" (does not).'
  },
  {
    id: 'bing-15',
    number: 15,
    question:
      'Before leaving home for school at 06.30 a.m., Aisyah always checks her timetable and makes sure all textbooks and notebooks are inside her bag. This morning activity is called ....',
    options: [
      'getting dressed in neat uniform',
      'cleaning the bathroom floor well',
      'rechecking books in the bag',
      'washing the face with water'
    ],
    correctIndex: 2,
    explanation:
      'Memeriksa kembali kelengkapan buku pelajaran dan buku tulis di dalam tas sebelum berangkat sekolah disebut "rechecking books in the bag".'
  },
  {
    id: 'bing-16',
    number: 16,
    question:
      'Read the short clue about rooms in a house (Unit 3): "Father just arrived home from his office in Sidoarjo. He parks his motorcycle and car safely inside this room." The room described in the clue is the ....',
    options: [
      'dining room near the kitchen',
      'bedroom on the second floor',
      'living room with a television',
      'garage next to the yard'
    ],
    correctIndex: 3,
    explanation:
      'Tempat atau ruangan di rumah untuk memarkir mobil dan sepeda motor disebut garasi ("garage").'
  },

  // =========================================================================
  // BAB 3 (UNIT 6–7 + TELLING TIME): THINGS IN ROOMS, CAN/CAN'T, & CLOCK — SOAL 17–23
  // =========================================================================
  {
    id: 'bing-17',
    number: 17,
    question:
      'In My Next Words Unit 6 (The Stove is in the Kitchen), students classify kitchen and bathroom objects. Which group of objects belongs ENTIRELY in the bathroom?',
    options: [
      'dipper, soap, towel, and toothbrush',
      'stove, frying pan, plate, and bowl',
      'sofa, television, carpet, and vase',
      'pillow, bolster, blanket, and wardrobe'
    ],
    correctIndex: 0,
    explanation:
      'Gayung (dipper), sabun (soap), handuk (towel), dan sikat gigi (toothbrush) adalah benda-benda di kamar mandi (bathroom), sedangkan kompor (stove) dan penggorengan (frying pan) berada di dapur.'
  },
  {
    id: 'bing-18',
    number: 18,
    question:
      'Read the story from Unit 7 (I Can Make Fried Egg in the Kitchen):\n"Made is hungry after school. He takes an egg, a stove, and a frying pan. He knows how to crack the egg and cook it safely."\nTo express his ability, Made says: "I ... a fried egg in the kitchen!"',
    options: [
      'cannot make a fried egg',
      'can make a fried egg',
      'am make a fried egg',
      'does make a fried egg'
    ],
    correctIndex: 1,
    explanation:
      'Dalam Unit 7, kata kerja bantu modal "can" diikuti kata kerja dasar (Verb 1) digunakan untuk menyatakan kemampuan melakukan sesuatu: "I can make a fried egg".'
  },
  {
    id: 'bing-19',
    number: 19,
    question:
      'In English time-telling rules, when the long minute hand points exactly to number 12 (:00) and the short hour hand points to number 6, we read the time 06.00 as ....',
    options: [
      'half past six in morning',
      'a quarter past six morning',
      'six o\'clock in the morning',
      'a quarter to six morning'
    ],
    correctIndex: 2,
    explanation:
      'Apabila jarum panjang menunjuk tepat ke angka 12 (menit :00), jam dibaca menggunakan kata "o\'clock". Jadi pukul 06.00 dibaca "six o\'clock".'
  },
  {
    id: 'bing-20',
    number: 20,
    question:
      'Look at the English Time-Telling Rules table below!\nMade\'s father arrives home from his office in Sidoarjo at 07.50 p.m., which is ten minutes before eight o\'clock. Using the rule for minutes 31–59 in the table, 07.50 is read as ....',
    table: {
      caption: 'Table 3. English Time-Telling Rules (Clock & Daily Routine)',
      headers: ['Minute Position', 'Rule Used', 'Example Time', 'How to Read'],
      rows: [
        [':00 (Top 12)', "o'clock", '06.00', "six o'clock"],
        ['01 – 30 (Right)', 'minutes + past + hour', '07.10', 'ten past seven'],
        [':15 / :30', 'a quarter past / half past', '08.15 / 08.30', 'a quarter past eight / half past eight'],
        ['31 – 59 (Left)', '(60 - min) + to + next hour', '07.50', '[ ... ]']
      ]
    },
    options: [
      'ten past eight',
      'fifty to seven',
      'ten past seven',
      'ten to eight'
    ],
    correctIndex: 3,
    explanation:
      'Menit 50 berada pada rentang 31–59, sehingga memakai aturan "to". Sisa menit menuju jam 8 adalah 60 - 50 = 10 menit (ten), sehingga pukul 07.50 dibaca "ten to eight".'
  },
  {
    id: 'bing-21',
    number: 21,
    question:
      'Look at the digital clock on the bedroom wall showing 08.45 p.m. It means fifteen minutes before nine o\'clock at night. The correct expression to tell the time 08.45 in English is ....',
    options: [
      'a quarter to nine',
      'half past eight',
      'a quarter past eight',
      'a quarter to eight'
    ],
    correctIndex: 0,
    explanation:
      'Pukul 08.45 berarti kurang 15 menit (a quarter) menuju pukul 9 (nine), sehingga dalam bahasa Inggris dibaca "a quarter to nine".'
  },
  {
    id: 'bing-22',
    number: 22,
    question:
      'In English time notation, "a.m." (Ante Meridiem) is used from 00.00 midnight until 11.59 before noon, while "p.m." (Post Meridiem) is used from 12.00 noon until 23.59 at night. Therefore, 12.00 p.m. is the right time for students to have ....',
    options: [
      'breakfast early in the morning',
      'lunch at noon after school',
      'dinner late at dark night',
      'morning shower before going out'
    ],
    correctIndex: 1,
    explanation:
      'Pukul 12.00 p.m. menunjukkan pukul 12 siang (noon), yaitu waktu bagi siswa untuk makan siang ("lunch").'
  },
  {
    id: 'bing-23',
    number: 23,
    question:
      'Read the kitchen dialogue between Cici and her mother:\nCici: "Mom, what are you cooking in the kitchen? What\'s for lunch today?"\nMom: "Today we have ... and ... for lunch."\nThe foods that are commonly eaten for lunch in Indonesia are ....',
    options: [
      'cereal, strawberry jam, and milk',
      'bread, butter, and sweet honey',
      'rice, chicken soup, and tea',
      'porridge, cheese, and jam toast'
    ],
    correctIndex: 2,
    explanation:
      'Menu makan siang (lunch) yang umum di Indonesia adalah nasi (rice), sup ayam (chicken soup), serta teh (tea/iced tea).'
  },

  // =========================================================================
  // BAB 4: TASTE, TEXTURE, TOYS, & 2D/3D GEOMETRIC SHAPES — SOAL 24–30
  // =========================================================================
  {
    id: 'bing-24',
    number: 24,
    question:
      'Look at Cici and Aisyah\'s Food Tasting Notes table below!\nCici squeezes a fresh yellow lemon into a glass of warm water without adding any sugar. When she drinks it, her face wrinkles because the lemon tastes very ....',
    table: {
      caption: 'Table 4. Cici and Aisyah Food Tasting Notes (Taste & Texture)',
      headers: ['Food / Drink Item', 'Category', 'Taste / Texture', 'Description'],
      rows: [
        ['Honey cereal', 'Sweet food', 'Sweet & crunchy', 'Tastes sugary with milk'],
        ['Meatball (bakso)', 'Savory food', 'Salty & chewy', 'Cooked with salt and spices'],
        ['Fresh yellow lemon', 'Citrus fruit', '[ ... ]', 'Makes face wrinkle without sugar'],
        ['Red chili sambal', 'Condiment', 'Spicy / hot', 'Gives hot feeling on tongue']
      ]
    },
    options: [
      'sweet like cake and honey',
      'salty like cheese and soup',
      'bitter like unsweetened black coffee',
      'sour like lime and tamarind'
    ],
    correctIndex: 3,
    explanation:
      'Buah lemon, jeruk nipis (lime), dan asam jawa (tamarind) memiliki rasa alami asam/kecut yang dalam bahasa Inggris disebut "sour".'
  },
  {
    id: 'bing-25',
    number: 25,
    question:
      'Mother bakes fresh white bread and sponge cake in the oven every Sunday. When we press the bread gently with our fingers, it feels soft, airy, and rises back up, unlike fried chicken (crunchy) or watermelon (juicy). The texture word for bread and cake is ....',
    options: [
      'fluffy and soft when pressed',
      'crunchy and hard like crackers',
      'chewy like gummy rubber candy',
      'juicy and watery like orange'
    ],
    correctIndex: 0,
    explanation:
      'Tekstur roti segar dan bolu yang empuk, lembut, dan mengembang saat ditekan disebut "fluffy" (sedangkan renyah = crunchy, kenyal = chewy, berair = juicy).'
  },
  {
    id: 'bing-26',
    number: 26,
    question:
      'Deni wants to play with Budi\'s colorful kite during break time. To ask permission politely in English, Deni says, "May I borrow your kite, please?" If Budi agrees to lend it, Budi should reply ....',
    options: [
      '"No, I hate your kite."',
      '"Sure, here you are."',
      '"Go away from my desk."',
      '"I don\'t know your name."'
    ],
    correctIndex: 1,
    explanation:
      'Untuk menyetujui permintaan meminjam barang secara sopan, jawaban yang tepat adalah "Sure, here you are." (Tentu saja, ini dia).'
  },
  {
    id: 'bing-27',
    number: 27,
    question:
      'Read the clue about a two-dimensional geometric shape: "This shape is completely round like a wheel or a coin. It has one curved side and no corners (vertices)." The shape described in the clue is a ....',
    options: [
      'rectangle with four right angles',
      'square with four equal sides',
      'circle with a curved line',
      'triangle with three sharp corners'
    ],
    correctIndex: 2,
    explanation:
      'Lingkaran ("circle") adalah bangun datar berbentuk bundar sempurna tanpa sudut (no corners/vertices), berbeda dengan square (persegi) dan rectangle (persegi panjang).'
  },
  {
    id: 'bing-28',
    number: 28,
    question:
      'Look at the Classroom Objects and Geometric Shapes table below!\nAisyah observes a classroom door, a whiteboard, and a ruler. They have two pairs of equal opposite sides and four right angles. The correct 2D shape name to complete row 3 in the table is ....',
    table: {
      caption: 'Table 5. Classroom Objects and Geometric Shapes',
      headers: ['Shape Name', 'Type', 'Key Features', 'Real Object Example'],
      rows: [
        ['Circle', '2D Shape', 'One curved line, zero corners', 'Wall clock face, coin'],
        ['Square', '2D Shape', '4 equal sides, 4 right angles', 'Chessboard, handkerchief'],
        ['[ ... ]', '2D Shape', '2 pairs of equal opposite sides, 4 right angles', 'Classroom door, whiteboard, ruler'],
        ['Cube', '3D Solid', '6 equal square faces', "Rubik's cube toy"]
      ]
    },
    options: [
      'cube with six square faces',
      'triangle with three straight sides',
      'circle without any sharp corners',
      'rectangle with two long sides'
    ],
    correctIndex: 3,
    explanation:
      'Pintu kelas, papan tulis, dan penggaris memiliki dua pasang sisi berhadapan sama panjang dan empat sudut siku-siku, sehingga berbentuk persegi panjang ("rectangle").'
  },
  {
    id: 'bing-29',
    number: 29,
    question:
      'Small glass marbles and a football have a three-dimensional round shape like a ball (called a sphere), whereas a toy drum and a tin can have two flat circular bases at the top and bottom connected by a curved side. In English, the 3D shape of a toy drum is a ....',
    options: [
      'cylinder like a toy drum',
      'cone like a party hat',
      'cube like a dice block',
      'sphere like a glass marble'
    ],
    correctIndex: 0,
    explanation:
      'Drum mainan dan kaleng berbentuk tabung/silinder ("cylinder") dengan dua alas lingkaran atas dan bawah, sedangkan bola dan kelereng berbentuk "sphere".'
  },
  {
    id: 'bing-30',
    number: 30,
    question:
      'Read the description of Rina\'s favorite toy:\n"It is a plushie teddy bear. It is soft and fluffy. Its color is light brown, and it wears a red ribbon."\nBased on the description, Rina\'s favorite toy is a ....',
    options: [
      'paper kite with a long tail',
      'light brown doll or plushie',
      'plastic robot with flashing lights',
      'colorful wooden building block box'
    ],
    correctIndex: 1,
    explanation:
      'Pada teks disebutkan "plushie teddy bear" (boneka beruang empuk) berwarna "light brown" (cokelat muda), sehingga mainan kesukaan Rina adalah light brown doll/plushie.'
  }
];
