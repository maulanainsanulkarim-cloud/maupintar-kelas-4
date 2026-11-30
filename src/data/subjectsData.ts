import { QUESTIONS_BANK, RawQuestion } from './questionsBank';
import { SubjectConfig, SubjectId } from '../types/exam';

export const SUBJECTS: SubjectConfig[] = [
  {
    id: 'bing',
    name: 'Bahasa Inggris',
    shortName: 'Bahasa Inggris',
    speechLang: 'en-US',
    blockColor: '#2563eb',
    blockBorder: '#1e40af',
    description: 'Unit 1–4: Daily routines, telling time, taste & texture of food, and 2D/3D shapes & toys.',
    studyGuide: {
      summary:
        'Materi Bahasa Inggris Kelas 4 Kurikulum Merdeka (Buku My Next Words Grade 4) mencakup kegiatan harian di pagi dan malam hari, kaidah membaca jam (telling time: o\'clock, half past, quarter past, quarter to, serta a.m./p.m.), rasa (taste) dan tekstur (texture) makanan, serta nama mainan dan bentuk geometris 2D dan 3D.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Daily Activities & Telling Time',
          subtitle: 'Rutinitas Harian, Simple Present Tense, dan Cara Membaca Jam',
          questionRange: 'Soal 1 – 12',
          summary:
            'Mempelajari frasa kegiatan sehari-hari, penggunaan kata kerja untuk subjek tunggal "He/She has breakfast", kaidah membaca waktu dengan past (menit 01–30) dan to (menit 31–59), serta perbedaan a.m. dan p.m.',
          keyPoints: [
            'Make the bed: merapikan tempat tidur setelah bangun tidur (Soal 1).',
            'Rutinitas pagi: brush the teeth, comb the hair, put on uniform, recheck the books in the bag (bukan have dinner).',
            'Simple Present Tense: Subjek tunggal He/She/It memakai "has breakfast", sedangkan I/You/We/They memakai "have breakfast" (Soal 3).',
            'Aturan Menit Jam: 06.00 = six o\'clock; 08.15 = a quarter past eight; 08.30 = half past eight; 08.45 = a quarter to nine; 07.10 = ten past seven; 07.50 = ten to eight (10 menit menuju pukul 8).'
          ],
          illustratedTable: {
            caption: 'Tabel Panduan Membaca Jam Bahasa Inggris (Telling Time)',
            headers: ['Format Jam', 'Cara Baca Bahasa Inggris', 'Kaidah / Pola', 'Contoh Soal SAS'],
            rows: [
              {
                cols: ['06.00', "six o'clock", "Menit :00 menggunakan 'o'clock'", 'Surya wakes up at 06.00'],
                badge: "O'CLOCK",
                badgeColor: '#2563eb'
              },
              {
                cols: ['08.15', 'a quarter past eight', 'Menit :15 = a quarter past (lewat 15 menit)', 'Water the garden at 08.15'],
                badge: 'PAST (:15)',
                badgeColor: '#16a34a'
              },
              {
                cols: ['08.30', 'half past eight', 'Menit :30 = half past (lewat 30 menit)', 'School canteen break at 08.30'],
                badge: 'HALF PAST',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['08.45', 'a quarter to nine', 'Menit :45 = a quarter to [jam berikutnya]', '15 minutes before 09.00'],
                badge: 'TO (:45)',
                badgeColor: '#dc2626'
              },
              {
                cols: ['07.10', 'ten past seven', 'Menit 01–30 gunakan PAST (menit dulu lalu jam)', 'School bell rings at 07.10'],
                badge: 'PAST (01-30)',
                badgeColor: '#059669'
              },
              {
                cols: ['07.50', 'ten to eight', 'Menit 31–59 hitung sisa menit ke jam atas (60-50=10)', 'Father arrives at 07.50'],
                badge: 'TO (31-59)',
                badgeColor: '#7c3aed'
              },
              {
                cols: ['12.00 p.m.', "twelve o'clock (Lunch time)", 'a.m. (00.00–11.59 menjelang siang) vs p.m. (12.00–23.59)', 'Lunch at noon after school'],
                badge: 'A.M. / P.M.',
                badgeColor: '#475569'
              }
            ],
            note: 'Ingat rumus: jika jarum panjang di menit 01–30 gunakan PAST. Jika di menit 31–59, hitung sisa menit menuju jam berikutnya lalu gunakan TO.'
          },
          rulesOrFormulas: [
            {
              label: 'Rumus Menit 31–59 (Kaidah "TO")',
              content: 'Waktu = (60 - menit sekarang) + "to" + (jam sekarang + 1). Contoh: 07.50 -> (60-50=10) to (7+1=8) -> "ten to eight".'
            }
          ],
          mindsetTip: 'Cek posisi jarum panjang jam terlebih dahulu: di sebelah kanan (01–30 = past) atau sebelah kiri (31–59 = to).'
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Food & Drinks, Taste & Texture',
          subtitle: 'Mengenal Rasa Makanan di Lidah dan Tekstur Saat Digigit',
          questionRange: 'Soal 13 – 21',
          summary:
            'Membedakan menu makan siang (lunch) Indonesia serta menguasai kosakata rasa (sweet, sour, salty, spicy, bitter) dan tekstur makanan (fluffy, crunchy/crispy, chewy, juicy).',
          keyPoints: [
            'Menu makan siang Indonesia: rice, chicken soup, and iced tea (bukan menu sarapan seperti sereal atau roti selai).',
            'Sweet (manis): honey cereal, honey, cake, candy.',
            'Sour (asam): lemon, lime, green tamarind.',
            'Spicy / Hot (pedas): red chili sambal.',
            'Bitter (pahit): bitter melon (pare), black coffee without sugar.',
            'Tekstur: Fluffy (empuk/mengembang seperti roti & bolu), Crunchy/Crispy (renyah seperti ayam goreng & kerupuk), Chewy (kenyal seperti bakso & boba), Juicy (berair/segar seperti semangka & jeruk).'
          ],
          illustratedTable: {
            caption: 'Tabel Perbedaan Rasa (Taste) vs Tekstur (Texture) Makanan',
            headers: ['Istilah Bahasa Inggris', 'Arti Bahasa Indonesia', 'Kategori', 'Contoh Makanan Sesuai Soal'],
            rows: [
              { cols: ['Sweet', 'Manis', 'Taste (Lidah)', 'Cake, honey, ripe mango, honey cereal'], badge: 'TASTE', badgeColor: '#eab308' },
              { cols: ['Salty', 'Asin / Gurih', 'Taste (Lidah)', 'Fried egg, meatball (bakso), cheese'], badge: 'TASTE', badgeColor: '#0284c7' },
              { cols: ['Sour', 'Asam / Kecut', 'Taste (Lidah)', 'Fresh yellow lemon, lime, green tamarind'], badge: 'TASTE', badgeColor: '#84cc16' },
              { cols: ['Spicy / Hot', 'Pedas', 'Taste (Lidah)', 'Red chili sambal, pepper soup'], badge: 'TASTE', badgeColor: '#ef4444' },
              { cols: ['Bitter', 'Pahit', 'Taste (Lidah)', 'Bitter melon (pare), black coffee without sugar'], badge: 'TASTE', badgeColor: '#78350f' },
              { cols: ['Fluffy', 'Empuk / Mengembang', 'Texture (Gigitan)', 'Fresh white bread, sponge cake'], badge: 'TEXTURE', badgeColor: '#06b6d4', highlight: true },
              { cols: ['Crunchy / Crispy', 'Renyah / Garing', 'Texture (Gigitan)', 'Fried chicken, potato chips, kerupuk'], badge: 'TEXTURE', badgeColor: '#f97316' },
              { cols: ['Chewy', 'Kenyal / Elastis', 'Texture (Gigitan)', 'Meatball (bakso), boba pearls in milk tea'], badge: 'TEXTURE', badgeColor: '#a855f7' },
              { cols: ['Juicy', 'Banyak Air / Segar', 'Texture (Gigitan)', 'Red watermelon slice, sweet fresh orange'], badge: 'TEXTURE', badgeColor: '#10b981' }
            ],
            note: 'Rasa (taste) dirasakan oleh indra pengecap di lidah (sweet, salty, sour, spicy, bitter, plain=tawar), sedangkan tekstur (texture) dirasakan gigi saat mengunyah.'
          },
          mindsetTip: 'Jangan tertukar antara rasa (sweet/salty/sour/spicy/bitter) dan tekstur fisik saat ditekan atau digigit (fluffy/crunchy/chewy/juicy).'
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Toys, 2D Shapes & 3D Shapes',
          subtitle: 'Mainan Tradisional/Modern, Bangun Datar (2D) dan Bangun Ruang (3D)',
          questionRange: 'Soal 22 – 30',
          summary:
            'Mengenal nama mainan (kite, marbles, spinning top, Rubik\'s cube, plushie teddy bear), tata cara meminjam mainan dengan sopan, serta ciri-ciri bangun 2D (circle, square, rectangle) dan bangun 3D (cube, sphere, cylinder).',
          keyPoints: [
            'Kite: mainan kertas atau plastik bertali panjang yang membutuhkan angin untuk terbang tinggi (layang-layang).',
            'Polite Request: "May I borrow your toy car, please?" -> Jawaban setuju yang sopan: "Sure, here you are."',
            'Circle (2D): bentuk datar bundar sempurna dengan satu garis lengkung tertutup dan tanpa titik sudut (no corners/vertices).',
            'Square (2D): empat sisi lurus sama panjang dan empat sudut siku-siku (four right angles), contoh: papan catur, saputangan.',
            'Rectangle (2D): dua pasang sisi berhadapan sama panjang dan empat sudut siku-siku (pintu kelas, papan tulis, penggaris).',
            'Cube (3D): bangun ruang 6 sisi persegi (Rubik\'s cube). Sphere (3D): bangun ruang bola (kelereng/marbles, bola sepak). Cylinder (3D): tabung dengan dua alas lingkaran atas-bawah (toy drum, tin can).'
          ],
          illustratedTable: {
            caption: 'Tabel Bangun Geometri 2D & 3D dalam Bahasa Inggris',
            headers: ['Bentuk Geometri', 'Dimensi', 'Ciri-Ciri Utama', 'Benda Nyata Sesuai Soal'],
            rows: [
              { cols: ['Circle', '2D (Datar)', 'Completely round, one curved side, no corners (vertices)', 'Coin, wheel, clock face'], badge: '2D SHAPE', badgeColor: '#3b82f6' },
              { cols: ['Square', '2D (Datar)', 'Four straight sides of equal length, four right angles', 'Chessboard, handkerchief'], badge: '2D SHAPE', badgeColor: '#3b82f6' },
              { cols: ['Rectangle', '2D (Datar)', 'Four straight sides, two pairs of equal opposite sides, 4 right angles', 'Classroom door, whiteboard, ruler'], badge: '2D SHAPE', badgeColor: '#3b82f6' },
              { cols: ['Cube', '3D (Ruang)', 'Six square faces of equal size', "Rubik's cube puzzle toy"], badge: '3D SOLID', badgeColor: '#8b5cf6', highlight: true },
              { cols: ['Sphere', '3D (Ruang)', 'Round ball shape in 3 dimensions', 'Marbles (kelereng), football'], badge: '3D SOLID', badgeColor: '#8b5cf6' },
              { cols: ['Cylinder', '3D (Ruang)', 'Two circular bases connected by a curved side', 'Toy drum, tin can (kaleng)'], badge: '3D SOLID', badgeColor: '#8b5cf6' }
            ],
            note: 'Bangun 2D (datar) hanya memiliki panjang dan lebar, sedangkan bangun 3D (ruang) memiliki panjang, lebar, dan tinggi (volume/isi).'
          }
        }
      ],
      keyPoints: [
        {
          title: 'Daily Activities & Simple Present',
          points: [
            'Wake up = bangun tidur, Make the bed = merapikan tempat tidur, Take a shower = mandi, Have breakfast = sarapan, Recheck the books = memeriksa kembali buku.',
            'Subjek tunggal He/She/It memakai kata kerja berakhiran -s/-es atau "has" (contoh: He has breakfast at six o\'clock).'
          ]
        },
        {
          title: 'Telling Time (Jam dalam Bahasa Inggris)',
          points: [
            'Menit :00 = o\'clock (06.00 -> six o\'clock).',
            'Menit :15 = a quarter past ... (08.15 -> a quarter past eight).',
            'Menit :30 = half past ... (08.30 -> half past eight).',
            'Menit :45 = a quarter to [jam berikutnya] (08.45 -> a quarter to nine).'
          ]
        },
        {
          title: 'Taste, Texture & Shapes',
          points: [
            'Taste (rasa): Sweet (manis), Sour (asam), Salty (asin), Spicy (pedas), Bitter (pahit).',
            'Texture (tekstur): Fluffy (empuk/roti), Crunchy/Crispy (renyah/kerupuk), Chewy (kenyal/bakso), Juicy (berair/semangka).',
            'Shapes: Circle (lingkaran 2D), Square (persegi 2D), Rectangle (persegi panjang 2D), Cube (kubus 3D), Sphere (bola 3D), Cylinder (tabung 3D).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Aturan Menit 01–30 vs 31–59',
          content: 'Menit 01–30 gunakan PAST (lewat dari jam sekarang). Menit 31–59 gunakan TO (menuju jam berikutnya, hitung sisa menit ke jam atas).'
        },
        {
          label: 'a.m. vs p.m.',
          content: 'a.m. (Ante Meridiem) = pukul 00.00 tengah malam – 11.59 menjelang tengah hari. p.m. (Post Meridiem) = pukul 12.00 siang – 23.59 malam.'
        }
      ],
      mindsetTips: [
        'Untuk soal jam, selalu cek apakah menitnya 01–30 (past) atau 31–59 (to).',
        'Bedakan rasa (taste di lidah), tekstur (texture saat digigit), dan bentuk 2D vs 3D (circle vs sphere).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa My Next Words Grade 4 (EYLC Team, Kemendikbudristek, 2021)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Modul Pendamping Bahasa Inggris Fase B Kelas IV Kurikulum Merdeka',
          publisher: 'Portal Kurikulum Merdeka Kemendikdasmen RI',
          url: 'https://kurikulum.kemdikbud.go.id/'
        },
        {
          title: 'Artikel & Latihan Kosakata Anak: Telling Time, Food & Shapes',
          publisher: 'British Council – LearnEnglish Kids',
          url: 'https://learnenglishkids.britishcouncil.org/'
        }
      ]
    }
  },
  {
    id: 'btq',
    name: "BTQ (Baca Tulis Al-Qur'an)",
    shortName: 'BTQ',
    speechLang: 'id-ID',
    blockColor: '#059669',
    blockBorder: '#065f46',
    description: 'Hukum Nun Sukun/Tanwin, Mim Sukun, Alif Lam Qamariyah/Syamsiyah, Mad, Lam Jalalah, dan Ra.',
    studyGuide: {
      summary:
        'Materi Baca Tulis Al-Qur\'an (BTQ) Kelas 4 SD berfokus pada penerapan kaidah tajwid praktis: hukum nun sukun dan tanwin (Izhar, Idgham, Iqlab, Ikhfa), hukum mim sukun, hukum Alif Lam (Qamariyah dan Syamsiyah), hukum Mad (Thabi\'i, Wajib Muttasil, Jaiz Munfasil, Lazim Kilmi), serta kaidah tebal-tipis pada Lam Jalalah dan huruf Ra.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Hukum Nun Sukun (نْ), Tanwin & Mim Sukun (مْ)',
          subtitle: 'Kaidah Tajwid Nun Mati, Harakat Tanwin, dan Mim Mati',
          questionRange: 'Soal 1 – 9',
          summary:
            'Menguasai hukum nun sukun/tanwin (Izhar Halqi, Idgham Bighunnah/Bilaghunnah, Iqlab, Ikhfa Haqiqi) beserta pengecualian Izhar Wajib dalam satu kata, serta tiga hukum mim sukun (Ikhfa Syafawi, Idgham Mimi, Izhar Syafawi).',
          keyPoints: [
            'Izhar Halqi: Nun sukun/tanwin bertemu 6 huruf tenggorokan yaitu Hamzah (ء/أ/إ), Ha\' (هـ), \'Ain (ع), Ha\' (ح), Ghain (غ), dan Kha\' (خ), dibaca jelas tanpa dengung (contoh: عَذَابٌ أَلِيْمٌ, مِنْ خَوْفٍ). Ingat: huruf pertamanya adalah Hamzah (ء), bukan Alif mad (ا).',
            'Idgham Bighunnah: bertemu 4 huruf YANMU (ي، ن، م، و) di lain kata, melebur disertai dengung 2 harakat. KECUALI jika bertemu ي atau و dalam 1 kata (hanya 4 kata di Al-Qur\'an: الدُّنْيَا, بُنْيَانٌ, صِنْوَانٌ, قِنْوَانٌ), hukumnya menjadi Izhar Wajib (Mutlaq) dibaca jelas.',
            'Idgham Bilaghunnah: bertemu Lam (ل) dan Ra (ر), melebur tanpa dengung (contoh: مِنْ رَبِّهِمْ, هُدًى لِلْمُتَّقِيْنَ).',
            'Iqlab: bertemu Ba (ب), bunyi nun/tanwin dibalik menjadi mim sukun dengan bibir dirapatkan ringan disertai dengung 2 harakat (contoh: لَيُنْبَذَنَّ, مِنْ بَعْدِ).',
            'Ikhfa Haqiqi: bertemu 15 huruf (ت، ث، ج، د، ذ، ز، س، ش، ص، ض، ط، ظ، ف، ق، ك), dibaca samar antara izhar dan idgham disertai dengung 2 harakat (contoh: اِنْسَانٌ, مِنْ تَحْتِهَا).',
            'Hukum Mim Sukun (مْ): (1) Ikhfa Syafawi jika bertemu Ba (تَرْمِيْهِمْ بِحِجَارَةٍ); (2) Idgham Mimi / Mutamatsilain jika bertemu Mim (لَهُمْ مَا يَشَاءُوْنَ); (3) Izhar Syafawi jika bertemu 26 huruf selain Mim dan Ba, wajib sangat jelas tanpa dengung terutama pada Wau (و) dan Fa (ف) karena sama-sama keluar dari bibir.'
          ],
          illustratedTable: {
            caption: 'Tabel Ringkasan Hukum Nun Sukun, Tanwin & Mim Sukun',
            headers: ['Hukum Tajwid', 'Pertemuan Huruf', 'Cara Membaca', 'Contoh Potongan Ayat'],
            rows: [
              { cols: ['Izhar Halqi', 'نْ / ــًــٍــٌ + (ء هـ ع ح غ خ)', 'Jelas dan terang di tenggorokan tanpa dengung', 'عَذَابٌ أَلِيْمٌ (aliim), مِنْ خَوْفٍ'], badge: 'JELAS', badgeColor: '#059669' },
              { cols: ['Idgham Bighunnah', 'نْ / ــًــٍــٌ + (ي ن م و) lain kata', 'Melebur ke huruf berikutnya disertai dengung 2 harakat', 'مَنْ يَقُوْلُ, مِنْ مَاءٍ'], badge: 'LEBUR + DENGUNG', badgeColor: '#0284c7' },
              { cols: ['Izhar Wajib (Mutlaq)', 'نْ + (ي / و) DALAM SATU KATA', 'Wajib dibaca jelas agar makna kata tidak berubah', 'الدُّنْيَا, بُنْيَانٌ, صِنْوَانٌ, قِنْوَانٌ'], badge: '1 KATA', badgeColor: '#d97706', highlight: true },
              { cols: ['Idgham Bilaghunnah', 'نْ / ــًــٍــٌ + (ل ر)', 'Melebur sempurna tanpa dengung', 'مِنْ رَبِّهِمْ, هُدًى لِلْمُتَّقِيْنَ'], badge: 'TANPA DENGUNG', badgeColor: '#64748b' },
              { cols: ['Iqlab', 'نْ / ــًــٍــٌ + huruf Ba (ب)', 'Membalik bunyi nun menjadi mim sukun ringan berdengung 2 harakat', 'لَيُنْبَذَنَّ, مِنْ بَعْدِ (mim ba\'di)'], badge: 'BALIK MIM', badgeColor: '#dc2626' },
              { cols: ['Ikhfa Haqiqi', 'نْ / ــًــٍــٌ + 15 huruf hijaiah', 'Disamarkan antara izhar dan idgham disertai dengung 2 harakat', 'اِنْسَانٌ, مِنْ تَحْتِهَا'], badge: 'SAMAR', badgeColor: '#7c3aed' },
              { cols: ['Ikhfa Syafawi', 'Mim Sukun (مْ) + huruf Ba (ب)', 'Dibaca samar di bibir disertai dengung 2 harakat', 'تَرْمِيْهِمْ بِحِجَارَةٍ'], badge: 'MIM SUKUN', badgeColor: '#0d9488' },
              { cols: ['Idgham Mimi', 'Mim Sukun (مْ) + huruf Mim (م)', 'Melebur ke huruf mim berikutnya disertai dengung 2 harakat', 'لَهُمْ مَا يَشَاءُوْنَ'], badge: 'MIM SUKUN', badgeColor: '#0d9488' },
              { cols: ['Izhar Syafawi', 'Mim Sukun (مْ) + 26 huruf selain م & ب', 'Jelas di bibir tanpa dengung (waspada huruf و dan ف)', 'لَهُمْ دَارُ, عَلَيْهِمْ وَلَا'], badge: 'MIM SUKUN', badgeColor: '#0d9488' }
            ],
            note: 'Ingat singkatan huruf Idgham Bighunnah: "YANMU" (ي ن م و). Jika bertemu ي atau و dalam 1 kata yang sama, hukumnya berubah menjadi Izhar Wajib!'
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Hukum Alif Lam (ال) Qamariyah & Syamsiyah',
          subtitle: 'Kaidah Huruf Bulan (Izhar) dan Huruf Matahari (Idgham)',
          questionRange: 'Soal 10 – 14',
          summary:
            'Memahami ciri mushaf Alif Lam Qamariyah (Lam bertanda sukun dan dibaca jelas "Al-") dengan rumus 14 huruf "Abghi hajjaka wa khaf \'aqiimah" dibandingkan Alif Lam Syamsiyah (huruf setelah Lam bertasydid dan suara Lam lebur).',
          keyPoints: [
            'Al-Qamariyah berasal dari "Qamar" (bulan). Ciri di mushaf: huruf Lam bertanda sukun (الْ) dan dibaca jelas "Al-".',
            '14 Huruf Qamariyah terangkum dalam kalimat: "اَبْغِ حَجَّكَ وَخَفْ عَقِيْمَهُ" (Abghi hajjaka wa khaf \'aqiimah) yaitu ا/ء، ب، غ، ح، ج، ك، و، خ، ف، ع، ق، ي، م، هـ.',
            'Contoh Al-Qamariyah: الْحَمْدُ, الْقَمَرُ, الْبَيْتُ, الْعَالَمِيْنَ, الْفَلَقِ, الْكَوْثَرَ, الْمُلْكُ.',
            'Al-Syamsiyah berasal dari "Syams" (matahari). Ciri di mushaf: huruf Lam tanpa sukun dan huruf sesudahnya bertasydid (ـّ). Bunyi Lam dimasukkan/dileburkan.',
            '14 Huruf Syamsiyah: ت، ث، د، ذ، ر، ز، س، ش، ص، ض، ط، ظ، ل، ن.',
            'Contoh Al-Syamsiyah: الشَّمْسُ (asy-syamsu), النَّاسُ (an-naas), الرَّحْمٰنِ.'
          ],
          illustratedTable: {
            caption: 'Tabel Komparasi Alif Lam Qamariyah vs Alif Lam Syamsiyah',
            headers: ['Aspek', 'Alif Lam Qamariyah (Izhar Qamariyah)', 'Alif Lam Syamsiyah (Idgham Syamsiyah)'],
            rows: [
              { cols: ['Asal Kata & Makna', 'Qamar = Bulan (bintang tampak jelas berdampingan)', 'Syams = Matahari (bintang tak terlihat tertutup sinar)'], badge: 'MAKNA' },
              { cols: ['Tanda Baca di Mushaf', 'Huruf Lam bertanda sukun asli (الْ)', 'Huruf Lam tidak berharakat, huruf sesudahnya bertasydid (ـّ)'], badge: 'TANDA', highlight: true },
              { cols: ['Cara Membaca', 'Bunyi "Al-" dibaca jelas dan terang', 'Bunyi "Al-" dileburkan langsung ke huruf berikutnya'], badge: 'BUNYI' },
              { cols: ['Kalimat / Daftar Huruf', 'اَبْغِ حَجَّكَ وَخَفْ عَقِيْمَهُ (14 huruf)', 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن (14 huruf)'], badge: 'HURUF' },
              { cols: ['Contoh Ayat Al-Qur\'an', 'الْحَمْدُ, الْقَمَرُ, الْبَيْتُ, الْعَالَمِيْنَ', 'الشَّمْسُ, النَّاسُ, الصَّلَاةُ, التَّوَّابُ'], badge: 'CONTOH' }
            ],
            note: 'Cukup hafalkan 14 huruf Qamariyah dalam kalimat "Abghi hajjaka wa khaf \'aqiimah". Keempat belas huruf lainnya adalah huruf Syamsiyah!'
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Hukum Mad, Lam Jalalah & Hukum Bacaan Ra',
          subtitle: 'Panjang Bacaan Harakat serta Kaidah Tebal (Tafkhim) dan Tipis (Tarqiq)',
          questionRange: 'Soal 15 – 30',
          summary:
            'Mempelajari 3 huruf mad beserta panjang bacaannya (Mad Thabi\'i, Mad Wajib Muttasil, Mad Jaiz Munfasil, Mad Lazim Kilmi), kaidah membaca lafaz Allah (Lam Jalalah), serta hukum huruf Ra tebal, tipis, dan Jawazul Wajhain.',
          keyPoints: [
            '3 Huruf Mad: Alif setelah fathah, Wau sukun setelah dhammah, Ya sukun setelah kasrah.',
            'Mad Thabi\'i (Mad Asli): panjangnya 1 alif atau 2 harakat.',
            'Mad Wajib Muttasil: Mad Thabi\'i bertemu Hamzah dalam SATU kata (جَاءَ, السَّمَاءُ, سِيْئَتْ), panjang 4–5 harakat.',
            'Mad Jaiz Munfasil: Mad Thabi\'i bertemu Hamzah di LAIN kata (contohnya يَا أَيُّهَا yang terdiri atas kata يَا + أَيُّهَا secara tata bahasa), panjang 2–5 harakat (di Indonesia umumnya 4–5 harakat).',
            'Mad Lazim Mutsaqqal Kilmi: Mad bertemu huruf bertasydid dalam satu kata (وَلَا الضَّالِّيْنَ, الْحَاقَّةُ), panjang 6 harakat.',
            'Mad Lazim Mukhaffaf Kilmi: Mad bertemu huruf bersukun asli dalam satu kata, hanya ada satu kata di Al-Qur\'an yaitu آلْآنَ (QS. Yunus: 51 & 91), panjang 6 harakat.',
            'Lam Jalalah (الله): Tafkhim (tebal dengan mengangkat pangkal lidah) jika didahului fathah/dhammah (نَصْرُ اللّٰهِ, رَسُوْلُ اللّٰهِ). Tarqiq (tipis dengan lidah mendatar) jika didahului kasrah (بِسْمِ اللّٰهِ).',
            'Huruf Ra (ر): Tafkhim (tebal) saat berharakat fathah/dhammah atau sukun setelah fathah/dhammah (يَرْحَمُ, قُرْآنٌ, serta وَالْعَصْرِ saat waqaf karena huruf sebelum Ra adalah صْ sukun dan dua huruf sebelumnya berharakat fathah عَ). Tarqiq (tipis) saat kasrah (رِزْقًا, كَرِيْمٍ), sukun setelah kasrah asli tanpa bertemu 7 huruf isti\'la خ ص ض ط غ ظ ق (فِرْعَوْنَ), atau waqaf setelah ya sukun (خَبِيْرٌ, قَدِيْرٌ). Jawazul Wajhain (boleh tebal/tipis) pada kata فِرْقٍ karena bertemu huruf isti\'la berharakat kasrah (قِ).'
          ],
          illustratedTable: {
            caption: 'Tabel Kaidah Hukum Mad, Lam Jalalah, dan Huruf Ra',
            headers: ['Jenis Kaidah Tajwid', 'Syarat Terjadinya', 'Panjang / Sifat Bacaan', 'Contoh Lafaz Al-Qur\'an'],
            rows: [
              { cols: ['Mad Thabi\'i (Mad Asli)', 'Huruf mad asli tanpa hamzah/sukun/tasydid', '1 alif / 2 harakat (2 ketukan)', 'قَالَ, يَقُوْلُ, قِيْلَ'], badge: '2 HARAKAT', badgeColor: '#059669' },
              { cols: ['Mad Wajib Muttasil', 'Mad bertemu Hamzah DALAM 1 KATA', '4 sampai 5 harakat wajib panjang', 'جَاءَ, السَّمَاءُ, سِيْئَتْ'], badge: '4-5 HARAKAT', badgeColor: '#2563eb' },
              { cols: ['Mad Jaiz Munfasil', 'Mad bertemu Hamzah DI LAIN KATA terpisah', '2 sampai 5 harakat (umumnya 4–5 harakat)', 'يَا أَيُّهَا, فِيْ أَنْفُسِكُمْ'], badge: '2-5 HARAKAT', badgeColor: '#7c3aed' },
              { cols: ['Mad Lazim Mutsaqqal Kilmi', 'Mad bertemu huruf bertasydid dalam 1 kata', '6 harakat penuh (berat bertasydid)', 'وَلَا الضَّالِّيْنَ, الْحَاقَّةُ'], badge: '6 HARAKAT', badgeColor: '#dc2626', highlight: true },
              { cols: ['Mad Lazim Mukhaffaf Kilmi', 'Mad bertemu huruf sukun asli dalam 1 kata', '6 harakat penuh (hanya 1 kata di mushaf)', 'آلْآنَ (QS. Yunus: 51 & 91)'], badge: 'HANYA 1 KATA', badgeColor: '#b45309', highlight: true },
              { cols: ['Lam Jalalah Tafkhim', 'Didahului harakat fathah (ـَ) atau dhammah (ـُ)', 'Tebal (pangkal lidah diangkat penuh)', 'نَصْرُ اللّٰهِ, رَسُوْلُ اللّٰهِ, شَهِدَ اللّٰهُ'], badge: 'TAFKHIM (TEBAL)', badgeColor: '#16a34a' },
              { cols: ['Lam Jalalah Tarqiq', 'Didahului harakat kasrah (ـِ)', 'Tipis (posisi lidah mendatar ringan)', 'بِسْمِ اللّٰهِ, فِيْ دِيْنِ اللّٰهِ, لِلّٰهِ'], badge: 'TARQIQ (TIPIS)', badgeColor: '#0284c7' },
              { cols: ['Ra Tafkhim', 'Harakat fathah/dhammah atau sukun setelah fathah/dhammah', 'Tebal dengan suara kuat', 'رَبَّنَا, رُزِقْنَا, يَرْحَمُ, قُرْآنٌ, وَالْعَصْرِ (waqaf)'], badge: 'RA TEBAL', badgeColor: '#ea580c' },
              { cols: ['Ra Tarqiq', 'Harakat kasrah, sukun setelah kasrah asli, waqaf setelah ya sukun', 'Tipis dengan suara ringan mendatar', 'رِزْقًا, كَرِيْمٍ, فِرْعَوْنَ, خَبِيْرٌ, قَدِيْرٌ'], badge: 'RA TIPIS', badgeColor: '#0891b2' },
              { cols: ['Ra Jawazul Wajhain', 'Ra sukun setelah kasrah asli bertemu huruf isti\'la kasrah', 'Boleh tebal (tafkhim) atau tipis (tarqiq)', 'فِرْقٍ (QS. Asy-Syu\'ara: 63)'], badge: 'BOLEH DUA-DUANYA', badgeColor: '#4f46e5' }
            ],
            note: 'Pada Lam Jalalah, perhatikan harakat TEPAT SATU HURUF SEBELUM lafaz Allah. Fathah/dhammah = tebal (Tafkhim), kasrah = tipis (Tarqiq).'
          }
        }
      ],
      keyPoints: [
        {
          title: 'Hukum Nun Sukun (نْ) / Tanwin & Mim Sukun (مْ)',
          points: [
            'Izhar Halqi (jelas tanpa dengung): bertemu 6 huruf tenggorokan (ء، هـ، ع، ح، غ، خ).',
            'Idgham Bighunnah (lebur + dengung): bertemu ي، ن، م، و di lain kata (jika 1 kata menjadi Izhar Wajib: الدُّنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ).',
            'Idgham Bilaghunnah (lebur tanpa dengung): bertemu ل، ر. Iqlab (balik jadi mim berdengung): bertemu ب. Ikhfa Haqiqi (samar): 15 huruf sisa.',
            'Mim Sukun: Ikhfa Syafawi (مْ + ب), Idgham Mimi (مْ + م), Izhar Syafawi (مْ + 26 huruf lain).'
          ]
        },
        {
          title: 'Alif Lam & Hukum Mad',
          points: [
            'Alif Lam Qamariyah: Lam bertanda sukun (الْ), dibaca jelas (14 huruf: اَبْغِ حَجَّكَ وَخَفْ عَقِيْمَهُ).',
            'Alif Lam Syamsiyah: huruf sesudah Lam bertasydid, Lam lebur (14 huruf sisanya).',
            'Mad Thabi\'i (2 harakat), Mad Wajib Muttasil (Mad + Hamzah 1 kata, 4–5 harakat), Mad Jaiz Munfasil (lain kata, 2–5 harakat), Mad Lazim Mutsaqqal Kilmi (Mad + Tasydid 1 kata, 6 harakat), Mad Lazim Mukhaffaf Kilmi (hanya kata آلْآنَ, 6 harakat).'
          ]
        },
        {
          title: 'Lam Jalalah (الله) & Huruf Ra (ر)',
          points: [
            'Lam Jalalah Tafkhim (tebal): didahului fathah atau dhammah. Tarqiq (tipis): didahului kasrah (contoh: بِسْمِ اللّٰهِ).',
            'Ra Tafkhim (tebal): berharakat fathah/dhammah atau sukun setelah fathah/dhammah.',
            'Ra Tarqiq (tipis): berharakat kasrah, sukun setelah kasrah asli, atau waqaf setelah Ya sukun (خَبِيْرٌ).',
            'Jawazul Wajhain (boleh tebal/tipis): pada kata فِرْقٍ (saat washal).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Cepat Huruf Qamariyah',
          content: 'Hafalkan kalimat: "Abghi hajjaka wa khaf \'aqiimah" (ا/ء ب غ ح ج ك و خ ف ع ق ي م هـ). Selain itu adalah Syamsiyah.'
        },
        {
          label: 'Panjang Bacaan Mad',
          content: 'Mad Thabi\'i = 2 harakat | Mad Wajib Muttasil = 4–5 harakat | Mad Lazim Kilmi = 6 harakat.'
        }
      ],
      mindsetTips: [
        'Perhatikan huruf tepat setelah nun sukun/mim sukun sebelum menentukan hukum tajwidnya.',
        'Pada Lam Jalalah, selalu lihat harakat huruf tepat SEBELUM lafaz Allah.'
      ],
      officialSources: [
        {
          title: 'Buku PAI & Budi Pekerti Kelas IV SD (Ahmad Faozan & Jamaluddin, 2021)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: "Al-Qur'an Daring & Mushaf Standar Indonesia (Pedoman Tajwid Resmi)",
          publisher: 'Lajnah Pentashihan Mushaf Al-Qur\'an Kementerian Agama RI',
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: 'Modul Pendamping BTQ & Pendidikan Islam SD Kurikulum Merdeka',
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://kemenag.go.id/'
        }
      ]
    }
  },
  {
    id: 'ipas',
    name: 'IPAS (Ilmu Pengetahuan Alam dan Sosial)',
    shortName: 'IPAS',
    speechLang: 'id-ID',
    blockColor: '#16a34a',
    blockBorder: '#166534',
    description: 'Transformasi energi, fotosintesis, macam-macam gaya, magnet, peta, bentang alam, iklim & emisi karbon.',
    studyGuide: {
      summary:
        'Materi IPAS Kelas 4 Semester Ganjil Kurikulum Merdeka mengulas sains alam dan sosial secara terpadu: perubahan bentuk energi dan proses fotosintesis tumbuhan hijau, gaya di sekitar kita serta sifat-sifat magnet, pembacaan peta dan bentang alam daerah, perbedaan cuaca dan iklim, hingga pencegahan pemanasan global akibat emisi gas karbon berlebih.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Mengubah Bentuk Energi & Fotosintesis',
          subtitle: 'Hukum Kekekalan Energi, Transformasi Energi Alat Rumah Tangga, dan Dapur Daun',
          questionRange: 'Soal 1 – 8',
          summary:
            'Energi tidak dapat diciptakan atau dimusnahkan manusia, tetapi dapat berubah bentuk. Memahami perubahan energi pada alat elektronik, dinamo, lilin, konveksi spiral kertas, serta fotosintesis daun yang menghasilkan karbohidrat dan oksigen.',
          keyPoints: [
            'Hukum Kekekalan Energi: energi tidak dapat diciptakan atau dimusnahkan, hanya dapat berubah dari satu bentuk ke bentuk lainnya.',
            'Mikser & Blender: energi listrik berubah menjadi energi gerak (kinetik).',
            'Setrika listrik & Rice Cooker (penanak nasi): energi listrik berubah menjadi energi panas (kalor).',
            'Lilin menyala & Kompor gas: energi kimia bahan bakar berubah menjadi energi panas dan energi cahaya.',
            'Dinamo sepeda: energi gerak kayuhan roda -> energi listrik pada dinamo -> energi cahaya lampu sepeda.',
            'Kertas spiral berputar di atas lilin: membuktikan energi panas memicu aliran konveksi udara hangat naik ke atas menjadi energi gerak.',
            'Panel surya (solar cell): mengubah energi cahaya matahari langsung menjadi energi listrik ramah lingkungan.',
            'Fotosintesis: berlangsung di daun yang mengandung klorofil (zat hijau daun). Memerlukan 4 komponen: Air (dari akar) + Karbon Dioksida (CO2 lewat stomata) + Cahaya Matahari + Klorofil -> menghasilkan Karbohidrat (Glukosa) dan Gas Oksigen (O2) untuk bernapas makhluk hidup.'
          ],
          illustratedTable: {
            caption: 'Tabel Transformasi Energi & Reaksi Fotosintesis',
            headers: ['Nama Alat / Peristiwa', 'Energi Awal', 'Energi Hasil Akhir', 'Penjelasan & Manfaat'],
            rows: [
              { cols: ['Mikser & Blender', 'Energi Listrik', 'Energi Gerak', 'Memutar pisau/pengaduk adonan kue'], badge: 'LISTRIK -> GERAK', badgeColor: '#2563eb' },
              { cols: ['Setrika & Rice Cooker', 'Energi Listrik', 'Energi Panas', 'Merapikan pakaian dan memasak beras menjadi nasi'], badge: 'LISTRIK -> PANAS', badgeColor: '#ea580c' },
              { cols: ['Lilin Menyala & Kompor Gas', 'Energi Kimia', 'Energi Panas & Cahaya', 'Membakar lilin/gas menghasilkan penerangan dan api'], badge: 'KIMIA -> CAHAYA', badgeColor: '#eab308' },
              { cols: ['Dinamo Sepeda Ontel', 'Energi Gerak Roda', 'Energi Listrik -> Cahaya', 'Putaran roda memutar dinamo untuk menyalakan lampu'], badge: 'GERAK -> CAHAYA', badgeColor: '#059669' },
              { cols: ['Kertas Spiral di Atas Lilin', 'Energi Panas Lilin', 'Energi Gerak (Berputar)', 'Aliran konveksi udara hangat naik menggerakkan spiral'], badge: 'PANAS -> GERAK', badgeColor: '#d97706' },
              { cols: ['Panel Surya di Atap', 'Cahaya Matahari', 'Energi Listrik', 'Solusi energi terbarukan untuk kurangi emisi karbon'], badge: 'SOLAR CELL', badgeColor: '#16a34a', highlight: true },
              { cols: ['Fotosintesis Daun Hijau', 'Air + CO2 + Cahaya + Klorofil', 'Glukosa + Oksigen (O2)', 'Menghasilkan bahan makanan dan oksigen bernapas'], badge: 'FOTOSINTESIS', badgeColor: '#15803d', highlight: true }
            ],
            note: 'Fotosintesis pada tumbuhan hijau mengubah energi cahaya matahari menjadi energi kimia makanan (glukosa) sekaligus melepaskan gas oksigen (O2) ke udara.'
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Gaya di Sekitar Kita & Sifat Kemagnetan',
          subtitle: 'Pengaruh Gaya, Gaya Pegas, Gravitasi, Gaya Gesek, dan Kutub Magnet',
          questionRange: 'Soal 9 – 17',
          summary:
            'Gaya berupa tarikan atau dorongan dapat memengaruhi arah gerak, bentuk benda, dan kecepatan benda. Memahami gaya pegas elastis, gravitasi bumi, arah gaya gesek yang selalu berlawanan, serta tarik-menarik dan tolak-menolak kutub magnet.',
          keyPoints: [
            'Pengaruh Gaya: (1) Memukul bola kasti yang datang -> mengubah ARAH GERAK benda; (2) Menekan adonan plastisin/tanah liat -> mengubah BENTUK benda.',
            'Gaya Pegas: ditimbulkan oleh sifat elastis atau lentur benda seperti busur panah dan ketapel karet.',
            'Gaya Gravitasi Bumi: gaya tarik menuju pusat Bumi yang menyebabkan seluruh benda (buah mangga) selalu jatuh ke bawah menuju tanah.',
            'Gaya Gesek: timbul karena sentuhan dua permukaan. Arah gaya gesek SELALU BERLAWANAN dengan arah gerak benda.',
            'Memperbesar Gaya Gesek (agar tidak licin): membuat alur kembangan pada ban kendaraan dan pul tajam pada sol sepatu bola.',
            'Memperkecil Gaya Gesek (agar benda mudah digerakkan): memasang roda di bawah lemari berat, melicinkan permukaan, dan memberi pelumas oli pada engsel pintu/rantai sepeda.',
            'Kutub Magnet: Kutub Utara (U) dan Kutub Selatan (S). Bagian ujung memiliki gaya tarik terkuat.',
            'Kaidah Kutub: Kutub SENAMA (U-U atau S-S) saling TOLAK-MENOLAK. Kutub TIDAK SENAMA (U-S) saling TARIK-MENARIK.',
            'Benda Magnetis (ditarik kuat): logam feromagnetik seperti besi, baja, nikel, dan kobalt (paku besi, jarum jahit, klip baja). Benda Nonmagnetis (tidak ditarik magnet): kayu, kertas, plastik, kaca, serta logam seperti aluminium, tembaga, dan emas.'
          ],
          illustratedTable: {
            caption: 'Tabel Karakteristik Gaya & Sifat Kemagnetan',
            headers: ['Konsep Gaya / Magnet', 'Ciri / Karakteristik Pokok', 'Tujuan / Peristiwa Nyata', 'Poin Kunci Soal SAS'],
            rows: [
              { cols: ['Gaya Mengubah Arah Gerak', 'Arah laju benda berbelok setelah dikenai gaya', 'Pemain memukul bola kasti yang datang melambung', 'Soal 9'], badge: 'PENGARUH GAYA', badgeColor: '#3b82f6' },
              { cols: ['Gaya Mengubah Bentuk', 'Benda lunak berubah wujud saat ditekan/diremas', 'Membuat hewan dari plastisin atau tanah liat', 'Soal 10'], badge: 'PENGARUH GAYA', badgeColor: '#3b82f6' },
              { cols: ['Gaya Pegas', 'Bersumber dari keelastisan/kelenturan benda', 'Menarik busur panah atau karet ketapel ke belakang', 'Soal 11'], badge: 'PEGAS', badgeColor: '#8b5cf6' },
              { cols: ['Gaya Gravitasi Bumi', 'Gaya tarik menuju pusat massa Bumi', 'Buah mangga matang jatuh ke tanah tanpa dipetik', 'Soal 12'], badge: 'GRAVITASI', badgeColor: '#6366f1' },
              { cols: ['Arah Gaya Gesek', 'Sentuhan 2 permukaan benda saling bergesekan', 'Arahnya selalu berlawanan dengan arah gerak benda', 'Soal 13'], badge: 'GAYA GESEK', badgeColor: '#f59e0b', highlight: true },
              { cols: ['Memperbesar Gaya Gesek', 'Permukaan dibuat bertekstur/bergerigi kasar', 'Alur kembangan ban mobil dan pul sepatu bola', 'Soal 14'], badge: 'PERBESAR GESEK', badgeColor: '#ea580c' },
              { cols: ['Memperkecil Gaya Gesek', 'Permukaan dibuat licin atau diberi roda/oli', 'Memasang roda di bawah lemari berat dan oli engsel', 'Soal 15'], badge: 'PERKECIL GESEK', badgeColor: '#059669' },
              { cols: ['Kutub Senama Magnet', 'Dua kutub sejenis didekatkan (Utara-Utara)', 'Saling tolak-menolak kuat', 'Soal 16'], badge: 'TOLAK-MENOLAK', badgeColor: '#dc2626' },
              { cols: ['Benda Magnetis (Feromagnetik)', 'Dapat ditarik kuat oleh magnet (besi/baja/nikel/kobalt)', 'Paku besi, jarum jahit, penjepit kertas baja', 'Soal 17'], badge: 'MAGNETIS', badgeColor: '#10b981' }
            ],
            note: 'Ingat! Tidak semua logam dapat ditarik magnet: besi dan baja ditarik kuat, sedangkan aluminium, tembaga, dan emas tidak ditarik magnet.'
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Bentang Alam, Peta, Iklim & Aksi Menghadapi Emisi Karbon',
          subtitle: 'Peta Topografi/Korografi, Dataran Rendah Sidoarjo, Cuaca vs Iklim, dan Pemanasan Global',
          questionRange: 'Soal 18 – 30',
          summary:
            'Membaca komponen peta (skala angka 1:2.000.000, legenda simbol). Mengenal bentang alam dataran rendah (0–200 mdpl) dan danau. Membedakan cuaca harian dan iklim tropis 2 musim vs subtropis 4 musim. Memahami peningkatan efek rumah kaca akibat emisi CO2 berlebih dan tindakan nyata pelajar untuk mencegah pemanasan global.',
          keyPoints: [
            'Peta Umum: menggambarkan kenampakan fisik dan sosial secara umum (contoh: peta topografi dan peta korografi). Berbeda dengan peta khusus/tematik (peta curah hujan, kepadatan penduduk).',
            'Skala Angka (Numerik): ditulis dengan perbandingan angka, contoh: "Skala 1 : 2.000.000".',
            'Legenda Peta: kolom keterangan arti simbol (segitiga merah = gunung berapi, garis biru = sungai, dll.).',
            'Dataran Rendah: wilayah daratan dengan ketinggian 0 sampai 200 meter di atas permukaan laut (mdpl) yang relatif datar. Sangat cocok untuk permukiman, pertanian, perkantoran, dan kawasan industri di Kabupaten Sidoarjo dan Kota Surabaya.',
            'Danau: cekungan luas di daratan yang terisi air dan dikelilingi daratan di sekelilingnya (Danau Toba, Ranu Kumbolo).',
            'Cuaca vs Iklim: Cuaca adalah keadaan udara di wilayah sempit dalam waktu singkat (pagi cerah siang hujan). Iklim adalah rata-rata keadaan cuaca di wilayah luas dalam jangka puluhan tahun.',
            'Musim: Indonesia beriklim tropis dilalui garis khatulistiwa dengan 2 musim (musim hujan dan musim kemarau). Negara subtropis dan sedang mengalami 4 musim (semi, panas, gugur, dingin).',
            'Peningkatan Efek Rumah Kaca & Emisi Karbon: Efek rumah kaca alami menghangatkan Bumi agar layak huni, tetapi gas Karbon Dioksida (CO2) berlebih dari pembakaran bahan bakar fosil dan pembakaran hutan memerangkap terlalu banyak panas sehingga memicu Pemanasan Global (Global Warming).',
            'Dampak Pemanasan Global: es di kutub mencair dan permukaan air laut naik mengancam wilayah pesisir dan pulau kecil.',
            'Peran Siswa SD: hemat listrik, matikan lampu siang hari, naik sepeda/jalan kaki, dan menanam pohon (reboisasi).'
          ],
          illustratedTable: {
            caption: 'Tabel Bentang Alam, Komponen Peta, dan Cuaca vs Iklim',
            headers: ['Materi Pokok', 'Karakteristik & Ciri', 'Wilayah / Contoh Nyata', 'Dampak / Hubungan'],
            rows: [
              { cols: ['Peta Umum', 'Memuat kenampakan bumi secara umum dan luas', 'Peta topografi, peta korografi wilayah Jawa Timur', 'Bukan peta tematik/khusus'], badge: 'PETA UMUM', badgeColor: '#2563eb' },
              { cols: ['Skala Angka (Numerik)', 'Perbandingan jarak peta : jarak sebenarnya berupa angka', '1 : 2.000.000 (1 cm peta = 20 km sebenarnya)', 'Memperkecil gambar bumi'], badge: 'SKALA PETA', badgeColor: '#059669' },
              { cols: ['Legenda Peta', 'Kotak keterangan arti seluruh simbol peta', 'Simbol segitiga merah (gunung), garis biru (sungai)', 'Memudahkan membaca peta'], badge: 'LEGENDA', badgeColor: '#d97706' },
              { cols: ['Dataran Rendah (0–200 mdpl)', 'Tanah datar, landai, akses transportasi mudah', 'Kabupaten Sidoarjo dan Kota Surabaya', 'Ideal untuk pertanian, industri, kota'], badge: 'BENTANG ALAM', badgeColor: '#16a34a', highlight: true },
              { cols: ['Danau (Cekungan Berair)', 'Cekungan darat luas terisi air dikelilingi daratan', 'Danau Toba, Danau Ranu Kumbolo', 'Menampung air tawar/asin darat'], badge: 'PERAIRAN', badgeColor: '#0284c7' },
              { cols: ['Cuaca (Jangka Singkat)', 'Kondisi udara di wilayah sempit dalam hitungan jam/hari', 'Pagi cerah terik, siang tiba-tiba hujan lebat', 'Cepat berubah setiap hari'], badge: 'CUACA', badgeColor: '#eab308' },
              { cols: ['Iklim Tropis (Jangka Panjang)', 'Rata-rata cuaca puluhan tahun di wilayah khatulistiwa', 'Indonesia: 2 musim (kemarau & hujan)', 'Matahari bersinar sepanjang tahun'], badge: 'IKLIM TROPIS', badgeColor: '#059669' },
              { cols: ['Iklim Subtropis & Sedang', 'Mengalami 4 pergantian musim sepanjang tahun', 'Jepang, Korea Selatan, Inggris', 'Musim semi, panas, gugur, dingin'], badge: '4 MUSIM', badgeColor: '#6366f1' },
              { cols: ['Emisi Gas Karbon Dioksida (CO2)', 'Meningkatkan efek rumah kaca berlebih -> pemanasan global', 'Asap knalpot motor/mobil, cerobong asap pabrik', 'Es kutub mencair, muka laut naik'], badge: 'EMISI KARBON', badgeColor: '#dc2626', highlight: true },
              { cols: ['Aksi Nyata Pelajar SD', 'Hemat energi listrik, bersepeda, menanam pohon', 'Mematikan lampu siang hari, tidak bakar sampah plastik', 'Mencegah kerusakan iklim Bumi'], badge: 'AKSI HIJAU', badgeColor: '#10b981', highlight: true }
            ],
            note: 'Pemanasan global mengancam wilayah pesisir seperti Sidoarjo bagian timur jika permukaan air laut terus naik akibat es kutub mencair.'
          }
        }
      ],
      keyPoints: [
        {
          title: 'Transformasi Energi & Fotosintesis',
          points: [
            'Energi tidak dapat diciptakan/dimusnahkan, hanya berubah bentuk: Mikser/blender (listrik -> gerak), Setrika/rice cooker (listrik -> panas), Lilin/kompor gas (kimia -> panas + cahaya), Dinamo sepeda (gerak -> listrik -> cahaya), Panel surya (cahaya -> listrik).',
            'Fotosintesis terjadi di daun berklorofil dengan 4 bahan: air + karbon dioksida (CO2) + cahaya matahari + klorofil -> menghasilkan karbohidrat (glukosa) dan oksigen (O2).'
          ]
        },
        {
          title: 'Gaya, Gaya Gesek & Magnet',
          points: [
            'Gaya dapat mengubah arah gerak benda, bentuk benda, dan kecepatan benda.',
            'Gaya pegas (busur panah/ketapel), gaya gravitasi (buah jatuh ke pusat Bumi), gaya gesek (arahnya selalu berlawanan dengan gerak benda).',
            'Alur ban & pul sepatu MEMPERBESAR gaya gesek agar tidak licin; oli & roda MEMPERKECIL gaya gesek.',
            'Magnet menarik benda logam besi/baja (feromagnetik). Kutub senama (U-U) tolak-menolak; kutub tidak senama (U-S) tarik-menarik.'
          ]
        },
        {
          title: 'Peta, Bentang Alam, Iklim & Emisi Karbon',
          points: [
            'Komponen peta: Judul, Skala (angka 1:2.000.000, garis, verbal), Legenda (arti simbol), Orientasi (arah utara). Peta Umum (topografi/korografi) vs Peta Khusus/Tematik (curah hujan/kepadatan penduduk).',
            'Dataran rendah (0–200 mdpl, cocok untuk permukiman, pertanian, industri seperti Sidoarjo). Indonesia beriklim tropis (2 musim: hujan & kemarau); negara subtropis punya 4 musim.',
            'Gas CO2 berlebih meningkatkan efek rumah kaca & memicu pemanasan global (es kutub mencair). Kurangi dengan hemat listrik, bersepeda, dan menanam pohon.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Reaksi Fotosintesis',
          content: 'Air + Karbon Dioksida + Cahaya Matahari + Klorofil  --->  Karbohidrat (Makanan) + Oksigen (O2)'
        },
        {
          label: 'Hukum Kutub Magnet & Gaya Gesek',
          content: 'Kutub Senama = Tolak-menolak | Kutub Berbeda = Tarik-menarik | Arah Gaya Gesek = Selalu berlawanan arah gerak.'
        }
      ],
      mindsetTips: [
        'Jika ditanya perubahan energi, tanyakan dulu: alat ini butuh apa agar menyala (energi awal) dan menghasilkan apa (energi akhir)?',
        'Bedakan cuaca (jangka pendek, wilayah sempit) dengan iklim (rata-rata puluhan tahun, wilayah luas).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa IPAS Kelas IV SD Kurikulum Merdeka (Amalia Fitri dkk., 2021/2023)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Modul Ajar & Perangkat Pendamping IPAS Fase B Kurikulum Merdeka',
          publisher: 'Portal Kurikulum Merdeka Kemendikdasmen RI',
          url: 'https://kurikulum.kemdikbud.go.id/'
        },
        {
          title: 'Artikel Resmi Edukasi Cuaca, Iklim Tropis & Perubahan Iklim Indonesia',
          publisher: 'Badan Meteorologi, Klimatologi, dan Geofisika (BMKG RI)',
          url: 'https://www.bmkg.go.id/'
        }
      ]
    }
  },
  {
    id: 'mtk',
    name: 'Matematika',
    shortName: 'Matematika',
    speechLang: 'id-ID',
    blockColor: '#d97706',
    blockBorder: '#92400e',
    description: 'Bilangan cacah sampai 10.000, kelipatan & faktor, pecahan, desimal, persen, dan pola bilangan.',
    studyGuide: {
      summary:
        'Materi Matematika Kelas 4 Semester Ganjil Kurikulum Merdeka terdiri dari 3 bab utama: (1) Bilangan cacah 0–10.000 meliputi nilai tempat, dekomposisi, perbandingan, dan operasi hitung; (2) Kelipatan, faktor bilangan, pecahan senilai, pecahan paling sederhana, desimal, dan persen; (3) Pola gambar dan pola bilangan membesar maupun mengecil.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Bilangan Cacah Sampai 10.000 & Operasi Hitung',
          subtitle: 'Membaca, Menulis, Nilai Tempat, Dekomposisi, dan Soal Cerita Operasi Hitung',
          questionRange: 'Soal 1 – 12',
          summary:
            'Bilangan cacah dimulai dari 0 dan terus bertambah tanpa batas akhir (bukan negatif dan bukan pecahan), yang di Kelas 4 dipelajari hingga 10.000. Memahami nilai tempat ribuan, ratusan, puluhan, dan satuan, dekomposisi, perbandingan, serta operasi hitung cerita.',
          keyPoints: [
            'Bilangan cacah: himpunan bilangan bulat tidak negatif mulai dari 0, 1, 2, 3, ... tanpa batas akhir (di Bab 1 Kelas 4 dipelajari sampai 10.000). Bilangan negatif (-5) dan pecahan (1/2) BUKAN bilangan cacah.',
            'Membaca bilangan 8.679: "delapan ribu enam ratus tujuh puluh sembilan".',
            'Menulis bilangan: "tujuh ribu delapan belas" ditulis 7.018 (angka nol pada nilai ratusan).',
            'Nilai tempat 9.747: angka 7 pertama bernilai 700 (ratusan), angka 7 kedua bernilai 7 (satuan).',
            'Dekomposisi bilangan 5.952 = 5.000 + 900 + 50 + 2.',
            'Membandingkan 6.485 > 6.458 karena pada nilai puluhan 8 > 5.',
            'Mengurutkan dari terbesar: 4.320, 4.302, 4.230, 4.203.',
            'Penjumlahan: 485 buku cerita + 368 buku IPA = 853 buku.',
            'Pengurangan: 924 jeruk - 468 terjual = 456 jeruk tersisa.',
            'Perkalian: 14 kantong x 6 kelereng = 84 butir kelereng.',
            'Pembagian: 72 apel jatuh ÷ 6 apel per pohon = 12 pohon apel.'
          ],
          illustratedTable: {
            caption: 'Tabel Nilai Tempat & Dekomposisi Bilangan Cacah',
            headers: ['Lambang Bilangan', 'Ribuan', 'Ratusan', 'Puluhan', 'Satuan', 'Bentuk Dekomposisi Lengkap'],
            rows: [
              { cols: ['8.679', '8 (8.000)', '6 (600)', '7 (70)', '9 (9)', '8.000 + 600 + 70 + 9'], badge: 'RIBUAN', badgeColor: '#d97706' },
              { cols: ['7.018', '7 (7.000)', '0 (0)', '1 (10)', '8 (8)', '7.000 + 0 + 10 + 8'], badge: 'NOL RATUSAN', badgeColor: '#ea580c', highlight: true },
              { cols: ['9.747', '9 (9.000)', '7 (700)', '4 (40)', '7 (7)', '9.000 + 700 + 40 + 7'], badge: '7 RATUSAN', badgeColor: '#059669' },
              { cols: ['5.952', '5 (5.000)', '9 (900)', '5 (50)', '2 (2)', '5.000 + 900 + 50 + 2'], badge: 'DEKOMPOSISI', badgeColor: '#2563eb' }
            ],
            note: 'Perhatikan saat nilai ratusan kosong (nol) seperti pada 7.018: angka nol tetap harus ditulis agar posisi angka 7 tetap bernilai ribuan.'
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Kelipatan, Faktor, Pecahan, Desimal & Persen',
          subtitle: 'Kaidah FPB/KPK, Pecahan Pembilang 1, Pecahan Senilai, dan Perubahan Bentuk Perseratusan',
          questionRange: 'Soal 13 – 23',
          summary:
            'Menghitung kelipatan dan faktor bilangan. Mengurutkan pecahan berpembilang satu (makin besar penyebut makin kecil nilainya), membandingkan pecahan senilai dengan perkalian silang, menyederhanakan pecahan dengan FPB, dan mengubah pecahan ke bentuk desimal serta persen (%).',
          keyPoints: [
            'Kelipatan 6 yang kurang dari 35: hasil kali 6 x (1, 2, 3, 4, 5) = {6, 12, 18, 24, 30}.',
            'Faktor 12: pembagi habis 12 = {1, 2, 3, 4, 6, 12}.',
            'Nilai bagian kue: 1 potong dari 8 potongan sama besar = 1/8.',
            'Pecahan pembilang 1: 1/10 < 1/8 < 1/4 < 1/2 (urutan terkecil ke terbesar).',
            'Perbandingan pecahan: 18/42 disederhanakan jadi 3/7. Perkalian silang 3x2 (6) < 1x7 (7), maka 18/42 < 1/2.',
            'Pecahan senilai: 2/4 = (2x2)/(4x2) = 4/8.',
            'Menyederhanakan pecahan: 12/28 dibagi FPB keduanya (4) = (12÷4)/(28÷4) = 3/7.',
            'Desimal 3/10 = 0,3 (satu angka di belakang koma menunjukkan persepuluhan).',
            'Nilai tempat 0,35: angka 3 menempati persepuluhan, angka 5 menempati perseratusan.',
            'Ubah ke Persen & Desimal: 1/25 = (1x4)/(25x4) = 4/100 = 0,04 = 4%.',
            'Ubah persen ke desimal: 35% = 35/100 = 0,35.'
          ],
          illustratedTable: {
            caption: 'Tabel Konversi Hubungan Pecahan Biasa, Desimal, dan Persen (%)',
            headers: ['Pecahan Biasa', 'Pecahan Perseratusan', 'Bentuk Desimal', 'Bentuk Persen (%)', 'Keterangan Nilai'],
            rows: [
              { cols: ['1/2', '50/100', '0,5', '50%', 'Setengah bagian utuh'], badge: '50%', badgeColor: '#059669' },
              { cols: ['1/4', '25/100', '0,25', '25%', 'Seperempat bagian'], badge: '25%', badgeColor: '#0284c7' },
              { cols: ['1/10', '10/100', '0,1', '10%', 'Satu persepuluhan'], badge: '10%', badgeColor: '#6366f1' },
              { cols: ['3/10', '30/100', '0,3', '30%', 'Tiga persepuluhan (Soal 20)'], badge: '0,3', badgeColor: '#d97706', highlight: true },
              { cols: ['1/25', '4/100', '0,04', '4%', 'Empat perseratusan (Soal 22)'], badge: '4%', badgeColor: '#ea580c', highlight: true },
              { cols: ['7/20', '35/100', '0,35', '35%', 'Tiga puluh lima persen (Soal 23)'], badge: '35%', badgeColor: '#dc2626' }
            ],
            note: 'Cara termudah mengubah pecahan ke desimal dan persen adalah mengalikan pembilang dan penyebut sehingga penyebutnya menjadi 100!'
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Pola Gambar & Pola Bilangan (Membesar & Mengecil)',
          subtitle: 'Menemukan Selisih Tetap Penjumlahan (+b) dan Pengurangan (-b)',
          questionRange: 'Soal 24 – 30',
          summary:
            'Menganalisis pola membesar dan pola mengecil. Menemukan suku berikutnya pada barisan bilangan ganjil, susunan kancing baju, jumlah kursi gedung seni, panen tomat bertahap, dan pengurangan kartu poin.',
          keyPoints: [
            'Pola gambar kancing membesar bertambah 3: U1=3, U2=6, U3=9, U4=12, U5=15, U6=18 kancing (Soal 24).',
            'Pola bilangan membesar (+4): 24, 28, 32, 36, lalu 40 dan 44 (Soal 25).',
            'Pola bilangan ganjil (+2): 1, 3, 5, 7, 9, 11, 13, 15, 17, 19 (suku ke-10 = 19).',
            'Pola kursi bioskop bertambah 5 (+5): U1=8, U2=13, U3=18, U4=23, U5=28, U6=33, U7=38, U8=43. Jumlah kursi U6 + U8 = 33 + 43 = 76 kursi (Soal 27).',
            'Pola panen tomat mengecil (-9): Hari 1=73, Hari 2=64, Hari 3=55, Hari 4=46, Hari 5=37, Hari 6=28 buah tomat (Soal 28).',
            'Pola bilangan mengecil (-8): 95, 87, 79, 71, berikutnya 71 - 8 = 63 (Soal 29).',
            'Pola kartu berkurang 15 (-15): Putaran 1=85, Putaran 2=70, Putaran 3=55, Putaran 4=40 kartu tersisa (Soal 30).'
          ],
          illustratedTable: {
            caption: 'Tabel Pola Bilangan Membesar (+) dan Pola Mengecil (-)',
            headers: ['Jenis Pola', 'Aturan Selisih', 'Barisan Bilangan', 'Suku yang Ditanyakan', 'Hasil Jawaban'],
            rows: [
              { cols: ['Kancing Baju', 'Bertambah 3 (+3)', '3, 6, 9, 12, 15, 18', 'Susunan ke-6 (U6)', '18 kancing'], badge: 'MEMBESAR +3', badgeColor: '#16a34a' },
              { cols: ['Kelipatan 4', 'Bertambah 4 (+4)', '24, 28, 32, 36, 40, 44', 'Dua angka berikutnya', '40 dan 44'], badge: 'MEMBESAR +4', badgeColor: '#059669' },
              { cols: ['Bilangan Ganjil', 'Bertambah 2 (+2)', '1, 3, 5, 7, 9, 11, 13, 15, 17, 19', 'Suku ke-10 (U10)', '19'], badge: 'GANJIL', badgeColor: '#2563eb' },
              { cols: ['Kursi Penonton', 'Bertambah 5 (+5)', 'U6=33, U8=43', 'Jumlah kursi baris 6 & 8', '33 + 43 = 76'], badge: 'SOAL CERITA', badgeColor: '#7c3aed', highlight: true },
              { cols: ['Panen Tomat', 'Berkurang 9 (-9)', '73, 64, 55, 46, 37, 28', 'Panen Hari ke-6', '28 buah'], badge: 'MENGECIL -9', badgeColor: '#ea580c', highlight: true },
              { cols: ['Pola Pengurangan', 'Berkurang 8 (-8)', '95, 87, 79, 71, 63', 'Bilangan berikutnya', '63'], badge: 'MENGECIL -8', badgeColor: '#dc2626' },
              { cols: ['Kartu Poin Kotak', 'Berkurang 15 (-15)', 'P1=85, P2=70, P3=55, P4=40', 'Sisa setelah putaran ke-4', '40 kartu'], badge: 'MENGECIL -15', badgeColor: '#b45309' }
            ],
            note: 'Trik cepat: kurangkan dua angka yang berdekatan untuk langsung mengetahui apakah itu pola penjumlahan (+b) atau pola pengurangan (-b).'
          }
        }
      ],
      keyPoints: [
        {
          title: 'Bilangan Cacah & Operasi Hitung',
          points: [
            'Bilangan cacah dimulai dari 0, 1, 2, 3, ... tanpa batas akhir (bukan negatif dan bukan pecahan).',
            'Nilai tempat 4 angka: Ribuan . Ratusan Puluhan Satuan (contoh: 9.747 -> 9 ribuan + 7 ratusan + 4 puluhan + 7 satuan).',
            'Bandingkan mulai dari angka paling kiri (ribuan dulu, lalu ratusan, puluhan, satuan).'
          ]
        },
        {
          title: 'Kelipatan, Faktor, Pecahan, Desimal & Persen',
          points: [
            'Kelipatan = hasil kali dengan 1, 2, 3, ... | Faktor = pembagi habis tanpa sisa (contoh faktor 12: 1, 2, 3, 4, 6, 12).',
            'Pecahan pembilang 1: makin besar penyebutnya, makin KECIL nilainya (1/10 < 1/8 < 1/4 < 1/2).',
            'Desimal & Persen: per 10 = 1 angka di belakang koma (3/10 = 0,3). Per 100 = 2 angka di belakang koma = persen (4/100 = 0,04 = 4%).'
          ]
        },
        {
          title: 'Pola Gambar & Pola Bilangan',
          points: [
            'Pola membesar: cari selisih penjumlahan tetap antar suku (+3, +4, +5).',
            'Pola mengecil: cari selisih pengurangan tetap antar suku (-8, -9, -15).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Cara Cepat Bandingkan & Sederhanakan Pecahan',
          content: 'Bandingkan dengan perkalian silang: a/b vs c/d -> cek (a × d) vs (c × b). Sederhanakan dengan membagi pembilang & penyebut memakai FPB (misal 12/28 ÷ 4 = 3/7).'
        },
        {
          label: 'Ubah Pecahan ke Persen & Rumus Suku Pola',
          content: 'Persen: jadikan penyebut 100 (1/25 = 4/100 = 0,04 = 4%). Pola bilangan selisih tetap: Un = U1 + (n - 1) × selisih | Bilangan ganjil ke-n = (2 × n) - 1.'
        }
      ],
      mindsetTips: [
        'Hati-hati dengan angka nol di tengah saat menulis bilangan seperti "tujuh ribu delapan belas" -> 7.018 (bukan 7.180).',
        'Untuk soal pola bilangan, tulis selisih antar angkanya terlebih dahulu agar langsung terlihat aturan (+b) atau (-b)!'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Matematika SD/MI Kelas IV (Hobri, Susanto, dkk., 2022)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Buku Panduan Guru & Modul Pendamping Numerasi Fase B Kelas IV',
          publisher: 'Portal Kurikulum Merdeka Kemendikdasmen RI',
          url: 'https://kurikulum.kemdikbud.go.id/'
        },
        {
          title: 'Portal Resmi Perbukuan & Bahan Ajar Matematika SD',
          publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen RI',
          url: 'https://buku.kemendikdasmen.go.id/'
        }
      ]
    }
  },
  {
    id: 'pai',
    name: 'PAI & Budi Pekerti',
    shortName: 'PAI',
    speechLang: 'id-ID',
    blockColor: '#0d9488',
    blockBorder: '#115e59',
    description: 'QS. Al-Hujurat:13, 5 Asmaulhusna, Birrul Walidain, tanda usia balig, dan hijrah ke Madinah.',
    studyGuide: {
      summary:
        'Pendidikan Agama Islam dan Budi Pekerti Kelas 4 Semester Ganjil Kurikulum Merdeka mencakup kajian makna QS. Al-Hujurat ayat 13 tentang keragaman, keteladanan 5 Asmaulhusna (Al-Malik, Al-\'Aziz, Al-Quddus, As-Salam, Al-Mu\'min), akhlak mulia berbakti kepada orang tua (Birrul Walidain), tanda usia balig menurut ilmu fikih dan biologi, serta kisah agung hijrah Nabi Muhammad saw. ke Madinah.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Menghargai Keragaman & 5 Asmaulhusna',
          subtitle: 'Kajian QS. Al-Hujurat: 13, Hadis Haji Wada\', dan Meneladani Asmaulhusna',
          questionRange: 'Soal 1 – 10',
          summary:
            'Surah Al-Hujurat (kamar-kamar) mengajarkan bahwa keragaman suku dan bangsa diciptakan agar manusia saling mengenal (lita\'aarafuu), serta ketakwaan merupakan satu-satunya ukuran kemuliaan di sisi Allah Swt. Kita juga belajar meneladani 5 Asmaulhusna dalam kehidupan sehari-hari.',
          keyPoints: [
            'Al-Hujurat artinya kamar-kamar (surah ke-49, 18 ayat, tergolong surah Madaniyah karena diturunkan setelah hijrah ke Madinah).',
            'Lanjutan ayat: "wa ja\'alnaakum syu\'uubaw wa qabaa\'ila lita\'aarafuu" (artinya: dan Kami jadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal).',
            'Ukuran kemuliaan: "Inna akramakum \'indallaahi atqaakum" (sesungguhnya yang paling mulia di antara kamu di sisi Allah ialah orang yang paling bertakwa).',
            'Hukum tajwid: "syu\'uubaw wa" = Idgham Bighunnah (tanwin bertemu Wau); "qabaa\'ila" = Mad Wajib Muttasil (mad bertemu hamzah dalam 1 kata).',
            'Hadis Haji Wada\' (HR. Ahmad): tidak ada kelebihan orang Arab atas non-Arab kecuali karena ketakwaannya.',
            '5 Asmaulhusna: Al-Malik (Maharaja -> menahan diri & tidak sombong); Al-\'Aziz (Mahamulia/Mahaperkasa -> mandiri); Al-Quddus (Mahasuci -> cinta kebersihan & wudu); As-Salam (Mahasejahtera/Pemberi Keselamatan -> bertutur kata sopan); Al-Mu\'min (Maha Pemberi Keamanan -> hidup tertib menaati aturan).'
          ],
          illustratedTable: {
            caption: 'Tabel 5 Asmaulhusna & Bentuk Perilaku Teladan Siswa Kelas 4',
            headers: ['Asmaulhusna', 'Arti Asmaulhusna', 'Keteladanan Karakter', 'Penerapan Nyata di Sekolah / Rumah'],
            rows: [
              { cols: ['Al-Malik', 'Maharaja / Maha Merajai Alam Semesta', 'Mampu menahan diri', 'Menahan amarah saat diejek teman, tidak bersikap sombong'], badge: 'MENAHAN DIRI', badgeColor: '#0d9488' },
              { cols: ['Al-\'Aziz', 'Mahamulia & Mahaperkasa Tanpa Tanding', 'Sikap Mandiri', 'Menyiapkan seragam dan buku sendiri tanpa bergantung pada orang lain'], badge: 'MANDIRI', badgeColor: '#059669' },
              { cols: ['Al-Quddus', 'Mahasuci dari Segala Kekurangan', 'Cinta Kebersihan', 'Selalu berwudu sebelum salat, memastikan baju bersih dari najis'], badge: 'SUCI & BERSIH', badgeColor: '#0284c7', highlight: true },
              { cols: ['As-Salam', 'Mahasejahtera & Maha Pemberi Keselamatan', 'Menjaga Lisan', 'Bertutur kata santun, jujur, dan tidak mengolok-olok teman'], badge: 'JAGA LISAN', badgeColor: '#eab308' },
              { cols: ['Al-Mu\'min', 'Maha Pemberi Keamanan', 'Hidup Tertib & Taat', 'Datang tepat waktu, tidak membuat gaduh saat guru mengajar'], badge: 'TERTIB ATURAN', badgeColor: '#6366f1' }
            ],
            note: 'Menghafal 99 Asmaulhusna disertai mengamalkan artinya dalam perilaku sehari-hari akan mendatangkan rida Allah Swt.'
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Berbakti Kepada Orang Tua (Birrul Walidain) & Adab Keluarga',
          subtitle: 'Kedudukan Agung Birrul Walidain dan Adab Terhadap Anggota Keluarga',
          questionRange: 'Soal 11 – 14',
          summary:
            'Memahami makna akhlak (khuluqun = budi pekerti), kewajiban agung Birrul Walidain (rida Allah terletak pada rida orang tua), serta adab menghormati anggota keluarga yang lebih tua dan menyayangi yang lebih muda.',
          keyPoints: [
            'Kata "akhlak" merupakan bentuk jamak dari kata "khuluqun" yang berarti budi pekerti, perangai, tingkah laku, atau tabiat.',
            'Birrul Walidain: berbakti kepada ayah dan ibu melalui tutur kata lemah lembut, membantu pekerjaan rumah, patuh pada kebaikan, dan mendoakan mereka.',
            'Hadis Rida Orang Tua (HR. Tirmidzi): Rida Allah terletak pada rida orang tua, dan murka Allah terletak pada murka orang tua.',
            'Hikmah Birrul Walidain: mendapatkan rida Allah Swt. dan dimudahkan jalan menuju surga.',
            'Adab dalam keluarga: menghormati kakek, nenek, orang tua, dan kakak, serta menyayangi adik tanpa membeda-bedakan.'
          ],
          illustratedTable: {
            caption: 'Tabel Adab Berbakti Kepada Orang Tua & Anggota Keluarga',
            headers: ['Perilaku Berbakti (Benar)', 'Perilaku Terlarang (Salah)', 'Dalil / Nilai Hikmah'],
            rows: [
              { cols: ['Berbicara sopan, lembut, dan patuh', 'Berkata "ah", membentak, atau berteriak', 'QS. Al-Isra ayat 23 melarang berkata "ah"'], badge: 'TUTUR KATA' },
              { cols: ['Membantu merapikan rumah dan berpamitan saat keluar', 'Pergi bermain tanpa izin dan menuntut mainan mahal', 'Melatih tanggung jawab dan ketenteraman rumah'], badge: 'TINDAKAN' },
              { cols: ['Selalu mendoakan kedua orang tua setelah salat', 'Mengecewakan dan membuat orang tua bersedih hati', 'Rida Allah berada pada rida orang tua (HR. Tirmidzi)'], badge: 'DOA HARIAN', highlight: true }
            ],
            note: 'Perintah berbakti kepada orang tua diletakkan Allah dalam Al-Qur\'an langsung setelah perintah menyembah-Nya.'
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Menyambut Usia Balig & Kisah Agung Hijrah ke Madinah',
          subtitle: 'Tanda Balig Fikih vs Pubertas Biologi serta Perjalanan Bersejarah Hijrah Nabi',
          questionRange: 'Soal 15 – 30',
          summary:
            'Pengertian balig (mulai berlakunya kewajiban syariat/mukallaf). Tanda fikih (mimpi basah/ihtilam minimal 9 tahun yang umumnya dibahas pada laki-laki namun juga dapat dialami perempuan, haid khusus perempuan minimal 9 tahun, atau genap 15 tahun Hijriah) dan pubertas biologis (jakun, suara berat, dada membidang). Mandi wajib bersuci dari hadas besar. Sejarah hijrah Nabi bersama Abu Bakar, Ali di ranjang Nabi, Gua Tsur (Asma\', Abdullah, Amir bin Fuhairah), Masjid Quba, dan kaum Ansar.',
          keyPoints: [
            'Balig: secara bahasa berarti sampai atau cukup umur; secara istilah menandai mulai berlakunya kewajiban menjalankan hukum syariat Islam (mukallaf).',
            'Tanda Balig Fikih: (1) Mengalami mimpi basah (ihtilam) minimal usia 9 tahun qamariah (umumnya pada laki-laki, namun dapat pula dialami perempuan); (2) Khusus perempuan: mengalami haid (menstruasi) minimal usia 9 tahun qamariah; (3) Jika belum mimpi basah atau haid, genap berusia 15 tahun menurut kalender Hijriah (qamariah).',
            'Tanda Pubertas Biologis Laki-laki: tumbuh jakun di leher, suara memberat, dada membidang. Pada perempuan: pinggul dan payudara berkembang.',
            'Bersuci dari hadas besar (setelah mimpi basah / selesai haid): terlarang salat, tawaf, atau menyentuh mushaf Al-Qur\'an sebelum melaksanakan mandi wajib (mandi junub) disertai niat.',
            'Batasan Aurat: Laki-laki antara pusar sampai lutut; Perempuan seluruh tubuh kecuali bagian wajah dan kedua telapak tangan.',
            'Hijrah (622 M): perpindahan Nabi Muhammad saw. dari Makkah ke Yatsrib (Madinah) setelah Baiat \'Aqabah I dan II.',
            'Peran Sahabat Saat Hijrah: Ali bin Abi Thalib r.a. tidur di ranjang Nabi; Abu Bakar as-Siddiq r.a. menemani perjalanan dan bersembunyi 3 hari 3 malam di Gua Tsur; Asma\' binti Abu Bakar (Dzatin Nithaqain) mengantar makanan; Abdullah bin Abu Bakar mencari berita; Amir bin Fuhairah menghapus jejak dengan kambing.',
            'Masjid Quba: masjid pertama dalam sejarah Islam yang didirikan Nabi Muhammad saw. saat singgah di Desa Quba sebelum masuk Madinah.',
            'Kaum Ansar: penduduk asli Madinah yang menolong dan menyambut kedatangan kaum Muhajirin (pendatang dari Makkah).'
          ],
          illustratedTable: {
            caption: 'Tabel Komparasi Tanda Usia Balig & Tokoh Peristiwa Hijrah Nabi',
            headers: ['Kategori Pokok', 'Kaidah / Tokoh Teladan', 'Peran / Ciri Nyata Sesuai Buku PAI', 'Ketetapan Syariat'],
            rows: [
              { cols: ['Mimpi Basah (Ihtilam)', 'Tanda Fikih Balig (min. 9 th Hijriah)', 'Keluar cairan mani saat tidur (umumnya putra, bisa pula putri)', 'Hadas besar -> Wajib Mandi Junub'], badge: 'FIKIH BALIG', badgeColor: '#2563eb' },
              { cols: ['Haid (Menstruasi)', 'Tanda Fikih Khusus Putri (min. 9 th)', 'Keluar darah kotor berkala dari rahim perempuan sehat', 'Hadas besar -> Wajib Mandi Junub'], badge: 'FIKIH PUTRI', badgeColor: '#e11d48' },
              { cols: ['Batas Usia Balig', 'Genap 15 Tahun Hijriah', 'Jika belum mengalami mimpi basah ataupun haid', 'Otomatis berstatus Mukallaf'], badge: '15 TH HIJRIAH', badgeColor: '#059669' },
              { cols: ['Pubertas Biologi Putra', 'Jakun, Suara Berat, Dada Bidang', 'Perubahan fisik hormonal tubuh pada masa remaja', 'Tanda kedewasaan fisik'], badge: 'BIOLOGI', badgeColor: '#6366f1' },
              { cols: ['Batasan Aurat', 'Putri vs Putra Balig', 'Putri: seluruh tubuh kecuali wajah & telapak tangan; Putra: pusar-lutut', 'Wajib menutup aurat'], badge: 'AURAT', badgeColor: '#0d9488' },
              { cols: ['Ali bin Abi Thalib r.a.', 'Sahabat Pemberani', 'Rela tidur di ranjang Nabi memakai selimut beliau', 'Mengelabui pengepung Quraisy'], badge: 'HIJRAH', badgeColor: '#d97706', highlight: true },
              { cols: ['Abu Bakar as-Siddiq r.a.', 'Sahabat Setia Nabi', 'Menemani perjalanan ke Madinah & bersembunyi di Gua Tsur', 'Bersembunyi 3 hari 3 malam'], badge: 'HIJRAH', badgeColor: '#d97706' },
              { cols: ['Asma\' binti Abu Bakar r.a.', 'Putri Abu Bakar (Dzatin Nithaqain)', 'Mengantar bekal makanan malam hari ke Gua Tsur', 'Dibantu Abdullah & Amir bin Fuhairah'], badge: 'HIJRAH', badgeColor: '#d97706' },
              { cols: ['Masjid Quba', 'Masjid Pertama Sejarah Islam', 'Didirikan Nabi saat singgah di Desa Quba pada Rabiulawal 1 H', 'Salat di dalamnya berpahala umrah'], badge: 'TEMPAT SUCI', badgeColor: '#16a34a', highlight: true },
              { cols: ['Kaum Ansar', 'Penduduk Asli Madinah', 'Menyambut ("Thala\'al Badru") dan menolong kaum Muhajirin', 'Tali persaudaraan Islam tertinggi'], badge: 'PERSAUDARAAN', badgeColor: '#059669' }
            ],
            note: 'Kisah hijrah mengajarkan perencanaan matang, keberanian berkorban membela kebenaran, persaudaraan tulus, dan tawakal penuh kepada Allah Swt.'
          }
        }
      ],
      keyPoints: [
        {
          title: 'QS. Al-Hujurat [49]: 13 & Keragaman',
          points: [
            'Al-Hujurat artinya kamar-kamar (surah ke-49, 18 ayat, Madaniyah).',
            'Manusia diciptakan berbangsa-bangsa dan bersuku-suku agar saling mengenal (lita\'aarafuu).',
            'Kemuliaan manusia di sisi Allah dinilai dari ketakwaannya (atqaakum), bukan suku, warna kulit, atau harta.'
          ]
        },
        {
          title: '5 Asmaulhusna & Akhlak Mulia',
          points: [
            'Al-Malik (Maharaja) -> menahan diri & tidak sombong. Al-\'Aziz (Mahamulia/Mahaperkasa) -> bersikap mandiri.',
            'Al-Quddus (Mahasuci) -> cinta kebersihan & wudu. As-Salam (Mahasejahtera) -> menjaga lisan sopan.',
            'Al-Mu\'min (Maha Pemberi Keamanan) -> hidup tertib menaati aturan.',
            'Birrul Walidain: berbakti kepada orang tua; rida Allah terletak pada rida orang tua.'
          ]
        },
        {
          title: 'Menyambut Usia Balig & Kisah Hijrah Nabi',
          points: [
            'Tanda balig fikih: mimpi basah (ihtilam, min. 9 th), haid (khusus perempuan min. 9 th), atau genap 15 tahun Hijriah. Hadas besar disucikan dengan mandi wajib.',
            'Hijrah (622 M) dari Makkah ke Yatsrib (Madinah) setelah Baiat \'Aqabah. Ali bin Abi Thalib menggantikan tidur Nabi, Abu Bakar menemani di Gua Tsur, Asma\' mengirim makanan.',
            'Masjid pertama yang dibangun adalah Masjid Quba. Penduduk penolong Madinah disebut kaum Ansar.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Tabel Cepat 5 Asmaulhusna Kelas 4',
          content: 'Al-Malik = Menahan Diri | Al-\'Aziz = Mandiri | Al-Quddus = Cinta Kebersihan | As-Salam = Menjaga Lisan | Al-Mu\'min = Hidup Tertib.'
        },
        {
          label: 'Batasan Aurat Balig',
          content: 'Laki-laki: pusar sampai lutut | Perempuan: seluruh tubuh kecuali wajah dan kedua telapak tangan.'
        }
      ],
      mindsetTips: [
        'Jangan tertukar peran tokoh saat hijrah: Ali tidur di ranjang Nabi, Abu Bakar menemani di Gua Tsur, Asma\' mengantar bekal, Abdullah pencari berita, dan Amir penghapus jejak.',
        'Bedakan tanda balig menurut Fikih (mimpi basah/ihtilam, haid khusus putri, 15 th Hijriah) dengan Biologi/Pubertas (jakun, suara berat, pinggul melebar).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa PAI & Budi Pekerti Kelas IV SD (Ahmad Faozan & Jamaluddin, 2021)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: "Al-Qur'an Daring & Terjemahan Resmi QS. Al-Hujurat [49]: 13",
          publisher: 'Lajnah Pentashihan Mushaf Al-Qur\'an Kementerian Agama RI',
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: 'Modul Pendamping & Artikel Pendidikan Agama Islam Kurikulum Merdeka',
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://kemenag.go.id/'
        }
      ]
    }
  },
  {
    id: 'pjok',
    name: 'PJOK (Pendidikan Jasmani, Olahraga, & Kesehatan)',
    shortName: 'PJOK',
    speechLang: 'id-ID',
    blockColor: '#e11d48',
    blockBorder: '#9f1239',
    description: 'Gerak dasar lokomotor/nonlokomotor/manipulatif, 5 kategori permainan, renang, senam irama/lantai, & pencak silat.',
    studyGuide: {
      summary:
        'PJOK Kelas 4 Semester Ganjil Kurikulum Merdeka mengkaji gerak dasar fundamental (lokomotor, nonlokomotor, manipulatif) dan renang meluncur, 5 klasifikasi cabang olahraga permainan (TGfU), gerakan berirama (langkah looppas dan kruispas), senam lantai (sikap lilin & handstand), serta warisan budaya pencak silat (kuda-kuda, pola langkah segi empat/huruf S, tangkisan, dan elakan).',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Gerak Dasar Fundamental & Aktivitas Pengenalan Air',
          subtitle: 'Kaidah Lokomotor, Nonlokomotor, Manipulatif, dan Dasar Renang Meluncur',
          questionRange: 'Soal 1 – 9',
          summary:
            'Memahami gerak dasar fundamental: berlari (ada momen kedua kaki melayang) vs berjalan, mendarat dengan lutut mengeper untuk meredam benturan, pemanasan statis di tempat (nonlokomotor untuk kelenturan), mengontrol bola (manipulatif), pengenalan air di kolam dangkal, dan meluncur posisi streamline.',
          keyPoints: [
            'Perbedaan berjalan vs berlari: pada saat berlari terdapat momen di mana kedua kaki melayang terangkat dari permukaan tanah secara bersamaan.',
            'Pendaratan lompat kangkang di matras: kedua lutut mengeper (ditekuk lentur) dan badan condong ke depan untuk meredam benturan agar terhindar dari cedera lutut.',
            'Permainan bentengan: menuntut kelincahan berlari cepat dan mengubah arah gerak agar lolos dari kejaran lawan.',
            'Pemanasan di tempat: menekuk leher, membungkuk menyentuh kaki, meliukkan pinggang -> termasuk gerak dasar nonlokomotor (tidak berpindah tempat).',
            'Manfaat meliukkan tubuh: meregangkan otot pinggang dan punggung serta melatih kelenturan tubuh.',
            'Mengontrol bola: meredam laju bola (dengan kaki, paha, atau dada) agar bola tetap dalam penguasaan pemain dan tidak mudah direbut lawan.',
            'Gerak manipulatif: melempar, menendang, memukul dengan tongkat, dan menggiring bola karena melibatkan pengendalian objek/benda.',
            'Pengenalan air di kolam renang dangkal: bertujuan beradaptasi dengan suhu dan tekanan air agar pemula merasa nyaman dan tidak takut.',
            'Meluncur renang: tolakan kedua kaki dari dinding dengan posisi tubuh streamline (badan lurus sejajar permukaan air, kedua lengan lurus ke depan, kepala menunduk di antara kedua lengan).'
          ],
          illustratedTable: {
            caption: 'Tabel Klasifikasi 3 Gerak Dasar Fundamental & Teknik Renang',
            headers: ['Kelompok Gerak', 'Definisi Pokok', 'Contoh Aktivitas Nyata Sesuai Soal', 'Tujuan / Manfaat Fisik'],
            rows: [
              { cols: ['Gerak Lokomotor', 'Gerakan tubuh berpindah dari satu titik ke titik lain', 'Berjalan, berlari cepat (kedua kaki melayang), lompat kangkang', 'Meningkatkan kelincahan & kecepatan'], badge: 'BERPINDAH TEMPAT', badgeColor: '#2563eb' },
              { cols: ['Gerak Nonlokomotor', 'Gerakan tubuh dilakukan di tempat tanpa berpindah posisi', 'Meliukkan pinggang, membungkukkan badan, pemanasan statis leher', 'Melatih kelenturan otot pinggang'], badge: 'DI TEMPAT', badgeColor: '#059669' },
              { cols: ['Gerak Manipulatif', 'Keterampilan menguasai dan mengendalikan suatu objek/benda', 'Melempar bola, menendang bola ke gawang, memukul bola kasti, menggiring basket', 'Menguasai bola agar tidak direbut lawan'], badge: 'PAKAI BENDA', badgeColor: '#ea580c', highlight: true },
              { cols: ['Pengenalan Air Renang', 'Aktivitas adaptasi suhu & tekanan air di kolam dangkal', 'Duduk mencelup kaki di tepi kolam, membasuh wajah, berjalan di air', 'Menghilangkan rasa takut & panik'], badge: 'AKUATIK', badgeColor: '#0284c7' },
              { cols: ['Gerak Meluncur', 'Tolakan kedua kaki meluncur posisi streamline', 'Badan lurus sejajar permukaan air, kedua lengan lurus ke depan', 'Mengurangi hambatan & fondasi berenang'], badge: 'AKUATIK', badgeColor: '#0284c7', highlight: true }
            ],
            note: 'Pada gerakan meluncur, jangan mendongakkan kepala terlalu tinggi karena akan membuat pinggul dan kaki tenggelam.'
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Kategori Permainan Olahraga & Senam (Irama & Lantai)',
          subtitle: '5 Kategori Games (TGfU), Nilai Fair Play, Langkah Looppas/Kruispas, dan Senam Ketangkasan',
          questionRange: 'Soal 10 – 23',
          summary:
            'Klasifikasi 5 permainan: Invasi (menyerang wilayah lawan mencetak gol/poin), Net (dipisah jaring), Lapangan (pemukul-penjaga), Target (akurasi sasaran), dan Kooperatif. Senam irama langkah biasa (looppas) dan langkah silang (kruispas) birama 3/4 atau 4/4. Senam lantai sikap lilin (tumpuan bahu-punggung atas) dan handstand.',
          keyPoints: [
            'Permainan Invasi: sepak bola, futsal, bola basket, bola tangan, rugby. Ciri: menyerang wilayah lawan untuk memasukkan bola ke gawang/ring.',
            'Rugby vs American Football: pada rugby dilarang melempar bola ke arah depan (forward pass) dan tidak memakai helm keras, sedangkan American football boleh melempar ke depan dan memakai helm pelindung.',
            'Permainan Net: dipisah jaring di tengah. Gerakan bola voli: memukul bola (servis, passing, smash) melewati net. Contoh lain: bulu tangkis, tenis meja, tenis lapangan, sepak takraw.',
            'Permainan Lapangan (Striking & Fielding): tim pemukul bergantian peran dengan tim penjaga (kasti, rounders, softball, baseball, kriket).',
            'Permainan Target: menuntut konsentrasi dan akurasi tinggi membidik sasaran (boling, panahan, lempar gelang, lempar kaleng, golf).',
            'Permainan Kooperatif: mengutamakan kerja sama dan kekompakan tim tanpa persaingan skor menang-kalah (estafet sarung, jembatan manusia).',
            'Fair Play: menjunjung tinggi sportivitas, mematuhi aturan, jujur, menghargai lawan, serta menerima keputusan wasit dengan lapang dada.',
            'Senam Irama: irama birama 3/4 atau 4/4; langkah biasa = looppas; langkah rapat = bijtrekpas; langkah keseimbangan = balanspas; langkah silang = kruispas.',
            'Senam Lantai: Sikap Lilin (tidur telentang mengangkat kedua kaki lurus rapat ke atas bertumpu pada bahu dan punggung bagian atas dengan tangan menopang pinggang—bukan menekan leher) -> melatih keseimbangan dan kekuatan otot perut. Handstand: berdiri bertumpu kedua telapak tangan dengan kepala di bawah dan kaki lurus ke atas.'
          ],
          illustratedTable: {
            caption: 'Tabel 5 Kategori Permainan Olahraga & Senam Ketangkasan',
            headers: ['Kategori / Cabang', 'Ciri Khas Permainan', 'Contoh Cabang Olahraga', 'Poin Ujian SAS'],
            rows: [
              { cols: ['Permainan Invasi (Invasion)', 'Menyerang & menguasai area lawan untuk mencetak gol/ring', 'Sepak bola, futsal, bola basket, bola tangan, rugby', 'Soal 10 & 11'], badge: 'INVASI', badgeColor: '#dc2626' },
              { cols: ['Permainan Net (Net/Wall)', 'Dipisahkan jaring/net, mengembalikan bola ke area lawan', 'Bola voli, bulu tangkis, tenis meja, sepak takraw', 'Soal 13 & 14'], badge: 'NET', badgeColor: '#2563eb' },
              { cols: ['Permainan Lapangan (Fielding)', 'Bergantian sebagai tim pemukul dan tim penjaga lapangan', 'Kasti, rounders, softball, baseball', 'Soal 15'], badge: 'LAPANGAN', badgeColor: '#16a34a' },
              { cols: ['Permainan Target (Target)', 'Akurasi tinggi mengarahkan objek mengenai sasaran pin/target', 'Boling, panahan, lempar kaleng, lempar gelang, golf', 'Soal 16'], badge: 'TARGET', badgeColor: '#d97706' },
              { cols: ['Permainan Kooperatif', 'Kerja sama kelompok tanpa skor menang-kalah', 'Estafet sarung, jembatan manusia', 'Soal 17'], badge: 'KOOPERATIF', badgeColor: '#059669' },
              { cols: ['Langkah Biasa (Looppas)', 'Langkah wajar dengan lutut mengeper birama 3/4 atau 4/4', 'Gerak dasar senam irama langkah berirama', 'Soal 19 & 20'], badge: 'SENAM IRAMA', badgeColor: '#7c3aed' },
              { cols: ['Langkah Silang (Kruispas)', 'Menyilangkan salah satu kaki di depan kaki lainnya ke samping', 'Variasi langkah silang senam irama', 'Soal 21'], badge: 'SENAM IRAMA', badgeColor: '#7c3aed' },
              { cols: ['Sikap Lilin di Matras', 'Kaki lurus ke atas bertumpu bahu & punggung atas, tangan topang pinggang', 'Melatih keseimbangan tubuh dan kekuatan otot perut', 'Soal 22'], badge: 'SENAM LANTAI', badgeColor: '#0891b2', highlight: true },
              { cols: ['Handstand', 'Berdiri terbalik bertumpu pada kedua telapak tangan di matras', 'Melatih kekuatan otot lengan dan keseimbangan ketangkasan', 'Soal 23'], badge: 'SENAM LANTAI', badgeColor: '#0891b2' }
            ],
            note: 'Fair play adalah jiwa dari seluruh permainan olahraga: menang tidak sombong, kalah tetap berjiwa besar dan menghargai lawan!'
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Seni Bela Diri Tradisional Pencak Silat',
          subtitle: 'Kuda-Kuda, Pola Langkah, Tangkisan vs Elakan, dan Nilai Karakter Bangsa',
          questionRange: 'Soal 24 – 30',
          summary:
            'Pencak silat adalah warisan budaya dunia tak benda asal Indonesia (UNESCO). Memahami makna kata pencak vs silat, sikap kuda-kuda, pola langkah segi empat dan huruf S, teknik belaan tangkisan (kontak langsung) vs elakan/hindaran (tanpa kontak fisik), serta karakter disiplin dan cinta budaya.',
          keyPoints: [
            'Makna istilah "Pencak Silat": "pencak" berarti gerakan dasar bela diri yang teratur, berseni, dan terikat peraturan; sedangkan "silat" adalah kemahiran bela diri sesungguhnya untuk mempertahankan diri.',
            'Sikap Kuda-Kuda: posisi menapakkan kedua kaki dengan kuat dan kokoh untuk memperkukuh tumpuan tubuh saat bertahan maupun bersiap menyerang.',
            'Pola Langkah Segi Empat: melangkahkan kaki berpindah membentuk empat titik sudut menyerupai bangun datar kotak.',
            'Pola Langkah Huruf S: melangkahkan kaki secara berkelok-kelok membentuk lintasan menyerupai huruf S untuk mengecoh arah serangan lawan.',
            'Teknik Tangkisan: usaha pembelaan diri dengan cara mengadakan KONTAK LANGSUNG (menahan atau membelokkan) pukulan/tendangan lawan memakai lengan atau tungkai.',
            'Teknik Elakan / Hindaran: upaya menghindari serangan lawan TANPA MENYENTUH tubuh lawan (elakan memindahkan bagian tubuh dengan kaki tetap, hindaran memindahkan langkah kaki keluar lintasan serang).',
            'Nilai Karakter Pencak Silat: kedisiplinan, keberanian, kemampuan pengendalian diri, dan kecintaan pada budaya luhur bangsa (bukan untuk menyakiti atau pamer kekuatan).'
          ],
          illustratedTable: {
            caption: 'Tabel Teknik Pokok Bela Diri Pencak Silat',
            headers: ['Teknik Dasar Silat', 'Definisi Gerak', 'Bentuk Lintasan / Sikap', 'Karakter & Poin SAS'],
            rows: [
              { cols: ['Makna "Pencak"', 'Gerakan dasar bela diri teratur, berseni, & beraturan', 'Berpadu dengan "silat" (kemahiran bela diri nyata)', 'Soal 24'], badge: 'PENGERTIAN', badgeColor: '#3b82f6' },
              { cols: ['Sikap Kuda-Kuda', 'Posisi menapakkan kaki dengan kokoh dan kuat', 'Tumpuan tubuh saat bersiap bertahan/menyerang', 'Soal 25'], badge: 'TUMPUAN KAKI', badgeColor: '#16a34a' },
              { cols: ['Pola Langkah Segi Empat', 'Perubahan injakan kaki teratur', 'Membentuk 4 titik sudut bangun datar kotak', 'Soal 26'], badge: 'POLA LANGKAH', badgeColor: '#eab308' },
              { cols: ['Pola Langkah Huruf S', 'Perubahan injakan kaki berkelok ke kiri dan kanan', 'Menyerupai huruf S untuk mengecoh serangan lawan', 'Soal 27'], badge: 'POLA LANGKAH', badgeColor: '#eab308', highlight: true },
              { cols: ['Teknik Tangkisan', 'Pembelaan diri dengan kontak langsung lengan/tungkai', 'Menahan atau membelokkan laju pukulan/tendangan', 'Soal 28'], badge: 'KONTAK LANGSUNG', badgeColor: '#dc2626', highlight: true },
              { cols: ['Teknik Elakan / Hindaran', 'Pembelaan diri tanpa menyentuh tubuh lawan', 'Memindahkan posisi tubuh (elakan) atau kaki (hindaran)', 'Soal 29'], badge: 'TANPA SENTUH', badgeColor: '#059669', highlight: true },
              { cols: ['Karakter Pencak Silat', 'Membentuk akhlak mulia dan ketahanan mental', 'Disiplin, berani, kendali diri, cinta budaya bangsa', 'Soal 30'], badge: 'KARAKTER LUHUR', badgeColor: '#7c3aed' }
            ],
            note: 'Ingat perbedaan kunci: Tangkisan = ADA kontak langsung menahan serangan. Elakan/Hindaran = TANPA kontak fisik menyentuh lawan.'
          }
        }
      ],
      keyPoints: [
        {
          title: '3 Gerak Dasar Fundamental & Renang',
          points: [
            'Lokomotor (berpindah tempat): berjalan, berlari (ada momen kedua kaki melayang), melompat (mendarat dengan lutut mengeper).',
            'Nonlokomotor (di tempat): menekuk, membungkuk, meliukkan pinggang (melatih kelenturan).',
            'Manipulatif (memainkan benda/bola): melempar, menendang, mengontrol bola, memukul dengan tongkat.',
            'Renang: pengenalan air agar tidak takut; meluncur dengan badan lurus sejajar air (streamline) dan lengan lurus ke depan.'
          ]
        },
        {
          title: '5 Kategori Permainan & Senam',
          points: [
            'Invasi (serang area lawan): sepak bola, futsal, basket, bola tangan, rugby (tak boleh lempar ke depan) vs American football.',
            'Net (dipisah jaring): voli, bulu tangkis, tenis meja, sepak takraw.',
            'Lapangan (pemukul-penjaga): kasti, rounders, softball. Target (sasaran): boling, panahan, lempar gelang. Kooperatif: kerja sama tanpa skor.',
            'Senam Irama: birama 3/4 atau 4/4, langkah biasa (looppas), langkah silang (kruispas). Senam lantai: sikap lilin (tumpu bahu & punggung atas, otot perut & keseimbangan), handstand (tumpu dua tangan).'
          ]
        },
        {
          title: 'Seni Bela Diri Pencak Silat',
          points: [
            'Kata "pencak" = gerakan dasar bela diri teratur, berseni, dan terikat peraturan; "silat" = kemahiran bela diri sesungguhnya.',
            'Sikap kuda-kuda = tumpuan kaki kokoh. Pola langkah: segi empat, huruf S, lurus.',
            'Tangkisan = membela diri dengan kontak langsung menahan serangan. Elakan/hindaran = menghindari serangan tanpa menyentuh lawan.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Kunci Membedakan 3 Gerak Dasar',
          content: 'Berpindah tempat = Lokomotor | Di tempat tanpa alat = Nonlokomotor | Pakai bola/tongkat = Manipulatif.'
        },
        {
          label: 'Istilah Senam Irama & Silat',
          content: 'Looppas = Langkah biasa | Kruispas = Langkah silang | Tangkisan = Kontak langsung | Elakan = Tanpa kontak.'
        }
      ],
      mindsetTips: [
        'Pada permainan olahraga, perhatikan apakah ada jaring pemisah (Net), gawang/ring (Invasi), atau tongkat pemukul (Lapangan).',
        'Fair play selalu berarti jujur, mematuhi aturan, menerima keputusan wasit, dan menghargai lawan.'
      ],
      officialSources: [
        {
          title: 'Buku Panduan Guru PJOK SD/MI Kelas IV (Muhajir & Agus Gunawan, 2022)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Modul Ajar Pendamping PJOK Fase B Kurikulum Merdeka (Pendekatan TGfU)',
          publisher: 'Portal Kurikulum Merdeka Kemendikdasmen RI',
          url: 'https://kurikulum.kemdikbud.go.id/'
        },
        {
          title: 'Artikel Resmi Pembinaan Olahraga & Pelestarian Pencak Silat Indonesia',
          publisher: 'Kementerian Pemuda dan Olahraga (Kemenpora RI)',
          url: 'https://www.kemenpora.go.id/'
        }
      ]
    }
  },
  {
    id: 'pkn',
    name: 'Pendidikan Pancasila',
    shortName: 'Pendidikan Pancasila',
    speechLang: 'id-ID',
    blockColor: '#dc2626',
    blockBorder: '#991b1b',
    description: 'Keberagaman suku & budaya, pemerintahan desa & kelurahan, 4 macam norma, serta keseimbangan hak & kewajiban.',
    studyGuide: {
      summary:
        'Pendidikan Pancasila Kelas 4 Semester Ganjil Kurikulum Merdeka terdiri atas 3 bab penting: (1) Keberagaman identitas suku bangsa, rumah adat, alat musik, dan semboyan Bhinneka Tunggal Ika; (2) Sistem pemerintahan tingkat desa dan kelurahan serta kenampakan alam dan buatan; (3) Aturan hidup bermasyarakat, 4 macam norma (agama, kesusilaan, kesopanan, hukum), serta keseimbangan antara hak dan kewajiban.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Keberagaman Identitas & Bhinneka Tunggal Ika',
          subtitle: 'Suku Bangsa, Percampuran Ras, Rumah Adat, Alat Musik, dan Sikap Toleransi',
          questionRange: 'Soal 1 – 7',
          summary:
            'Indonesia adalah bangsa heterogen yang majemuk. Mengenal suku Jawa sebagai populasi terbesar (±40,2%), suku asli Sumatra Utara (Batak, Nias, Mandailing) vs Gayo (Aceh), suku Peranakan (Tionghoa-Melayu), Rumah Adat Joglo (Jawa), Angklung (Jawa Barat), makna Bhinneka Tunggal Ika (Kitab Sutasoma karangan Mpu Tantular), dan sikap menghargai teman baru.',
          keyPoints: [
            'Suku Jawa: populasi terbesar di Indonesia (sekitar 40,2%) mendiami Jawa Timur, Jawa Tengah, dan DIY.',
            'Suku Sumatra Utara: Batak Toba, Nias, dan Mandailing. Suku Gayo BUKAN dari Sumatra Utara, melainkan dari Dataran Tinggi Gayo, Provinsi Aceh.',
            'Suku Peranakan: suku campuran akibat akulturasi antara keturunan Tionghoa dan penduduk Melayu Nusantara.',
            'Rumah Adat Joglo: atap menjulang tinggi ditopang 4 tiang utama (soko guru), berasal dari Jawa Tengah, DIY, dan Jawa Timur.',
            'Angklung: alat musik tradisional dari Jawa Barat yang terbuat dari tabung bambu dan dimainkan dengan cara digoyang-goyangkan.',
            'Bhinneka Tunggal Ika: tertulis pada pita cengkeraman Garuda Pancasila, berasal dari Kitab Sutasoma karya Mpu Tantular zaman Majapahit, bermakna walaupun berbeda-beda suku dan budaya tetapi tetap satu jua.',
            'Sikap Pelajar Pancasila: menyambut teman baru dari luar pulau dengan ramah, berteman baik, dan saling menghargai logat daerahnya.'
          ],
          illustratedTable: {
            caption: 'Tabel Keragaman Budaya, Suku & Makna Bhinneka Tunggal Ika',
            headers: ['Unsur Kebudayaan', 'Nama / Contoh Budaya', 'Daerah Asal / Ciri Khas', 'Makna / Nilai Karakter'],
            rows: [
              { cols: ['Suku Terbesar Nasional', 'Suku Jawa (±40,2%)', 'Jawa Timur, Jawa Tengah, Yogyakarta', 'Dikenal bertutur santun dan ramah'], badge: '40,2%', badgeColor: '#3b82f6' },
              { cols: ['Suku Daerah Aceh', 'Suku Gayo', 'Dataran Tinggi Gayo Provinsi Aceh', 'Bukan berasal dari Sumatra Utara'], badge: 'ACEH', badgeColor: '#059669' },
              { cols: ['Suku Asli Sumatra Utara', 'Batak, Nias, Mandailing', 'Provinsi Sumatra Utara', 'Hidup rukun berdampingan'], badge: 'SUMUT', badgeColor: '#059669' },
              { cols: ['Suku Campuran Antarras', 'Suku Peranakan', 'Keturunan Tionghoa & Melayu Nusantara', 'Bukti akulturasi damai sejak dahulu'], badge: 'PERANAKAN', badgeColor: '#d97706', highlight: true },
              { cols: ['Rumah Adat Joglo', 'Atap tinggi 4 tiang soko guru', 'Jawa Tengah, DIY, & Jawa Timur', 'Simbol ketenteraman & kebersamaan'], badge: 'RUMAH ADAT', badgeColor: '#7c3aed' },
              { cols: ['Alat Musik Angklung', 'Tabung bambu yang digoyang', 'Jawa Barat (Diakui UNESCO)', 'Keharmonisan nada gotong royong'], badge: 'ALAT MUSIK', badgeColor: '#16a34a' },
              { cols: ['Bhinneka Tunggal Ika', 'Kitab Sutasoma (Mpu Tantular)', 'Kerajaan Majapahit abad ke-14', 'Walaupun berbeda-beda tetap satu jua'], badge: 'SEMBOYAN', badgeColor: '#dc2626', highlight: true }
            ],
            note: 'Perbedaan suku, adat, dan bahasa adalah kekayaan bangsa yang harus disyukuri dan dirawat dengan toleransi.'
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Pemerintahan Desa, Kelurahan & Kenampakan Sekitar',
          subtitle: 'Perbedaan Kepala Desa vs Lurah, Perangkat Desa (Sekdes, Kadus, BPD), dan Kenampakan Buatan',
          questionRange: 'Soal 8 – 15',
          summary:
            'Memahami susunan pemerintahan di bawah kecamatan: Desa dipimpin Kepala Desa (dipilih langsung rakyat) dibantu Sekdes, Kadus, dan diawasi BPD; Kelurahan dipimpin Lurah (berstatus ASN/PNS diangkat Bupati/Wali Kota). Serta membedakan kenampakan alam ciptaan Tuhan dengan kenampakan buatan manusia.',
          keyPoints: [
            'Perbedaan Pemimpin: Desa dipimpin oleh Kepala Desa yang dipilih langsung oleh rakyat melalui Pilkades. Kelurahan dipimpin oleh Lurah berstatus Pegawai Negeri Sipil (ASN) yang diangkat oleh Bupati atau Wali Kota atas usul Camat.',
            'Sekretaris Desa (Sekdes): memimpin unsur staf pelayanan administrasi surat-menyurat, tata usaha, dan perencanaan keuangan desa.',
            'Badan Permusyawaratan Desa (BPD): lembaga perwakilan perwujudan demokrasi di desa yang menampung aspirasi warga serta membahas dan menyepakati Rancangan Peraturan Desa (Perdes) bersama Kepala Desa.',
            'Kepala Dusun (Kadus): unsur pelaksana kewilayahan yang membantu tugas pemerintahan di tingkat dusun.',
            'Kepemimpinan yang baik: selalu mengajak warga bermusyawarah secara adil tanpa membeda-bedakan golongan atau status sosial.',
            'Kenampakan Alam vs Buatan: Kenampakan alam tercipta alami oleh Tuhan Yang Maha Esa (gunung, sungai seperti Kali Porong dan Kali Surabaya, danau, laut). Kenampakan buatan dibuat oleh manusia untuk kebutuhan hidup (waduk/bendungan, jembatan, jalan raya tol, pelabuhan, gedung sekolah).'
          ],
          illustratedTable: {
            caption: 'Tabel Komparasi Struktur Pemerintahan Desa vs Kelurahan',
            headers: ['Aspek Perbandingan', 'Pemerintahan Desa', 'Pemerintahan Kelurahan'],
            rows: [
              { cols: ['Pemimpin Wilayah', 'Kepala Desa (Kades)', 'Lurah'], badge: 'PEMIMPIN' },
              { cols: ['Cara Pengangkatan', 'Dipilih langsung oleh warga desa melalui Pilkades', 'Diangkat Bupati/Wali Kota atas usul Camat'], badge: 'PENGANGKATAN', highlight: true },
              { cols: ['Status Kepegawaian', 'Bukan pegawai negeri sipil (tokoh masyarakat)', 'Wajib berstatus Pegawai Negeri Sipil (ASN/PNS)'], badge: 'STATUS ASN', highlight: true },
              { cols: ['Unsur Staf Administrasi', 'Sekretaris Desa (Sekdes)', 'Sekretaris Kelurahan (Seklur)'], badge: 'TATA USAHA' },
              { cols: ['Lembaga Demokrasi Warga', 'Badan Permusyawaratan Desa (BPD)', 'Dewan Kelurahan / LMK'], badge: 'ASPIRASI' },
              { cols: ['Pelaksana Wilayah Bawah', 'Kepala Dusun (Kadus), Ketua RW, Ketua RT', 'Ketua RW dan Ketua RT'], badge: 'WILAYAH' }
            ],
            note: 'Desa umumnya berada di wilayah pedesaan/agraris, sedangkan kelurahan berada di kawasan perkotaan.'
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Aturan, 4 Macam Norma & Keseimbangan Hak-Kewajiban',
          subtitle: 'Norma Agama, Kesusilaan, Kesopanan, Hukum serta Hubungan Timbal Balik Hak dan Kewajiban',
          questionRange: 'Soal 16 – 30',
          summary:
            'Aturan tidak tertulis (mengetuk pintu & salam bertamu). Membedakan 4 macam norma beserta sumber dan sanksinya. Musyawarah penyusunan aturan kelas. Mengetahui pengertian hak dan kewajiban yang seimbang dengan mendahulukan pelaksanaan kewajiban sebelum menuntut hak.',
          keyPoints: [
            'Aturan Tidak Tertulis: kebiasaan atau adat yang tumbuh di masyarakat, contohnya mengetuk pintu dan mengucap salam saat bertamu ke rumah orang.',
            '4 Macam Norma: (1) Norma Agama bersumber dari wahyu Tuhan di kitab suci dengan sanksi dosa di akhirat; (2) Norma Kesusilaan bersumber dari bisikan hati nurani manusia dengan sanksi rasa malu atau penyesalan mendalam (seperti tidak menyontek saat ujian); (3) Norma Kesopanan bersumber dari pergaulan tata krama masyarakat dengan sanksi celaan, teguran, atau dikucilkan; (4) Norma Hukum bersumber dari aturan tegas tertulis pemerintah/negara dengan sanksi tilang, denda, atau penjara.',
            'Penyusunan aturan kelas: dilakukan melalui musyawarah mufakat bersama antara wali kelas dan seluruh siswa agar dipatuhi dengan penuh tanggung jawab.',
            'Kewajiban vs Hak: Kewajiban adalah segala sesuatu yang harus dilaksanakan dengan penuh tanggung jawab. Hak adalah segala sesuatu yang semestinya dan layak diterima atau dimiliki setiap orang sejak lahir maupun dalam hidup bermasyarakat.',
            'Kaidah Pelaksanaan: Hak dan kewajiban harus dijalankan secara seimbang—dahulukan pelaksanaan KEWAJIBAN barulah menuntut HAK.',
            'Hak & Kewajiban di Rumah: Hak = mendapat kasih sayang, makanan bergizi, dan pendidikan. Kewajiban = membantu orang tua, merapikan kamar, belajar.',
            'Hak & Kewajiban di Sekolah: Kewajiban = memakai seragam lengkap, piket kebersihan, menghormati bapak/ibu guru. Hak = belajar di ruang kelas yang bersih, sehat, dan nyaman serta mendapat pelajaran.',
            'Tanggung Jawab di Lingkungan: Menjaga kebersihan selokan saat kerja bakti. Jika diabaikan, selokan tersumbat sampah dan memicu banjir yang merugikan hak semua warga.'
          ],
          illustratedTable: {
            caption: 'Tabel 4 Macam Norma dalam Kehidupan Bermasyarakat',
            headers: ['Nama Norma', 'Sumber Norma', 'Sanksi Pelanggaran', 'Contoh Perilaku Nyata Sesuai Soal'],
            rows: [
              { cols: ['Norma Agama', 'Wahyu Tuhan Yang Maha Esa (Kitab Suci)', 'Dosa dan balasan di akhirat kelak', 'Melaksanakan salat/ibadah, tidak berdusta'], badge: 'WAHYU TUHAN', badgeColor: '#059669' },
              { cols: ['Norma Kesusilaan', 'Hati nurani (suara batin manusia)', 'Rasa malu, gelisah, dan penyesalan mendalam', 'Tidak menyontek dari laci saat ulangan (Soal 18)'], badge: 'HATI NURANI', badgeColor: '#2563eb', highlight: true },
              { cols: ['Norma Kesopanan', 'Pergaulan adat dan tata krama masyarakat', 'Teguran, celaan, atau dikucilkan lingkungan', 'Mengetuk pintu & mengucap salam saat bertamu (Soal 19-20)'], badge: 'TATA KRAMA', badgeColor: '#d97706', highlight: true },
              { cols: ['Norma Hukum', 'Peraturan resmi pemerintah dan negara', 'Tegas dan memaksa: tilang, denda, kurungan penjara', 'Memakai helm SNI, punya SIM, berhenti lampu merah (Soal 21)'], badge: 'TEGAS & MEMAKSA', badgeColor: '#dc2626', highlight: true }
            ],
            note: 'Dahulukan kewajiban sebelum menuntut hak agar kehidupan bermasyarakat berjalan tertib, aman, dan damai.'
          }
        }
      ],
      keyPoints: [
        {
          title: 'Keberagaman Identitas & Bhinneka Tunggal Ika',
          points: [
            'Suku Jawa (±40,2%) terbesar di Indonesia. Sumatra Utara: Batak, Nias, Mandailing (sedangkan Gayo dari Aceh). Suku campuran: Peranakan (Tionghoa-Melayu).',
            'Rumah Joglo (Jawa Tengah/DIY/Timur), Angklung (Jawa Barat, digoyang).',
            'Bhinneka Tunggal Ika (Kitab Sutasoma, Mpu Tantular) = berbeda-beda tetapi tetap satu jua.'
          ]
        },
        {
          title: 'Pemerintahan Desa & Kelurahan + Lingkungan',
          points: [
            'Desa dipimpin Kepala Desa (dipilih langsung rakyat), dibantu Sekdes (administrasi), Kadus (dusun), dan BPD (lembaga demokrasi desa).',
            'Kelurahan dipimpin Lurah (berstatus ASN, diangkat Bupati/Wali Kota atas usul Camat).',
            'Kenampakan alam (ciptaan Tuhan: sungai, gunung, pantai) vs Kenampakan buatan (dibuat manusia: waduk, jembatan, jalan raya, pelabuhan).'
          ]
        },
        {
          title: '4 Norma & Hak vs Kewajiban',
          points: [
            'Norma Agama (wahyu Tuhan, sanksi dosa), Norma Kesusilaan (hati nurani, sanksi malu/menyesal), Norma Kesopanan (pergaulan adat, sanksi teguran/dikucilkan), Norma Hukum (aturan negara, sanksi tilang/denda/penjara).',
            'Aturan kelas disepakati lewat musyawarah bersama.',
            'Dahulukan KEWAJIBAN (tanggung jawab) secara seimbang sebelum menuntut HAK (sesuatu yang layak diterima).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Perbedaan Kepala Desa vs Lurah',
          content: 'Kepala Desa = Dipilih langsung oleh warga desa | Lurah = ASN/PNS diangkat Bupati atau Wali Kota atas usul Camat.'
        },
        {
          label: '4 Sumber & Sanksi Norma',
          content: 'Agama (Kitab Suci -> Dosa) | Kesusilaan (Hati Nurani -> Malu) | Kesopanan (Adat/Pergaulan -> Teguran) | Hukum (Negara -> Denda/Penjara).'
        }
      ],
      mindsetTips: [
        'Jika melihat soal bertamu mengetuk pintu & salam, itu pasti Norma Kesopanan (aturan tidak tertulis).',
        'Selalu bedakan Kewajiban (harus dikerjakan seperti piket & belajar) dan Hak (yang semestinya didapat seperti kelas bersih & kasih sayang).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Pendidikan Pancasila Kelas IV (Dede Kurniawan, Yusnawan Lubis dkk., 2023)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Modul Pendamping Pendidikan Pancasila Fase B Kurikulum Merdeka',
          publisher: 'Portal Kurikulum Merdeka Kemendikdasmen RI',
          url: 'https://kurikulum.kemdikbud.go.id/'
        },
        {
          title: 'Artikel & Portal Edukasi Kebhinekaan, Norma dan Ideologi Pancasila',
          publisher: 'Badan Pembinaan Ideologi Pancasila (BPIP RI)',
          url: 'https://bpip.go.id/'
        }
      ]
    }
  },
  {
    id: 'seni',
    name: 'Seni Rupa',
    shortName: 'Seni Rupa',
    speechLang: 'id-ID',
    blockColor: '#7c3aed',
    blockBorder: '#5b21b6',
    description: 'Sketsa rancangan busana, bahan lunak/keras, media pewarna kering/basah, unsur rupa, dan karya 2D vs 3D.',
    studyGuide: {
      summary:
        'Seni Rupa Kelas 4 Kurikulum Merdeka membahas eksplorasi berkarya rupa: (1) Pembuatan sketsa awal busana formal, kasual, dan cosplay bertema alam; (2) Karakteristik bahan lunak dan keras (alam vs buatan), alat pembentuk butsir dan cutter, serta media pewarna kering dan basah (cat air resist dan cat akrilik opaque); (3) Lima unsur rupa, prinsip keseimbangan simetris rumah adat, dan komparasi karya seni 2 dimensi dan 3 dimensi.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Sketsa Awal & Rancangan Busana',
          subtitle: 'Pengertian Sketsa (Schedios), Alur Kerja Berkarya, dan Tiga Ragam Busana',
          questionRange: 'Soal 1 – 7',
          summary:
            'Kata sketsa berasal dari bahasa Yunani "schedios" (draf awal/rancangan sementara). Memahami urutan kerja (alat & bahan -> brainstorming ide -> menggambar sketsa). Dilarang menjiplak karya orang lain. Membedakan pakaian formal, pakaian kasual santai, dan kostum cosplay karakter karnaval.',
          keyPoints: [
            'Sketsa: berasal dari bahasa Yunani "schedios" yang artinya gambaran kasar, sementara, ringan, atau draf awal sebelum membuat karya jadi.',
            'Alat ideal sketsa awal: kertas gambar, pensil hitam (2B/HB) yang mudah dihapus, dan karet penghapus.',
            'Peta Konsep Alur Kerja: Persiapan alat dan bahan -> Brainstorming ide (menggali gagasan) -> Menggambar sketsa awal.',
            'Larangan dalam mencari ide: dilarang keras meniru atau menjiplak persis hasil karya orang lain.',
            'Sketsa Pakaian Formal: desain rapi, potongan tegas, desain minimalis, dan warna netral untuk acara resmi (upacara bendera, seragam sekolah).',
            'Sketsa Pakaian Kasual: nyaman, santai, dan fleksibel dipakai untuk berlibur di taman kota pada akhir pekan.',
            'Sketsa Kostum Cosplay: kostum karakter unik bertema alam yang terinspirasi bentuk hewan (sayap kupu-kupu) atau tumbuhan (mahkota kelopak bunga) untuk karnaval seni.'
          ],
          illustratedTable: {
            caption: 'Tabel Tahapan Sketsa & Klasifikasi Rancangan Busana',
            headers: ['Kategori Busana / Tahap', 'Ciri Desain & Karakteristik', 'Kegiatan Penggunaan', 'Contoh Nyata Sesuai Soal'],
            rows: [
              { cols: ['Sketsa Awal (Schedios)', 'Gambar rancangan awal/draf garis kasar', 'Dasar sebelum mewarnai lukisan jadi', 'Pensil 2B dan penghapus di kertas'], badge: 'DRAF AWAL', badgeColor: '#3b82f6' },
              { cols: ['Alur Langkah Kerja', 'Persiapan Alat -> Brainstorming -> Sketsa', 'Metode sistematis berkarya seni rupa', 'Dilarang menjiplak karya orang'], badge: 'SISTEMATIS', badgeColor: '#059669' },
              { cols: ['Pakaian Formal', 'Potongan tegas, rapi, minimalis, warna netral', 'Acara resmi kenegaraan dan upacara sekolah', 'Seragam sekolah & jas upacara (Soal 5)'], badge: 'RESMI', badgeColor: '#1e293b', highlight: true },
              { cols: ['Pakaian Kasual', 'Nyaman, santai, kain fleksibel dan elastis', 'Bermain harian dan liburan akhir pekan', 'Kaus santai dan celana liburan (Soal 6)'], badge: 'SANTAI', badgeColor: '#0284c7' },
              { cols: ['Kostum Cosplay', 'Rancangan imajinatif karakter hewan/tanaman', 'Karnaval budaya dan pentas seni sekolah', 'Hiasan sayap kupu-kupu & mahkota bunga (Soal 7)'], badge: 'KARNAVAL', badgeColor: '#d97706', highlight: true }
            ],
            note: 'Sketsa busana yang baik mempertimbangkan fungsi pakaian sesuai dengan acara tempat busana tersebut dipakai.'
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Bahan Baku & Media Pewarna (Kering vs Basah)',
          subtitle: 'Bahan Lunak vs Keras, Alat Butsir/Cutter, Karakteristik Cat Air vs Akrilik',
          questionRange: 'Soal 8 – 17',
          summary:
            'Mengelompokkan bahan lunak (tanah liat, sabun batangan, plastisin - alat butsir) vs bahan keras alam (kayu, batu, logam) dan keras buatan (kardus tebal - alat pisau cutter). Membedakan pewarna kering (pensil warna bergaris arsiran) dan pewarna basah: cat air (transparan) vs cat akrilik (pekat/opaque, cepat kering). Media campuran (mixed media) teknik resist.',
          keyPoints: [
            'Bahan Lunak: empuk, lentur, mudah dibentuk langsung dengan jari tangan (tanah liat, plastisin, sabun batangan, getah nyatu).',
            'Bahan Keras: padat, kaku, kokoh, terdiri atas bahan keras alam (kayu jati, batu kali, logam, bambu) dan bahan keras buatan (kardus kemasan tebal, tripleks).',
            'Alat Butsir: alat kayu/kawat berujung pipih untuk mengurangi, menambal, dan menghaluskan bahan lunak (tanah liat).',
            'Pisau Cutter + Penggaris Besi: alat pemotong bahan tebal dan kaku (kardus kemasan) secara lurus dan rapi.',
            'Pewarna Kering: langsung digoreskan tanpa membutuhkan pelarut air atau minyak (pensil warna, krayon oil pastel, kapur). Pensil warna menghasilkan goresan halus tipis di mana garis arsirannya masih terlihat jelas.',
            'Pewarna Basah: membutuhkan pelarut dan kuas lukis; ada yang berbahan dasar air (cat air, cat akrilik, cat poster) dan berbahan dasar minyak (cat minyak).',
            'Cat Air: berbahan dasar air dengan karakteristik warna cerah yang transparan (tembus pandang) dan lembut.',
            'Cat Akrilik: cepat kering, menghasilkan warna sangat pekat cerah (opaque), menutup rata permukaan tanpa garis arsiran, dapat teknik blok maupun gradasi.',
            'Mixed Media Teknik Resist: memadukan krayon lilin dengan sapuan cat air di mana bagian krayon menolak air sehingga tetap tampak jelas.'
          ],
          illustratedTable: {
            caption: 'Tabel Karakteristik Bahan Baku & Media Pewarna Seni Rupa',
            headers: ['Bahan / Media', 'Sifat Fisik', 'Alat Bantu Utama', 'Karakteristik Hasil Karya'],
            rows: [
              { cols: ['Bahan Lunak', 'Empuk, lentur, elastis, mudah dipijat tangan', 'Alat Butsir kayu/kawat', 'Tanah liat, plastisin, sabun batangan'], badge: 'LUNAK', badgeColor: '#059669' },
              { cols: ['Bahan Keras (Alam & Buatan)', 'Padat, kokoh, kaku, tahan benturan', 'Pisau Cutter, penggaris besi, gergaji/pahat', 'Alam: kayu, batu, logam; Buatan: kardus tebal (Soal 9 & 13)'], badge: 'KERAS', badgeColor: '#b45309' },
              { cols: ['Pensil Warna', 'Media pewarna kering tanpa pelarut cairan', 'Rautan pensil', 'Goresan halus tipis, garis arsiran tampak jelas'], badge: 'PEWARNA KERING', badgeColor: '#eab308' },
              { cols: ['Cat Air (Watercolor)', 'Media basah dilarutkan air bersih', 'Kuas lembut & palet cat air', 'Warna cerah transparan (tembus pandang) lembut'], badge: 'TRANSPARAN', badgeColor: '#0284c7', highlight: true },
              { cols: ['Cat Akrilik (Acrylic)', 'Media basah cepat kering (plastis/polimer)', 'Kuas lukis & palet datar', 'Warna pekat cerah (opaque), menutup rata (Soal 16)'], badge: 'PEKAT / OPAQUE', badgeColor: '#7c3aed', highlight: true },
              { cols: ['Mixed Media Resist', 'Campuran krayon lilin + sapuan cat air', 'Krayon + kuas cat air', 'Krayon menolak air menghasilkan tekstur unik (Soal 17)'], badge: 'CAMPURAN', badgeColor: '#dc2626' }
            ],
            note: 'Segera cuci bersih kuas cat air dan cat akrilik dengan air agar tidak mengeras; untuk kuas cat minyak, bersihkan memakai pelarut khusus (terpentin/thinner).'
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Unsur Rupa, Keseimbangan Simetris & Karya 2D vs 3D',
          subtitle: 'Garis, Bidang, Warna Sekunder, Tekstur Semu, Rumah Adat, dan Seni 2 Dimensi vs 3 Dimensi',
          questionRange: 'Soal 18 – 30',
          summary:
            'Unsur garis (kontur) dan bidang (poligon dari min. 3 garis lurus yang bertemu maupun lingkaran dari 1 garis lengkung tertutup). Teori warna (kuning + biru = hijau). Tekstur semu (tampak kasar di mata namun rata diraba). Keseimbangan simetris pada rumah adat panggung. Komparasi karya 2D vs 3D, pemanfaatan limbah daur ulang, serta keselamatan kerja.',
          keyPoints: [
            '5 Unsur Rupa: Garis (unsur dasar pembuat kontur batas luar), Bidang (area datar 2D tertutup dari pertemuan minimal 3 garis lurus pada bangun segitiga/persegi, maupun satu garis lengkung tertutup pada lingkaran), Bentuk, Warna, dan Tekstur.',
            'Pencampuran Warna Sekunder: Kuning (primer) + Biru (primer) = Hijau (sekunder). Merah + Kuning = Jingga. Merah + Biru = Ungu.',
            'Tekstur Semu: tampak sangat kasar oleh penglihatan mata pada gambar batang kayu, namun ketika diraba permukaannya rata dan halus.',
            'Keseimbangan Simetris (Balance): susunan gambar pada sisi kiri dan sisi kanan memiliki bentuk, ukuran, dan warna yang sama persis bagaikan cermin.',
            'Struktur Gambar Rumah Adat: digambar dari atas ke bawah secara berurutan: atap khas daerah -> dinding rumah -> lantai/tiang penyangga panggung.',
            'Karya Seni 2 Dimensi (2D): hanya memiliki ukuran panjang dan lebar serta hanya dinikmati dari SATU arah depan (lukisan, kaligrafi Arab, poster ajakan, kain batik tulis).',
            'Karya Seni 3 Dimensi (3D): memiliki panjang, lebar, dan tinggi (bervolume ruang) serta dapat dilihat dari berbagai sudut pandang (patung, gerabah, kerajinan anyaman).',
            'Diorama: karya 3 dimensi berupa miniatur pemandangan alam atau peristiwa sejarah yang disusun di dalam sebuah kotak kaca atau kardus.',
            'Seni Instalasi: karya 3 dimensi yang merakit berbagai benda/material menjadi satu kesatuan artistik dalam suatu ruangan pameran.',
            'Pemanfaatan Limbah Bekas (kardus, botol): mengurangi pencemaran sampah dan melatih kreativitas daur ulang ramah lingkungan.',
            'Keselamatan Kerja: menggunakan pisau cutter dan gunting tajam secara hati-hati dengan alas potong serta menyimpannya kembali di tempat aman.'
          ],
          illustratedTable: {
            caption: 'Tabel Komparasi Karya Seni 2 Dimensi (2D) vs 3 Dimensi (3D)',
            headers: ['Aspek Pembeda', 'Karya Seni 2 Dimensi (2D)', 'Karya Seni 3 Dimensi (3D)', 'Contoh Nyata Sesuai Soal'],
            rows: [
              { cols: ['Dimensi Ukuran', 'Hanya memiliki panjang dan lebar', 'Memiliki panjang, lebar, dan tinggi (volume)', '2D datar vs 3D ruang'], badge: 'DIMENSI' },
              { cols: ['Arah Pandang', 'Hanya dapat dinikmati dari arah depan', 'Dapat dinikmati dari segala arah (depan, samping, belakang)', 'Sudut pandang pengamat'], badge: 'PANDANG' },
              { cols: ['Media Dasar', 'Bidang datar (kertas gambar, kanvas lukis, kain)', 'Menempati ruang nyata 3 dimensi', 'Kertas vs patung/ruang'], badge: 'MEDIA' },
              { cols: ['Contoh Karya Rupa', 'Lukisan pemandangan, kaligrafi Arab, poster, kain batik', 'Patung, gerabah tanah liat, diorama kotak miniatur, instalasi ruang', 'Soal 25, 26, & 27'], badge: 'CONTOH KARYA', highlight: true },
              { cols: ['Pemanfaatan Limbah', 'Kolase kertas koran bekas di atas kertas karton', 'Membuat diorama dan miniatur dari kardus bekas', 'Daur ulang ramah lingkungan (Soal 28)'], badge: 'DAUR ULANG', badgeColor: '#16a34a' }
            ],
            note: 'Diorama (miniatur dalam kotak) dan Seni Instalasi (rakitan benda dalam ruang) adalah contoh karya 3 dimensi yang wajib dipahami anak kelas 4!'
          }
        }
      ],
      keyPoints: [
        {
          title: 'Sketsa Awal & Jenis Rancangan Busana',
          points: [
            'Sketsa (Yunani: schedios) = gambar rancangan awal/draf memakai kertas, pensil 2B/HB, dan penghapus.',
            'Alur berkarya: Persiapan Alat & Bahan -> Brainstorming Ide (dilarang menjiplak!) -> Sketsa Awal.',
            'Busana Formal (rapi, tegas, acara resmi), Kasual (santai, harian), Cosplay (karakter hewan/tumbuhan untuk karnaval).'
          ]
        },
        {
          title: 'Bahan Lunak/Keras & Media Pewarna',
          points: [
            'Bahan Lunak (mudah dibentuk tangan + alat butsir): tanah liat, plastisin, sabun, getah nyatu. Bahan Keras (pakai cutter/pahat): alam (kayu, batu, logam) dan buatan (kardus tebal).',
            'Pewarna Kering (tanpa pelarut): pensil warna (goresan tipis/arsiran), krayon. Pewarna Basah (butuh pelarut + kuas): cat air (transparan), cat akrilik (pekat/opaque, cepat kering), cat minyak.',
            'Mixed media teknik resist: krayon menolak sapuan cat air. Segera cuci kuas cat air/akrilik dengan air bersih setelah melukis.'
          ]
        },
        {
          title: 'Unsur Rupa, Rumah Adat & Karya 2D vs 3D',
          points: [
            '5 Unsur Rupa: Garis (nyata & semu), Bidang (area datar tertutup 2D: poligon maupun lingkaran), Bentuk, Warna (kuning + biru = hijau), Tekstur (tekstur semu = tampak kasar di gambar tapi halus saat diraba).',
            'Keseimbangan Simetris: sisi kiri dan kanan sama persis.',
            'Karya 2D (panjang & lebar, dilihat dari depan): lukisan, kaligrafi, poster, batik. Karya 3D (bervolume, segala arah): patung, gerabah, diorama, seni instalasi.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Pencampuran Warna Sekunder',
          content: 'Merah + Kuning = Jingga (Oranye) | Kuning + Biru = Hijau | Merah + Biru = Ungu.'
        },
        {
          label: 'Alat Khusus Pembentuk & Pemotong',
          content: 'Butsir = membentuk/menghaluskan tanah liat | Gunting = kertas/kain tipis | Pisau Cutter = kardus/karton tebal.'
        }
      ],
      mindsetTips: [
        'Bedakan sifat Cat Air (transparan, tembus pandang) dengan Cat Akrilik (pekat/opaque, menutup rata, cepat kering).',
        'Diorama (miniatur dalam kotak) dan Instalasi (rakitan benda dalam ruang) termasuk karya 3 dimensi.'
      ],
      officialSources: [
        {
          title: 'Buku Panduan Guru Seni Rupa Kelas IV SD (Samuel Indratma & Faisal Kamandobat, 2021)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Modul Pendamping Praktik Seni Rupa Fase B Kurikulum Merdeka',
          publisher: 'Portal Kurikulum Merdeka Kemendikdasmen RI',
          url: 'https://kurikulum.kemdikbud.go.id/'
        },
        {
          title: 'Artikel & Koleksi Edukasi Seni Rupa 2D/3D Nusantara',
          publisher: 'Galeri Nasional Indonesia (Kementerian Kebudayaan RI)',
          url: 'https://galnas-id.com/'
        }
      ]
    }
  }
];

export function getSubjectById(id: SubjectId): SubjectConfig {
  const found = SUBJECTS.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown subject: ${id}`);
  }
  return found;
}

export function getSubjectQuestions(id: SubjectId): RawQuestion[] {
  return QUESTIONS_BANK[id] || [];
}
