import type { RawQuestion } from './questionsBank';

export const BTQ_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // BAB 1: HURUF HIJAIYAH BERSAMBUNG, 6 HURUF PEMISAH, & HARAKAT — SOAL 1–7
  // =========================================================================
  {
    id: 'btq-1',
    number: 1,
    question:
      'Dalam pembelajaran dasar Baca Tulis Al-Qur\'an (BTQ) di sekolah dasar, seluruh tulisan huruf hijaiah Arab ditulis dan dibaca dengan arah yang berbeda dari huruf Latin. Arah penulisan huruf hijaiah bersambung yang benar adalah ....',
    options: [
      'dari arah kanan menuju ke arah kiri',
      'dari arah kiri menuju ke arah kanan',
      'dari arah bawah menuju ke arah atas',
      'dari tengah halaman lalu menyebar rata'
    ],
    correctIndex: 0,
    explanation:
      'Huruf hijaiah Arab berjumlah 29 atau 30 huruf (termasuk Hamzah/Lam Alif) dan selalu ditulis serta dibaca dari sebelah kanan menuju ke sebelah kiri.'
  },
  {
    id: 'btq-2',
    number: 2,
    question:
      'Saat merangkai huruf hijaiah menjadi sebuah kata Arab, sebagian besar huruf dapat disambung ke kanan maupun ke kiri, namun ada enam huruf pemisah yang TIDAK dapat disambung dengan huruf sesudahnya (sebelah kirinya). Keenam huruf pemisah tersebut adalah ....',
    options: [
      'ب، ت، ث، ن، ي، ك',
      'ا، د، ذ، ر، ز، و',
      'س، ش، ص، ض، ط، ظ',
      'ع، غ، ف، ق، ل، م'
    ],
    correctIndex: 1,
    explanation:
      'Enam huruf pemisah (tidak bisa menyambung ke huruf sebelah kiri/sesudahnya) adalah Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), dan Wau (و). Keenam huruf ini hanya bisa disambung dari sebelah kanannya.'
  },
  {
    id: 'btq-3',
    number: 3,
    question:
      'Perhatikan tabel perubahan bentuk huruf hijaiah ketika berada di awal, tengah, dan akhir kata di bawah ini!\nApabila huruf Kaf (ك) ditulis di posisi tengah kata dan bersambung di kanan serta kirinya (seperti pada kata يَكْتُبُ), bentuk penulisan yang paling tepat untuk mengisi baris 2 adalah ....',
    table: {
      caption: 'Tabel Perubahan Bentuk Huruf Hijaiah Bersambung',
      headers: ['No', 'Huruf Tunggal', 'Di Awal Kata', 'Di Tengah Kata', 'Di Akhir Kata'],
      rows: [
        ['1', 'ب (Ba)', 'بـ', 'ـبـ', 'ـب'],
        ['2', 'ك (Kaf)', 'كـ', '[ ... ]', 'ـك'],
        ['3', 'م (Mim)', 'مـ', 'ـمـ', 'ـم'],
        ['4', "هـ (Ha')", 'هـ', 'ـهـ', 'ـه']
      ]
    },
    options: [
      'ditulis putus menjadi ك tunggal',
      'diubah menjadi bentuk ekor مـ',
      'berbentuk ـكـ yang menyambung kanan-kiri',
      'dihilangkan titiknya seperti huruf لـ'
    ],
    correctIndex: 2,
    explanation:
      'Huruf Kaf (ك) apabila berada di awal kata berbentuk كـ, di tengah kata berbentuk ـكـ (memiliki garis sambung di kanan dan kirinya), dan di akhir kata kembali ke bentuk penuh ـك.'
  },
  {
    id: 'btq-4',
    number: 4,
    question:
      'Perhatikan huruf hijaiah terpisah berikut: "مَ - سْ - جِ - دٌ" (mim fathah, sin sukun, jim kasrah, dal dhammatain). Apabila keempat huruf tersebut dirangkai secara bersambung sesuai kaidah penulisan Arab yang benar, hasilnya menjadi kata ....',
    options: [
      'مَسْ جِدٌ (terpisah setelah huruf sin)',
      'مَ سْجِدٌ (terpisah setelah huruf mim)',
      'م س ج د (tanpa bersambung sama sekali)',
      'مَسْجِدٌ (tersambung keempat hurufnya rapi)'
    ],
    correctIndex: 3,
    explanation:
      'Huruf Mim (م), Sin (س), Jim (ج), dan Dal (د) tidak mengandung huruf pemisah sebelum akhir kata, sehingga keempat huruf tersebut tersambung rapi menjadi "مَسْجِدٌ" (masjidun).'
  },
  {
    id: 'btq-5',
    number: 5,
    question:
      'Dalam membaca Al-Qur\'an, tanda baca (harakat) sangat menentukan bunyi huruf. Tanda baca berupa garis miring kecil di bawah huruf yang menghasilkan bunyi vokal "i" dan tanda melengkung kecil di atas huruf yang menghasilkan bunyi vokal "u" secara berurutan adalah ....',
    options: [
      'harakat kasrah (ـِ) dan harakat dhammah (ـُ)',
      'harakat fathah (ـَ) dan harakat kasrah (ـِ)',
      'harakat dhammah (ـُ) dan harakat sukun (ـْ)',
      'harakat fathatain (ـً) dan harakat tasydid (ـّ)'
    ],
    correctIndex: 0,
    explanation:
      'Harakat dasar terdiri atas Fathah (ـَ di atas, bunyi a), Kasrah (ـِ di bawah, bunyi i), dan Dhammah (ـُ seperti wau kecil di atas, bunyi u).'
  },
  {
    id: 'btq-6',
    number: 6,
    question:
      'Pada tulisan ayat Al-Qur\'an "إِنَّ رَبِّيْ" (inna rabbii), terdapat tanda baca berbentuk kepala huruf sin kecil (ـّ) di atas huruf Nun dan huruf Ba. Nama tanda baca tersebut beserta fungsinya yang tepat adalah ....',
    options: [
      'sukun (ـْ) untuk mematikan bunyi huruf',
      'tasydid (ـّ) untuk membaca huruf rangkap/ganda',
      'tanwin (ـٌ) untuk memberi bunyi akhiran -un',
      'mad (ـٓ) untuk memanjangkan bunyi enam ketuk'
    ],
    correctIndex: 1,
    explanation:
      'Tanda baca Tasydid atau Syiddah (ـّ) berfungsi menggandakan bunyi suatu huruf dengan penekanan seolah-olah huruf tersebut terdiri atas huruf sukun dan huruf berharakat (in-na, rab-bii).'
  },
  {
    id: 'btq-7',
    number: 7,
    question:
      'Perhatikan tabel uji merangkai kata hijaiah yang mengandung huruf pemisah berikut!\nPada kata "رَسُوْلٌ" (rasuulun), huruf yang terputus dan TIDAK boleh disambungkan ke huruf sesudahnya adalah huruf ....',
    table: {
      caption: 'Tabel Latihan Rangkaian Kata Hijaiah & Huruf Pemisah',
      headers: ['No', 'Huruf Terpisah', 'Hasil Sambung Baku', 'Keterangan Sambungan'],
      rows: [
        ['1', 'كَ - تَ - بَ', 'كَتَبَ', 'Semua huruf dapat menyambung'],
        ['2', 'بَ - يْ - تٌ', 'بَيْتٌ', 'Semua huruf dapat menyambung'],
        ['3', 'رَ - سُ - وْ - لٌ', 'رَسُوْلٌ', 'Putus setelah huruf [ ... ]'],
        ['4', 'وَ - لَ - دٌ', 'وَلَدٌ', 'Putus setelah huruf Wau (و)']
      ]
    },
    options: [
      'huruf Sin (س) sebelum huruf Wau',
      'huruf Lam (ل) di akhir kata',
      'huruf Ra (ر) dan huruf Wau (و)',
      'huruf Ba (ب) dan huruf Ya (ي)'
    ],
    correctIndex: 2,
    explanation:
      'Pada kata رَسُوْلٌ, huruf Ra (ر) dan huruf Wau (و) termasuk 6 huruf pemisah, sehingga huruf ر putus dengan س, dan huruf و putus dengan ل.'
  },

  // =========================================================================
  // BAB 2: HUKUM NUN SUKUN/TANWIN, MIM SUKUN, & ALIF LAM — SOAL 8–16
  // =========================================================================
  {
    id: 'btq-8',
    number: 8,
    question:
      'Memasuki hukum bacaan nun sukun (نْ) atau tanwin (ـً ـٍ ـٌ), apabila bertemu dengan salah satu dari enam huruf tenggorokan (ء/أ، هـ، ع، ح، غ، خ) seperti pada "عَذَابٌ أَلِيْمٌ" dan "مِنْ خَوْفٍ", hukum bacaannya adalah Izhar Halqi yang cara membacanya ....',
    options: [
      'dileburkan ke huruf depan disertai dengung',
      'disamarkan bunyinya dengan dengung dua harakat',
      'dibalik menjadi bunyi huruf mim berdengung',
      'dibaca jelas di tenggorokan tanpa dengung'
    ],
    correctIndex: 3,
    explanation:
      'Izhar Halqi berarti jelas di tenggorokan. Apabila nun sukun/tanwin bertemu 6 huruf tenggorokan (ء/أ، هـ، ع، ح، غ، خ), bunyi "n" dibaca jelas tanpa dengung (tanpa ghunnah).'
  },
  {
    id: 'btq-9',
    number: 9,
    question:
      'Hukum bacaan Idgham Bighunnah terjadi apabila nun sukun atau tanwin bertemu salah satu huruf "YANMU" (ي، ن، م، و) di lain kata. Namun, apabila nun sukun bertemu huruf ي atau و berada dalam satu kata yang sama (seperti الدُّنْيَا dan بُنْيَانٌ), hukum bacaannya berubah menjadi ....',
    options: [
      'Izhar Wajib (dibaca jelas tanpa dengung)',
      'Idgham Bilaghunnah (melebur tanpa dengung)',
      'Iqlab (dibalik menjadi huruf mim sukun)',
      'Ikhfa Haqiqi (dibaca samar dengan dengung)'
    ],
    correctIndex: 0,
    explanation:
      'Jika nun sukun bertemu ي atau و dalam satu kata yang sama (pada الدُّنْيَا, بُنْيَانٌ, صِنْوَانٌ, قِنْوَانٌ), hukum bacaannya wajib dibaca jelas tanpa dengung disebut Izhar Wajib (Izhar Mutlaq).'
  },
  {
    id: 'btq-10',
    number: 10,
    question:
      'Perhatikan tabel hukum bacaan nun sukun dan tanwin berikut!\nPada lafaz "مِنْ رَبِّهِمْ" (mir rabbihim) dan "هُدًى لِلْمُتَّقِيْنَ" (hudal lilmuttaqiin), nun sukun/tanwin bertemu huruf Lam (ل) dan Ra (ر), sehingga nama hukum tajwid untuk melengkapi baris nomor 3 adalah ....',
    table: {
      caption: 'Tabel Hukum Bacaan Nun Sukun (نْ) dan Tanwin',
      headers: ['No', 'Hukum Tajwid', 'Huruf Pertemuan', "Contoh Lafaz Al-Qur'an"],
      rows: [
        ['1', 'Izhar Halqi', 'ء هـ ع ح غ خ', 'عَذَابٌ أَلِيْمٌ ، مِنْ خَوْفٍ'],
        ['2', 'Idgham Bighunnah', 'ي ن م و (lain kata)', 'مَنْ يَقُوْلُ ، مِنْ مَاءٍ'],
        ['3', '[ ... ]', 'ل ، ر (tanpa dengung)', 'مِنْ رَبِّهِمْ ، هُدًى لِلْمُتَّقِيْنَ'],
        ['4', 'Iqlab', 'ب (balik ke mim berdengung)', 'لَيُنْبَذَنَّ ، مِنْ بَعْدِ']
      ]
    },
    options: [
      'Ikhfa Haqiqi (samar disertai dengung)',
      'Idgham Bilaghunnah (melebur tanpa dengung)',
      'Izhar Halqi (dibaca jelas tanpa dengung)',
      'Idgham Bighunnah (melebur disertai dengung)'
    ],
    correctIndex: 1,
    explanation:
      'Idgham Bilaghunnah terjadi apabila nun sukun atau tanwin bertemu huruf Lam (ل) atau Ra (ر), dibaca melebur sempurna ke huruf berikutnya tanpa dengung.'
  },
  {
    id: 'btq-11',
    number: 11,
    question:
      'Pada lafaz "مِنْ بَعْدِ" (mim ba\'di) nun sukun bertemu Ba\' (ب) disebut Iqlab (membalik bunyi nun menjadi mim sukun berdengung). Sementara itu, contoh lafaz yang mengandung hukum bacaan Ikhfa Haqiqi (samar berdengung bertemu salah satu dari 15 huruf) adalah ....',
    options: [
      'سَمِيْعٌ عَلِيْمٌ dan مِنْ هَادٍ',
      'مِنْ رَبِّهِمْ dan غَفُوْرٌ رَحِيْمٌ',
      'اِنْسَانٌ dan مِنْ تَحْتِهَا',
      'مَنْ يَقُوْلُ dan مِنْ مَاءٍ'
    ],
    correctIndex: 2,
    explanation:
      'Pada lafaz "اِنْسَانٌ" (نْ bertemu س) dan "مِنْ تَحْتِهَا" (نْ bertemu ت), keduanya termasuk 15 huruf Ikhfa Haqiqi sehingga dibaca samar disertai dengung dua harakat.'
  },
  {
    id: 'btq-12',
    number: 12,
    question:
      'Dalam hukum bacaan Mim Sukun (مْ), apabila mim sukun bertemu dengan huruf Ba\' (ب) seperti pada "تَرْمِيْهِمْ بِحِجَارَةٍ" disebut Ikhfa Syafawi. Sedangkan apabila mim sukun bertemu dengan huruf Mim berharakat (م) seperti pada "لَهُمْ مَا يَشَاءُوْنَ", hukum bacaannya disebut ....',
    options: [
      'Iqlab atau membalik menjadi huruf mim',
      'Izhar Syafawi atau jelas di bibir',
      'Ikhfa Syafawi atau samar di bibir',
      'Idgham Mimi atau Idgham Mutamatsilain'
    ],
    correctIndex: 3,
    explanation:
      'Mim sukun (مْ) bertemu huruf Mim berharakat (م) dilebur menjadi mim bertasydid dengan dengung dua harakat, yang disebut Idgham Mimi atau Idgham Mutamatsilain.'
  },
  {
    id: 'btq-13',
    number: 13,
    question:
      'Hukum bacaan Izhar Syafawi berlaku apabila mim sukun (مْ) bertemu dengan 26 huruf hijaiah selain huruf Mim dan Ba\'. Agar tidak terbaca samar atau berdengung saat membaca Izhar Syafawi, pembaca harus ekstra waspada khususnya saat mim sukun bertemu huruf ....',
    options: [
      "huruf Wau (و) dan huruf Fa' (ف)",
      "huruf Alif (ا) dan huruf Ha' (هـ)",
      "huruf Lam (ل) dan huruf Ra' (ر)",
      'huruf Sin (س) dan huruf Syin (ش)'
    ],
    correctIndex: 0,
    explanation:
      'Pembaca wajib ekstra hati-hati saat mim sukun bertemu Wau (و) dan Fa\' (ف) karena ketiganya keluar dari bibir (makhraj syafawi) sehingga rentan terbaca samar.'
  },
  {
    id: 'btq-14',
    number: 14,
    question:
      'Hukum bacaan Alif Lam Qamariyah terjadi apabila huruf Alif Lam (ال) bertemu dengan salah satu dari empat belas huruf Qamariyah yang dirangkum dalam kalimat "اَبْغِ حَجَّكَ وَخَفْ عَقِيْمَهُ". Ciri khas penulisan Alif Lam Qamariyah pada mushaf standar Indonesia adalah ....',
    options: [
      'huruf Lam tanpa sukun dan huruf depan bertasydid',
      'huruf Lam bertanda sukun (الْ) dan dibaca jelas',
      'huruf Lam berharakat fathah dan dibaca panjang',
      'huruf Alif berharakat kasrah dan Lam dihilangkan'
    ],
    correctIndex: 1,
    explanation:
      'Ciri khas Alif Lam Qamariyah di mushaf adalah huruf Lam diberi tanda sukun (الْ) dan huruf sesudahnya tidak bertasydid sehingga bunyi "Al-" dibaca jelas (contoh: الْحَمْدُ, الْقَمَرُ).'
  },
  {
    id: 'btq-15',
    number: 15,
    question:
      'Perhatikan tabel perbandingan hukum bacaan Alif Lam di bawah ini!\nBerdasarkan tabel, contoh lafaz Al-Qur\'an yang seluruhnya mengandung hukum bacaan Alif Lam Syamsiyah (huruf Lam lebur ke huruf bertasydid) adalah ....',
    table: {
      caption: 'Tabel Perbandingan Alif Lam Qamariyah vs Syamsiyah',
      headers: ['Aspek Penanda', 'Alif Lam Qamariyah', 'Alif Lam Syamsiyah'],
      rows: [
        ['Tanda Huruf Lam', 'Lam bertanda sukun (الْ)', 'Lam tidak bertanda sukun'],
        ['Huruf Sesudahnya', 'Tidak bertasydid (14 huruf)', 'Bertasydid (ـّ) (14 huruf)'],
        ['Cara Membaca', 'Bunyi "Al-" dibaca jelas', 'Bunyi "Al-" lebur ke huruf depan'],
        ['Contoh Ayat', 'الْحَمْدُ ، الْقَمَرُ ، الْبَيْتُ', 'الشَّمْسُ ، النَّاسُ ، الرَّحْمٰنِ']
      ]
    },
    options: [
      'الْفَلَقِ (al-falaqi) dan الْكَوْثَرَ (al-kautsar)',
      'الْمُلْكُ (al-mulku) dan الْغَفُوْرُ (al-ghafuur)',
      'الشَّمْسُ (asy-syamsu) dan النَّاسُ (an-naas)',
      'الْيَوْمِ (al-yaumi) dan الْهُدَى (al-hudaa)'
    ],
    correctIndex: 2,
    explanation:
      'Pada kata الشَّمْسُ dan النَّاسُ, huruf Lam tidak bertanda sukun dan huruf sesudahnya (ش dan ن) bertasydid sehingga bunyi "Al-" melebur sebagai Alif Lam Syamsiyah.'
  },
  {
    id: 'btq-16',
    number: 16,
    question:
      'Jumlah huruf Alif Lam Syamsiyah ada empat belas huruf yang berpasangan dengan empat belas huruf Qamariyah. Di bawah ini, kelompok huruf yang seluruhnya merupakan huruf Alif Lam Syamsiyah adalah ....',
    options: [
      'ع، غ، ف، ق، ك، م، و، هـ',
      'ق، ك، م، و، هـ، ي، ب، ج',
      'ا، ب، ج، ح، خ، ع، غ، ف',
      'ت، ث، د، ذ، ر، ز، س، ش'
    ],
    correctIndex: 3,
    explanation:
      'Keempat belas huruf Syamsiyah adalah ت، ث، د، ذ، ر، ز، س، ش، ص، ض، ط، ظ، ل، ن, sedangkan opsi lainnya memuat huruf-huruf Qamariyah.'
  },

  // =========================================================================
  // BAB 3: HUKUM MAD, LAM JALALAH, & HUKUM BACAAN RA — SOAL 17–30
  // =========================================================================
  {
    id: 'btq-17',
    number: 17,
    question:
      'Hukum bacaan Mad Thabi\'i (Mad Asli) memiliki ukuran panjang bacaan dasar tepat satu alif atau dua harakat. Pasangan tiga huruf Mad beserta syarat harakat huruf sebelumnya yang benar adalah ....',
    options: [
      'Alif setelah fathah, Wau sukun setelah dhammah, Ya sukun setelah kasrah',
      'Alif setelah kasrah, Wau sukun setelah fathah, Ya sukun setelah dhammah',
      'Ba sukun setelah fathah, Ta sukun setelah kasrah, Tsa sukun setelah dhammah',
      'Hamzah setelah sukun, Lam setelah tasydid, Mim setelah tanwin'
    ],
    correctIndex: 0,
    explanation:
      'Tiga huruf Mad beserta pasangan harakatnya yaitu: Alif setelah fathah (ـَا), Wau sukun setelah dhammah (ـُوْ), dan Ya sukun setelah kasrah (ـِيْ), dibaca panjang 2 harakat.'
  },
  {
    id: 'btq-18',
    number: 18,
    question:
      'Perhatikan lafaz-lafaz Al-Qur\'an berikut: "جَاءَ" (jaa\'a), "السَّمَاءُ" (as-samaa\'u), dan "سِيْئَتْ" (sii\'at). Pada ketiga lafaz tersebut terdapat Mad Thabi\'i yang bertemu huruf Hamzah (ء) dalam satu kata bersambung, sehingga hukum bacaannya adalah ....',
    options: [
      'Mad Jaiz Munfasil sepanjang dua harakat',
      'Mad Wajib Muttasil sepanjang empat sampai lima harakat',
      'Mad Lazim Mukhaffaf Kilmi sepanjang enam harakat',
      'Mad Thabi\'i asli sepanjang dua ketukan'
    ],
    correctIndex: 1,
    explanation:
      'Apabila Mad Thabi\'i bertemu huruf Hamzah (ء) dalam satu kata yang sama (muttasil = bersambung), hukumnya adalah Mad Wajib Muttasil dengan panjang 4–5 harakat.'
  },
  {
    id: 'btq-19',
    number: 19,
    question:
      'Pada Surah Al-Kafirun ayat pertama terdapat bacaan "قُلْ يَا أَيُّهَا الْكَافِرُوْنَ". Secara tata bahasa Arab, bacaan "يَا أَيُّهَا" merupakan pertemuan Mad Thabi\'i pada kata "يَا" dengan Hamzah pada kata "أَيُّهَا" (berbeda kata), sehingga hukum bacaannya adalah ....',
    options: [
      'Mad Thabi\'i tanpa bertemu huruf hamzah',
      'Mad Lazim Mutsaqqal Kilmi enam harakat',
      'Mad Jaiz Munfasil bertemu hamzah lain kata',
      'Mad Wajib Muttasil dalam satu kata'
    ],
    correctIndex: 2,
    explanation:
      'Karena Mad Thabi\'i pada kata "يَا" bertemu Hamzah pada kata berikutnya "أَيُّهَا" (munfasil = terpisah antarkata secara tata bahasa), hukumnya adalah Mad Jaiz Munfasil.'
  },
  {
    id: 'btq-20',
    number: 20,
    question:
      'Perhatikan tabel klasifikasi panjang bacaan hukum Mad berikut!\nPada Surah Al-Fatihah ayat ketujuh terdapat lafaz "وَلَا الضَّالِّيْنَ" dan pada Surah Al-Haqqah terdapat lafaz "الْحَاقَّةُ", yaitu Mad bertemu huruf bertasydid dalam satu kata. Nama hukum Mad untuk melengkapi baris 4 adalah ....',
    table: {
      caption: 'Tabel Klasifikasi Panjang Bacaan Hukum Mad',
      headers: ['Jenis Mad', 'Syarat Pertemuan', 'Panjang Bacaan', 'Contoh Lafaz'],
      rows: [
        ["Mad Thabi'i", 'Huruf mad asli (tanpa hamzah/sukun)', '2 harakat', 'قَالَ ، يَقُوْلُ ، قِيْلَ'],
        ['Mad Wajib Muttasil', 'Mad + Hamzah dalam 1 kata', '4 – 5 harakat', 'جَاءَ ، السَّمَاءُ ، سِيْئَتْ'],
        ['Mad Jaiz Munfasil', 'Mad + Hamzah di lain kata', '2 – 5 harakat', 'يَا أَيُّهَا الْكَافِرُوْنَ'],
        ['[ ... ]', 'Mad + huruf bertasydid dalam 1 kata', '6 harakat penuh', 'وَلَا الضَّالِّيْنَ ، الْحَاقَّةُ']
      ]
    },
    options: [
      'Mad Wajib Muttasil dibaca empat harakat',
      'Mad Jaiz Munfasil dibaca dua harakat',
      'Mad Lazim Mukhaffaf Kilmi enam harakat',
      'Mad Lazim Mutsaqqal Kilmi enam harakat'
    ],
    correctIndex: 3,
    explanation:
      'Apabila Mad bertemu huruf bertasydid dalam satu kata (seperti الضَّالِّيْنَ dan الْحَاقَّةُ), hukumnya adalah Mad Lazim Mutsaqqal Kilmi dengan panjang wajib 6 harakat.'
  },
  {
    id: 'btq-21',
    number: 21,
    question:
      'Hukum bacaan Mad Lazim Mukhaffaf Kilmi terjadi apabila Mad bertemu huruf bersukun asli (tanpa tasydid) dalam satu kata dan dibaca enam harakat. Di seluruh mushaf Al-Qur\'an, hukum ini hanya terdapat pada satu kata dalam Surah Yunus ayat 51 dan 91, yaitu lafaz ....',
    options: [
      'آلْآنَ (aal-aana) yang artinya sekarang',
      'قُلْ هُوَ اللّٰهُ (qul huwalloohu) artinya katakanlah',
      'السَّمَاءُ (as-samaa\'u) artinya langit tinggi',
      'الضَّالِّيْنَ (adh-dhaalliin) artinya orang sesat'
    ],
    correctIndex: 0,
    explanation:
      'Mad Lazim Mukhaffaf Kilmi hanya terdapat pada lafaz "آلْآنَ" (QS. Yunus: 51 & 91) dan wajib dibaca panjang 6 harakat.'
  },
  {
    id: 'btq-22',
    number: 22,
    question:
      'Dalam hukum bacaan Lam Jalalah (lafaz الله), apabila lafaz Allah didahului huruf berharakat fathah (ـَ) atau dhammah (ـُ) seperti pada "نَصْرُ اللّٰهِ" dan "شَهِدَ اللّٰهُ", maka huruf Lam dibaca tebal dengan mengangkat pangkal lidah. Hukum bacaan tebal ini disebut ....',
    options: [
      'Tarqiq (dibaca tipis dengan lidah mendatar)',
      'Tafkhim (dibaca tebal dengan pangkal lidah terangkat)',
      'Idgham (dileburkan ke huruf sesudahnya)',
      'Ikhfa (disamarkan dengan dengung dua harakat)'
    ],
    correctIndex: 1,
    explanation:
      'Apabila lafaz Allah didahului fathah atau dhammah, Lam Jalalah dibaca tebal (Tafkhim) dengan mengangkat pangkal lidah.'
  },
  {
    id: 'btq-23',
    number: 23,
    question:
      'Perhatikan bacaan basmalah "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ" dan "لِلّٰهِ رَبِّ الْعٰلَمِيْنَ". Pada kedua lafaz tersebut, huruf sebelum lafaz Allah berharakat kasrah (ـِ), sehingga cara membaca Lam Jalalah yang benar adalah ....',
    options: [
      'Tafkhim (dibaca tebal dengan suara penuh)',
      'Qalqalah (dipantulkan dengan suara kuat)',
      'Tarqiq (dibaca tipis dengan lidah mendatar)',
      'Iqlab (dibalik menjadi bunyi mim sukun)'
    ],
    correctIndex: 2,
    explanation:
      'Apabila sebelum lafaz Allah terdapat huruf berharakat kasrah (seperti بِسْمِ اللّٰهِ dan لِلّٰهِ), Lam Jalalah wajib dibaca tipis (Tarqiq).'
  },
  {
    id: 'btq-24',
    number: 24,
    question:
      'Huruf Ra (ر) dalam ilmu tajwid memiliki kaidah bacaan Tafkhim (tebal), Tarqiq (tipis), dan Jawazul Wajhain. Huruf Ra wajib dibaca Tafkhim (tebal) apabila dalam keadaan ....',
    options: [
      'sukun karena waqaf setelah ya sukun',
      'sukun yang didahului huruf kasrah asli',
      'berharakat kasrah (رِ) atau kasratain (رٍ)',
      'berharakat fathah (رَ) atau dhammah (رُ)'
    ],
    correctIndex: 3,
    explanation:
      'Huruf Ra berharakat fathah (رَ/رًا) atau dhammah (رُ/رٌ), maupun Ra sukun yang didahului fathah/dhammah, selalu dibaca tebal (Tafkhim).'
  },
  {
    id: 'btq-25',
    number: 25,
    question:
      'Perhatikan tabel kaidah bacaan huruf Ra (ر) di bawah ini!\nPada lafaz "يَرْحَمُ" (yarhamu) dan "قُرْآنٌ" (qur\'aanun), huruf Ra sukun didahului huruf berharakat fathah dan dhammah, sehingga keterangan hukum bacaan untuk baris nomor 2 adalah ....',
    table: {
      caption: 'Tabel Kaidah Bacaan Tebal (Tafkhim) & Tipis (Tarqiq) Huruf Ra',
      headers: ['Nomor', 'Kondisi Huruf Ra (ر)', 'Contoh Lafaz', 'Hukum Bacaan'],
      rows: [
        ['1', 'Ra berharakat fathah / dhammah', 'رَبَّنَا ، رُزِقْنَا', 'Ra Tafkhim (Tebal)'],
        ['2', 'Ra sukun didahului fathah / dhammah', 'يَرْحَمُ ، قُرْآنٌ', '[ ... ]'],
        ['3', 'Ra berharakat kasrah / kasratain', 'رِزْقًا ، كَرِيْمٍ', 'Ra Tarqiq (Tipis)'],
        ['4', 'Ra waqaf didahului Ya sukun', 'خَبِيْرٌ ، قَدِيْرٌ', 'Ra Tarqiq (Tipis)']
      ]
    },
    options: [
      'Ra Tafkhim (dibaca tebal dengan kuat)',
      'Ra Tarqiq (dibaca tipis dengan ringan)',
      'Ra Jawazul Wajhain (boleh tebal atau tipis)',
      'Ra Idgham (dileburkan ke huruf berikutnya)'
    ],
    correctIndex: 0,
    explanation:
      'Huruf Ra sukun (رْ) yang huruf sebelumnya berharakat fathah (يَرْحَمُ) atau dhammah (قُرْآنٌ) dibaca tebal (Ra Tafkhim).'
  },
  {
    id: 'btq-26',
    number: 26,
    question:
      'Pada Surah Al-Qadr terdapat lafaz "رِزْقًا" (rizqan) dan "كَرِيْمٍ" (kariimin). Karena pada kedua kata tersebut huruf Ra berharakat kasrah dan kasratain, maka cara membaca huruf Ra yang tepat adalah ....',
    options: [
      'Ra Tafkhim (dibaca tebal pangkal lidah naik)',
      'Ra Tarqiq (dibaca tipis dengan lidah mendatar)',
      'Ra Qalqalah (dibaca memantul di ujung lidah)',
      'Ra Ghunnah (dibaca berdengung dua harakat)'
    ],
    correctIndex: 1,
    explanation:
      'Setiap huruf Ra yang berharakat hidup kasrah (رِ) atau kasratain (رٍ) wajib dibaca tipis (Ra Tarqiq).'
  },
  {
    id: 'btq-27',
    number: 27,
    question:
      'Perhatikan lafaz "فِرْعَوْنَ" (fir\'auna). Pada kata tersebut huruf Ra sukun (رْ) didahului huruf Fa berharakat kasrah asli (فِ) dan huruf sesudahnya bukan huruf isti\'la. Dengan demikian, hukum bacaan huruf Ra sukun pada "فِرْعَوْنَ" adalah ....',
    options: [
      'Tafkhim (dibaca tebal dengan suara berat)',
      'Ikhfa (dibaca samar-samar di bibir)',
      'Tarqiq (dibaca tipis dengan suara ringan)',
      'Iqlab (dibaca menjadi huruf mim sukun)'
    ],
    correctIndex: 2,
    explanation:
      'Ra sukun yang didahului kasrah asli dalam satu kata dan sesudahnya tidak bertemu huruf isti\'la wajib dibaca tipis (Tarqiq).'
  },
  {
    id: 'btq-28',
    number: 28,
    question:
      'Ketika berhenti (waqaf) pada akhir ayat berbunyi "إِنَّ اللّٰهَ بِمَا تَعْمَلُوْنَ خَبِيْرٌ" (khabiir) dan "عَلَى كُلِّ شَيْءٍ قَدِيْرٌ" (qadiir), huruf Ra disukunkan karena waqaf setelah huruf Ya sukun (يْ). Hukum bacaan Ra saat waqaf pada kedua kata tersebut adalah ....',
    options: [
      'Ra Bighunnah (dibaca berdengung panjang)',
      'Ra Mutsaqqal (dibaca berat enam harakat)',
      'Ra Tafkhim (dibaca tebal saat berhenti)',
      'Ra Tarqiq (dibaca tipis saat berhenti)'
    ],
    correctIndex: 3,
    explanation:
      'Huruf Ra yang mati karena waqaf dan didahului Ya sukun (يْ), seperti pada خَبِيْرٌ dan قَدِيْرٌ, wajib dibaca tipis (Ra Tarqiq).'
  },
  {
    id: 'btq-29',
    number: 29,
    question:
      'Pada Surah Al-\'Asr ayat pertama terdapat lafaz "وَالْعَصْرِ" (wal-\'ashr). Ketika berhenti (waqaf) di akhir ayat, huruf Ra menjadi mati, huruf sebelumnya juga mati (صْ), dan huruf sebelumnya berharakat fathah (\'Ain fathah). Hukum bacaan Ra saat waqaf pada "وَالْعَصْرِ" adalah ....',
    options: [
      'Ra Tafkhim (dibaca tebal saat berhenti)',
      'Ra Tarqiq (dibaca tipis saat berhenti)',
      'Ra Jawazul Wajhain (boleh tebal atau tipis)',
      'Ra Syamsiyah (dileburkan ke huruf berikutnya)'
    ],
    correctIndex: 0,
    explanation:
      'Saat waqaf pada وَالْعَصْرِ, penentuan melihat dua huruf sebelum Ra yaitu عَ (fathah), sehingga saat waqaf dibaca tebal (Ra Tafkhim).'
  },
  {
    id: 'btq-30',
    number: 30,
    question:
      'Dalam Surah Asy-Syu\'ara ayat 63 terdapat kata "فِرْقٍ" (firqin), di mana Ra sukun didahului kasrah asli lalu bertemu huruf isti\'la berharakat kasrah (قِ). Hukum bacaan huruf Ra saat dibaca sambung (washal) disebut Jawazul Wajhain, artinya ....',
    options: [
      'harus dibaca memantul seperti huruf qalqalah',
      'boleh dibaca tebal (tafkhim) maupun tipis (tarqiq)',
      'wajib dileburkan ke dalam huruf qaf berikutnya',
      'wajib dibaca panjang enam harakat tanpa berhenti'
    ],
    correctIndex: 1,
    explanation:
      'Hukum Jawazul Wajhain pada kata فِرْقٍ berarti huruf Ra boleh dibaca tebal (tafkhim) maupun tipis (tarqiq) karena Qaf berharakat kasrah melemahkan ketebalannya.'
  }
];
