import { QUESTIONS_BANK, RawQuestion } from './questionsBank';
import { SubjectConfig, SubjectId } from '../types/exam';

export const SUBJECTS: SubjectConfig[] = [
  // =========================================================================
  // 1. BAHASA INDONESIA
  // =========================================================================
  {
    id: 'bindo',
    name: 'Bahasa Indonesia',
    shortName: 'B. Indonesia',
    speechLang: 'id-ID',
    blockColor: '#dc2626',
    blockBorder: '#991b1b',
    description:
      'Bab 1–4 Lihat Sekitar: "Tak Muat Lagi", "Kepala Suku Len", "Ada Vampir di Rumah Ini", "Awas!", "Dikenal karena Menari", & "Tepuk Bulu".',
    studyGuide: {
      summary:
        'Materi Bahasa Indonesia Kelas 4 Semester Ganjil Kurikulum Merdeka (Buku Siswa resmi Kemendikdasmen "Bahasa Indonesia: Lihat Sekitar" karya Eva Yulia Nukman & Cicilia Erni Setyowati serta Modul KKG Sidoarjo) terintegrasi penuh dengan 30 soal latihan dan bacaan asli: "Tak Muat Lagi", "Suka dan Tidak Suka", "Kepala Suku Len", "Ada Vampir di Rumah Ini", "Awas!", "Jauh dan Dekat", "Dikenal karena Menari", "Kuat untuk Melindungi", serta "Tepuk Bulu".',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Sudah Besar ("Tak Muat Lagi" & "Suka dan Tidak Suka")',
          subtitle: 'Tokoh Cerita, Fobia & KBBI, Sinonim–Antonim, serta Kalimat Transitif–Intransitif & Pasif',
          questionRange: 'Soal 1 – 7',
          summary:
            'Memahami sikap bijak Lala mengikhlaskan baju biru polkadot untuk Kiki karena tumbuh besar, arti fobia & kata baku KBBI, sinonim–antonim, serta membedakan kalimat transitif (berobjek, dapat dipasifkan) dan intransitif (tanpa objek).',
          keyPoints: [
            'Bacaan "Tak Muat Lagi" & "Suka dan Tidak Suka" (Soal 1–2, 5–6): Baju polkadot Lala sesak di ketiak lalu diberikan ke Kiki. Fobia = ketakutan berlebihan terhadap benda/keadaan tertentu. Arti kata baku ("konsentrasi" = pemusatan perhatian) dicari di KBBI; sinonim = persamaan makna (gemar–suka), antonim = lawan makna (pemberani–penakut).',
            'Kalimat Transitif & Pasif (Soal 3, 7): Memerlukan Objek (O) dan dapat diubah menjadi pasif berawalan di- ("Ibu menjahit baju" -> "Kamar tidur dirapikan oleh Lala").',
            'Kalimat Intransitif (Soal 4): Bermakna utuh tanpa Objek (pola S–P / S–P–K), contoh: "Bunga melati bermekaran indah di taman sekolah."'
          ],
          illustratedTable: {
            caption: 'Tabel Perbandingan Kalimat Transitif, Pasif, dan Intransitif',
            headers: ['Jenis Kalimat', 'Pola & Ciri Utama', 'Contoh Sesuai Bacaan', 'Soal'],
            rows: [
              {
                cols: ['Aktif Transitif', 'S + P (me-) + Objek', 'Ibu menjahit baju biru polkadot', 'Soal 3'],
                badge: 'BEROBJEK',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Kalimat Pasif', 'O + P (di-) + oleh + S', 'Kamar tidur dirapikan oleh Lala', 'Soal 7'],
                badge: 'UBAHAN PASIF',
                badgeColor: '#059669'
              },
              {
                cols: ['Kalimat Intransitif', 'S + P (+ K) tanpa Objek', 'Bunga melati bermekaran di taman', 'Soal 4'],
                badge: 'TANPA OBJEK',
                badgeColor: '#2563eb'
              }
            ],
            note: 'Uji cepat: jika sebuah kalimat dapat diubah memakai awalan di- secara logis, kalimat tersebut pasti transitif.'
          },
          mindsetTip: 'Cermati kata kerja berawalan me-: apakah setelahnya ada benda yang dikenai tindakan (Objek)? Jika ada, itu transitif!'
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Di Bawah Atap ("Kepala Suku Len" & "Ada Vampir di Rumah Ini")',
          subtitle: 'Homonim, Peluluhan Awalan me- (K-T-S-P), Awalan ber-, & Kalimat Majemuk Setara',
          questionRange: 'Soal 8 – 15',
          summary:
            'Memahami kata homonim melalui kisah Tigor & kucingnya Molen ("sukulen" disangka Suku Len), pesan hemat listrik ("cabut steker dari stopkontak"), hukum peluluhan K-T-S-P awalan me-, variasi awalan ber-, serta konjungsi majemuk setara.',
          keyPoints: [
            'Homonim & Cerita "Kepala Suku Len" (Soal 8–10): Homonim = ejaan dan lafal sama persis tetapi beda arti sesuai konteks (bisa = mampu / racun; rapat = musyawarah / berdekatan). Tigor menyangka tanaman "sukulen" Kak Tiur nama suku.',
            'Hemat Listrik "Ada Vampir di Rumah Ini" (Soal 11): "Vampir listrik" ialah alat elektronik yang stekernya tetap menancap saat mati; solusinya cabut steker setelah dipakai.',
            'Hukum Peluluhan me- & Awalan ber- (Soal 12–15): Awalan me- meluluhkan konsonan tunggal K-T-S-P (kunci -> mengunci, tulis -> menulis, sapu -> menyapu, potong -> memotong), KECUALI gugus konsonan (traktir -> mentraktir, proses -> memproses). Awalan ber- + ajar = belajar; ber- + kerja = bekerja.'
          ],
          illustratedTable: {
            caption: 'Tabel Kaidah Peluluhan me- (K-T-S-P), Awalan ber-, & Homonim',
            headers: ['Kaidah Kebahasaan', 'Aturan Baku EYD', 'Contoh Tepat', 'Soal'],
            rows: [
              {
                cols: ['Luluh K-T-S-P', 'Konsonan tunggal K/T/S/P luluh', 'me- + sapu = menyapu · kunci = mengunci', 'Soal 12–13'],
                badge: 'LULUH',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Gugus Konsonan', 'Dua konsonan (tr-, pr-, kr-) tidak luluh', 'me- + traktir = mentraktir · memproses', 'Soal 14'],
                badge: 'TIDAK LULUH',
                badgeColor: '#d97706'
              },
              {
                cols: ['Alomorf ber-', 'Variasi khusus belajar & bekerja', 'ber- + ajar = belajar · ber- + kerja = bekerja', 'Soal 15'],
                badge: 'KHUSUS',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Kata Homonim', 'Sama ejaan & lafal, beda arti', 'bisa (mampu / racun) · rapat (diskusi / dekat)', 'Soal 8–9'],
                badge: 'KONTEKS',
                badgeColor: '#059669'
              }
            ]
          },
          rulesOrFormulas: [
            {
              label: 'Konjungsi Majemuk Setara (Soal 16)',
              content: 'dan / serta = setara gabung | sedangkan / tetapi = pertentangan | atau = pilihan.'
            }
          ]
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Lihat Sekitar ("Awas!" & "Jauh dan Dekat")',
          subtitle: 'Paragraf Argumentasi & Deskripsi, Kata Depan di vs Imbuhan di-, Tanda Petik, Rambu, & Denah',
          questionRange: 'Soal 16 – 22',
          summary:
            'Membedakan paragraf argumentasi (pendapat beralasan logis) dan deskripsi (lukisan pancaindra "Jauh dan Dekat"), penulisan "di" tempat vs "di-" pasif, tanda petik langsung EYD V, fungsi warna rambu lalu lintas ("Awas!"), dan membaca rute denah.',
          keyPoints: [
            'Argumentasi vs Deskripsi (Soal 17–18): Argumentasi memaparkan pendapat + alasan logis ("wajib memakai helm agar kepala terlindungi"); Deskripsi menggambarkan suasana nyata seakan pembaca melihat/mendengar ("Jauh dan Dekat").',
            'Ejaan di & Tanda Petik EYD V (Soal 19–20): "di" tempat dipisah ("di dapur"), imbuhan pasif "di-" serangkai ("digoreng"). Kalimat langsung: koma sebelum petik, huruf awal petikan kapital, titik di dalam petik penutup.',
            'Rambu Lalu Lintas & Denah (Soal 21–22): Rambu kuning = peringatan hati-hati (zebra cross); merah = larangan; biru = perintah; hijau = petunjuk arah. Utara berada di atas denah.'
          ],
          illustratedTable: {
            caption: 'Tabel Warna Rambu Lalu Lintas & Ejaan EYD V',
            headers: ['Topik Bab 3', 'Makna / Kaidah Baku', 'Contoh Tepat', 'Soal'],
            rows: [
              {
                cols: ['Kata Depan vs Imbuhan', 'Tempat ditulis terpisah; pasif dirangkai', 'di dapur (tempat) · digoreng (kata kerja pasif)', 'Soal 19'],
                badge: 'EYD V',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['Tanda Petik Langsung', 'Koma sebelum petik, kapital di awal petikan', 'Kak Lita berpesan, "Cabut kabel televisi!"', 'Soal 20'],
                badge: 'PETIK',
                badgeColor: '#059669'
              },
              {
                cols: ['Rambu Kuning / Merah', 'Kuning = peringatan; Merah = larangan', 'Rambu kuning zebra cross = awas penyeberang', 'Soal 21'],
                badge: 'RAMBU',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4: Meliuk dan Menerjang ("Dikenal karena Menari" & "Tepuk Bulu")',
          subtitle: 'Ide Pokok Paragraf, Surat Pribadi, ADiKSiMBa (Wawancara), Majas Personifikasi, & Poster',
          questionRange: 'Soal 23 – 30',
          summary:
            'Menentukan ide pokok bacaan budaya "Dikenal karena Menari" (Tari Seblang Olehsari), unsur surat pribadi, menyusun pertanyaan wawancara ADiKSiMBa pada teks "Kuat untuk Melindungi", memahami majas personifikasi ("Tepuk Bulu"), serta langkah membuat poster hemat energi.',
          keyPoints: [
            'Ide Pokok & Surat Pribadi (Soal 23–24): Ide pokok adalah gagasan inti paragraf (Desa Olehsari terkenal menjaga tradisi Tari Seblang). Surat pribadi diawali tempat & tanggal surat serta salam pembuka hangat.',
            'ADiKSiMBa untuk Wawancara (Soal 25–26): Apa, Di mana, Kapan, Siapa, Mengapa (sebab), Bagaimana (cara/proses). Gunakan kata tanya tepat sebelum mewawancarai narasumber.',
            'Majas Personifikasi & Literasi Poster (Soal 27–30): Personifikasi mengumpamakan benda mati hidup seperti manusia ("kok berbulu putih menari lincah", "kipas menatap tajam"). Poster memakai kalimat persuasif singkat, padat, jelas.'
          ],
          mindsetTip: 'Pada soal majas personifikasi, carilah benda mati (angin, kok, ombak, pena) yang melakukan kata kerja khas manusia (menari, berbisik, bernyanyi).'
        }
      ],
      keyPoints: [
        {
          title: 'Rangkuman Inti Bacaan & Tata Bahasa',
          points: [
            'Transitif berobjek dan bisa dipasifkan (di-); Intransitif utuh tanpa objek.',
            'Awalan me- meluluhkan konsonan tunggal K-T-S-P, tidak meluluhkan gugus konsonan (tr-, pr-).',
            'Di tempat dipisah (di sekolah), di- kata kerja pasif dirangkai (dibaca).'
          ]
        },
        {
          title: 'Literasi Teks, Rambu, & Majas',
          points: [
            'Rambu kuning = peringatan; biru = perintah; merah = larangan; hijau = petunjuk.',
            'ADiKSiMBa: Mengapa menanya alasan, Bagaimana menanya proses/cara.',
            'Majas personifikasi menghidupkan benda mati seakan bertindak seperti manusia.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Peluluhan K-T-S-P & EYD V',
          content: 'me- + K/T/S/P tunggal = luluh (menyapu, menulis). Di tempat = dipisah ("di rumah"); di- pasif = serangkai ("ditulis").'
        },
        {
          label: 'Rumus Majas Personifikasi & ADiKSiMBa',
          content: 'Benda mati + aktivitas manusia = personifikasi | ADiKSiMBa = Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana.'
        }
      ],
      mindsetTips: [
        'Baca teks kutipan soal hingga kalimat terakhir sebelum memilih ide pokok atau kesimpulan tokoh.',
        'Periksa tanda baca petik langsung: tanda koma sebelum petik buka dan huruf kapital di dalam petik.'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Bahasa Indonesia: Lihat Sekitar Kelas IV SD (Eva Yulia Nukman & Cicilia Erni S., Kemendikbudristek)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Pedoman Umum Ejaan Bahasa Indonesia yang Disempurnakan Edisi V (EYD V) & KBBI VI Daring',
          publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen',
          url: 'https://ejaan.kemendikdasmen.go.id/'
        },
        {
          title: 'Artikel Edukasi Kalimat Transitif–Intransitif & Majas Personifikasi',
          publisher: 'Gramedia Literasi & Ruangguru Edu',
          url: 'https://www.gramedia.com/literasi/kalimat-transitif-dan-intransitif/'
        }
      ]
    }
  },

  // =========================================================================
  // 2. BAHASA INGGRIS
  // =========================================================================
  {
    id: 'bing',
    name: 'Bahasa Inggris',
    shortName: 'B. Inggris',
    speechLang: 'en-US',
    blockColor: '#2563eb',
    blockBorder: '#1e40af',
    description:
      'My Next Words Units 1–7: Present Continuous, Numbers 50–100, Rooms & Prepositions, Kitchen/Bathroom Objects, Can/Can’t, Telling Time, & Shapes.',
    studyGuide: {
      summary:
        'Materi Bahasa Inggris Kelas 4 Kurikulum Merdeka (Buku resmi Kemendikdasmen "My Next Words Grade 4" oleh EYLC Team) mencakup Present Continuous (is/am/are + V-ing), Numbers 50–100, Morning Routine (Simple Present), Rooms & Prepositions, Kitchen–Bathroom Objects & Can/Can’t, Telling Time (o’clock/quarter/half/a.m.-p.m.), serta Taste, Texture, & Shapes.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1 (Unit 1–2): Activities Now & Numbers 50–100 + Daily Morning',
          subtitle: 'Present Continuous Tense, Counting & Penjumlahan 50–100, serta Rutinitas Pagi',
          questionRange: 'Soal 1 – 8',
          summary:
            'Menjelaskan kegiatan yang sedang berlangsung sekarang memakai to be + V-ing, membaca/menghitung angka puluhan hingga seratus (50–100), serta menyusun kalimat Simple Present kebiasaan pagi ("make the bed", "has breakfast").',
          keyPoints: [
            'Present Continuous (Soal 1–2): Menyatakan aktivitas yang sedang terjadi sekarang: I + am + V-ing; He/She/Joshua + is + V-ing; You/We/They + are + V-ing ("They are playing football").',
            'Numbers 50–100 (Soal 3–5): 67 = sixty-seven, 78 = seventy-eight, 82 = eighty-two, 100 = one hundred. Menanyakan jumlah benda jamak gunakan "How many ... are there?".',
            'Morning Routine & Simple Present (Soal 6–8): make the bed (merapikan kasur), brush the teeth, put on uniform, have breakfast (pagi), have dinner (malam). Subjek tunggal He/She/Joshua memakai verb + -s/-es ("has breakfast", "studies").'
          ],
          illustratedTable: {
            caption: 'Tabel Rumus To Be Present Continuous & Angka Puluhan Inggris',
            headers: ['Topik Unit 1–2', 'Pola / Penulisan Baku', 'Contoh Kalimat Sesuai Soal', 'Soal'],
            rows: [
              {
                cols: ['To Be + V-ing', 'I am · He/She/It is · They/We are', 'Made is reading · They are playing football', 'Soal 1–2'],
                badge: 'NOW',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['Numbers 50–100', 'Puluhan + tanda hubung (-) + satuan', '67 + 15 = 82 (eighty-two) · 78 (seventy-eight)', 'Soal 3–4'],
                badge: 'NUMBERS',
                badgeColor: '#059669'
              },
              {
                cols: ['Simple Present', 'I/You/They + V1 | He/She + V-s/es', 'Joshua has breakfast at six o’clock', 'Soal 6–8'],
                badge: 'HABIT',
                badgeColor: '#d97706'
              }
            ]
          },
          mindsetTip: 'Perhatikan subjek sebelum memilih kata kerja: satu orang (Cici/Joshua) memakai "is" atau verb + s ("cooks/has"), sedangkan banyak orang memakai "are"!'
        },
        {
          chapterNumber: 2,
          title: 'Bab 2 (Unit 3–5): Rooms, Prepositions, & Household Activities',
          subtitle: 'Ruangan di Rumah, Kata Depan Posisi Benda, Clean vs Tidy, & Does/Doesn’t',
          questionRange: 'Soal 9 – 16',
          summary:
            'Mengenali fungsi ruangan rumah (living room, dining room, kitchen, bedroom, garage), memahami preposisi letak (in, on, under, beside, between, behind, in front of), serta bentuk positif & negatif Simple Present (cooks / doesn’t watch).',
          keyPoints: [
            'Rooms in the House (Soal 9, 11, 16): Living room = ruang tamu; Dining room = ruang makan; Kitchen = dapur; Bedroom = kamar tidur; Garage = garasi. Clean & tidy = bersih & rapi (lawan messy/dirty).',
            'Prepositions of Place (Soal 10, 13): in (di dalam), on (menempel di atas), under (di bawah), beside (di samping), between (di antara dua benda), behind (di belakang), in front of (di depan).',
            'Simple Present Habit & Negative (Soal 12, 14–15): Kalimat negatif untuk He/She/Made menggunakan "does not (doesn’t) + V1 tanpa -s" ("No, he doesn’t watch TV there").'
          ],
          illustratedTable: {
            caption: 'Tabel Preposisi Posisi & Fungsi Ruangan Rumah',
            headers: ['Preposisi / Ruang', 'Arti Bahasa Indonesia', 'Contoh Penggunaan', 'Soal'],
            rows: [
              {
                cols: ['beside / between', 'di samping / di antara dua objek', 'Dining room is between living room and kitchen', 'Soal 10'],
                badge: 'POSISI',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['on / under / in', 'di atas menempel / di bawah / di dalam', 'Pencil is on the desk, bag is under the bed', 'Soal 13'],
                badge: 'LETAK',
                badgeColor: '#059669'
              },
              {
                cols: ['doesn’t + V1', 'Kalimat negatif rutin subjek tunggal', 'Made doesn’t watch television in the bathroom', 'Soal 14'],
                badge: 'GRAMMAR',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3 (Unit 6–7 + Time): Things in Rooms, Can/Can’t, & Telling Time',
          subtitle: 'Benda Dapur & Kamar Mandi, Kemampuan can/can’t, serta Jam Inggris & a.m./p.m.',
          questionRange: 'Soal 17 – 23',
          summary:
            'Memilah benda dapur (stove, frying pan, spatula) dan kamar mandi (dipper, soap, towel, toothbrush), memakai modal can/can’t + V1, serta membaca jam tepat (o’clock), kurang (to), seperempat (quarter), dan a.m./p.m.',
          keyPoints: [
            'Kitchen vs Bathroom Objects (Soal 17, 23): Dapur = stove (kompor), frying pan (wajan), plate, spoon. Kamar mandi = dipper (gayung), soap (sabun), towel (handuk), toothbrush.',
            'Can / Can’t + Verb 1 (Soal 18): Modal "can" (bisa) dan "can’t" (tidak bisa) selalu diikuti kata kerja dasar V1 ("Made can make a fried egg in the kitchen").',
            'Telling Time & a.m./p.m. (Soal 19–22): :00 = o’clock (06.00 = six o’clock); menit 01–30 pakai "past"; menit 31–59 pakai "to" menuju jam berikutnya (07.50 = ten to eight; 08.45 = a quarter to nine). a.m. = 00.00–11.59; p.m. = 12.00–23.59 (lunch saat siang hari).'
          ],
          rulesOrFormulas: [
            {
              label: 'Rumus Jam "Past" & "To" (Soal 20–21)',
              content: 'Menit <= 30 -> [menit] past [jam] (06.30 = half past six) | Menit > 30 -> [60 - menit] to [jam + 1] (07.50 = ten to eight, 08.45 = a quarter to nine).'
            }
          ]
        },
        {
          chapterNumber: 4,
          title: 'Bab 4 (Pengayaan): Taste, Texture, Toys, & 2D/3D Shapes',
          subtitle: 'Rasa Makanan, Tekstur Benda, Kalimat Sopan Meminjam, & Bangun Datar/Ruang',
          questionRange: 'Soal 24 – 30',
          summary:
            'Mendeskripsikan rasa makanan (sweet, sour, salty, bitter) dan tekstur (soft, fluffy, rough), menanggapi izin pinjam mainan (kite) dengan sopan, serta membedakan bangun datar 2D dan ruang 3D dalam bahasa Inggris.',
          keyPoints: [
            'Taste & Texture (Soal 24–25): Lemon/lime/tamarind = sour (asam); sugar/honey = sweet; salt = salty; coffee = bitter. Fresh bread = soft & fluffy (empuk lembut).',
            'Polite Borrowing (Soal 26): Merespons permintaan "May I borrow your kite?" secara sopan menggunakan "Sure, here you are."',
            '2D & 3D Geometric Shapes (Soal 27–30): 2D = circle (lingkaran), rectangle (persegi panjang, pintu/papan tulis), square, triangle. 3D = sphere (bola/kelereng), cylinder (tabung/drum), cube, cone.'
          ],
          illustratedTable: {
            caption: 'Tabel Rasa Makanan & Kosakata Bangun Datar/Ruang',
            headers: ['Kategori', 'Kosakata Bahasa Inggris', 'Contoh Benda Sesuai Soal', 'Soal'],
            rows: [
              {
                cols: ['Taste (Rasa)', 'sour (asam) · sweet · salty · bitter', 'Yellow lemon & tamarind taste sour', 'Soal 24'],
                badge: 'TASTE',
                badgeColor: '#d97706'
              },
              {
                cols: ['2D Shapes', 'circle · rectangle · triangle · square', 'Wheel = circle · Classroom door = rectangle', 'Soal 27–28'],
                badge: '2D',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['3D Shapes', 'sphere · cylinder · cube · cone', 'Toy drum/tin = cylinder · Football = sphere', 'Soal 29'],
                badge: '3D',
                badgeColor: '#059669'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Tenses & Grammar Inti Kelas 4',
          points: [
            'Present Continuous = Subject + am/is/are + V-ing (kejadian sedang berlangsung).',
            'Simple Present negatif tunggal memakai "doesn’t + V1" tanpa imbuhan -s.',
            'Can / Can’t selalu langsung diikuti kata kerja dasar V1.'
          ]
        },
        {
          title: 'Kosakata Angka, Jam, Rumah, & Bentuk',
          points: [
            'Jam lebih 45 menit = "a quarter to [jam berikutnya]"; lebih 50 menit = "ten to [jam berikutnya]".',
            'Bedroom, living room, dining room, kitchen, bathroom, garage beserta benda-bendanya.',
            'Rectangle (persegi panjang), circle (lingkaran), cylinder (tabung), sphere (bola).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Pola Jam Inggris',
          content: ':00 = o’clock | :15 = a quarter past | :30 = half past | :45 = a quarter to [jam+1].'
        },
        {
          label: 'To Be & Simple Present',
          content: 'I -> am | He/She/It -> is / V-s / doesn’t V1 | You/We/They -> are / V1 / don’t V1.'
        }
      ],
      mindsetTips: [
        'Pada soal angka atau jam, ubah dulu penjumlahan atau menitnya ke angka sebelum memilih kata bahasa Inggrisnya.',
        'Hafalkan preposisi penting: beside (samping), between (di antara dua), behind (belakang), under (bawah).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa My Next Words Grade 4 for Elementary School (EYLC Team, Kemendikbudristek)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Materi Present Continuous Tense & Tata Bahasa Inggris Dasar',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/present-continuous-tense'
        },
        {
          title: 'Artikel Penjelasan & Contoh Kalimat Present Continuous Tense',
          publisher: 'Gramedia Literasi',
          url: 'https://www.gramedia.com/literasi/present-continuous-tense/'
        }
      ]
    }
  },

  // =========================================================================
  // 3. BAHASA JAWA (TANTRI BASA)
  // =========================================================================
  {
    id: 'bjawa',
    name: 'Bahasa Jawa (Tantri Basa)',
    shortName: 'B. Jawa',
    speechLang: 'id-ID',
    blockColor: '#d97706',
    blockBorder: '#92400e',
    description:
      'Tantri Basa Kelas 4 Wulangan 1–4: Geguritan "Sapu Sada", Gemi Energi & Pacelathon, Unggah-ungguh, Crita "Guwa Ngerong" & Pandhawa, serta Aksara Jawa.',
    studyGuide: {
      summary:
        'Materi Bahasa Jawa Kelas 4 Semester Ganjil Kurikulum Merdeka Muatan Lokal Jawa Timur (Buku Paket resmi "Tantri Basa Kelas IV SD/MI" terbitan Dinas Pendidikan Provinsi Jawa Timur serta Modul MGMP/KKG Sidoarjo) selaras 100% dengan 30 soal: Geguritan "Sapu Sada", teknik 4W & parafrase, Tembung Saroja & Entar, Gemi Energi & Pacelathon Krama Alus, Ukara Tanduk–Tanggap, Crita "Guwa Ngerong" & Pandhawa Lima, Tembang Dolanan, serta "Loper Koran" & 20 Aksara Jawa + Sandhangan.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Wulangan 1: Guyub Rukun ("Sapu Sada", Geguritan 4W, & Tembung Saroja)',
          subtitle: 'Pengertian Geguritan, Panggurit, Pada/Bait, Teknik 4W, Parafrase, & Tembung Saroja',
          questionRange: 'Soal 1 – 8',
          summary:
            'Memahami amanat geguritan asli "Sapu Sada" (nyawiji dadi kuwat), istilah panggurit lan pada, teknik maca geguritan 4W (Wicara, Wirama, Wirasa, Wiraga), parafrase (nggancarake), budaya gugur gunung, lan tembung saroja.',
          keyPoints: [
            'Geguritan & "Sapu Sada" (Soal 1–3, 5): Puisi Jawa gagrag anyar tanpa aturan guru gatra/wilangan/lagu sing ketat. Pengarange diarani panggurit; sa-klompok larik diarani pada (bait). Ngowahi geguritan dadi gancaran/prosa diarani parafrase utawa nggancarake.',
            'Teknik Maca Geguritan 4W (Soal 4): Wicara (cetha pangucapane saben tembung), Wirama (cendhek-dhuwure swara lan irama), Wirasa (penghayatan rasa), Wiraga (solah bawa lan ekspresi awak).',
            'Guyub Rukun & Tembung Saroja (Soal 6–8): Gugur gunung = kerja bakti bebarengan. Tembung saroja = rong tembung padha tegese digabung kanggo mbangetake (guyub rukun, ayem tentrem, saiyeg saeka praya = rukun nyawiji).'
          ],
          illustratedTable: {
            caption: 'Tabel Teknik 4W Maca Geguritan & Tembung Saroja Tantri Basa',
            headers: ['Unsur Wulangan 1', 'Tegese Ing Bahasa Jawa', 'Tuladha Penerapan', 'Soal'],
            rows: [
              {
                cols: ['Wicara & Wirama', 'Kejelasan lafal & alun irama swara', 'Ngucapake aksara vokal/konsonan kanthi cetha', 'Soal 4'],
                badge: '4W MACA',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Wirasa & Wiraga', 'Penghayatan isi & obahing awak', 'Polatan sedhih/semangat trep karo isi geguritan', 'Soal 4'],
                badge: 'EKSPRESI',
                badgeColor: '#dc2626'
              },
              {
                cols: ['Tembung Saroja', 'Rong tembung padha tegese digabung', 'guyub rukun · ayem tentrem · saiyeg saeka praya', 'Soal 7–8'],
                badge: 'SAROJA',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Wulangan 2: Gemi Nggunakake Energi, Pacelathon, & Unggah-ungguh Basa',
          subtitle: 'Ngirit Energi, Aturan Teks Pacelathon, Ragam Ngoko–Krama Alus, & Ukara Tanduk–Tanggap',
          questionRange: 'Soal 9 – 16',
          summary:
            'Nglatih sikap gemi (irit listrik & banyu), nulis teks pacelathon nganggo titik loro lan tandha petik, milih unggah-ungguh basa (Ngoko Lugu, Krama Alus/Inggil), sarta ngowahi ukara tanduk (aktif) dadi ukara tanggap (pasif).',
          keyPoints: [
            'Gemi Energi & Pacelathon (Soal 9–10): Gemi = irit lan ngati-ati (mateni lampu/TV, nutup kran). Pacelathon = dialog wong loro utawa luwih nganggo jeneng paraga, titik loro (:), lan tandha petik ("...").',
            'Unggah-ungguh Basa Jawa (Soal 11–15): Ngoko Lugu kanggo kanca akrab sakpantaran; Krama Alus/Inggil kanggo matur marang wong tuwa, simbah, utawa guru (tindak = lunga, sare = turu, dhahar = mangan, nyuwun pirsa = takon).',
            'Ukara Tanduk & Tanggap (Soal 16): Ukara tanduk nganggo ater-ater anuswara (Budi nulis surat) -> Ukara tanggap nganggo seselan/ater-ater di- ("Surat ditulis dening Budi").'
          ],
          illustratedTable: {
            caption: 'Tabel Kosakata Ngoko – Krama Madya – Krama Inggil',
            headers: ['Ngoko (Kanca Akrab)', 'Krama Inggil (Wong Tuwa/Guru)', 'Teges Bahasa Indonesia', 'Soal'],
            rows: [
              {
                cols: ['turu · mangan · lunga', 'sare · dhahar · tindak', 'tidur · makan · pergi', 'Soal 13–14'],
                badge: 'KRAMA INGGIL',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['takon · njaluk · weruh', 'nyuwun pirsa · nyuwun · mirsa', 'bertanya · meminta · melihat', 'Soal 11, 15'],
                badge: 'MATUR ALUS',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Ukara Tanduk -> Tanggap', 'nulis -> ditulis dening...', 'Budi nulis surat -> Surat ditulis Budi', 'Soal 16'],
                badge: 'TANGGAP',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Wulangan 3: Peduli Lingkungan ("Guwa Ngerong", Unsur Intrinsik, & Budaya)',
          subtitle: 'Crita Rakyat Jawa Timur, Latar Crita, Jenis Tembung, Pandhawa Lima, & Tembang Dolanan',
          questionRange: 'Soal 17 – 23',
          summary:
            'Nyinaoni pesen pelestarian alam saka crita rakyat "Asal-Usul Guwa Ngerong" (Tuban), unsur intrinsik crita (tema, paraga, watak, latar, alur, amanat), mbedakake tembung kriya & kahanan, tokoh Pandhawa Lima, panel surya, lan tembang dolanan.',
          keyPoints: [
            'Crita "Guwa Ngerong" & Unsur Intrinsik (Soal 17–19): Amanat Guwa Ngerong = njaga lestarine sumber banyu lan lingkungan. Latar = papan, wektu, lan kahanan kedadeyan. Tembung kriya = kata kerja (nyirami); tembung kahanan = kata sifat (resik, endah).',
            'Budaya Pandhawa & Tembang Dolanan (Soal 20, 23): Putra Pandhu Dewanata (Pandhawa Lima) urut tuwa-enom: Yudhistira (Puntadewa), Bima (Werkudara), Arjuna (Janaka), Nakula, lan Sadewa. "Gundhul-Gundhul Pacul" ngajari pemimpin supaya amanah lan ora sombong.',
            'Energi Surya & Nglestarekake Kali (Soal 21–22): Panel surya ngowahi cahya/panas srengenge dadi listrik; warga Sidoarjo njaga resike Kali Pucang supaya bebas banjir.'
          ]
        },
        {
          chapterNumber: 4,
          title: 'Wulangan 4: Sregep Makarya ("Loper Koran") & Aksara Jawa',
          subtitle: 'Tuladha "Loper Koran", 20 Aksara Jawa Nglegena, Sandhangan Swara (Pepet vs Taling), & Panyigeg Wanda',
          questionRange: 'Soal 24 – 30',
          summary:
            'Njupuk tuladha becik saka crita "Loper Koran" (sregep, jujur, gemati wong tuwa), ngurutake 20 Aksara Jawa Nglegena, sarta maca/nulis sandhangan swara (wulu, suku, taling, pepet, taling tarung) lan sandhangan panyigeg wanda (wignyan, layar, cecak, pangkon).',
          keyPoints: [
            'Crita "Loper Koran" (Soal 24): Bocah sekolah kudu sregep nyambut gawe, jujur, disiplin wektu, lan tansah ngabekti/gemati marang wong tuwa.',
            '20 Aksara Jawa Nglegena (Soal 25): Ha-Na-Ca-Ra-Ka | Da-Ta-Sa-Wa-La | Pa-Dha-Ja-Ya-Nya | Ma-Ga-Ba-Tha-Nga.',
            'Sandhangan Swara & Panyigeg Wanda (Soal 26–30): Wulu = /i/ (dhuwur); Suku = /u/ (ngisor kaya pancing); Taling = /é/ kaya "sate"; Pepet = /ê/ kaya "sega/kelas"; Taling Tarung = /o/. Panyigeg wanda: Layar = -r (dhuwur); Wignyan = -h (sisih tengen); Cecak = -ng (dhuwur); Pangkon mung ing pungkasan ukara.'
          ],
          illustratedTable: {
            caption: 'Tabel Sandhangan Swara & Sandhangan Panyigeg Wanda Aksara Jawa',
            headers: ['Jenis Sandhangan', 'Swara / Konsonan', 'Papan & Tuladha Tembung', 'Soal'],
            rows: [
              {
                cols: ['Wulu / Suku / Taling Tarung', '/i/ · /u/ · /o/', 'Wulu (dhuwur) · Suku (ngisor) · Taling tarung (apit)', 'Soal 26, 29'],
                badge: 'SWARA',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Taling vs Pepet', '/é/ (taling) vs /ê/ (pepet)', '"sate" nganggo taling · "sega/kelas" nganggo pepet', 'Soal 27'],
                badge: 'BEDAKNO',
                badgeColor: '#dc2626'
              },
              {
                cols: ['Layar / Wignyan / Cecak', 'Panyigeg mati -r / -h / -ng', 'Layar (-r) · Wignyan (-h) · Cecak (-ng) · Pangkon (pungkasan)', 'Soal 28, 30'],
                badge: 'PANYIGEG',
                badgeColor: '#059669'
              }
            ]
          },
          mindsetTip: 'Aja kliru mbedakake Taling (muni é kaya lele/sate) lan Pepet (muni ê kaya sega/pelem/kelas)!'
        }
      ],
      keyPoints: [
        {
          title: 'Sastra, Pacelathon, & Unggah-ungguh',
          points: [
            'Geguritan diwaca nganggo 4W (Wicara, Wirama, Wirasa, Wiraga); nggancarake = parafrase.',
            'Matur marang guru utawa wong tuwa nganggo basa Krama Alus (tindak, sare, dhahar, nyuwun pirsa).',
            'Pandhawa Lima urut: Yudhistira, Bima, Arjuna, Nakula, Sadewa.'
          ]
        },
        {
          title: 'Aksara Jawa & Sandhangan Pokok',
          points: [
            'Urutan 20 aksara: Ha-Na-Ca-Ra-Ka, Da-Ta-Sa-Wa-La, Pa-Dha-Ja-Ya-Nya, Ma-Ga-Ba-Tha-Nga.',
            'Layar mateni -r, Wignyan mateni -h, Cecak mateni -ng (pangkon ora oleh ing tengah ukara).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Sandhangan Swara & Panyigeg',
          content: 'i = Wulu | u = Suku | é = Taling | ê = Pepet | o = Taling Tarung | -r = Layar | -h = Wignyan | -ng = Cecak.'
        },
        {
          label: 'Urutan Pandhawa Lima',
          content: '1. Yudhistira · 2. Bima · 3. Arjuna · 4. Nakula · 5. Sadewa.'
        }
      ],
      mindsetTips: [
        'Yen nggoleki basa Krama Alus bocah marang wong tuwa, priksa tembung kriya: kula "nyuwun" (dudu "njaluk"), Ibu "tindak/dhahar".',
        'Waca cetha soal Aksara Jawa apa sing ditakoni: vokal (swara) utawa huruf mati (panyigeg wanda).'
      ],
      officialSources: [
        {
          title: 'Buku Paket Bahasa Jawa Tantri Basa Kelas IV SD/MI (Dinas Pendidikan Provinsi Jawa Timur)',
          publisher: 'Portal Pendidikan Kemendikdasmen (Rumah Pendidikan)',
          url: 'https://rumah.pendidikan.go.id/'
        },
        {
          title: 'Pengenalan 20 Aksara Jawa, Pasangan, & Sandhangan Lengkap',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/aksara-jawa'
        },
        {
          title: 'Materi Geguritan, Crita Rakyat, & Fabel Nusantara',
          publisher: 'Gramedia Literasi',
          url: 'https://www.gramedia.com/literasi/geguritan/'
        }
      ]
    }
  },

  // =========================================================================
  // 4. BTQ (BACA TULIS AL-QUR'AN)
  // =========================================================================
  {
    id: 'btq',
    name: "BTQ (Baca Tulis Al-Qur'an)",
    shortName: 'BTQ',
    speechLang: 'id-ID',
    blockColor: '#059669',
    blockBorder: '#065f46',
    description:
      'Menulis Huruf Hijaiah Bersambung (6 Huruf Pemisah), Harakat, Hukum Nun Sukun/Tanwin, Mim Sukun, Alif Lam, Hukum Mad, Lam Jalalah, & Hukum Ra.',
    studyGuide: {
      summary:
        'Materi BTQ Kelas 4 SD Semester Ganjil Kabupaten Sidoarjo (Kurikulum Muatan Lokal BTQ Jatim & Pedoman Tajwid Kemenag RI) membekali siswa keterampilan menulis serta merangkai huruf hijaiah bersambung dari kanan ke kiri hingga penguasaan kaidah Tajwid: Nun Sukun/Tanwin (termasuk Izhar Wajib), Mim Sukun, Alif Lam Qamariyah–Syamsiyah, Hukum Mad, Lam Jalalah, dan Hukum Ra.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Menulis & Merangkai Huruf Hijaiah Bersambung serta Harakat',
          subtitle: 'Arah Kanan-ke-Kiri, 6 Huruf Pemisah, Bentuk Awal–Tengah–Akhir, & Tanda Baca',
          questionRange: 'Soal 1 – 7',
          summary:
            'Menguasai aturan dasar menulis Arab dari kanan ke kiri, hafal 6 huruf pemisah yang tidak mau menyambung ke kiri, perubahan bentuk huruf di awal/tengah/akhir kata (seperti Kaf كـ / ـكـ / ـك), serta fungsi 6 harakat dasar termasuk sukun & tasydid.',
          keyPoints: [
            'Arah Penulisan & 6 Huruf Pemisah (Soal 1–2, 7): Tulisan Arab ditulis dari KANAN ke KIRI. Hampir semua huruf bisa menyambung ke kanan dan ke kiri, KECUALI 6 huruf pemisah (ا، د، ذ، ر، ز، و) yang hanya menerima sambungan dari kanan namun TIDAK dapat menyambung ke kiri (contoh: رَسُوْلٌ -> ر dan و memutus).',
            'Perubahan Bentuk Huruf & Merangkai Kata (Soal 3–4): Huruf bisa berubah bentuk sesuai letaknya (contoh Kaf: awal كـ, tengah ـكـ, akhir ـك; مَ - سْ - جِ - دٌ disambung rapi menjadi مَسْجِدٌ).',
            'Harakat & Tasydid (Soal 5–6): Fathah (ـَ = a), Kasrah (ـِ = i), Dhammah (ـُ = u), Sukun (ـْ = huruf mati), serta Tasydid/Syaddah (ـّ kepala huruf sin) untuk membaca huruf rangkap/ganda (إِنَّ رَبِّيْ).'
          ],
          illustratedTable: {
            caption: 'Tabel 6 Huruf Pemisah Hijaiah & Perubahan Bentuk Kata',
            headers: ['Kaidah Menulis Arab', 'Daftar Huruf / Tanda', 'Contoh Rangkaian Tepat', 'Soal'],
            rows: [
              {
                cols: ['6 Huruf Pemisah', 'ا ، د ، ذ ، ر ، ز ، و', 'Bisa disambung dari kanan, putus ke kiri (رَسُوْلٌ)', 'Soal 2, 7'],
                badge: 'PEMISAH',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Posisi Awal–Tengah–Akhir', 'Contoh huruf Kaf (ك) & Mim (م)', 'Kaf tengah: ـكـ · Merangkai: مَسْجِدٌ', 'Soal 3–4'],
                badge: 'SAMBUNG',
                badgeColor: '#059669'
              },
              {
                cols: ['Harakat & Tasydid', 'ـَ (a), ـِ (i), ـُ (u), ـْ (mati), ـّ (ganda)', 'Kasrah = i · Dhammah = u · Tasydid = ganda', 'Soal 5–6'],
                badge: 'HARAKAT',
                badgeColor: '#2563eb'
              }
            ],
            note: 'Ingat jembatan keledai 6 huruf pemisah: Alif, Dal, Dzal, Ra, Zai, Wau.'
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Hukum Nun Sukun/Tanwin, Mim Sukun, & Alif Lam',
          subtitle: 'Idzhar Halqi, Idgham (+ Izhar Wajib), Iqlab, Ikhfa, Hukum Mim Sukun, & Alif Lam',
          questionRange: 'Soal 8 – 16',
          summary:
            'Membedakan 5 hukum Nun Sukun/Tanwin (termasuk pengecualian Izhar Wajib pada الدُّنْيَا), 3 hukum Mim Sukun (Idgham Mimi, Ikhfa Syafawi, Idzhar Syafawi), serta ciri & huruf Alif Lam Qamariyah vs Syamsiyah.',
          keyPoints: [
            'Hukum Nun Sukun / Tanwin (Soal 8–11): Idzhar Halqi (ء هـ ع ح غ خ -> jelas tanpa dengung); Idgham Bighunnah (ي ن م و -> dengung; KECUALI satu kata seperti الدُّنْيَا / صِنْوَانٌ dibaca Izhar Wajib jelas!); Idgham Bilaghunnah (ل ر -> lebur tanpa dengung: مِنْ رَبِّهِمْ); Iqlab (ب -> jadi mim dengung: مِنْ بَعْدِ); Ikhfa Haqiqi (15 huruf sisa -> samar: اِنْسَانٌ).',
            'Hukum Mim Sukun (Soal 12–13): Idgham Mimi/Mutamatsilain (مْ bertemu م); Ikhfa Syafawi (مْ bertemu ب -> samar di bibir); Idzhar Syafawi (مْ bertemu 26 huruf sisa -> jelas, paling hati-hati saat bertemu Wau و dan Fa ف).',
            'Alif Lam Qamariyah vs Syamsiyah (Soal 14–16): Qamariyah (14 huruf, Lam bertanda sukun الْـ, dibaca jelas: الْحَمْدُ); Syamsiyah (14 huruf ت ث د ذ ر ز س ش ص ض ط ظ ل ن, Lam dilebur ke tasydid huruf berikut: الشَّمْسُ، النَّاسُ).'
          ],
          illustratedTable: {
            caption: 'Tabel Ringkas Tajwid Nun Sukun, Mim Sukun, & Alif Lam',
            headers: ['Hukum Tajwid', 'Huruf Pertemuan', 'Cara Baca & Contoh', 'Soal'],
            rows: [
              {
                cols: ['Izhar Halqi & Wajib', 'Halqi: ء هـ ع ح غ خ | Wajib: 1 kata', 'Jelas tanpa dengung (مِنْ خَوْفٍ · الدُّنْيَا)', 'Soal 8–9'],
                badge: 'JELAS',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Idgham Bilaghunnah & Ikhfa', 'Bilaghunnah: ل ر | Ikhfa: 15 huruf', 'مِنْ رَبِّهِمْ (lebur) · اِنْسَانٌ (samar)', 'Soal 10–11'],
                badge: 'NUN SUKUN',
                badgeColor: '#2563eb'
              },
              {
                cols: ['3 Hukum Mim Sukun', 'م (Idgham Mimi) · ب (Ikhfa) · 26 (Idzhar)', 'Awas dibaca jelas pada و dan ف (Idzhar Syafawi)', 'Soal 12–13'],
                badge: 'MIM SUKUN',
                badgeColor: '#d97706'
              },
              {
                cols: ['Alif Lam Qamariyah/Syamsiyah', '14 Huruf Qamariyah vs 14 Syamsiyah', 'الْحَمْدُ (Lam sukun) vs الشَّمْسُ (tasydid)', 'Soal 14–16'],
                badge: 'ALIF LAM',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Hukum Bacaan Mad, Lam Jalalah, & Hukum Huruf Ra (ر)',
          subtitle: 'Mad Thabi’i, Muttasil–Munfasil, Mad Lazim, Lam Tafkhim–Tarqiq, & Ra Tafkhim–Tarqiq',
          questionRange: 'Soal 17 – 30',
          summary:
            'Menghitung harakat Mad Thabi’i (2), Mad Wajib Muttasil (4–5), Mad Jaiz Munfasil (4–5/2), dan Mad Lazim Mutsaqqal/Mukhaffaf Kilmi (6 harakat), membedakan Lam Jalalah Tafkhim vs Tarqiq, serta menguasai syarat Ra Tafkhim, Tarqiq, dan Jawazul Wajhain (فِرْقٍ).',
          keyPoints: [
            'Hukum Mad (Soal 17–21): Mad Thabi’i (2 harakat: fathah+alif, dhammah+wau sukun, kasrah+ya sukun). Mad bertemu hamzah 1 kata = Mad Wajib Muttasil (سَمَاءُ, 4–5 harakat); beda kata = Mad Jaiz Munfasil (يَا أَيُّهَا). Mad bertemu tasydid = Mad Lazim Mutsaqqal Kilmi (وَلَا الضَّالِّيْنَ, 6 harakat); bertemu sukun asli = Mad Lazim Mukhaffaf Kilmi (آلْآنَ).',
            'Lam Jalalah اللّٰه (Soal 22–23): Didahului fathah atau dhammah dibaca Tafkhim/tebal (قُلْ هُوَ اللّٰهُ); didahului kasrah dibaca Tarqiq/tipis (بِسْمِ اللّٰهِ، لِلّٰهِ).',
            'Hukum Bacaan Ra (Soal 24–30): Tafkhim (tebal): Ra fathah/dhammah, Ra sukun setelah fathah/dhammah (يَرْحَمُ), atau waqaf didahului sukun selain ya setelah fathah (وَالْعَصْرِ). Tarqiq (tipis): Ra kasrah (رِزْقًا، كَرِيْمٍ), Ra sukun setelah kasrah asli & bukan huruf isti’la (فِرْعَوْنَ), atau waqaf didahului Ya sukun (خَبِيْرٌ). Jawazul Wajhain (boleh tebal/tipis): فِرْقٍ.'
          ],
          illustratedTable: {
            caption: 'Tabel Hukum Bacaan Mad, Lam Jalalah, & Huruf Ra',
            headers: ['Kaidah Tajwid', 'Syarat Utama', 'Ukuran / Cara Baca & Contoh', 'Soal'],
            rows: [
              {
                cols: ['Mad Thabi’i / Muttasil / Lazim', 'Asli / Hamzah 1 kata / Tasydid', '2 harakat / 4–5 harakat (جَاءَ) / 6 harakat (الضَّالِّيْنَ)', 'Soal 17–21'],
                badge: 'MAD',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Lam Jalalah (اللّٰه)', 'Sebelumnya fathah/dhammah vs kasrah', 'Tebal (هُوَ اللّٰهُ) vs Tipis (بِسْمِ اللّٰهِ)', 'Soal 22–23'],
                badge: 'LAM',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Hukum Ra (ر)', 'Fathah/dhammah vs kasrah/ya sukun', 'Tafkhim (يَرْحَمُ، وَالْعَصْرِ) · Tarqiq (رِزْقًا، خَبِيْرٌ)', 'Soal 24–29'],
                badge: 'RA',
                badgeColor: '#d97706'
              },
              {
                cols: ['Jawazul Wajhain', 'Ra sukun setelah kasrah + huruf isti’la berkasrah', 'Boleh dibaca tebal atau tipis pada kata فِرْقٍ', 'Soal 30'],
                badge: '2 CARA',
                badgeColor: '#dc2626'
              }
            ]
          },
          mindsetTip: 'Hafalkan 7 huruf Isti’la (خ ص ض غ ط ق ظ): jika muncul setelah Ra sukun berkasrah seperti فِرْقَةٌ atau فِرْقٍ, hukum Ra berubah dari Tarqiq!'
        }
      ],
      keyPoints: [
        {
          title: 'Penulisan Hijaiah & Hukum Nun/Mim/Alif Lam',
          points: [
            '6 huruf pemisah (ا د ذ ر ز و) tidak bisa disambung ke huruf sebelah kirinya.',
            'Idgham Bighunnah (ي ن م و) harus beda kata; jika satu kata (الدُّنْيَا) dibaca Izhar Wajib.',
            'Alif Lam Qamariyah memiliki Lam sukun dan dibaca jelas; Syamsiyah bertasydid dan melebur.'
          ]
        },
        {
          title: 'Mad, Lam Jalalah, & Hukum Huruf Ra',
          points: [
            'Mad Lazim (الضَّالِّيْنَ / آلْآنَ) wajib dibaca paling panjang yaitu 6 harakat.',
            'Lam Jalalah setelah kasrah = Tarqiq (tipis); setelah fathah/dhammah = Tafkhim (tebal).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: '6 Huruf Pemisah (Putus ke Kiri)',
          content: 'ا (Alif) · د (Dal) · ذ (Dzal) · ر (Ra) · ز (Zai) · و (Wau).'
        },
        {
          label: 'Panjang Bacaan Mad Populer',
          content: 'Mad Thabi’i = 2 harakat | Mad Wajib Muttasil = 4–5 harakat | Mad Lazim Kilmi = 6 harakat.'
        }
      ],
      mindsetTips: [
        'Bedakan Mad Wajib Muttasil (hamzah masih satu kata: السَّمَاءُ) dan Mad Jaiz Munfasil (hamzah di kata terpisah: يَا أَيُّهَا).',
        'Saat memeriksa Alif Lam, lihat harakat huruf setelah Lam: ada tasydid berarti Syamsiyah; huruf Lam berharakat sukun berarti Qamariyah.'
      ],
      officialSources: [
        {
          title: "Al-Qur'an Digital & Pedoman Tajwid Resmi Lajnah Pentashihan Mushaf Al-Qur'an",
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: 'Portal Pendidikan & Pembinaan Keagamaan Islam',
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://kemenag.go.id/'
        },
        {
          title: 'Panduan Lengkap Ilmu Tajwid: Nun Sukun, Mim Sukun, Alif Lam, Mad, & Hukum Ra',
          publisher: 'Gramedia Literasi',
          url: 'https://www.gramedia.com/literasi/tajwid/'
        }
      ]
    }
  },

  // =========================================================================
  // 5. IPAS (ILMU PENGETAHUAN ALAM DAN SOSIAL)
  // =========================================================================
  {
    id: 'ipas',
    name: 'IPAS (Ilmu Pengetahuan Alam dan Sosial)',
    shortName: 'IPAS',
    speechLang: 'id-ID',
    blockColor: '#16a34a',
    blockBorder: '#166534',
    description:
      'Bab 1–4 IPAS Kemendikdasmen: Tubuh Tumbuhan & Fotosintesis, Wujud Zat & 6 Perubahan Wujud, Transformasi Energi–Gaya–Magnet, Peta, Iklim, & Aksi Hijau.',
    studyGuide: {
      summary:
        'Materi IPAS Kelas 4 Semester Ganjil Kurikulum Merdeka (Buku Siswa resmi Kemendikdasmen karya Amalia Fitri, Anggayudha A. Rasa, dkk.) memadukan IPA dan IPS sesuai 30 soal latihan: Anatomi Tumbuhan & Fotosintesis, Sifat & 6 Perubahan Wujud Zat (serap/lepas kalor), Transformasi Energi, Gaya & Magnet, Peta & Bentang Alam Sidoarjo, hingga Cuaca, Iklim Tropis–Subtropis, & Emisi Karbon.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Tumbuhan, Sumber Kehidupan di Bumi (Bagian Tubuh & Fotosintesis)',
          subtitle: 'Fungsi Akar, Batang (Xilem/Floem), Bunga Sempurna, Penyebaran Biji, & Fotosintesis',
          questionRange: 'Soal 1 – 8',
          summary:
            'Mengenal fungsi bagian tubuh tumbuhan (akar menyimpan cadangan seperti singkong, xilem & floem pada batang, benang sari & putik bunga), cara penyebaran biji (kelapa lewat air), serta proses fotosintesis di daun berklorofil beserta bahan dan hasilnya.',
          keyPoints: [
            'Bagian Tubuh Tumbuhan (Soal 1–4): Akar menyerap air/mineral dan sebagian menjadi umbi cadangan makanan (singkong/wortel). Batang memiliki pembuluh XILEM (angkut air-mineral dari akar ke daun) dan FLOEM (edar hasil fotosintesis dari daun ke seluruh tubuh). Bunga punya benang sari (serbuk sari jantan) & putik (betina). Buah kelapa tersebar lewat aliran air sungai/laut.',
            'Fotosintesis di Daun Klorofil (Soal 5–8): Terjadi di daun berkat klorofil (zat hijau daun). Bahan = Air (H2O) + Karbon dioksida (CO2) + Cahaya matahari. Hasil = Karbohidrat (glukosa) + Gas Oksigen (O2) yang dipakai makhluk hidup bernapas. Tanpa cahaya matahari, tanaman tidak bisa berfotosintesis.'
          ],
          illustratedTable: {
            caption: 'Tabel Bagian Tumbuhan & Reaksi Fotosintesis Bab 1 IPAS',
            headers: ['Bagian / Proses', 'Fungsi / Bahan Baku Utama', 'Hasil / Contoh Nyata', 'Soal'],
            rows: [
              {
                cols: ['Akar & Batang (Xilem)', 'Serap air, cadangan umbi, pembuluh xilem', 'Singkong simpan makanan; xilem naikkan air ke daun', 'Soal 1–2'],
                badge: 'ORGAN',
                badgeColor: '#16a34a',
                highlight: true
              },
              {
                cols: ['Bunga & Penyebaran Biji', 'Benang sari (serbuk sari) + Putik; biji menyebar', 'Penyerbukan bunga; biji kelapa terbawa arus air', 'Soal 3–4'],
                badge: 'BIJI',
                badgeColor: '#d97706'
              },
              {
                cols: ['Proses Fotosintesis', 'Air + CO2 + Cahaya Matahari + Klorofil (daun)', 'Menghasilkan Glukosa (makanan) + Oksigen (O2)', 'Soal 5–8'],
                badge: 'PRODUKSI',
                badgeColor: '#2563eb'
              }
            ]
          },
          mindsetTip: 'Ingat pasangan pembuluh batang: Xilem = naikkan Air dari akar (XI = naik); Floem = alirkan hasil Fotosintesis (F-F) ke seluruh tubuh.'
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Wujud Zat dan Perubahannya (Padat, Cair, Gas & 6 Perubahan Wujud)',
          subtitle: 'Sifat Materi Padat–Cair–Gas serta Mencair, Membeku, Menguap, Mengembun, Menyublim, Mengkristal',
          questionRange: 'Soal 9 – 16',
          summary:
            'Memahami sifat benda padat, cair, dan gas berdasarkan bentuk dan volumenya, serta membedakan 6 perubahan wujud zat beserta kelompok peristiwa yang menyerap kalor maupun melepaskan kalor.',
          keyPoints: [
            'Sifat 3 Wujud Zat (Soal 9–10): Padat (bentuk & volume tetap); Cair (volume tetap, bentuk mengikuti wadahnya); Gas (bentuk & volume berubah memenuhi seluruh ruangan serta menekan ke segala arah, seperti balon & ban sepeda).',
            '3 Perubahan MENYERAP Kalor (Soal 11–12, 14, 16): Mencair (es padat -> cair), Menguap/Evaporasi (baju basah cair -> uap gas), Menyublim (kapur barus padat -> gas).',
            '3 Perubahan MELEPAS Kalor (Soal 13, 15): Membeku (air cair -> es padat), Mengembun/Kondensasi (uap air gas -> titik embun di daun/gelas es), Mengkristal/Deposisi (gas dingin -> kristal salju/bunga es).'
          ],
          illustratedTable: {
            caption: 'Tabel 6 Perubahan Wujud Zat & Pengaruh Kalor (Panas)',
            headers: ['Nama Perubahan', 'Arah Perubahan Wujud', 'Aliran Kalor & Contoh Nyata', 'Soal'],
            rows: [
              {
                cols: ['Mencair & Membeku', 'Padat -> Cair | Cair -> Padat', 'Mencair serap panas (es); Membeku lepas panas', 'Soal 11, 16'],
                badge: 'CAIR/ES',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Menguap & Mengembun', 'Cair -> Gas | Gas -> Cair', 'Menguap jemuran (serap); Mengembun pagi (lepas)', 'Soal 12–13'],
                badge: 'AIR/UAP',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Menyublim & Mengkristal', 'Padat -> Gas | Gas -> Padat', 'Kamper mengecil (serap); Uap jadi salju (lepas)', 'Soal 14–16'],
                badge: 'GAS/PADAT',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Gaya & Energi di Sekitar Kita (Transformasi Energi & Magnet)',
          subtitle: 'Perubahan Bentuk Energi, Pengaruh Gaya, Gaya Gesek & Pegas/Gravitasi, & Kutub Magnet',
          questionRange: 'Soal 17 – 23',
          summary:
            'Mengidentifikasi perubahan energi pada peralatan rumah tangga dan dinamo sepeda, pengaruh gaya terhadap gerak benda, cara memperbesar/memperkecil gaya gesek, gaya pegas & gravitasi, serta sifat kutub magnet dan benda magnetis.',
          keyPoints: [
            'Transformasi Energi (Soal 17–18): Kipas angin = Listrik -> Gerak; Setrika = Listrik -> Panas; Dinamo sepeda ontel = Energi Gerak (roda) -> Listrik -> Cahaya (lampu).',
            'Gaya, Gesek, Pegas, & Gravitasi (Soal 19–21): Gaya mengubah arah gerak bola yang dipukul. Panah melesat = gaya pegas elastis; mangga jatuh = gravitasi Bumi. Pul/aluran karet sepatu bola MEMPERBESAR gaya gesek agar pemain tidak terpeleset.',
            'Sifat Magnet (Soal 22–23): Kutub senama (U–U / S–S) tolak-menolak; tidak senama (U–S) tarik-menarik. Benda magnetis = besi, baja, nikel, kobalt (paku, jarum, klip baja).'
          ]
        },
        {
          chapterNumber: 4,
          title: 'Bab 4: Peta, Bentang Alam Sidoarjo, Iklim–Cuaca, & Aksi Hijau Emisi',
          subtitle: 'Jenis Peta & Skala Angka, Dataran Rendah & Danau, Cuaca vs Iklim Tropis, serta Kurangi CO2',
          questionRange: 'Soal 24 – 30',
          summary:
            'Membedakan peta umum (topografi/korografi) & skala numerik (1:250.000), mengenali dataran rendah Sidoarjo (0–200 mdpl) dan danau, perbedaan cuaca vs iklim tropis/subtropis, serta langkah siswa mengurangi gas rumah kaca CO2.',
          keyPoints: [
            'Peta, Skala, & Bentang Alam (Soal 24–26): Peta topografi & korografi = peta umum; skala angka/numerik misalnya 1:250.000. Sidoarjo & Surabaya berada di dataran rendah (0–200 mdpl). Cekungan luas berisi air yang dikelilingi daratan = danau.',
            'Cuaca vs Iklim (Soal 27–28): Cuaca = keadaan udara jangka pendek di area sempit; Iklim = rata-rata pola cuaca jangka panjang wilayah luas. Indonesia beriklim tropis (hujan & kemarau); wilayah subtropis memiliki 4 musim (semi, panas, gugur, dingin).',
            'Emisi Karbon & Aksi Hijau (Soal 29–30): Pembakaran BBM/batu bara melepas gas rumah kaca CO2 berlebih pemicu pemanasan global. Siswa berperan menghemat listrik, bersepeda/jalan kaki, dan menanam pohon.'
          ],
          illustratedTable: {
            caption: 'Tabel Gaya, Magnet, Peta, & Perbedaan Cuaca–Iklim',
            headers: ['Topik Bab 3–4', 'Konsep Kunci', 'Contoh Penerapan Soal', 'Soal'],
            rows: [
              {
                cols: ['Transformasi & Gesek', 'Dinamo ubah gerak->listrik->cahaya; pul sepatu', 'Alur sol sepatu perbesar gesek supaya tidak selip', 'Soal 18, 21'],
                badge: 'FISIKA',
                badgeColor: '#dc2626'
              },
              {
                cols: ['Magnet & Kutub', 'Senama tolak-menolak · Beda tarik-menarik', 'Kutub U & U tolak-menolak · Besi/baja ditarik kuat', 'Soal 22–23'],
                badge: 'MAGNET',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Peta, Iklim, & Emisi CO2', 'Skala 1:250.000; Tropis 2 musim; kurangi CO2', 'Hemat listrik, bersepeda, tanam pohon serap CO2', 'Soal 25, 28–30'],
                badge: 'BUMI',
                badgeColor: '#16a34a',
                highlight: true
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Biologi Tumbuhan & Fisika Materi/Energi',
          points: [
            'Fotosintesis butuh Air + CO2 + Cahaya + Klorofil -> menghasilkan Glukosa + Oksigen.',
            'Menyerap panas: Mencair, Menguap, Menyublim. Melepas panas: Membeku, Mengembun, Mengkristal.',
            'Kutub magnet senama tolak-menolak; benda besi/baja tertarik kuat (magnetis).'
          ]
        },
        {
          title: 'Geografi Peta, Bentang Alam, & Iklim',
          points: [
            'Cuaca = singkat & sempit; Iklim = puluhan tahun & wilayah luas.',
            'Mengurangi CO2 dilakukan dengan hemat listrik, bersepeda, dan penghijauan.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Persamaan Reaksi Fotosintesis',
          content: 'Air (H2O) + Karbon Dioksida (CO2) + Cahaya + Klorofil  ==>  Karbohidrat (Glukosa) + Oksigen (O2).'
        },
        {
          label: 'Hafalan Kalor Perubahan Wujud',
          content: 'SERAP PANAS = Mencair, Menguap, Menyublim | LEPAS PANAS = Membeku, Mengembun, Mengkristal.'
        }
      ],
      mindsetTips: [
        'Untuk menentukan perubahan wujud, perhatikan wujud AWAL dan wujud AKHIR-nya sebelum memilih nama prosesnya.',
        'Pada soal magnet, ingat selalu: Kutub Sama = Tolak, Kutub Beda = Tarik.'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Ilmu Pengetahuan Alam dan Sosial (IPAS) Kelas IV SD (Amalia Fitri dkk., Kemendikbudristek)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Informasi Prakiraan Cuaca, Iklim Tropis Indonesia, & Peringatan Dini Wilayah',
          publisher: 'Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)',
          url: 'https://www.bmkg.go.id/'
        },
        {
          title: 'Artikel Bagian Tubuh Tumbuhan & Perubahan Wujud Zat Lengkap',
          publisher: 'Ruangguru Blog & Gramedia Literasi',
          url: 'https://www.ruangguru.com/blog/bagian-tubuh-tumbuhan-dan-fungsinya'
        }
      ]
    }
  },

  // =========================================================================
  // 6. MATEMATIKA
  // =========================================================================
  {
    id: 'mtk',
    name: 'Matematika',
    shortName: 'Matematika',
    speechLang: 'id-ID',
    blockColor: '#d97706',
    blockBorder: '#92400e',
    description:
      'Bab 1–4 Matematika Kemendikdasmen: Bilangan Cacah 0–10.000, Kelipatan–Faktor–KPK–FPB, Pecahan–Desimal–Persen, Pola Bilangan, Luas, Volume, & Sudut.',
    studyGuide: {
      summary:
        'Materi Matematika Kelas 4 Semester Ganjil Kurikulum Merdeka (Buku Siswa resmi Kemendikdasmen karya Hobri dkk. serta Modul KKG Sidoarjo) mencakup 4 bab terintegrasi dengan 30 soal cerita dan tabel: Bilangan Cacah 0–10.000, Kelipatan–Faktor–KPK–FPB & Penyederhanaan Pecahan, Pecahan (termasuk penjumlahan/pengurangan penyebut sama), Desimal & Persen, hingga Pola Bilangan, Luas Persegi Panjang, Volume Liter–Mililiter, dan Jenis Sudut.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Bilangan Cacah sampai 10.000 & Operasi Hitung Soal Cerita',
          subtitle: 'Definisi Cacah, Baca–Tulis Bilangan, Nilai Tempat & Dekomposisi, Urutan, & 4 Operasi Hitung',
          questionRange: 'Soal 1 – 9',
          summary:
            'Membedakan himpunan bilangan cacah (mulai 0: 0, 1, 2, ...), membaca dan menulis angka ribuan, menguraikan nilai tempat (ribuan, ratusan, puluhan, satuan), mengurutkan terbesar ke terkecil, serta menyelesaikan soal cerita (+, -, x, :).',
          keyPoints: [
            'Bilangan Cacah & Nilai Tempat (Soal 1–5): Bilangan cacah = bilangan bulat tak negatif mulai 0 (bukan negatif/pecahan). Dekomposisi 5.952 = 5.000 + 900 + 50 + 2. Bandingkan angka mulai dari nilai tempat paling kiri (ribuan -> ratusan -> puluhan -> satuan).',
            'Soal Cerita 4 Operasi Hitung (Soal 6–9): Jumlahkan koleksi buku (485 + 368 = 853); selisih sisa buah terjual (924 - 468 = 456); perkalian wadah (14 x 6 = 84); pembagian rata banyak pohon (72 : 6 = 12).'
          ],
          illustratedTable: {
            caption: 'Tabel Nilai Tempat, Dekomposisi, & Operasi Hitung Bilangan Cacah',
            headers: ['Komponen Bilangan', 'Aturan Pengerjaan', 'Contoh Hitungan Sesuai Soal', 'Soal'],
            rows: [
              {
                cols: ['Nilai Tempat & Urai', 'Ribuan | Ratusan | Puluhan | Satuan', '5.952 = 5.000+900+50+2 · 9.747 (7 ratusan=700)', 'Soal 3–4'],
                badge: 'DEKOMPOSISI',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Urutkan Terbesar', 'Cek ribuan -> ratusan -> puluhan -> satuan', '4.320 > 4.302 > 4.230 > 4.203', 'Soal 5'],
                badge: 'URUTKAN',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Soal Cerita + - x :', 'Gabung (+) · Sisa (-) · Kelipatan (x) · Bagi (:)', '14 x 6 = 84 butir · 72 : 6 = 12 pohon', 'Soal 6–9'],
                badge: 'CERITA',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Kelipatan, Faktor, Soal Cerita KPK & FPB, serta Sederhanakan Pecahan',
          subtitle: 'Kelipatan Bilangan, Himpunan Faktor, KPK Jadwal Bersama, FPB Bagi Sama Banyak, & 12/28',
          questionRange: 'Soal 10 – 14',
          summary:
            'Menentukan kelipatan dan faktor pembagi habis suatu bilangan, membedakan soal cerita KPK ("bertemu bersama lagi setiap berapa hari") dengan soal cerita FPB ("membagi bingkisan sama banyak"), serta menyederhanakan pecahan memakai FPB.',
          keyPoints: [
            'Kelipatan & Faktor (Soal 10–11): 5 kelipatan pertama dari 6 = 6, 12, 18, 24, 30. Faktor dari 12 (pembagi habis) = 1, 2, 3, 4, 6, 12.',
            'Soal Cerita KPK vs FPB (Soal 12–13): KPK (jadwal bersama: 4 hari & 6 hari -> KPK = 12 hari; 2 Nov + 12 hari = 14 Nov). FPB (dibagi sama banyak ke kotak terbanyak: FPB dari 18 & 24 = 6 kotak).',
            'Menyederhanakan Pecahan (Soal 14): Bagi pembilang & penyebut dengan FPB-nya (12/28 dibagi FPB 4 -> 3/7).'
          ],
          rulesOrFormulas: [
            {
              label: 'Trik Bedakan Soal Cerita KPK & FPB',
              content: 'Kata kunci KPK = "setiap berapa hari", "bersama-sama lagi", "tanggal pertemuan". Kata kunci FPB = "dibagi sama banyak", "paling banyak berapa kotak/anak".'
            }
          ]
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Pecahan, Penjumlahan–Pengurangan Pecahan, Desimal, & Persen',
          subtitle: 'Bandingkan Pecahan Pembilang 1, Pecahan Senilai, Operasi Penyebut Sama, Desimal & Persen',
          questionRange: 'Soal 15 – 23',
          summary:
            'Membandingkan pecahan (makin besar penyebut pada pembilang 1, nilainya makin kecil), mencari pecahan senilai, menghitung penjumlahan & pengurangan pecahan penyebut sama, serta konversi pecahan–desimal–persen (per seratus).',
          keyPoints: [
            'Perbandingan & Senilai (Soal 15–17): Pada pembilang 1, penyebut besar nilainya lebih kecil (1/10 < 1/8 < 1/4 < 1/2). Pecahan senilai dikali/dibagi bilangan sama (2/4 x 2/2 = 4/8; 18/42 = 3/7 < 1/2).',
            'Penjumlahan & Pengurangan Penyebut Sama (Soal 18–19): Penyebut TETAP, hanya pembilang yang dijumlah/dikurang (3/8 + 2/8 = 5/8; 7/10 - 3/10 = 4/10).',
            'Desimal & Persen (Soal 20–23): Penyebut 10 = 1 angka belakang koma (3/10 = 0,3). Penyebut 100 = 2 angka belakang koma & langsung jadi persen (4/100 = 0,04 = 4%; 35% = 0,35). Pada 0,35: angka 3 = persepuluhan, angka 5 = perseratusan.'
          ],
          illustratedTable: {
            caption: 'Tabel Operasi Pecahan & Konversi Pecahan – Desimal – Persen',
            headers: ['Materi Pecahan', 'Aturan Rumus', 'Contoh Hitungan Tepat', 'Soal'],
            rows: [
              {
                cols: ['Pembilang 1 & Senilai', 'Penyebut besar -> nilai kecil | Kali angka sama', '1/10 < 1/8 < 1/4 < 1/2 · 2/4 = 4/8', 'Soal 16–17'],
                badge: 'BANDINGKAN',
                badgeColor: '#2563eb'
              },
              {
                cols: ['+ dan - Penyebut Sama', 'Jumlah/kurangi pembilang, penyebut TETAP', '3/8 + 2/8 = 5/8 · 7/10 - 3/10 = 4/10', 'Soal 18–19'],
                badge: 'OPERASI',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Desimal <-> Persen', 'Per 10 = 0,x | Per 100 = 0,xx = xx%', '3/10 = 0,3 · 4/100 = 0,04 = 4% · 35% = 0,35', 'Soal 20–23'],
                badge: 'KONVERSI',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4: Pola Bilangan, Pengukuran Luas & Volume, serta Jenis Sudut',
          subtitle: 'Pola Membesar & Mengecil, Luas Persegi Panjang (cm²), Liter ke Mililiter, & Sudut Jam',
          questionRange: 'Soal 24 – 30',
          summary:
            'Menentukan selisih tetap pada pola gambar dan bilangan membesar maupun mengecil, menghitung luas persegi panjang (p x l), mengonversi satuan volume liter ke mililiter (1 L = 1.000 mL), serta menentukan jenis sudut lancip, siku-siku (90°), dan tumpul.',
          keyPoints: [
            'Pola Bilangan Membesar & Mengecil (Soal 24–27): Hitung selisih antar-suku berurutan lalu ulangi sampai suku yang ditanya (pola +3: 3, 6, 9, 12, 15, 18; ganjil ke-10 = 19; kursi +8; tomat -9: 73.. -> 28).',
            'Pengukuran Luas & Volume (Soal 28–29): Luas persegi panjang = panjang x lebar (12 cm x 8 cm = 96 cm²). Volume cair: 1 liter = 1.000 mL (2 L + 500 mL = 2.500 mL).',
            'Jenis Sudut (Soal 30): Lancip (< 90°), Siku-siku (= tepat 90°, misalnya jarum jam pukul 03.00 atau 09.00), Tumpul (> 90° dan < 180°).'
          ],
          rulesOrFormulas: [
            {
              label: 'Rumus Luas, Volume, & Sudut (Soal 28–30)',
              content: 'Luas = p x l (cm²) | 1 Liter = 1.000 mL | Sudut Siku-siku = 90° (jam 03.00).'
            }
          ]
        }
      ],
      keyPoints: [
        {
          title: 'Bilangan Cacah, KPK–FPB, & Pecahan',
          points: [
            'KPK untuk soal jadwal bertemu lagi; FPB untuk soal pembagian rata kotak terbanyak.',
            'Penjumlahan/pengurangan pecahan penyebut sama: penyebut tetap, pembilang dijumlah/dikurang.',
            'Desimal 1 angka di belakang koma = per 10; 2 angka di belakang koma = per 100 = persen.'
          ]
        },
        {
          title: 'Pola, Luas, Volume, & Sudut',
          points: [
            'Luas persegi panjang = panjang x lebar (cm²); 1 liter = 1.000 mililiter.',
            'Sudut 90° (seperti pukul 03.00) disebut sudut siku-siku.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Cepat Desimal & Persen',
          content: 'a/10 = 0,a | ab/100 = 0,ab = ab% | Contoh: 4/100 = 0,04 = 4%, 35/100 = 0,35 = 35%.'
        },
        {
          label: 'Tangga Satuan Volume & Pola',
          content: '1 L = 1.000 mL | Cari selisih suku ke-2 dikurangi suku ke-1 untuk meneruskan pola.'
        }
      ],
      mindsetTips: [
        'Hati-hati menulis nilai 4/100 menjadi desimal: karena perseratusan harus 2 angka di belakang koma (0,04), bukan 0,4!',
        'Selalu baca satuan akhir pertanyaan pada soal volume (liter atau ml) dan luas (cm²).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Matematika untuk SD/MI Kelas IV (Hobri, Susanto, dkk., Kemendikbudristek)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Materi Bilangan Cacah, Pecahan, Desimal, & Persen SD',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/bilangan-pecahan'
        },
        {
          title: 'Cara Menentukan FPB, KPK, dan Penerapannya pada Soal Cerita',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/mengenal-fpb-dan-kpk'
        }
      ]
    }
  },

  // =========================================================================
  // 7. PAI & BUDI PEKERTI
  // =========================================================================
  {
    id: 'pai',
    name: 'PAI & Budi Pekerti',
    shortName: 'PAI',
    speechLang: 'id-ID',
    blockColor: '#0d9488',
    blockBorder: '#115e59',
    description:
      'Bab 1–5 PAI Kemendikdasmen: Q.S. Al-Hujurat/49:13 & Hadis Keragaman, 5 Asmaulhusna, Toleransi & Birrul Walidain, Usia Balig, serta Hijrah ke Madinah & Piagam Madinah.',
    studyGuide: {
      summary:
        'Materi PAI dan Budi Pekerti Kelas 4 Semester Ganjil Kurikulum Merdeka (Buku Siswa resmi Kemendikdasmen karya Ahmad Faozan & Jamaluddin) meliputi seluruh 5 bab sesuai 30 soal: Q.S. Al-Hujurat/49:13 & Tajwid + Hadis Haji Wada’, 5 Asmaulhusna, Toleransi ("Lakum diinukum wa liya diin") & Birrul Walidain, Usia Balig & Mandi Wajib, serta Kisah Hijrah ke Madinah, Gua Tsur, Masjid Quba, Muhajirin–Ansar, & Piagam Madinah.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Mari Mengaji Q.S. Al-Hujurat/49:13 & Hadis Keragaman',
          subtitle: 'Arti "Al-Hujurat", Makna lita’aarafuu & atqaakum, Tajwid, serta Hadis Haji Wada’',
          questionRange: 'Soal 1 – 5',
          summary:
            'Memahami isi kandungan Q.S. Al-Hujurat/49:13 (surah ke-49 yang berarti "kamar-kamar") tentang manusia bersuku-suku agar saling mengenal (lita’aarafuu), kemuliaan diukur dari ketakwaan (atqaakum), tajwid ayatnya, serta Hadis riwayat Ahmad.',
          keyPoints: [
            'Makna & Kandungan Q.S. Al-Hujurat/49:13 (Soal 1–3, 5): "Al-Hujurat" = kamar-kamar (kamar kediaman istri Nabi). "Lita’aarafuu" = supaya kalian saling mengenal & hidup rukun. Manusia paling mulia = paling bertakwa ("atqaakum"), selaras Hadis Haji Wada’ (HR. Ahmad): tidak ada keunggulan Arab atas Ajam kecuali takwa.',
            'Hukum Tajwid Ayat (Soal 4): Tanwin bertemu wawu pada "syu’uubaw wa" = Idgham Bighunnah; mad alif bertemu hamzah satu kata pada "qabaa’ila" = Mad Wajib Muttasil.'
          ],
          mindsetTip: 'Hafalkan dua kata kunci penting Q.S. Al-Hujurat/49:13: lita’aarafuu (saling mengenal) dan atqaakum (paling bertakwa).'
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Teladan Mulia 5 Asmaulhusna',
          subtitle: 'Arti Bahasa & Keteladanan Nyata Al-Malik, Al-’Aziz, Al-Quddus, As-Salam, dan Al-Mu’min',
          questionRange: 'Soal 6 – 10',
          summary:
            'Memahami makna lima Asmaulhusna dalam buku Ahmad Faozan serta menerapkannya dalam sikap sehari-hari di rumah maupun sekolah.',
          keyPoints: [
            'Al-Malik & Al-’Aziz (Soal 6–7): Al-Malik = Maharaja/Penguasa Alam Mutlak; Al-’Aziz = Mahamulia & Mahaperkasa (meneladaninya dengan menjaga harga diri/kehormatan dan teguh menghadapi cobaan).',
            'Al-Quddus, As-Salam, & Al-Mu’min (Soal 8–10): Al-Quddus = Mahasuci (jaga kebersihan lahir batin/berwudu & jauhi iri); As-Salam = Maha Pemberi Damai (mendamaikan teman berselisih); Al-Mu’min = Maha Pemberi Rasa Aman (tidak mengganggu dan jujur jaga titipan).'
          ],
          illustratedTable: {
            caption: 'Tabel Lima Asmaulhusna Kelas 4 & Teladannya',
            headers: ['Asmaulhusna', 'Arti Singkat', 'Wujud Sikap Siswa', 'Soal'],
            rows: [
              {
                cols: ['Al-Malik & Al-’Aziz', 'Maharaja · Mahamulia/Perkasa', 'Rendah hati, jaga kehormatan diri, taat aturan', 'Soal 6–7'],
                badge: 'KUASA/MULIA',
                badgeColor: '#0d9488',
                highlight: true
              },
              {
                cols: ['Al-Quddus', 'Mahasuci dari segala cela', 'Berwudu, baju bersih, bersihkan hati dari iri dengki', 'Soal 8'],
                badge: 'SUCI',
                badgeColor: '#059669'
              },
              {
                cols: ['As-Salam & Al-Mu’min', 'Pemberi Damai · Pemberi Aman', 'Melerai teman bertengkar & jaga rasa aman teman', 'Soal 9–10'],
                badge: 'DAMAI/AMAN',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Indahnya Saling Menghargai, Toleransi, & Birrul Walidain',
          subtitle: 'Toleransi "Lakum diinukum wa liya diin", Arti Akhlak (Khuluqun), Hormat Orang Tua & Saudara',
          questionRange: 'Soal 11 – 15',
          summary:
            'Menerapkan batas toleransi antarumat beragama sesuai Q.S. Al-Kafirun:6, memahami arti khuluqun, berbakti kepada orang tua (Birrul Walidain & larangan kata "ah" Q.S. Al-Isra:23), serta saling menghormati dalam keluarga.',
          keyPoints: [
            'Toleransi Keragaman & Akhlak (Soal 11–12): "Lakum diinukum wa liya diin" = bagimu agamamu, bagiku agamaku (bekerja sama bakti sosial, namun tidak mencampur ibadah). Akhlak dari "khuluqun" = budi pekerti/perangai.',
            'Birrul Walidain & Adab Saudara (Soal 13–15): Ridha Allah tergantung ridha orang tua (HR. Tirmidzi). Q.S. Al-Isra:23 melarang berkata "ah" atau menyakiti hati orang tua. Yang muda hormat kepada kakak; kakak menyayangi adik.'
          ]
        },
        {
          chapterNumber: 4,
          title: 'Bab 4 & 5: Menyambut Usia Balig & Kisah Hijrah Nabi ke Madinah',
          subtitle: 'Mukallaf, Tanda Fikih vs Pubertas, Mandi Wajib & Aurat, Gua Tsur, Quba, Muhajirin–Ansar, Piagam Madinah',
          questionRange: 'Soal 16 – 30',
          summary:
            'Memahami kewajiban mukallaf saat memasuki usia balig (tanda fikih vs biologi, mandi wajib, batas aurat), serta peristiwa hijrah 622 M (Ali, Abu Bakar & Asma’ di Gua Tsur, Amir bin Fuhairah, Masjid Quba, Aus–Khazraj, Muhajirin–Ansar, dan Piagam Madinah).',
          keyPoints: [
            'Usia Balig & Mukallaf (Soal 16–21): Mukallaf = muslim dewasa berakal yang wajib salat, puasa, menutup aurat. Tanda fikih: laki-laki ihtilam (mimpi basah), perempuan haid, atau genap 15 tahun Hijriah. Pubertas biologis laki-laki: tumbuh jakun & suara berat. Hadats besar wajib mandi wajib (junub). Aurat laki-laki: pusar–lutut; perempuan: seluruh tubuh kecuali wajah & telapak tangan.',
            'Peristiwa Hijrah & Tokoh di Gua Tsur (Soal 22–24, 28): Hijrah 622 M karena tekanan Quraisy & Baiat ’Aqabah. Ali bin Abi Thalib tidur di ranjang Nabi; Abu Bakar menemani di Gua Tsur 3 malam; Asma’ binti Abu Bakar (Dzatin Nithaqain) antar bekal; Amir bin Fuhairah menggembala kambing menghapus jejak.',
            'Masjid Quba, Persaudaraan, & Piagam Madinah (Soal 25–27, 29–30): Nabi membangun Masjid Quba (masjid pertama atas dasar takwa), mendamaikan suku Aus & Khazraj menjadi Kaum Ansar yang menyambut Kaum Muhajirin, dan menyusun Piagam Madinah (Shahifah Madinah) mempersatukan penduduk majemuk. Teladan siswa: hijrah dari malas menuju rajin & disiplin.'
          ],
          illustratedTable: {
            caption: 'Tabel Tanda Balig & Tokoh Hijrah Nabi ke Madinah',
            headers: ['Materi Bab 4–5', 'Fakta Kunci / Istilah', 'Keterangan Tepat', 'Soal'],
            rows: [
              {
                cols: ['Tanda Balig (Fikih)', 'Ihtilam · Haid · 15 Th Hijriah', 'Diikuti mandi wajib jika hadats besar & tutup aurat', 'Soal 17, 19–20'],
                badge: 'BALIG',
                badgeColor: '#0d9488'
              },
              {
                cols: ['Gua Tsur & Makkah', 'Ali · Abu Bakar · Asma’ · Amir', 'Ali ganti tidur · Asma’ antar bekal · Amir hapus jejak', 'Soal 23–24, 28'],
                badge: 'HIJRAH',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Di Madinah (Yatsrib)', 'Masjid Quba · Ansar · Piagam Madinah', 'Aus & Khazraj bersatu; Piagam Madinah jaga harmoni', 'Soal 25–27, 29'],
                badge: 'MADINAH',
                badgeColor: '#059669'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Al-Qur’an, Asmaulhusna, & Akhlak Mulia',
          points: [
            'Q.S. Al-Hujurat:13 = saling mengenal (lita’aarafuu), kemuliaan diukur dari ketakwaan (atqaakum).',
            'Toleransi = saling menghormati kerja sosial, tidak mencampur ibadah ("Lakum diinukum wa liya diin").'
          ]
        },
        {
          title: 'Fikih Usia Balig & Sirah Hijrah Madinah',
          points: [
            '3 tanda balig fikih: mimpi basah (laki-laki), haid (perempuan), atau usia sempurna 15 tahun Hijriah.',
            'Muhajirin = pendatang dari Makkah; Ansar = penduduk Madinah (suku Aus & Khazraj) penolong; Piagam Madinah = perjanjian persatuan.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Batas Aurat Mukallaf',
          content: 'Laki-laki: antara pusar sampai lutut | Perempuan: seluruh tubuh kecuali wajah dan kedua telapak tangan.'
        },
        {
          label: '5 Asmaulhusna Kelas 4',
          content: 'Al-Malik (Maharaja), Al-’Aziz (Mahamulia), Al-Quddus (Mahasuci), As-Salam (Pemberi Damai), Al-Mu’min (Pemberi Aman).'
        }
      ],
      mindsetTips: [
        'Bedakan tanda BALIG secara FIKIH (mimpi basah, haid, 15 tahun Hijriah) dengan tanda PUBERTAS BIOLOGIS (tumbuh jakun, suara berat, pinggul melebar).',
        'Masjid pertama saat hijrah adalah Masjid Quba di Desa Quba sebelum masuk pusat Kota Madinah.'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Pendidikan Agama Islam dan Budi Pekerti Kelas IV SD (Ahmad Faozan & Jamaluddin, Kemendikbudristek)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Terjemah & Tafsir Ringkas Q.S. Al-Hujurat/49:13 & Al-Kafirun',
          publisher: 'Lajnah Pentashihan Mushaf Al-Qur’an Kemenag RI',
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: 'Artikel Arti Asmaulhusna & Keteladanan Akhlak Terpuji',
          publisher: 'Ruangguru Blog & Gramedia Literasi',
          url: 'https://www.ruangguru.com/blog/arti-asmaul-husna'
        }
      ]
    }
  },

  // =========================================================================
  // 8. PJOK
  // =========================================================================
  {
    id: 'pjok',
    name: 'PJOK (Pendidikan Jasmani, Olahraga, & Kesehatan)',
    shortName: 'PJOK',
    speechLang: 'id-ID',
    blockColor: '#e11d48',
    blockBorder: '#9f1239',
    description:
      'Bab 1–3 PJOK Kemendikdasmen: Pola Gerak Dasar & Renang Meluncur, 5 Kategori Permainan, Senam Irama & Lantai, Pencak Silat, Kebugaran Jasmani, & PHBS.',
    studyGuide: {
      summary:
        'Materi PJOK Kelas 4 Semester Ganjil Kurikulum Merdeka (Buku Panduan Guru Kemendikdasmen karya Muhajir & Agus Gunawan serta Modul KKG Sidoarjo) mencakup Pola Gerak Dasar (Lokomotor, Nonlokomotor, Manipulatif) & Renang Meluncur, Klasifikasi Permainan Invasi/Net/Lapangan/Target, Senam Irama & Lantai (Sikap Lilin, Kapal Terbang, Guling Depan, Handstand), Pencak Silat, Kebugaran Jasmani, dan PHBS.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Pola Gerak Dasar (Lokomotor, Nonlokomotor, Manipulatif) & Aktivitas Air',
          subtitle: 'Jalan vs Lari, Pendaratan Aman, Permainan Bentengan, Kontrol Bola, & Meluncur Streamline',
          questionRange: 'Soal 1 – 9',
          summary:
            'Membedakan gerak lokomotor (berpindah tempat), nonlokomotor (diam di tempat), dan manipulatif (memakai bola/alat), teknik mendarat aman mencegah cedera, menghentikan bola dengan kaki dalam, serta posisi meluncur streamline di kolam.',
          keyPoints: [
            'Lokomotor vs Nonlokomotor (Soal 1–6): Lokomotor berpindah tempat (lari estafet, zig-zag bentengan). Beda jalan vs lari: jalan selalu ada 1 kaki menumpu di tanah, lari ada fase kedua kaki melayang. Mendarat aman = ujung kaki dengan lutut mengeper. Nonlokomotor (diam di tempat) = memutar bahu & meliuk pinggang untuk kelenturan.',
            'Manipulatif & Renang Meluncur (Soal 7–9): Manipulatif melibatkan objek luar tubuh (melempar, menangkap, menghentikan bola datar pakai kaki bagian dalam/telapak). Renang meluncur (streamline): tolak dinding, dua lengan lurus apit telinga, wajah hadap dasar, badan sejajar air.'
          ],
          illustratedTable: {
            caption: 'Tabel Tiga Pola Gerak Dasar & Teknik Dasar PJOK',
            headers: ['Pola Gerak / Aktivitas', 'Ciri Utama', 'Contoh Sesuai Soal', 'Soal'],
            rows: [
              {
                cols: ['Lokomotor', 'Berpindah tempat dari titik ke titik', 'Lari estafet · Bentengan zig-zag · Lompat mendarat mengeper', 'Soal 1–4'],
                badge: 'PINDAH',
                badgeColor: '#e11d48',
                highlight: true
              },
              {
                cols: ['Nonlokomotor', 'Menggerakkan sendi tanpa pindah tempat', 'Putar bahu · Liuk pinggang latih kelenturan punggung', 'Soal 5–6'],
                badge: 'DI TEMPAT',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Manipulatif & Air', 'Mengolah alat luar · Meluncur streamline', 'Kontrol bola kaki dalam · Lengan apit telinga di air', 'Soal 7–9'],
                badge: 'ALAT/AIR',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Kategori Permainan, Senam Irama, & Senam Lantai',
          subtitle: 'Invasi–Net–Lapangan–Target, Fair Play, Looppas/Kruispas, Sikap Lilin, Kapal Terbang, Guling Depan',
          questionRange: 'Soal 10 – 22',
          summary:
            'Mengelompokkan permainan invasi, net, lapangan, dan target beserta sportivitas, mempraktikkan gerak berirama (birama 3/4–4/4 & looppas/kruispas), serta teknik aman senam lantai (Sikap Lilin, Kapal Terbang, Guling Depan, Handstand) di atas matras.',
          keyPoints: [
            '4 Kategori Permainan & Fair Play (Soal 10–14): Invasi (rebut area cetak poin: sepak bola, basket), Net (dipisah jaring: voli, bulu tangkis), Lapangan (pemukul & tiang hinggap: kasti, rounders; letakkan pemukul rapi baru lari), Target (bidik botol/sasaran diam). Jaga kerja sama & fair play.',
            'Senam Irama (Soal 15–17): Memadukan langkah & ayunan lengan ikut ketukan birama 3/4 atau 4/4 (1–8). Looppas = langkah biasa tumit ke jari; Bijtrekpas = langkah rapat; Kruispas = langkah silang. Melatih keluwesan & koordinasi.',
            'Senam Lantai di Matras (Soal 18–22): Sikap lilin (telentang kaki lurus ke atas ditopang tangan di pinggang), Sikap kapal terbang (keseimbangan satu kaki badan sejajar lantai), Guling depan (dagu rapat dada, tumpuan TENGKUK bukan ubun-ubun), Handstand (tumpuan kedua telapak tangan). Matras mencegah cedera kepala & tulang belakang.'
          ],
          illustratedTable: {
            caption: 'Tabel Kategori Permainan & Teknik Senam Lantai',
            headers: ['Materi Bab 2', 'Nama Gerak / Kategori', 'Penjelasan Kunci', 'Soal'],
            rows: [
              {
                cols: ['Kategori Permainan', 'Invasi · Net · Lapangan · Target', 'Basket (invasi) · Voli (net) · Kasti (lapangan) · Botol (target)', 'Soal 10–13'],
                badge: 'PERMAINAN',
                badgeColor: '#e11d48'
              },
              {
                cols: ['Langkah Senam Irama', 'Looppas · Bijtrekpas · Kruispas', 'Looppas = langkah biasa tumit ke jari sesuai birama 3/4–4/4', 'Soal 15–17'],
                badge: 'IRAMA',
                badgeColor: '#d97706'
              },
              {
                cols: ['Senam Lantai Matras', 'Lilin · Kapal Terbang · Guling Depan', 'Guling depan = dagu ke dada, tengkuk menyentuh matras', 'Soal 18–22'],
                badge: 'MATRAS',
                badgeColor: '#059669',
                highlight: true
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Pencak Silat, Kebugaran Jasmani Dasar, & Pola Hidup Bersih (PHBS)',
          subtitle: 'Kuda-kuda, Pola Langkah, Tangkisan vs Elakan, Push-up & Sit-up, serta Kebersihan Diri',
          questionRange: 'Soal 23 – 30',
          summary:
            'Menguasai teknik dasar pencak silat (kuda-kuda, pola langkah segi empat & S, perbedaan tangkisan vs elakan, karakter pendekar damai), latihan kekuatan otot lengan & perut, serta kebiasaan bersih mengganti pakaian kering usai olahraga.',
          keyPoints: [
            'Pencak Silat & Karakternya (Soal 23–28): Pencak = gerak bela diri teratur dan indah. Kuda-kuda = memperkokoh tumpuan kaki & keseimbangan. Pola langkah (segi empat, S) mengatur posisi serang/bela. Tangkisan = kontak langsung menahan serangan; Elakan = menghindar TANPA menyentuh serangan lawan. Pendekar sejati bersikap rendah hati dan mendamaikan perselisihan.',
            'Kebugaran & Kebersihan Diri PHBS (Soal 29–30): Push-up modifikasi lutut melatih otot lengan-bahu-dada; Sit-up melatih otot perut. Setelah berkeringat: minum cukup air, cuci muka & tangan, serta ganti baju kering guna mencegah jamur kulit/biang keringat.'
          ],
          mindsetTip: 'Bedakan Tangkisan (ada benturan/kontak lengan untuk membelokkan serangan) dengan Elakan (menggeser badan menjauh tanpa sentuhan).'
        }
      ],
      keyPoints: [
        {
          title: 'Pola Gerak, Permainan, & Senam',
          points: [
            'Jalan selalu ada 1 kaki di tanah; Lari ada fase kedua kaki melayang di udara.',
            'Guling depan aman: dagu rapat ke dada dan bagian tengkuk (bukan ubun-ubun) menyentuh matras.',
            'Kasti = permainan lapangan; Bulu tangkis/Voli = permainan net; Sepak bola/Basket = permainan invasi.'
          ]
        },
        {
          title: 'Pencak Silat, Kebugaran, & Kesehatan',
          points: [
            'Kuda-kuda menjaga keseimbangan tumpuan; Tangkisan kontak langsung, Elakan menghindar tanpa kontak.',
            'Push-up melatih lengan/dada; Sit-up melatih perut; ganti baju kering menjaga kebersihan kulit.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Tangkisan vs Elakan & Guling Depan',
          content: 'Tangkisan = kontak lengan tahan serangan | Elakan = geser tubuh tanpa sentuh serangan | Guling depan = dagu ke dada + tumpu tengkuk.'
        },
        {
          label: 'Urutan Senam & Olahraga Aman',
          content: 'Pemanasan peregangan sendi -> Latihan inti (matras/lapangan) -> Pendinginan -> Cuci tangan/muka & ganti baju kering.'
        }
      ],
      mindsetTips: [
        'Pada soal kategori permainan, cek ada jaring pemisah (Net), berebut masuk gawang lawan (Invasi), memakai pemukul-base (Lapangan), atau membidik sasaran diam (Target).',
        'Ingat fungsi matras dan peregangan leher sebelum senam lantai agar tulang leher dan punggung aman.'
      ],
      officialSources: [
        {
          title: 'Buku Panduan Guru PJOK Kelas IV SD (Muhajir & Agus Gunawan, Kemendikbudristek)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Portal Pembinaan Olahraga, Kebugaran Jasmani, & Bela Diri Nasional',
          publisher: 'Kementerian Pemuda dan Olahraga RI (Kemenpora)',
          url: 'https://www.kemenpora.go.id/'
        },
        {
          title: 'Pengertian, Teknik Kuda-kuda, Pola Langkah, & Tangkisan Pencak Silat',
          publisher: 'Ruangguru Blog & Gramedia Literasi',
          url: 'https://www.ruangguru.com/blog/pengertian-pencak-silat'
        }
      ]
    }
  },

  // =========================================================================
  // 9. PENDIDIKAN PANCASILA (PPKn)
  // =========================================================================
  {
    id: 'pkn',
    name: 'Pendidikan Pancasila',
    shortName: 'Pendidikan Pancasila',
    speechLang: 'id-ID',
    blockColor: '#dc2626',
    blockBorder: '#991b1b',
    description:
      'Bab 1–3 Pendidikan Pancasila Kemendikdasmen: Lambang & Nilai Pancasila, Suku–Rumah Adat & Bhinneka Tunggal Ika, Desa/Kelurahan & Kenampakan, 4 Norma, serta Hak–Kewajiban.',
    studyGuide: {
      summary:
        'Materi Pendidikan Pancasila Kelas 4 Semester Ganjil Kurikulum Merdeka (Buku Siswa resmi Kemendikdasmen karya Yusnawan Lubis & Dwi Nanta Priharto) lengkap 30 soal: 5 Lambang & Pengamalan Sila Pancasila, Keragaman Suku (termasuk Suku Peranakan), Rumah Adat & Alat Musik, Bhinneka Tunggal Ika (Kitab Sutasoma), Desa vs Kelurahan & Kenampakan Sidoarjo, 4 Norma & Sanksinya, serta Keseimbangan Hak dan Kewajiban.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Pancasila sebagai Nilai Kehidupan & Bhinneka Tunggal Ika',
          subtitle: 'Simbol Perisai & Pengamalan Sila 1–5, Keragaman Suku/Rumah Adat/Angklung, & Gotong Royong',
          questionRange: 'Soal 1 – 10',
          summary:
            'Menghubungkan lambang perisai Garuda Pancasila dengan pengamalan nyata Sila 1–5, mengenal ragam suku (Jawa, Gayo Aceh, Batak Sumut, Suku Peranakan), rumah adat (Joglo) & Angklung, serta semangat Bhinneka Tunggal Ika dari Kitab Sutasoma.',
          keyPoints: [
            'Simbol & Nilai Sila 1–5 (Soal 1–3): Sila 1 Bintang Emas (Ketuhanan/berdoa), Sila 2 Rantai Emas (Kemanusiaan/menolong teman sakit), Sila 3 Pohon Beringin (Persatuan/menghargai perbedaan logat & gotong royong), Sila 4 Kepala Banteng (Musyawarah mufakat), Sila 5 Padi dan Kapas (Keadilan & hidup hemat).',
            'Keragaman Budaya & Bhinneka Tunggal Ika (Soal 4–10): Suku Gayo (Aceh), Batak (Sumut), Jawa (Sidoarjo/Jateng/Jatim); Suku Peranakan hasil perbauran budaya (Tionghoa-Peranakan, Betawi). Rumah Joglo (Jatim/Jateng), Angklung bambu (Jawa Barat). Semboyan "Bhinneka Tunggal Ika" (berbeda-beda tetapi tetap satu jua) dari Kitab Sutasoma karya Mpu Tantular.'
          ],
          illustratedTable: {
            caption: 'Tabel Lambang, Makna Sila Pancasila, & Keragaman Nusantara',
            headers: ['Sila / Budaya', 'Lambang / Asal Daerah', 'Contoh Pengamalan / Ciri', 'Soal'],
            rows: [
              {
                cols: ['Sila 1 & Sila 2', 'Bintang Emas · Rantai Emas', 'Berdoa & toleransi · Menjenguk teman sakit tulus', 'Soal 1–2'],
                badge: 'SILA 1–2',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Sila 3, 4, & 5', 'Beringin · Banteng · Padi Kapas', 'Gotong royong · Musyawarah mufakat · Hemat/adil', 'Soal 3, 9–10'],
                badge: 'SILA 3–5',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Suku, Rumah, & Musik', 'Gayo/Batak · Joglo · Angklung', 'Bhinneka Tunggal Ika (Kitab Sutasoma Mpu Tantular)', 'Soal 4–8'],
                badge: 'BUDAYA',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Pemerintahan Desa/Kelurahan & Lingkungan Sekitar Sidoarjo',
          subtitle: 'Kades vs Lurah ASN, Tugas Sekdes/BPD/Kadus, Pemimpin Demokratis, & Kenampakan Alam/Buatan',
          questionRange: 'Soal 11 – 18',
          summary:
            'Membedakan sistem pemerintahan Desa (dipilih warga) dengan Kelurahan (Lurah ASN diangkat Bupati/Wali Kota atas usul Camat), mengenal tugas Sekdes & BPD, serta membedakan kenampakan alam dan buatan termasuk menjaga sungai delta Sidoarjo.',
          keyPoints: [
            'Desa vs Kelurahan & Perangkatnya (Soal 11–15): Kepala Desa dipilih warga (Pilkades); Lurah adalah ASN yang diangkat Bupati/Wali Kota atas usul Camat. Sekretaris Desa mengurus administrasi/arsip desa; BPD menampung aspirasi warga dan menyusun peraturan desa; pemimpin adil bermusyawarah terbuka.',
            'Kenampakan Alam vs Buatan (Soal 16–18): Kenampakan alam terbentuk alami (sungai, gunung, laut, pantai); kenampakan buatan dibuat manusia (bendungan, jembatan tol, pelabuhan, taman kota). Warga Sidoarjo menjaga kebersihan Kali Porong/Kali Surabaya & menanam mangrove pesisir.'
          ]
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Aturan, Empat Norma Masyarakat, serta Hak & Kewajiban',
          subtitle: 'Aturan Tidak Tertulis, 4 Norma & Sanksinya, Musyawarah Kelas, & Dahulukan Kewajiban',
          questionRange: 'Soal 19 – 30',
          summary:
            'Membedakan aturan tertulis dan tidak tertulis, menguasai empat macam norma (Agama, Kesusilaan, Kesopanan, Hukum) beserta sumber dan sanksinya, serta menerapkan keseimbangan melaksanakan kewajiban sebelum menuntut hak.',
          keyPoints: [
            'Aturan & 4 Norma (Soal 19–24): Aturan tidak tertulis di rumah = ketuk pintu, salam, pamit. Norma Agama (kitab suci, sanksi dosa), Norma Kesusilaan (hati nurani jujur, sanksi menyesal), Norma Kesopanan (tata pergaulan seperti membungkuk lewat depan guru, sanksi celaan), Norma Hukum (undang-undang negara wajib helm, sanksi tegas denda/penjara). Aturan kelas dimusyawarahkan agar ditaati sadar.',
            'Hak & Kewajiban Seimbang (Soal 25–30): Laksanakan KEWAJIBAN terlebih dahulu baru menerima HAK. Hak anak di rumah = kasih sayang, makan bergizi, pendidikan; Kewajiban murid di sekolah = pakai seragam rapi, tepat waktu, piket -> berhak belajar di kelas bersih. Di masyarakat = jangan coret tembok atau buang sampah ke selokan.'
          ],
          illustratedTable: {
            caption: 'Tabel Empat Norma Masyarakat & Contoh Kewajiban vs Hak',
            headers: ['Norma / Kaidah', 'Sumber & Sanksinya', 'Contoh Penerapan Siswa', 'Soal'],
            rows: [
              {
                cols: ['Agama & Kesusilaan', 'Wahyu Tuhan (dosa) · Hati nurani (menyesal)', 'Rajin beribadah · Berkata jujur & tidak menyontek', 'Soal 20–21'],
                badge: 'BATIN/IMAN',
                badgeColor: '#059669'
              },
              {
                cols: ['Kesopanan & Hukum', 'Pergaulan (celaan) · Negara (denda/penjara)', 'Ucap permisi ke guru · Pakai helm SNI di jalan', 'Soal 22–23'],
                badge: 'SOSIAL/UU',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Kewajiban -> Hak', 'Dahulukan tugas sebelum menuntut hak', 'Piket kelas bersih -> berhak belajar nyaman', 'Soal 25–29'],
                badge: 'SEIMBANG',
                badgeColor: '#2563eb'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Pancasila, Budaya, & Pemerintahan Daerah',
          points: [
            'Sila 1 Bintang, Sila 2 Rantai, Sila 3 Beringin, Sila 4 Kepala Banteng, Sila 5 Padi Kapas.',
            'Kepala Desa dipilih langsung warga; Lurah berstatus ASN diangkat Bupati/Wali Kota atas usul Camat.'
          ]
        },
        {
          title: '4 Norma Masyarakat & Hak–Kewajiban',
          points: [
            'Norma Hukum paling tegas memaksa (denda/penjara); Kesusilaan berasal dari hati nurani.',
            'Kewajiban harus dilaksanakan dengan penuh tanggung jawab sebelum menuntut hak.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Jembatan Hafal 4 Norma & Sumbernya',
          content: 'Agama = Kitab Suci | Kesusilaan = Hati Nurani | Kesopanan = Adat Pergaulan | Hukum = Undang-Undang Negara.'
        },
        {
          label: 'Rumus Kades vs Lurah & Hak vs Kewajiban',
          content: 'Kades = dipilih warga desa | Lurah = ASN diangkat Bupati/Wali Kota | Jalankan KEWAJIBAN dulu -> terima HAK.'
        }
      ],
      mindsetTips: [
        'Jangan tertukar Sila ke-2 (Rantai Emas: menolong sesama manusia) dengan Sila ke-5 (Padi Kapas: adil bagi semua & hemat).',
        'Saat menjawab soal norma, kenali asal sanksinya: hati menyesal (kesusilaan), ditegur/malu warga (kesopanan), atau polisi/denda (hukum).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Pendidikan Pancasila Kelas IV SD (Yusnawan Lubis & Dwi Nanta Priharto, Kemendikbudristek)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Portal Resmi Pembinaan Ideologi Pancasila & Nilai Kebangsaan',
          publisher: 'Badan Pembinaan Ideologi Pancasila (BPIP RI)',
          url: 'https://bpip.go.id/'
        },
        {
          title: 'Profil Pemerintahan Desa/Kelurahan & Lingkungan Kabupaten Sidoarjo',
          publisher: 'Pemerintah Kabupaten Sidoarjo & Gramedia Literasi',
          url: 'https://www.sidoarjokab.go.id/'
        }
      ]
    }
  },

  // =========================================================================
  // 10. SENI RUPA
  // =========================================================================
  {
    id: 'seni',
    name: 'Seni Rupa',
    shortName: 'Seni Rupa',
    speechLang: 'id-ID',
    blockColor: '#7c3aed',
    blockBorder: '#5b21b6',
    description:
      'Unit 1–5 Seni Rupa Kemendikdasmen: Menggambar Rumah Tetangga (Perspektif), Busana, Daur Ulang 3R, Tekstur Frottage, Bendera Hias (Ritme), Dekoratif, & Karya 2D/3D.',
    studyGuide: {
      summary:
        'Materi Seni Rupa Kelas 4 Semester Ganjil Kurikulum Merdeka (Buku Panduan Guru Kemendikdasmen karya Samuel Indratma & Faisal Kamandobat) mencakup seluruh Unit 1–5 sesuai 30 soal: Menggambar Sketsa & Perspektif Rumah Tetangga, Desain Busana, Bendera Hias (Ritme) & Seni Dekoratif, Warna Sekunder, K3 Cutter, Bahan Lunak–Keras & Pewarna Kering–Basah, Daur Ulang 3R Plastik, Unsur Rupa & Frottage, hingga Karya 2D vs 3D, Kolase–Mozaik–Grattage, & Apresiasi.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1 (Unit 1, 4, 5): Sketsa, Perspektif Rumah, Busana, Bendera Hias, & Dekoratif',
          subtitle: 'Sketsa Schedios, Perspektif Rumah Tetangga, 3 Busana, Ritme Bendera Hias, Motif Dekoratif, & K3',
          questionRange: 'Soal 1 – 10',
          summary:
            'Mengenal sketsa awal (pensil 2B & penghapus) tanpa menjiplak, kaidah perspektif menggambar rumah tetangga, kategori busana formal/kasual/cosplay, keseimbangan simetris, prinsip ritme bendera hias, ragam motif dekoratif, warna sekunder, serta keselamatan kerja cutter.',
          keyPoints: [
            'Sketsa & Perspektif Unit 1 (Soal 1–3, 6): Sketsa ("schedios") dibuat memakai pensil 2B & penghapus lentur tanpa menjiplak karya orang. Perspektif rumah tetangga: objek dekat digambar lebih besar, makin jauh makin kecil menuju cakrawala. Keseimbangan simetris = sisi kiri & kanan sumbu tengah sama persis.',
            'Busana, Unit 4 Bendera Hias, & Unit 5 Dekoratif (Soal 4–5, 7–10): Busana Formal (acara resmi), Kasual (santai harian), Cosplay (atribut karakter fiksi). Bendera hias menonjolkan ritme/pengulangan bentuk & warna kontras. Seni dekoratif menghias benda (taplak, teralis) memakai motif flora/fauna/geometris yang digayakan. Kuning + Biru = Hijau. K3 cutter: wajib alas potong (cutting mat), penggaris besi, dorong menjauhi badan.'
          ],
          illustratedTable: {
            caption: 'Tabel Unit 1, 4, 5: Perspektif, Desain Busana, Warna, & Keselamatan K3',
            headers: ['Materi Seni Rupa', 'Konsep / Aturan Utama', 'Contoh Penerapan Soal', 'Soal'],
            rows: [
              {
                cols: ['Perspektif & Simetris', 'Dekat besar, jauh kecil · Kiri=kanan', 'Rumah tetangga berjarak & rumah adat simetris', 'Soal 3, 6'],
                badge: 'UNIT 1',
                badgeColor: '#7c3aed',
                highlight: true
              },
              {
                cols: ['3 Kategori Busana', 'Formal (resmi) · Kasual (harian) · Cosplay', 'Kostum pahlawan berjubah/topeng = cosplay', 'Soal 4–5'],
                badge: 'BUSANA',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Bendera Hias & Dekoratif', 'Ritme berulang · Motif flora/fauna/geometris', 'Hias taplak/teralis · Kuning + Biru = Hijau', 'Soal 7–9'],
                badge: 'UNIT 4–5',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2 (Unit 2 & 3): Bahan, Pewarna, Daur Ulang 3R, Unsur Rupa, & Frottage',
          subtitle: 'Butsir Tanah Liat, Cat Air vs Akrilik, Teknik Resist, 3R Recycle Plastik, 5 Unsur Rupa, & Frottage',
          questionRange: 'Soal 11 – 20',
          summary:
            'Memilih alat pembentuk bahan lunak (butsir) & keras (cutter), membedakan pewarna kering vs basah serta cat air vs akrilik, mengolah limbah plastik dengan prinsip Recycle 3R, dan mempraktikkan unsur tekstur lewat teknik frottage.',
          keyPoints: [
            'Bahan & Pewarna (Soal 11–15): Bahan lunak (tanah liat/plastisin) dibentuk memakai butsir; karton tebal dipotong cutter. Pewarna kering (pensil warna, krayon) tanpa pengencer; basah (cat air transparan, cat akrilik opaque pekat & cepat kering di plastik/kanvas). Teknik resist: lilin krayon menolak cat air.',
            'Unit 2 Daur Ulang 3R & Unit 3 Tekstur Frottage (Soal 16–20): Mengubah botol/sedotan bekas menjadi pot bunga menerapkan prinsip Recycle (mengurangi limbah & melatih kreativitas). Unsur rupa: titik (unsur terkecil), garis, bidang, warna, tekstur (nyata vs semu terlihat kasar di gambar padahal kertas halus). Teknik frottage = menggosok kertas di atas daun/koin bertekstur dengan pensil/krayon.'
          ],
          illustratedTable: {
            caption: 'Tabel Pewarna, Teknik Resist, Daur Ulang 3R, & Tekstur Frottage',
            headers: ['Teknik / Media', 'Ciri Khas Bahan', 'Contoh Penggunaan Soal', 'Soal'],
            rows: [
              {
                cols: ['Cat Air vs Akrilik', 'Cat air = transparan | Akrilik = opaque pekat', 'Botol plastik/kertas tebal paling pas pakai akrilik', 'Soal 13–14'],
                badge: 'PEWARNA',
                badgeColor: '#d97706'
              },
              {
                cols: ['Mixed Media Resist & 3R', 'Lilin krayon tolak air · Olah limbah plastik', 'Pot bunga dari botol bekas = Recycle (3R)', 'Soal 15–17'],
                badge: 'UNIT 2',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Tekstur Semu & Frottage', 'Semu = kesan mata | Frottage = teknik gosok', 'Letak daun/koin bawah HVS lalu arsir samping', 'Soal 18–20'],
                badge: 'UNIT 3',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Karya 2D vs 3D, Kolase–Mozaik–Grattage, Proporsi, & Apresiasi',
          subtitle: 'Karya Dwimatra vs Trimatra (Diorama & Instalasi), Kolase vs Mozaik, Grattage, Maket & Apresiasi',
          questionRange: 'Soal 21 – 30',
          summary:
            'Membedakan karya 2D dan 3D (termasuk diorama & seni instalasi ruang), membedakan kolase vs mozaik serta teknik kerik grattage, menjaga prinsip proporsi dan keamanan bahan limbah SD, susunan struktur maket rumah, serta apresiasi santun.',
          keyPoints: [
            'Karya 2D vs 3D & Instalasi (Soal 21–24): Karya 2D (panjang & lebar, dilihat dari depan: lukisan, batik tulis, poster, kaligrafi). Karya 3D (bervolume, segala arah: patung, gerabah, diorama miniatur dalam kotak, serta seni instalasi yang merakit benda mengisi satu ruang pamer).',
            'Kolase, Mozaik, Grattage, & Proporsi (Soal 25–30): Kolase = tempel ANEKA bahan berbeda (daun, biji, kancing, kain); Mozaik = kepingan SEJENIS (pecahan keramik/kertas warna). Grattage = tumpuk krayon cerah + hitam lalu kerik dengan tusuk tumpul. Proporsi = perbandingan ukuran wajar antar objek. Hindari kaca tajam/kaleng berkarat; susun maket rumah dari atap -> dinding -> alas; apresiasi karya teman dengan pujian & saran sopan.'
          ]
        }
      ],
      keyPoints: [
        {
          title: 'Perspektif, Dekoratif, 3R, & Tekstur Frottage',
          points: [
            'Objek dekat digambar besar, objek jauh makin kecil (perspektif rumah tetangga).',
            'Kuning + Biru = Hijau; Merah + Kuning = Jingga; Merah + Biru = Ungu.',
            'Teknik frottage memindahkan tekstur daun/koin ke kertas lewat gosokan pensil.'
          ]
        },
        {
          title: 'Perbandingan 2D vs 3D & Teknik Menempel',
          points: [
            '2D (lukisan, poster, batik, kaligrafi) vs 3D (patung, gerabah, diorama, instalasi ruang).',
            'Kolase memakai aneka ragam bahan; Mozaik menyusun kepingan kecil dari bahan sejenis.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Pencampuran Warna Sekunder & Alat Khas',
          content: 'Merah+Kuning=Jingga · Kuning+Biru=Hijau · Merah+Biru=Ungu | Butsir = tanah liat | Cutter + Alas = kardus tebal.'
        },
        {
          label: 'Beda Kolase, Mozaik, Frottage, & Grattage',
          content: 'Kolase = aneka bahan | Mozaik = keping sejenis | Frottage = gosok benda bertekstur | Grattage = kerik 2 lapis krayon.'
        }
      ],
      mindsetTips: [
        'Bedakan sifat Cat Air (transparan tembus pandang) vs Cat Akrilik (pekat/opaque & menempel kuat di plastik/kayu).',
        'Ingat selalu Diorama (miniatur dalam kotak) dan Instalasi (rakitan mengisi ruang) termasuk karya 3 dimensi.'
      ],
      officialSources: [
        {
          title: 'Buku Panduan Guru Seni Rupa Kelas IV SD (Samuel Indratma & Faisal Kamandobat, Kemendikbudristek)',
          publisher: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikdasmen)',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Artikel Unsur-Unsur Seni Rupa, Tekstur, Warna, & Teknik Berkarya',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/unsur-unsur-seni-rupa'
        },
        {
          title: 'Koleksi & Literasi Seni Rupa 2 Dimensi dan 3 Dimensi Nusantara',
          publisher: 'Galeri Nasional Indonesia & Gramedia Literasi',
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
