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
      'Lihat Sekitar Bab 1–4 Kemendikdasmen: "Tak Muat Lagi", "Kepala Suku Len", "Ada Vampir di Rumah Ini", "Awas!", "Dikenal karena Menari", & "Tepuk Bulu".',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Buku Siswa "Bahasa Indonesia: Lihat Sekitar" Kelas 4 Kemendikdasmen & Modul Sidoarjo dalam bahasa 1 tarikan napas, terpadu dengan 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Sudah Besar ("Tak Muat Lagi" & "Suka dan Tidak Suka")',
          subtitle: 'Unsur SPOK, Kalimat Transitif–Intransitif & Pasif, Fobia, KBBI, serta Sinonim–Antonim',
          questionRange: 'Soal 1 – 7',
          summary: 'Lala tumbuh besar di "Tak Muat Lagi", makna kata KBBI & fobia, sinonim–antonim, serta struktur SPOK kalimat transitif–intransitif.',
          keyPoints: [
            'Transitif berunsur S-P-O dan dapat diubah jadi kalimat pasif (di-); Intransitif berpola S-P/S-P-K tanpa Objek.',
            'Sinonim = persamaan makna; Antonim = pertentangan makna; fobia = ketakutan berlebihan tak wajar.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Bacaan Asli, KBBI, & Kalimat Transitif–Intransitif',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Kaidah Penting', 'Contoh & Soal'],
            rows: [
              {
                cols: ['"Tak Muat Lagi"', 'Cerita Lala tumbuh besar', 'Baju polkadot sesak, ikhlas beri ke Kiki', 'Lala wariskan baju ke adik (Soal 1)'],
                badge: 'BACAAN',
                badgeColor: '#dc2626'
              },
              {
                cols: ['Fobia & Entri KBBI', 'Takut berlebih & makna baku', 'Hambat aktivitas (araknofobia); cek kata dasar', 'Konsentrasi = pusatkan pikiran (Soal 2, 6)'],
                badge: 'KBBI',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Sinonim & Antonim', 'Sama makna vs lawan makna', 'Kata sepadan (sinonim) >< bertentangan (antonim)', 'Gemar = suka; Pemberani >< penakut (Soal 5)'],
                badge: 'MAKNA',
                badgeColor: '#d97706'
              },
              {
                cols: ['Transitif & Pasif (SPO)', 'Kalimat aktif perlu Objek (O)', 'Predikat prefiks me- dapat diubah pasif di-', 'Ibu menjahit baju; Kamar dirapikan (Soal 3, 7)'],
                badge: 'OBJEK',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Kalimat Intransitif', 'Kalimat lengkap tanpa Objek', 'Pola S–P atau S–P–K, tak bisa dipasifkan', 'Bunga melati bermekaran di taman (Soal 4)'],
                badge: 'NO OBJEK',
                badgeColor: '#7c3aed'
              }
            ],
            note: 'Uji cepat transitif: balik ke kalimat pasif berawalan di-. Jika logis ("baju dijahit Ibu"), itu transitif.'
          },
          mindsetTip: 'Cek kata setelah predikat me-: jika ada benda yang dikenai tindakan (Objek), itu kalimat transitif.'
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Di Bawah Atap ("Kepala Suku Len" & "Ada Vampir di Rumah Ini")',
          subtitle: 'Homonim, Vampir Listrik (Steker), Prefiks me- (Luluh K-T-S-P), & Alomorf ber-',
          questionRange: 'Soal 8 – 15',
          summary: 'Memahami homonim ("sukulen"), hemat energi cabut steker, peluluhan prefiks me- (K-T-S-P), serta alomorf prefiks ber-.',
          keyPoints: [
            'Prefiks me- meluluhkan konsonan tunggal K-T-S-P, KECUALI gugus konsonan (tr-, pr-, kr-).',
            'Vampir listrik = arus daya siaga dari steker yang tetap menancap di stopkontak meski alat mati.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Homonim, Steker Listrik, & Prefiks me-/ber-',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Kaidah Penting', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Homonim & Suku Len', 'Sama ejaan/lafal, beda arti', 'Arti ikut konteks; Tigor kira sukulen nama suku', 'Bisa (mampu/racun); Rapat (diskusi/dekat) (Soal 8–10)'],
                badge: 'HOMONIM',
                badgeColor: '#d97706'
              },
              {
                cols: ['Vampir Listrik (Steker)', 'Boros listrik posisi siaga', 'Steker tetap menancap di stopkontak saat mati', 'Cabut steker usai pakai (Soal 11, 30)'],
                badge: 'HEMAT',
                badgeColor: '#059669'
              },
              {
                cols: ['Prefiks me- (K-T-S-P)', 'Konsonan tunggal K-T-S-P luluh', 'Huruf awal lebur saat bertemu imbuhan me-', 'sapu->menyapu; kunci->mengunci (Soal 12–13)'],
                badge: 'LULUH',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Gugus & Alomorf ber-', 'Kebal luluh & variasi ber-', 'tr-/pr- tetap; ber+ajar=belajar, ber+kerja=bekerja', 'mentraktir; memproses (Soal 14–15)'],
                badge: 'IMBUHAN',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Lihat Sekitar ("Awas!" & "Jauh dan Dekat")',
          subtitle: 'Majemuk Setara, Argumentasi–Deskripsi, Preposisi di vs di-, Tanda Petik, Rambu, & Denah',
          questionRange: 'Soal 16 – 22',
          summary: 'Konjungsi majemuk setara, paragraf argumentasi vs deskripsi, preposisi di vs imbuhan di-, tanda petik EYD V, rambu, dan denah.',
          keyPoints: [
            'Preposisi "di" tempat dipisah (di dapur); imbuhan pasif "di-" dirangkai (digoreng).',
            'Warna rambu "Awas!": Kuning = peringatan, Merah = larangan, Biru = perintah, Hijau = petunjuk.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Paragraf, Ejaan EYD V, Rambu, & Denah',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Kaidah Penting', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Majemuk Setara', 'Dua klausa setara berkonjungsi', 'Konjungsi: dan (gabung), sedangkan/tetapi (lawan)', 'Lala baca, sedangkan Kiki gambar (Soal 16)'],
                badge: 'MAJEMUK',
                badgeColor: '#7c3aed'
              },
              {
                cols: ['Argumentasi & Deskripsi', 'Alasan logis vs lukisan indra', 'Argumen pakai bukti; Deskripsi libat pancaindra', 'Wajib helm; Ramai jalan ("Jauh & Dekat") (Soal 17–18)'],
                badge: 'PARAGRAF',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Preposisi di & Petik', 'Tempat/pasif & kalimat langsung', 'Tempat pisah, pasif gabung; koma + huruf kapital', 'di dapur · digoreng · Kak Lita, "Cabut!" (Soal 19–20)'],
                badge: 'EYD V',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Rambu & Mata Angin', 'Warna rambu & arah pada denah', 'Kuning=awas, Merah=larang; Utara di atas denah', 'Rambu kuning zebra cross; rute sekolah (Soal 21–22)'],
                badge: 'RAMBU',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4: Meliuk dan Menerjang ("Dikenal karena Menari" & "Tepuk Bulu")',
          subtitle: 'Ide Pokok–Pendukung, Surat Pribadi, ADiKSiMBa, Majas Personifikasi, & Poster Persuasif',
          questionRange: 'Soal 23 – 30',
          summary: 'Ide pokok (deduktif/induktif) & ide pendukung, surat pribadi, wawancara ADiKSiMBa, majas personifikasi, dan poster persuasif.',
          keyPoints: [
            'Majas personifikasi menghidupkan benda mati seolah bertindak seperti manusia.',
            'Wawancara mempertemukan pewawancara dan narasumber berpedoman daftar tanya ADiKSiMBa.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 4: Ide Pokok, Wawancara, Personifikasi, & Poster',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Kaidah Penting', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Ide Pokok & Pendukung', 'Gagasan utama & penjelas', 'Di kalimat utama (deduktif awal/induktif akhir)', 'Olehsari lestarikan Tari Seblang (Soal 23)'],
                badge: 'PARAGRAF',
                badgeColor: '#059669'
              },
              {
                cols: ['Surat & ADiKSiMBa', 'Surat kerabat & tanya narasumber', 'Tanggal/salam; Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana', 'Mengapa (sebab); Bagaimana (proses) (Soal 24–26)'],
                badge: 'WAWANCARA',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Majas Personifikasi', 'Benda mati hidup bak manusia', 'Benda mati melakukan kata kerja makhluk hidup', 'Kok menari lincah di atas net ("Tepuk Bulu") (Soal 27–28)'],
                badge: 'MAJAS',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Prosedur & Poster', 'Langkah kerja & imbauan persuasif', 'Baca utuh, catat inti; kalimat persuasif singkat', '"Matikan lampu & cabut kabel!" (Soal 29–30)'],
                badge: 'POSTER',
                badgeColor: '#d97706'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Inti Tata Bahasa & Literasi Kelas 4',
          points: [
            'Transitif berunsur S-P-O dan bisa dipasifkan (di-); Intransitif utuh tanpa Objek.',
            'Prefiks me- meluluhkan konsonan tunggal K-T-S-P; gugus konsonan (tr-, pr-) tetap.',
            'Preposisi di tempat dipisah (di rumah); imbuhan pasif di- digabung (ditulis).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus K-T-S-P & Preposisi "di"',
          content: 'me- + K/T/S/P tunggal = luluh (menyapu) | di + tempat = pisah (di dapur) | di- + kerja = gabung (digoreng).'
        },
        {
          label: 'Majas Personifikasi & ADiKSiMBa',
          content: 'Benda mati + aktivitas manusia = Personifikasi | ADiKSiMBa = Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana.'
        }
      ],
      mindsetTips: [
        'Baca teks bacaan sampai kalimat akhir sebelum menyimpulkan ide pokok atau amanat cerita.',
        'Periksa tanda koma sebelum petik buka, huruf kapital awal petikan, dan titik di dalam petik penutup.'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Bahasa Indonesia: Lihat Sekitar Kelas IV SD (Eva Yulia Nukman & Cicilia Erni S.)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Pedoman Umum Ejaan Bahasa Indonesia (EYD V) & KBBI Daring',
          publisher: 'Badan Bahasa Kemendikdasmen',
          url: 'https://ejaan.kemendikdasmen.go.id/'
        },
        {
          title: 'Kalimat Transitif–Intransitif & Majas Personifikasi',
          publisher: 'Gramedia Literasi',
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
      'My Next Words Grade 4 Units 1–7: Present Continuous, Numbers 50–100, Rooms & Prepositions, Kitchen/Bathroom Objects, Can/Can’t, Telling Time, & Shapes.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli "My Next Words Grade 4" (EYLC Team Kemendikdasmen) ditulis ringkas 1 tarikan napas meliputi grammar, kosakata, dan 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1 (Unit 1–2): Activities Now, Cardinal Numbers 50–100, & Daily Routine',
          subtitle: 'Present Continuous (am/is/are + V-ing), There is/are, Numbers 50–100, & Morning Habit',
          questionRange: 'Soal 1 – 8',
          summary: 'Present Continuous Tense, Cardinal Numbers 50–100 dengan There are/How many, dan Simple Present rutinitas pagi.',
          keyPoints: [
            'Present Continuous = Subject + to be (am/is/are) + Verb-ing untuk kegiatan yang sedang berlangsung.',
            'Simple Present subjek tunggal (He/She/Joshua) memakai Verb-s/-es (studies, has breakfast).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Present Continuous, Numbers 50–100, & Morning Routine',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Rumus / Kaidah Baku', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Present Continuous Tense', 'Kejadian sedang terjadi sekarang', 'I am · He/She is · You/We/They are + Verb-ing', 'Made is reading; They are playing (Soal 1–2)'],
                badge: 'NOW',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['Cardinal Numbers 50–100', 'Angka & jumlah benda jamak', 'Pakai tanda (-); There are / How many...?', '78 seventy-eight; 67+15=82 eighty-two (Soal 3–5)'],
                badge: 'NUMBERS',
                badgeColor: '#059669'
              },
              {
                cols: ['Morning Activities', 'Kegiatan pagi sebelum sekolah', 'Make the bed (rapikan kasur), put on uniform', 'Have dinner malam bukan kegiatan pagi (Soal 6–7)'],
                badge: 'MORNING',
                badgeColor: '#d97706'
              },
              {
                cols: ['Simple Present Tense', 'Kebiasaan rutin berulang harian', 'He/She/Nama pakai V-s/es (studies, has)', 'Joshua has breakfast at six o’clock (Soal 8)'],
                badge: 'HABIT',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2 (Unit 3–5): Rooms, Prepositions of Place, & Household Habits',
          subtitle: 'Rooms in the House, Things in Rooms, Adjectives (Clean/Messy), & Doesn’t + V1',
          questionRange: 'Soal 9 – 16',
          summary: 'Fungsi ruang rumah, Things in Bedroom (pillow, bolster, wardrobe), Prepositions of Place, Adjectives, dan Doesn’t + V1.',
          keyPoints: [
            'Prepositions of Place: in (dalam), on (atas), under (bawah), beside (samping), between (di antara dua), behind (belakang).',
            'Kalimat negatif Simple Present subjek tunggal He/She/Made memakai "does not (doesn’t) + Verb 1 polos".'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Rooms, Prepositions of Place, & Simple Present (-)',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Aturan Baku', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Rooms in the House', 'Fungsi ruangan di rumah', 'Living (tamu), dining (makan), garage (parkir)', 'Welcome guests in living room (Soal 9, 16)'],
                badge: 'ROOMS',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Prepositions of Place', 'Kata depan letak benda/ruang', 'in, on, under, beside, between, behind, in front of', 'On desk, under bed, between rooms (Soal 10, 13)'],
                badge: 'POSISI',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Adjectives (Clean/Tidy)', 'Kata sifat kondisi ruangan', 'Clean & tidy (bersih rapi) >< dirty & messy', 'Sweeps & folds clothes -> clean & tidy (Soal 11)'],
                badge: 'ADJECTIVE',
                badgeColor: '#d97706'
              },
              {
                cols: ['Negative Doesn’t + V1', 'Kebiasaan positif & negatif', 'He/She (+) V-s/es; (-) doesn’t + V1 tanpa -s', 'Mom cooks; He doesn’t watch TV (Soal 12, 14–15)'],
                badge: 'GRAMMAR',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3 (Unit 6–7 + Time): Kitchen/Bathroom, Modal Can/Can’t, & Telling Time',
          subtitle: 'Objects in Kitchen/Bathroom, Modal Auxiliary Can/Can’t, Past/To, & Ante/Post Meridiem',
          questionRange: 'Soal 17 – 23',
          summary: 'Alat dapur vs kamar mandi, Modal Auxiliary can/can’t + V1, Telling Time (o’clock/past/to), dan a.m. vs p.m.',
          keyPoints: [
            'Modal "can / can’t" selalu diikuti kata kerja dasar V1 ("Made can make a fried egg").',
            'a.m. (Ante Meridiem = 00.00–11.59 pagi) vs p.m. (Post Meridiem = 12.00–23.59 siang–malam).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Kitchen–Bathroom, Can/Can’t, & Telling Time',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Rumus / Aturan Baku', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Kitchen & Bathroom', 'Alat masak vs alat mandi', 'Kitchen: stove, frying pan; Bath: dipper, soap, towel', 'Soap, towel & toothbrush di bathroom (Soal 17, 23)'],
                badge: 'OBJECTS',
                badgeColor: '#059669'
              },
              {
                cols: ['Modal Can / Can’t', 'Kemampuan melakukan sesuatu', 'Subject + can / can’t + Verb 1 polos', 'Made can make a fried egg (Soal 18)'],
                badge: 'MODAL',
                badgeColor: '#7c3aed'
              },
              {
                cols: ['Telling Time (Past/To)', 'Cara baca jam tepat/lebih/kurang', ':00 o’clock; <=30 past; >30 to [jam+1]', '07.50 ten to eight; 08.45 quarter to nine (Soal 19–21)'],
                badge: 'CLOCK',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['a.m. & p.m. Notation', 'Ante & Post Meridiem waktu', 'a.m. pagi (00.00–11.59); p.m. siang–malam', 'Have lunch at 12.30 p.m. noon (Soal 22)'],
                badge: 'AM / PM',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4 (Pengayaan): Taste, Texture, Polite Borrowing, & 2D/3D Shapes',
          subtitle: 'Food Taste, Surface Texture, Polite Request Response, serta 2D & 3D Geometric Shapes',
          questionRange: 'Soal 24 – 30',
          summary: 'Kosakata rasa makanan, tekstur benda, ungkapan sopan meminjam mainan, serta bangun datar 2D & ruang 3D.',
          keyPoints: [
            'Food Taste: sweet (manis), sour (asam), salty (asin), bitter (pahit); Texture: soft, fluffy, rough.',
            '2D Shapes = circle, rectangle, square; 3D Shapes = sphere (bola), cylinder (tabung), cube.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 4: Taste, Texture, Polite Request, & 2D/3D Shapes',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Padanan Arti', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Food Taste (Rasa)', 'Empat rasa makanan & buah', 'sweet (manis), sour (asam), salty (asin), bitter', 'Lemon & tamarind taste sour (Soal 24)'],
                badge: 'TASTE',
                badgeColor: '#d97706'
              },
              {
                cols: ['Texture & Toys', 'Sifat permukaan & deskripsi', 'soft/fluffy (empuk), rough (kasar), light brown', 'Bread is fluffy & soft; plushie bear (Soal 25, 30)'],
                badge: 'TEXTURE',
                badgeColor: '#059669'
              },
              {
                cols: ['Polite Borrowing', 'Izin sopan meminjam barang', 'Tanya "May I borrow..."; Jawab "Sure, here you are"', 'Borrow Budi’s colorful kite (Soal 26)'],
                badge: 'POLITE',
                badgeColor: '#7c3aed'
              },
              {
                cols: ['2D & 3D Shapes', 'Bangun datar (2D) & ruang (3D)', '2D: circle, rectangle; 3D: sphere, cylinder', 'Door = rectangle; drum = cylinder (Soal 27–29)'],
                badge: 'SHAPES',
                badgeColor: '#2563eb',
                highlight: true
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Rumus Inti Grammar & Waktu Inggris',
          points: [
            'Present Continuous: am/is/are + V-ing | Simple Present (-) tunggal: doesn’t + V1.',
            'Menit >30 pakai "to" menuju jam berikutnya: 07.50 = ten to eight; 08.45 = a quarter to nine.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Jam & To Be',
          content: ':00 o’clock · :15 quarter past · :30 half past · :45 quarter to [jam+1] || I am · He/She is · You/We/They are.'
        },
        {
          label: 'Modal Can & Simple Present',
          content: 'Subject + can / can’t + Verb 1 polos | He/She (+) V-s/es; (-) doesn’t + Verb 1 polos.'
        }
      ],
      mindsetTips: [
        'Cek jumlah subjek: 1 orang pakai "is/has/cooks/doesn’t", banyak orang pakai "are/have/cook".',
        'Pada jam "to", tambahkan +1 ke angka jam (07.50 menuju jam 8 = ten to eight).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa My Next Words Grade 4 for Elementary School (EYLC Team)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Panduan Present Continuous Tense & Simple Present Dasar',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/present-continuous-tense'
        },
        {
          title: 'Contoh Kalimat & Penggunaan Present Continuous Tense',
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
      'Tantri Basa Kelas 4 Wulangan 1–4: Geguritan "Sapu Sada" (4W), Gemi Energi & Pacelathon, Lingga–Andhahan, Crita "Guwa Ngerong" & Pandhawa, serta Aksara Jawa.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Buku Paket "Tantri Basa Kelas IV SD/MI" Dinas Pendidikan Jatim & Modul Sidoarjo ing basa cekak 1 tarikan napas tumrap 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Wulangan 1: Guyub Rukun ("Sapu Sada", Geguritan 4W, & Tembung Saroja)',
          subtitle: 'Geguritan Gagrag Anyar, Panggurit, Pada–Gatra, Teknik 4W, Parafrase, & Tembung Saroja',
          questionRange: 'Soal 1 – 8',
          summary: 'Amanat "Sapu Sada", istilah panggurit/pada/gatra, teknik maca 4W, nggancarake (parafrase), gugur gunung, lan tembung saroja.',
          keyPoints: [
            'Geguritan ora kaiket guru gatra, guru wilangan, lan guru lagu; pengarange diarani panggurit/pangripta.',
            '4W maca geguritan = Wicara (lafal cetha), Wirama (lagu), Wirasa (rasa), Wiraga (gerak).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Wulangan 1: Geguritan, 4W, & Tembung Saroja',
            headers: ['Istilah Asli Buku', 'Teges (1 Tarikan Napas)', 'Titikan / Aturan Baku', 'Tuladha & Soal'],
            rows: [
              {
                cols: ['Geguritan & "Sapu Sada"', 'Puisi Jawa gagrag anyar', 'Bebas guru gatra/wilangan/lagu; nyawiji kuwat', 'Panggurit (pangripta); pada (bait) (Soal 1–3)'],
                badge: 'GEGURITAN',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Teknik Maca 4W', 'Patokan maca geguritan becik', 'Wicara, Wirama, Wirasa, lan Wiraga', 'Wicara = cetha pangucapane tembung (Soal 4)'],
                badge: '4W MACA',
                badgeColor: '#dc2626'
              },
              {
                cols: ['Parafrase & Gugur Gunung', 'Nggancarake & gotong royong', 'Owah puisi dadi prosa; tulung-tinulung warga', 'Parafrase; kerja bakti Gelam (Soal 5–6)'],
                badge: 'GUYUB',
                badgeColor: '#059669'
              },
              {
                cols: ['Tembung Saroja', 'Rong tembung padha tegese', 'Digabung bareng kanggo mbangetake teges', 'guyub rukun · saiyeg saeka praya (Soal 7–8)'],
                badge: 'SAROJA',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Wulangan 2: Gemi Energi, Pacelathon, & Unggah-ungguh Basa',
          subtitle: 'Gemi Energi, Teks Pacelathon, Ngoko–Krama Inggil, Lingga–Andhahan, & Tanduk–Tanggap',
          questionRange: 'Soal 9 – 16',
          summary: 'Sikap gemi energi, aturan pacelathon, unggah-ungguh Ngoko–Krama Inggil, tembung lingga–andhahan, lan ukara tanduk–tanggap.',
          keyPoints: [
            'Pacelathon nganggo jeneng paraga, titik loro (:), lan tandha petik ("...").',
            'Ukara Tanduk (ater-ater anuswara m-/n-/ny-/ng-) >< Ukara Tanggap (ater-ater di- / dak- / ko-).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Wulangan 2: Gemi, Pacelathon, Unggah-ungguh, & Tanduk',
            headers: ['Istilah Asli Buku', 'Teges (1 Tarikan Napas)', 'Titikan / Aturan Baku', 'Tuladha & Soal'],
            rows: [
              {
                cols: ['Gemi Energi', 'Irit lan ngati-ati daya', 'Mateni lampu/TV & nutup kran yen ora kanggo', 'Mateni lampu awan & tutup kran (Soal 9)'],
                badge: 'GEMI',
                badgeColor: '#059669'
              },
              {
                cols: ['Teks Pacelathon', 'Guneman wong loro utawa luwih', 'Dialog nganggo titik loro (:) & petik ("...")', 'Bima : "Ibu, kula nyuwun pirsa." (Soal 10–11)'],
                badge: 'DIALOG',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Ngoko & Krama Inggil', 'Unggah-ungguh sopan santun', 'Ngoko Lugu (kanca); Krama Inggil (wong tuwa)', 'turu->sare, mangan->dhahar, lunga->tindak (Soal 12–15)'],
                badge: 'KRAMA',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Ukara Tanduk & Tanggap', 'Kalimat aktif & pasif (di-)', 'Tanduk (anuswara n-); Tanggap (ater-ater di-)', 'nulis surat -> ditulis dening Budi (Soal 16)'],
                badge: 'UKARA',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Wulangan 3: Peduli Lingkungan ("Guwa Ngerong") & Budaya',
          subtitle: 'Crita Rakyat & Unsur Intrinsik, Tembung Kriya–Kahanan, Pandhawa Lima, & Tembang Dolanan',
          questionRange: 'Soal 17 – 23',
          summary: 'Amanat "Guwa Ngerong", unsur intrinsik crita, tembung kriya/kahanan, putra Pandhawa Lima, lan tembang dolanan.',
          keyPoints: [
            'Unsur intrinsik crita: Tema, Paraga, Watak, Latar (papan/wektu), Alur, lan Amanat.',
            'Pandhawa Lima urut tuwa–enom: Yudhistira, Bima, Arjuna, Nakula, lan Sadewa.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Wulangan 3: Crita Rakyat, Jenis Tembung, & Budaya',
            headers: ['Istilah Asli Buku', 'Teges (1 Tarikan Napas)', 'Titikan / Aturan Baku', 'Tuladha & Soal'],
            rows: [
              {
                cols: ['"Guwa Ngerong" & Latar', 'Crita rakyat Tuban & unsur crita', 'Latar = papan/wektu; Amanat = njaga alam', 'Njaga sumber banyu & lingkungan (Soal 17–18)'],
                badge: 'INTRINSIK',
                badgeColor: '#059669'
              },
              {
                cols: ['Tembung Kriya & Kahanan', 'Kata kerja vs kata sifat', 'Kriya = tumindak; Kahanan = sifat barang', 'nyirami (kriya); resik/endah (kahanan) (Soal 19)'],
                badge: 'TEMBUNG',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Pandhawa & Dolanan', '5 putra Pandhu & lagu bocah', 'Satriya utama; piwulang amanah aja sombong', 'Yudhistira–Sadewa; Gundhul Pacul (Soal 20, 23)'],
                badge: 'BUDAYA',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Panel Surya & Kali', 'Energi srengenge & resik kali', 'Cahya srengenge->listrik; ora mbuwang sampah', 'Panel surya SD Sedati; Kali Pucang (Soal 21–22)'],
                badge: 'ALAM',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Wulangan 4: Sregep Makarya ("Loper Koran") & Aksara Jawa',
          subtitle: 'Crita "Loper Koran", 20 Aksara Nglegena/Carakan, Sandhangan Swara, & Panyigeg Wanda',
          questionRange: 'Soal 24 – 30',
          summary: 'Tuladha "Loper Koran", 20 Aksara Jawa Nglegena, Sandhangan Swara (Taling vs Pepet), lan Sandhangan Panyigeg Wanda.',
          keyPoints: [
            '20 Aksara Nglegena: Ha-Na-Ca-Ra-Ka | Da-Ta-Sa-Wa-La | Pa-Dha-Ja-Ya-Nya | Ma-Ga-Ba-Tha-Nga.',
            'Taling (/é/) kanggo "sate"; Pepet (/ê/) kanggo "sega/kelas"; Pangkon mung ing pungkasan ukara.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Wulangan 4: Loper Koran & Aksara Jawa Carakan',
            headers: ['Istilah Asli Buku', 'Teges (1 Tarikan Napas)', 'Titikan / Aturan Baku', 'Tuladha & Soal'],
            rows: [
              {
                cols: ['Crita "Loper Koran"', 'Tuladha bocah sregep makarya', 'Sregep nyambut gawe, jujur, gemati wong tuwa', 'Nrewangi wong tuwa kanthi disiplin (Soal 24)'],
                badge: 'TULADHA',
                badgeColor: '#059669'
              },
              {
                cols: ['Aksara Jawa Nglegena', '20 aksara pokok durung sandhang', '4 larik: Ha..Ka | Da..La | Pa..Nya | Ma..Nga', 'Larik ke-2 = Da-Ta-Sa-Wa-La (Soal 25)'],
                badge: 'CARAKAN',
                badgeColor: '#d97706'
              },
              {
                cols: ['Sandhangan Swara', 'Tandha vokal i, u, é, ê, o', 'Wulu (i), Suku (u), Taling (é), Pepet (ê), Tarung (o)', 'suku (u); sate=taling; sega=pepet (Soal 26–27, 29)'],
                badge: 'SWARA',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Panyigeg Wanda & Pangkon', 'Mateni konsonan pungkasan wanda', 'Layar (-r), Wignyan (-h), Cecak (-ng), Pangkon (akhir)', 'Layar dhuwur (-r); Wignyan tengen (-h) (Soal 28, 30)'],
                badge: 'PANYIGEG',
                badgeColor: '#2563eb'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Inti Unggah-ungguh & Aksara Jawa',
          points: [
            'Matur marang wong tuwa/guru nganggo Krama Alus/Inggil; kanca akrab nganggo Ngoko Lugu.',
            'Layar (-r), Wignyan (-h), Cecak (-ng); Taling (/é/ sate) beda karo Pepet (/ê/ sega).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Sandhangan Aksara Jawa',
          content: 'i=Wulu · u=Suku · é=Taling · ê=Pepet · o=Taling Tarung | -r=Layar · -h=Wignyan · -ng=Cecak.'
        },
        {
          label: 'Urutan Pandhawa Lima',
          content: '1. Yudhistira · 2. Bima · 3. Arjuna · 4. Nakula · 5. Sadewa.'
        }
      ],
      mindsetTips: [
        'Bedakake swara Taling (é kaya sate) lan Pepet (ê kaya sega/kelas) saben maca aksara Jawa.',
        'Ing Krama Inggil, gunakake "nyuwun" kanggo awake dhewe lan "tindak/dhahar/sare" kanggo wong tuwa.'
      ],
      officialSources: [
        {
          title: 'Buku Paket Tantri Basa Kelas IV SD/MI (Dinas Pendidikan Jawa Timur)',
          publisher: 'Portal Pendidikan Kemendikdasmen',
          url: 'https://rumah.pendidikan.go.id/'
        },
        {
          title: 'Pengenalan 20 Aksara Jawa & Sandhangan Lengkap',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/aksara-jawa'
        },
        {
          title: 'Materi Geguritan, Crita Rakyat, & Fabel',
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
      'BTQ Sidoarjo & Tajwid Kemenag: Hijaiah Bersambung (6 Pemisah), Harakat–Tasydid, Nun Sukun/Tanwin, Mim Sukun, Alif Lam, Mad, Lam Jalalah, & Hukum Ra.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Ilmu Tajwid Kemenag RI & Kurikulum BTQ Sidoarjo disusun ringkas 1 tarikan napas meliputi seluruh kaidah dan 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Menulis & Merangkai Huruf Hijaiah Bersambung serta Harakat',
          subtitle: 'Arah Kanan-ke-Kiri, 6 Huruf Pemisah, Posisi Awal–Tengah–Akhir, & Harakat Tasydid',
          questionRange: 'Soal 1 – 7',
          summary: 'Arah menulis Arab kanan-ke-kiri, 6 huruf pemisah, bentuk awal–tengah–akhir, serta harakat sukun dan tasydid/syaddah.',
          keyPoints: [
            '6 huruf pemisah (ا، د، ذ، ر، ز، و) menerima sambungan kanan tetapi PUTUS sambungan ke kiri.',
            'Tasydid/Syaddah (ـّ) membaca huruf ganda; Sukun (ـْ) mematikan huruf.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Rangkai Huruf Hijaiah, 6 Pemisah, & Harakat',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Kaidah Baku', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Arah & Rangkai Kata', 'Tata tulis huruf hijaiah Arab', 'Ditulis dari KANAN ke KIRI berangkai rapat', 'مَ-سْ-جِ-دٌ -> مَسْجِدٌ (Soal 1, 4)'],
                badge: 'ARAH',
                badgeColor: '#059669'
              },
              {
                cols: ['6 Huruf Pemisah', 'Huruf tolak sambung ke kiri', 'Terima kanan, putus kiri: ا، د، ذ، ر، ز، و', 'رَسُوْلٌ (Ra & Wau memutus kiri) (Soal 2, 7)'],
                badge: 'PEMISAH',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Awal–Tengah–Akhir', 'Bentuk huruf ikut letak kata', 'Berubah wujud di awal, tengah, & akhir kata', 'Huruf Kaf tengah ـكـ sambung dua sisi (Soal 3)'],
                badge: 'BENTUK',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Harakat & Tasydid', 'Tanda vokal & konsonan ganda', 'Fathah a, Kasrah i, Dhammah u, Tasydid/Syaddah ganda', 'إِنَّ رَبِّيْ bertasydid (ـّ) ganda (Soal 5–6)'],
                badge: 'HARAKAT',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Hukum Nun Sukun/Tanwin, Mim Sukun, & Alif Lam Ta’rif',
          subtitle: 'Idzhar Halqi & Wajib, Idgham, Iqlab, Ikhfa, Mim Sukun, & Qamariyah–Syamsiyah',
          questionRange: 'Soal 8 – 16',
          summary: 'Lima hukum Nun Sukun/Tanwin (termasuk Izhar Wajib), tiga hukum Mim Sukun, dan Alif Lam Qamariyah vs Syamsiyah.',
          keyPoints: [
            'Idgham Bighunnah (ي ن م و) wajib beda kata; jika satu kata (الدُّنْيَا) dibaca Izhar Wajib jelas!',
            'Idzhar Qamariyah (Lam sukun الْـ dibaca jelas); Idgham Syamsiyah (Lam lebur ke tasydid).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Hukum Nun Sukun, Mim Sukun, & Alif Lam',
            headers: ['Istilah Asli Tajwid', 'Pengertian (1 Tarikan Napas)', 'Huruf & Cara Baca', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Idzhar Halqi & Wajib', 'Nun sukun/tanwin dibaca jelas', 'Halqi (ء هـ ع ح غ خ); Wajib 1 kata (ي/و)', 'مِنْ خَوْفٍ · الدُّنْيَا jelas (Soal 8–9)'],
                badge: 'JELAS',
                badgeColor: '#059669'
              },
              {
                cols: ['Idgham, Iqlab, Ikhfa', 'Lebur, balik mim, atau samar', 'Bilaghunnah (ل ر); Iqlab (ب); Ikhfa Haqiqi (15)', 'مِنْ رَبِّهِمْ · مِنْ بَعْدِ · اِنْسَانٌ (Soal 10–11)'],
                badge: 'NUN MATI',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['3 Hukum Mim Sukun', 'Mim sukun bertemu huruf hidup', 'Idgham Mimi (م); Ikhfa Syafawi (ب); Idzhar Syafawi (26)', 'Awas tetap jelas di huruf و dan ف (Soal 12–13)'],
                badge: 'MIM MATI',
                badgeColor: '#d97706'
              },
              {
                cols: ['Alif Lam Qamariyah/Syamsiyah', '14 Qamariyah vs 14 Syamsiyah', 'Idzhar Qamariyah (الْـ sukun); Syamsiyah (tasydid)', 'الْحَمْدُ vs الشَّمْسُ، النَّاسُ (Soal 14–16)'],
                badge: 'ALIF LAM',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Hukum Bacaan Mad, Lam Jalalah, & Hukum Huruf Ra (ر)',
          subtitle: 'Mad Thabi’i, Wajib Muttasil, Jaiz Munfasil, Mad Lazim, Lam & Ra Tafkhim–Tarqiq',
          questionRange: 'Soal 17 – 30',
          summary: 'Panjang harakat Mad (2, 4–5, 6 harakat), Lam Jalalah Tafkhim–Tarqiq, serta Ra Tafkhim, Tarqiq, dan Jawazul Wajhain.',
          keyPoints: [
            'Mad Lazim Mutsaqqal/Mukhaffaf Kilmi wajib dibaca sepanjang 6 harakat (3 alif).',
            '7 huruf Isti’la (خ ص ض غ ط ق ظ) memengaruhi bacaan Ra sukun pada lafaz فِرْقٍ (Jawazul Wajhain).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Hukum Mad, Lam Jalalah, & Huruf Ra',
            headers: ['Istilah Asli Tajwid', 'Pengertian (1 Tarikan Napas)', 'Syarat & Panjang Bacaan', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Mad Thabi’i, Wajib, Jaiz', 'Mad dasar & bertemu hamzah', 'Asli (2 hrk); Wajib 1 kata (4–5); Jaiz beda kata', 'جَاءَ (Wajib) · قُلْ يَا أَيُّهَا (Jaiz) (Soal 17–19)'],
                badge: 'MAD',
                badgeColor: '#059669'
              },
              {
                cols: ['Mad Lazim Kilmi', 'Mad + tasydid atau sukun asli', 'Mutsaqqal (tasydid) & Mukhaffaf (sukun): 6 harakat', 'وَلَا الضَّالِّيْنَ · آلْآنَ (Soal 20–21)'],
                badge: '6 HARAKAT',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Lam Jalalah (اللّٰه)', 'Tafkhim (tebal) vs Tarqiq (tipis)', 'Setelah fathah/dhammah Tafkhim; kasrah Tarqiq', 'هُوَ اللّٰهُ (tebal) · بِسْمِ اللّٰهِ (tipis) (Soal 22–23)'],
                badge: 'LAM',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Ra Tafkhim/Tarqiq/Jawaz', 'Tebal, Tipis, atau 2 Cara', 'Fathah/dhammah/يَرْحَمُ Tebal; kasrah/فِرْعَوْنَ Tipis; فِرْقٍ 2 cara', 'رِزْقًا (tipis) · وَالْعَصْرِ (tebal) (Soal 24–30)'],
                badge: 'HUKUM RA',
                badgeColor: '#d97706'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Inti Penulisan Hijaiah & Tajwid Dasar',
          points: [
            '6 huruf pemisah (ا د ذ ر ز و) tidak bisa disambung ke kiri; Idgham Bighunnah 1 kata (الدُّنْيَا) jadi Izhar Wajib.',
            'Mad Lazim (6 harakat) > Mad Wajib Muttasil (4–5 harakat) > Mad Thabi’i (2 harakat).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: '6 Huruf Pemisah (Putus ke Kiri)',
          content: 'ا (Alif) · د (Dal) · ذ (Dzal) · ر (Ra) · ز (Zai) · و (Wau).'
        },
        {
          label: 'Rumus Cepat Lam Jalalah & Mad',
          content: 'a/u + اللّٰه = Tafkhim | i + اللّٰه = Tarqiq || Thabi’i = 2 hrk · Wajib = 4–5 hrk · Lazim = 6 hrk.'
        }
      ],
      mindsetTips: [
        'Cek apakah hamzah berada di SATU kata (Wajib Muttasil: السَّمَاءُ) atau BEDA kata (Jaiz Munfasil: يَا أَيُّهَا).',
        'Cek apakah Alif Lam diikuti tasydid (Syamsiyah) atau huruf Lam bertanda sukun (Qamariyah).'
      ],
      officialSources: [
        {
          title: "Al-Qur'an Digital & Pedoman Tajwid Lajnah Pentashihan Mushaf",
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: 'Portal Pembinaan Pendidikan Agama Islam',
          publisher: 'Kementerian Agama Republik Indonesia',
          url: 'https://kemenag.go.id/'
        },
        {
          title: 'Panduan Ilmu Tajwid: Nun Sukun, Mim Sukun, Mad, & Hukum Ra',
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
      'IPAS Kelas 4 Kemendikdasmen: Organ Tumbuhan & Fotosintesis, Wujud Zat & 6 Perubahan Wujud, Energi–Gaya–Magnet, Peta–Iklim, & Emisi Karbon.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Buku Siswa IPAS Kelas 4 Kemendikdasmen (Amalia Fitri dkk.) disusun ringkas 1 tarikan napas dan terpadu dengan 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Tumbuhan, Sumber Kehidupan di Bumi (Organ & Fotosintesis)',
          subtitle: 'Akar Umbi, Pembuluh Xilem–Floem, Bunga Sempurna, Penyebaran Biji, Klorofil & Stomata',
          questionRange: 'Soal 1 – 8',
          summary: 'Fungsi organ tumbuhan (akar, xilem/floem, benang sari/putik), penyebaran biji, serta fotosintesis di daun berklorofil.',
          keyPoints: [
            'Xilem (pembuluh kayu) naikkan air ke daun; Floem (pembuluh tapis) edarkan glukosa ke seluruh tubuh.',
            'Fotosintesis lewat stomata & klorofil: Air (H2O) + CO2 + Cahaya -> Glukosa + Oksigen (O2).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Organ Tubuh Tumbuhan & Fotosintesis',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Fungsi Utama', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Akar & Xilem–Floem', 'Penyerap air & pembuluh angkut', 'Cadangan umbi; xilem naikkan air, floem edar makanan', 'Singkong simpan di akar; xilem angkut air (Soal 1–2)'],
                badge: 'ORGAN',
                badgeColor: '#16a34a'
              },
              {
                cols: ['Benang Sari, Putik, Biji', 'Alat kawin bunga & sebar biji', 'Benang sari (serbuk sari) + Putik; hidrokori via air', 'Kelapa terbawa arus air laut (Soal 3–4)'],
                badge: 'BIJI',
                badgeColor: '#d97706'
              },
              {
                cols: ['Fotosintesis (Klorofil)', 'Masak makanan pakai sinar surya', 'Bahan: H2O + CO2 + Cahaya + Klorofil -> Glukosa + O2', 'O2 untuk bernapas; gelap gagal (Soal 5–8)'],
                badge: 'FOTOSINTESIS',
                badgeColor: '#2563eb',
                highlight: true
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Wujud Zat dan Perubahannya (Materi & 6 Perubahan Kalor)',
          subtitle: 'Massa–Volume Padat/Cair/Gas serta Mencair, Membeku, Menguap, Mengembun, Menyublim, Mengkristal',
          questionRange: 'Soal 9 – 16',
          summary: 'Sifat materi padat–cair–gas dan 6 perubahan wujud benda beserta proses yang menyerap kalor vs melepaskan kalor.',
          keyPoints: [
            'Menyerap kalor: Mencair (Melebur), Menguap (Evaporasi), Menyublim.',
            'Melepas kalor: Membeku, Mengembun (Kondensasi), Mengkristal (Deposisi).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Tiga Wujud Zat & 6 Perubahan Wujud',
            headers: ['Istilah Asli Buku', 'Arah Perubahan Wujud', 'Aliran Kalor (Panas)', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Padat, Cair, & Gas', 'Materi bermassa & bervolume', 'Padat tetap; Cair ikut wadah; Gas penuhi ruang', 'Air botol; gas tekan ban/balon (Soal 9–10)'],
                badge: 'WUJUD',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Mencair & Menguap', 'Padat->Cair | Cair->Gas', 'MENYERAP kalor (evaporasi karena panas)', 'Es mencair; jemuran menguap (Soal 11–12, 16)'],
                badge: 'SERAP PANAS',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Menyublim', 'Padat langsung jadi Gas', 'MENYERAP kalor suhu ruang perlahan', 'Kapur barus/kamper mengecil (Soal 14, 16)'],
                badge: 'SUBLIM',
                badgeColor: '#d97706'
              },
              {
                cols: ['Mengembun & Kristal', 'Gas->Cair | Gas->Padat', 'MELEPAS kalor (kondensasi & deposisi)', 'Embun pagi daun; salju kristal (Soal 13, 15)'],
                badge: 'LEPAS PANAS',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Gaya di Sekitar Kita & Transformasi Energi',
          subtitle: 'Transformasi Energi, Gaya Pegas–Gravitasi–Gesek, Kutub Magnet, & Benda Magnetis',
          questionRange: 'Soal 17 – 23',
          summary: 'Perubahan bentuk energi pada dinamo/alat listrik, gaya gesek/pegas/gravitasi, dan sifat kutub magnet.',
          keyPoints: [
            'Dinamo sepeda mengubah energi gerak -> listrik -> cahaya; alur sol/pul sepatu memperbesar gaya gesek.',
            'Kutub senama (U–U) tolak-menolak; benda feromagnetik/magnetis = besi, baja, nikel, kobalt.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Transformasi Energi, Gaya, & Magnet',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Hukum Utama', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Transformasi Energi', 'Perubahan bentuk energi kerja', 'Energi kekal, berubah bentuk antar-alat', 'Kipas (listrik->gerak); Dinamo (listrik->cahaya) (Soal 17–18)'],
                badge: 'ENERGI',
                badgeColor: '#d97706'
              },
              {
                cols: ['Gaya Gesek & Pegas', 'Tarikan/dorongan pengubah gerak', 'Ubah arah bola; alur/pul sol perbesar gesek', 'Pukul kasti; panah pegas; jatuh gravitasi (Soal 19–21)'],
                badge: 'GAYA',
                badgeColor: '#dc2626'
              },
              {
                cols: ['Magnet & Feromagnetik', 'Penarik kuat besi dan baja', 'Kutub senama tolak-menolak; beda tarik-menarik', 'U–U tolak; paku, jarum, klip baja (Soal 22–23)'],
                badge: 'MAGNET',
                badgeColor: '#2563eb',
                highlight: true
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4: Peta, Bentang Alam Sidoarjo, Iklim–Cuaca, & Gas Rumah Kaca',
          subtitle: 'Peta Topografi/Korografi & Skala Numerik, Dataran Rendah, Tropis–Subtropis, & Emisi CO2',
          questionRange: 'Soal 24 – 30',
          summary: 'Peta umum berskala angka, dataran rendah Sidoarjo & danau, beda cuaca vs iklim, dan aksi hijau tekan gas rumah kaca CO2.',
          keyPoints: [
            'Cuaca = kondisi udara singkat di area sempit; Iklim = pola cuaca tahunan wilayah luas.',
            'Emisi CO2 berlebih picu efek rumah kaca; kurangi lewat hemat listrik, bersepeda, tanam pohon.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 4: Peta, Bentang Alam, Iklim, & Gas Rumah Kaca',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Kaidah Utama', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Peta & Skala Numerik', 'Gambar Bumi datar berlegenda', 'Topografi/korografi peta umum; skala angka 1:N', 'Skala numerik 1:250.000 Sidoarjo (Soal 24–25)'],
                badge: 'PETA',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Dataran Rendah & Danau', 'Bentang alam darat & perairan', 'Dataran rendah 0–200 mdpl; Danau terkurung darat', 'Sidoarjo dataran rendah; danau cekungan (Soal 26)'],
                badge: 'BENTANG',
                badgeColor: '#059669'
              },
              {
                cols: ['Cuaca vs Iklim Tropis', 'Udara sesaat vs pola jangka panjang', 'Tropis 2 musim; Subtropis 4 musim (semi–dingin)', 'Hujan-kemarau Indonesia; 4 musim subtropis (Soal 27–28)'],
                badge: 'IKLIM',
                badgeColor: '#d97706'
              },
              {
                cols: ['Gas Rumah Kaca (CO2)', 'Emisi karbon pemanas atmosfer', 'BBM/batu bara lepas CO2; tekan pakai aksi hijau', 'Hemat listrik, bersepeda, tanam pohon (Soal 29–30)'],
                badge: 'AKSI HIJAU',
                badgeColor: '#16a34a',
                highlight: true
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Hafalan Cepat Biologi, Fisika, & Geografi Kelas 4',
          points: [
            'SERAP kalor: Mencair, Menguap, Menyublim | LEPAS kalor: Membeku, Mengembun, Mengkristal.',
            'Fotosintesis daun butuh Air + CO2 + Cahaya + Klorofil menghasilkan Glukosa + Oksigen.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Fotosintesis & Aliran Kalor',
          content: 'H2O + CO2 + Cahaya + Klorofil -> Glukosa + O2 | Serap = Cair, Uap, Sublim | Lepas = Beku, Embun, Kristal.'
        },
        {
          label: 'Hukum Kutub Magnet & Gaya Gesek',
          content: 'Kutub Senama (U–U) = Tolak | Tak Senama (U–S) = Tarik || Permukaan kasar / pul sepatu = Memperbesar gesek.'
        }
      ],
      mindsetTips: [
        'Tentukan wujud AWAL dan wujud AKHIR benda sebelum memilih nama perubahan wujudnya.',
        'Bedakan cuaca (singkat & wilayah sempit) dengan iklim (puluhan tahun & wilayah luas).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa IPAS Kelas IV SD (Amalia Fitri dkk., Kemendikbudristek)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Informasi Cuaca, Iklim Tropis Indonesia, & Peringatan Dini',
          publisher: 'BMKG Republik Indonesia',
          url: 'https://www.bmkg.go.id/'
        },
        {
          title: 'Artikel Bagian Tubuh Tumbuhan & Perubahan Wujud Benda',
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
      'Matematika Kelas 4 Kemendikdasmen: Bilangan Cacah 0–10.000 (Komposisi–Dekomposisi), Kelipatan–Faktor–KPK–FPB, Pecahan–Desimal–Persen, Pola, Luas, Volume, & Sudut.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Buku Siswa Matematika Kelas 4 Kemendikdasmen (Hobri dkk.) dirangkum 1 tarikan napas sesuai 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Bilangan Cacah sampai 10.000 & Operasi Hitung Soal Cerita',
          subtitle: 'Himpunan Cacah, Komposisi & Dekomposisi Nilai Tempat, Urutan, & Soal Cerita + - x :',
          questionRange: 'Soal 1 – 9',
          summary: 'Bilangan cacah mulai 0, komposisi & dekomposisi nilai tempat ribuan–satuan, membandingkan, dan soal cerita operasi hitung.',
          keyPoints: [
            'Bilangan cacah adalah bilangan bulat tak negatif mulai 0 (bukan negatif dan bukan pecahan).',
            'Dekomposisi mengurai bilangan per nilai tempat; bandingkan dari nilai tempat paling kiri (ribuan).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Bilangan Cacah, Dekomposisi, & Operasi Hitung',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Rumus / Kaidah Baku', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Bilangan Cacah', 'Bilangan bulat mulai dari 0', 'Bukan negatif (-5) & bukan pecahan (1/2)', '7.018 tujuh ribu delapan belas (Soal 1–2)'],
                badge: 'CACAH',
                badgeColor: '#d97706'
              },
              {
                cols: ['Komposisi & Dekomposisi', 'Susun & urai nilai tempat', 'Ribuan–ratusan–puluhan–satuan; cek dari kiri', '5.952=5000+900+50+2; 4.320 terbesar (Soal 3–5)'],
                badge: 'DEKOMPOSISI',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['Penjumlahan & Pengurangan', 'Gabung total (+) & cari sisa (-)', 'Susun sejajar nilai tempat satuan ke ribuan', '485+368=853 buku; 924-468=456 jeruk (Soal 6–7)'],
                badge: 'TAMBAH/KURANG',
                badgeColor: '#059669'
              },
              {
                cols: ['Perkalian & Pembagian', 'Kelipatan wadah (x) & bagi rata (:)', 'Banyak wadah x isi = kali; Bagi sama rata = bagi', '14 x 6 = 84 butir; 72 : 6 = 12 pohon (Soal 8–9)'],
                badge: 'KALI/BAGI',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Kelipatan, Faktor, KPK, FPB, & Menyederhanakan Pecahan',
          subtitle: 'Kelipatan Bilangan, Faktor Pembagi Habis, Soal Cerita KPK vs FPB, & Sederhanakan 12/28',
          questionRange: 'Soal 10 – 14',
          summary: 'Kelipatan & faktor bilangan, soal cerita KPK (jadwal bersama) vs FPB (bagi sama rata), serta menyederhanakan pecahan.',
          keyPoints: [
            'KPK menjawab soal jadwal bertemu lagi ("setiap berapa hari"); FPB menjawab soal bagi sama banyak ("kotak terbanyak").',
            'Menyederhanakan pecahan = membagi pembilang dan penyebut dengan FPB kedua bilangan.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Kelipatan, Faktor, KPK, FPB, & Sederhana',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Cara Hitung & Kata Kunci', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Kelipatan & Faktor', 'Hasil kali asli vs pembagi habis', 'Kelipatan x1,x2,x3..; Faktor bagi habis tanpa sisa', 'Kelipatan 6: 6,12,18..; Faktor 12: 1..12 (Soal 10–11)'],
                badge: 'FAKTOR',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Soal Cerita KPK', 'Kelipatan Persekutuan Terkecil', 'Kata kunci: "setiap ... hari", "bersama lagi"', 'KPK 4 & 6 = 12 hari -> 2+12 = 14 Nov (Soal 12)'],
                badge: 'JADWAL KPK',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Soal Cerita FPB', 'Faktor Persekutuan Terbesar', 'Kata kunci: "dibagi sama banyak", "paling banyak"', 'FPB 18 & 24 = 6 kotak bingkisan (Soal 13)'],
                badge: 'BAGI FPB',
                badgeColor: '#059669'
              },
              {
                cols: ['Pecahan Sederhana', 'Bentuk paling kecil pecahan', 'Bagi pembilang & penyebut dengan FPB-nya', '12/28 dibagi FPB 4 -> 3/7 (Soal 14)'],
                badge: 'SEDERHANA',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Pecahan, Operasi Penyebut Sama, Desimal, & Persen',
          subtitle: 'Pembilang Satu, Pecahan Senilai, + dan - Penyebut Sama, Persepuluhan/Perseratusan, & Persen',
          questionRange: 'Soal 15 – 23',
          summary: 'Pecahan pembilang 1 & senilai, penjumlahan/pengurangan penyebut sama, serta konversi desimal per 10/100 dan persen (%).',
          keyPoints: [
            'Pada operasi + dan - pecahan berpenyebut sama: penyebut TETAP, hanya pembilang yang dihitung.',
            'Per 10 = 1 angka belakang koma (3/10 = 0,3); Per 100 = 2 angka = persen (4/100 = 0,04 = 4%).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Pecahan Senilai, Operasi, Desimal, & Persen',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Rumus / Aturan Baku', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Pembilang 1 & Senilai', 'Urut pembilang 1 & nilai sama', 'Penyebut makin besar = nilai makin kecil; kali sama', '1/10 < 1/8 < 1/4 < 1/2; 2/4=4/8 (Soal 15–17)'],
                badge: 'SENILAI',
                badgeColor: '#2563eb'
              },
              {
                cols: ['+ dan - Penyebut Sama', 'Operasi pecahan penyebut sama', 'Jumlah/kurangi pembilang saja, penyebut TETAP', '3/8 + 2/8 = 5/8; 7/10 - 3/10 = 4/10 (Soal 18–19)'],
                badge: 'OPERASI',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Desimal Per 10/100', 'Pecahan berkoma per 10 & 100', '1 angka koma = /10; 2 angka koma = /100', '3/10 = 0,3; 0,35 (3=/10, 5=/100) (Soal 20–21)'],
                badge: 'DESIMAL',
                badgeColor: '#d97706'
              },
              {
                cols: ['Persen (%)', 'Bentuk pecahan perseratus', 'x/100 = x% = 0,0x atau 0,xx', '4/100 = 0,04 = 4%; 35% = 0,35 (Soal 22–23)'],
                badge: 'PERSEN',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4: Pola Gambar & Bilangan, Luas, Volume, serta Jenis Sudut',
          subtitle: 'Pola Membesar & Mengecil, Luas Persegi Panjang (cm²), Liter ke mL, & Sudut Siku-siku 90°',
          questionRange: 'Soal 24 – 30',
          summary: 'Pola gambar/bilangan membesar & mengecil, luas satuan baku cm², volume liter–mililiter, dan sudut lancip/siku-siku/tumpul.',
          keyPoints: [
            'Luas persegi panjang = panjang x lebar (cm²); Volume cairan: 1 Liter = 1.000 mililiter (mL).',
            'Sudut lancip (<90°), sudut siku-siku (=90° pada pukul 03.00), sudut tumpul (>90°).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 4: Pola Bilangan, Luas–Volume, & Jenis Sudut',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Rumus / Aturan Baku', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Pola Membesar', 'Barisan gambar/angka tambah tetap', 'Cari selisih (+) antar-suku berurutan lalu ulangi', '3..(+3)->18; ganjil ke-10=19; +8->76 (Soal 24–26)'],
                badge: 'POLA +',
                badgeColor: '#059669'
              },
              {
                cols: ['Pola Mengecil', 'Barisan angka berkurang tetap', 'Cari selisih (-) suku ke-1 dikurangi ke-2', '73, 64, 55 (-9)... suku ke-6 = 28 (Soal 27)'],
                badge: 'POLA -',
                badgeColor: '#d97706'
              },
              {
                cols: ['Luas (cm²) & Volume', 'Ukuran bidang & isi zat cair', 'Luas = p x l; 1 Liter = 1.000 mililiter (mL)', '12x8 = 96 cm²; 2 L+500 mL = 2.500 mL (Soal 28–29)'],
                badge: 'UKUR',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['Sudut Lancip/Siku/Tumpul', 'Besar bukaan dua sinar garis', 'Lancip <90°; Siku-siku =90°; Tumpul >90°', 'Jarum jam pukul 03.00 = siku-siku 90° (Soal 30)'],
                badge: 'SUDUT',
                badgeColor: '#dc2626'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Ringkasan Rumus Hitung Kelas 4',
          points: [
            'KPK = jadwal bersama lagi | FPB = dibagi sama banyak kotak terbanyak.',
            '4/100 = 0,04 = 4% | Luas = p x l (cm²) | 1 Liter = 1.000 mL | Siku-siku = 90°.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Desimal, Persen, Luas, & Volume',
          content: 'a/10=0,a · ab/100=0,ab=ab% | Luas = p x l (cm²) | 1 Liter = 1.000 mL | Siku-siku = 90°.'
        },
        {
          label: 'Kata Kunci Soal Cerita KPK vs FPB',
          content: 'KPK = "setiap berapa hari / tanggal bertemu" | FPB = "dibagi sama banyak / kotak terbanyak".'
        }
      ],
      mindsetTips: [
        'Hati-hati pada 4/100: tulis 0,04 (dua angka di belakang koma), bukan 0,4!',
        'Cek satuan akhir pertanyaan sebelum memilih jawaban: cm², liter, atau ml.'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Matematika Kelas IV SD (Hobri, Susanto, dkk., Kemendikbudristek)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Materi Bilangan Pecahan, Desimal, & Persen SD',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/bilangan-pecahan'
        },
        {
          title: 'Cara Menentukan KPK dan FPB pada Soal Cerita',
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
      'PAI Kelas 4 Kemendikdasmen (Ahmad Faozan) Bab 1–5: Q.S. Al-Hujurat/49:13, 5 Asmaulhusna, Tasamuh & Birrul Walidain, Mukallaf Balig, & Hijrah Piagam Madinah.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Buku Siswa PAI Kelas 4 (Ahmad Faozan & Jamaluddin) disusun 1 tarikan napas meliputi 5 bab dan 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Mari Mengaji Q.S. Al-Hujurat/49:13 & Hadis Keragaman',
          subtitle: 'Arti Al-Hujurat, Lita’aarafuu & Atqaakum, Tajwid Ayat, serta Hadis Khotbah Haji Wada’',
          questionRange: 'Soal 1 – 5',
          summary: 'Kandungan Q.S. Al-Hujurat/49:13 (saling mengenal & kemuliaan takwa), hukum tajwid ayat, dan Hadis Khotbah Haji Wada’.',
          keyPoints: [
            'Al-Hujurat = "kamar-kamar" (surah ke-49, 18 ayat); lita’aarafuu = saling mengenal; atqaakum = paling bertakwa.',
            'Hadis Haji Wada’ (HR. Ahmad): tidak ada keunggulan bangsa Arab atas bukan Arab (Ajam) kecuali takwa.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Q.S. Al-Hujurat/49:13, Tajwid, & Hadis',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Kandungan / Kaidah Pokok', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Surah Al-Hujurat', 'Surah ke-49 (18 ayat Madinah)', 'Secara bahasa artinya "kamar-kamar"', 'Kamar kediaman istri Nabi (Soal 1)'],
                badge: 'SURAH',
                badgeColor: '#0d9488'
              },
              {
                cols: ['lita’aarafuu & atqaakum', 'Inti pesan ayat ke-13', 'Bersuku-suku agar saling kenal; mulia sebab takwa', 'Rukun beda suku di Sidoarjo (Soal 2–3)'],
                badge: 'MAKNA',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Tajwid & Haji Wada’', 'Hukum bacaan & hadis Nabi', 'syu’uubaw wa (Bighunnah); qabaa’ila (Wajib Muttasil)', 'Arab = Ajam kecuali takwa (Soal 4–5)'],
                badge: 'TAJWID/HR',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Teladan Mulia 5 Asmaulhusna',
          subtitle: 'Arti Bahasa & Keteladanan Al-Malik, Al-’Aziz, Al-Quddus, As-Salam, & Al-Mu’min',
          questionRange: 'Soal 6 – 10',
          summary: 'Makna lima Asmaulhusna pilihan kelas 4 beserta cara meneladaninya dalam akhlak sehari-hari.',
          keyPoints: [
            'Al-Malik (Maharaja), Al-’Aziz (Mahamulia/Perkasa), Al-Quddus (Mahasuci), As-Salam (Damai), Al-Mu’min (Aman).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Lima Asmaulhusna Kelas 4 & Teladannya',
            headers: ['Istilah Asli Buku', 'Arti Bahasa', 'Ciri Keteladanan Harian', 'Contoh Sikap & Soal'],
            rows: [
              {
                cols: ['Al-Malik', 'Maharaja Penguasa Alam', 'Kekuasaan Allah mutlak kekal atas alam', 'Tidak sombong & taat aturan (Soal 6)'],
                badge: 'MAHARAJA',
                badgeColor: '#0d9488'
              },
              {
                cols: ['Al-’Aziz', 'Mahamulia dan Mahaperkasa', 'Jaga harga diri & tegar hadapi ujian', 'Tidak membalas hinaan (Soal 7)'],
                badge: 'MULIA',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Al-Quddus', 'Mahasuci dari segala cela', 'Jaga kesucian badan (lahir) & hati (batin)', 'Berwudu & jauhi iri dengki (Soal 8)'],
                badge: 'SUCI',
                badgeColor: '#059669'
              },
              {
                cols: ['As-Salam & Al-Mu’min', 'Pemberi Damai & Rasa Aman', 'Tebar kedamaian & lindungi teman dari gangguan', 'Melerai pertengkaran & jaga titipan (Soal 9–10)'],
                badge: 'DAMAI/AMAN',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Indahnya Saling Menghargai (Tasamuh) & Birrul Walidain',
          subtitle: 'Sunnatullah Keragaman, "Lakum diinukum wa liya diin", Khuluqun, & Hormat Orang Tua',
          questionRange: 'Soal 11 – 15',
          summary: 'Keragaman sunnatullah dan tasamuh (Q.S. Al-Kafirun:6), arti akhlak (khuluqun), Birrul Walidain, serta adab bersaudara.',
          keyPoints: [
            'Keragaman adalah Sunnatullah; tasamuh (toleransi) = saling bantu sosial tanpa mencampur ibadah.',
            'Ridha Allah tergantung ridha orang tua (HR. Tirmidzi); Q.S. Al-Isra:23 melarang berkata "ah" (uff).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Tasamuh Keragaman & Birrul Walidain',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Dalil / Kaidah Kunci', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Tasamuh & Khuluqun', 'Toleransi & tabiat/budi pekerti', 'Q.S. Al-Kafirun:6 "Lakum diinukum wa liya diin"', 'Kerja bakti tanpa campur ibadah (Soal 11–12)'],
                badge: 'TASAMUH',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['Birrul Walidain', 'Berbakti pada ibu dan ayah', 'Ridha Allah ikut orang tua; larang kata "ah" (uff)', 'Dengar nasihat, bantu & doakan (Soal 13–14)'],
                badge: 'ORANG TUA',
                badgeColor: '#dc2626'
              },
              {
                cols: ['Adab Bersaudara', 'Kasih sayang kakak dan adik', 'Yang muda hormat tua, yang tua menyayangi', 'Kakak menjaga adik penuh kasih (Soal 15)'],
                badge: 'KELUARGA',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4 & 5: Menyambut Usia Balig & Kisah Hijrah ke Madinah',
          subtitle: 'Mukallaf, Ihtilam/Haid/15 Th Hijriah, Mandi Janabah, Aurat, Gua Tsur, Quba, & Piagam Madinah',
          questionRange: 'Soal 16 – 30',
          summary: 'Kewajiban mukallaf usia balig (fikih vs pubertas biologis) serta hijrah ke Madinah 622 M hingga Piagam Madinah.',
          keyPoints: [
            'Tanda balig fikih: ihtilam, haid, atau genap 15 tahun Hijriah; hadats besar disucikan dengan mandi wajib (janabah).',
            'Masjid Quba = masjid pertama; Suku Aus & Khazraj (Ansar) sambut Muhajirin lalu bersatu dalam Piagam Madinah.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 4–5: Usia Balig & Hijrah Nabi ke Madinah',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Tanda / Fakta Sejarah', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Mukallaf & Tanda Balig', 'Muslim dewasa wajib syariat', 'Fikih: ihtilam, haid, 15 th H; Biologi: jakun/suara', 'Salat, puasa, tutup aurat (Soal 16–18, 21)'],
                badge: 'BALIG',
                badgeColor: '#0d9488'
              },
              {
                cols: ['Mandi Janabah & Aurat', 'Mandi wajib & batas aurat', 'Laki pusar–lutut; Perempuan kecuali wajah/tapak', 'Mandi wajib usai ihtilam/haid (Soal 19–20)'],
                badge: 'FIKIH',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Gua Tsur & Tokoh (622 M)', 'Perjalanan hijrah ke Yatsrib', 'Ali selimut Hadramaut; Abu Bakar; Asma’; Amir', 'Asma’ Dzatin Nithaqain; Amir gembala (Soal 22–24, 28)'],
                badge: 'HIJRAH',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: ['Masjid Quba & Shahifah', 'Masjid & Piagam Madinah', 'Quba pertama; Aus & Khazraj (Ansar) + Muhajirin', 'Piagam Madinah (Shahifah); rajin (Soal 25–27, 29–30)'],
                badge: 'MADINAH',
                badgeColor: '#059669'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Hafalan Inti Fikih Balig & Sirah Hijrah',
          points: [
            '3 tanda balig fikih: ihtilam (mimpi basah), haid, atau usia 15 tahun Hijriah.',
            'Muhajirin (pendatang Makkah) & Ansar (Aus–Khazraj Madinah) disatukan lewat Piagam Madinah.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Batas Aurat & Tanda Balig',
          content: 'Aurat Laki-laki = Pusar–Lutut | Perempuan = Seluruh tubuh kecuali wajah & telapak tangan | Hadats besar = Mandi wajib.'
        },
        {
          label: 'Tokoh Hijrah 622 M',
          content: 'Ali (ganti tidur) · Abu Bakar (Gua Tsur) · Asma’ (Dzatin Nithaqain) · Amir bin Fuhairah · Masjid Quba (masjid pertama).'
        }
      ],
      mindsetTips: [
        'Bedakan tanda BALIG FIKIH (ihtilam, haid, 15 th Hijriah) dari PUBERTAS BIOLOGIS (jakun, suara berat, pinggul).',
        'Masjid pertama yang dibangun Nabi saat hijrah adalah Masjid Quba di Desa Quba.'
      ],
      officialSources: [
        {
          title: 'Buku Siswa PAI dan Budi Pekerti Kelas IV SD (Ahmad Faozan & Jamaluddin)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Al-Qur’an & Terjemah Resmi Q.S. Al-Hujurat:13 & Al-Kafirun:6',
          publisher: 'Kementerian Agama RI',
          url: 'https://quran.kemenag.go.id/'
        },
        {
          title: 'Artikel Arti Asmaulhusna & Keteladanan Akhlak',
          publisher: 'Ruangguru Blog Edukasi',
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
      'PJOK Kelas 4 Kemendikdasmen: Gerak Dasar & Streamline Renang, 4 Kategori Permainan, Senam Irama & Lantai Matras, Pencak Silat, Kebugaran, & PHBS.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Buku Panduan Guru PJOK Kelas 4 Kemendikdasmen (Muhajir & Agus Gunawan) disusun ringkas 1 tarikan napas sesuai 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Pola Gerak Dasar (Lokomotor, Nonlokomotor, Manipulatif) & Aktivitas Air',
          subtitle: 'Fase Melayang Lari vs Jalan, Mendarat Mengeper, Bentengan, Kontrol Bola, & Meluncur Streamline',
          questionRange: 'Soal 1 – 9',
          summary: 'Membedakan pola gerak lokomotor, nonlokomotor, manipulatif, teknik mendarat aman, kontrol bola, dan meluncur streamline.',
          keyPoints: [
            'Jalan selalu ada 1 kaki di tanah; Lari ada fase kedua kaki melayang; Mendarat ujung kaki & lutut mengeper.',
            'Meluncur (gliding) streamline: kedua lengan lurus apit telinga dengan badan sejajar permukaan air.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Pola Gerak Dasar & Aktivitas Air',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri & Teknik Aman', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Gerak Lokomotor', 'Gerak berpindah posisi tubuh', 'Jalan (1 tumpu) vs Lari (ada melayang); mengeper', 'Estafet, lompat, zig-zag Bentengan (Soal 1–4)'],
                badge: 'PINDAH',
                badgeColor: '#e11d48',
                highlight: true
              },
              {
                cols: ['Gerak Nonlokomotor', 'Gerak sendi tetap di tempat', 'Tanpa berpindah posisi; latih kelenturan punggung', 'Putar bahu & meliukkan pinggang (Soal 5–6)'],
                badge: 'DI TEMPAT',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Gerak Manipulatif', 'Gerak terampil memakai alat', 'Melempar, menangkap, kontrol bola datar', 'Hentikan bola pakai kaki bagian dalam (Soal 7–8)'],
                badge: 'PAKAI ALAT',
                badgeColor: '#d97706'
              },
              {
                cols: ['Meluncur Streamline', 'Gerak luncur awal gaya bebas', 'Lengan lurus rapat apit telinga sejajar air', 'Tolak dinding kolam badan lurus (Soal 9)'],
                badge: 'RENANG',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Kategori Permainan, Gerak Berirama, & Aktivitas Senam Lantai',
          subtitle: 'Invasi–Net–Lapangan–Target, Fair Play, Looppas/Kruispas, Lilin, Kapal Terbang, Forward Roll',
          questionRange: 'Soal 10 – 22',
          summary: 'Empat kategori permainan dan fair play, gerak berirama (looppas/kruispas), serta aktivitas senam lantai di atas matras.',
          keyPoints: [
            'Guling depan (Forward Roll) aman: tempelkan dagu ke dada lalu tumpukan TENGKUK (bukan ubun-ubun) di matras.',
            'Matras empuk dan peregangan sendi mencegah cedera tulang belakang maupun leher.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Permainan, Senam Irama, & Senam Lantai',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Teknik Utama', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Permainan Invasi & Net', 'Rebut area vs pisah jaring', 'Invasi cetak poin; Net tanpa kontak badan langsung', 'Basket/sepak bola; Voli/bulu tangkis (Soal 10–11, 14)'],
                badge: 'INVASI/NET',
                badgeColor: '#e11d48'
              },
              {
                cols: ['Lapangan & Target', 'Pemukul base vs bidik sasaran', 'Taruh pemukul rapi lalu lari; latih akurasi bidik', 'Kasti/rounders; gulir bola jatuh botol (Soal 12–13)'],
                badge: 'KASTI/TARGET',
                badgeColor: '#d97706'
              },
              {
                cols: ['Gerak Berirama (Senam)', 'Langkah luwes ikuti ketukan', 'Birama 3/4 atau 4/4 (1–8); looppas, bijtrekpas, kruispas', 'Looppas melangkah tumit ke jari kaki (Soal 15–17)'],
                badge: 'IRAMA',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Aktivitas Senam Matras', 'Ketangkasan di atas matras', 'Sikap lilin, kapal terbang (1 kaki), handstand', 'Forward roll: dagu ke dada, tumpu tengkuk (Soal 18–22)'],
                badge: 'MATRAS',
                badgeColor: '#059669',
                highlight: true
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Pencak Silat, Kebugaran Jasmani, & Kebersihan Diri (PHBS)',
          subtitle: 'Pencak, Kuda-kuda, Pola Langkah, Tangkisan vs Elakan, Push-up & Sit-up, serta PHBS',
          questionRange: 'Soal 23 – 30',
          summary: 'Seni bela diri pencak silat dan budi pekertinya, latihan kebugaran otot dasar, dan kebiasaan bersih PHBS setelah olahraga.',
          keyPoints: [
            'Tangkisan melakukan kontak langsung menahan serangan; Elakan/Hindaran menggeser badan tanpa kontak.',
            'Push-up modifikasi melatih otot lengan-bahu-dada; Sit-up melatih otot perut.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Pencak Silat, Kebugaran, & PHBS Olahraga',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Teknik Utama', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Pencak & Kuda-kuda', 'Bela diri indah & tumpuan kokoh', 'Terikat aturan damai; rendahkan titik berat badan', 'Pendekar rendah hati & mendamaikan (Soal 23–24, 28)'],
                badge: 'SILAT',
                badgeColor: '#e11d48'
              },
              {
                cols: ['Pola Langkah Silat', 'Pindah pijakan atur sudut posisi', 'Ikut garis lurus, segi empat, atau lengkung huruf S', 'Posisi strategis menyerang/membela (Soal 25)'],
                badge: 'LANGKAH',
                badgeColor: '#d97706'
              },
              {
                cols: ['Tangkisan vs Elakan', 'Pembelaan kontak vs tanpa kontak', 'Tangkisan sentuh tahan serangan; Elakan geser tubuh', 'Tangkisan lengan vs elakan samping (Soal 26–27)'],
                badge: 'BELA DIRI',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['Kebugaran & PHBS', 'Kekuatan otot & kebersihan diri', 'Push-up (lengan-dada), Sit-up (perut); ganti baju kering', 'Cuci tangan/muka cegah jamur kulit (Soal 29–30)'],
                badge: 'PHBS',
                badgeColor: '#059669'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Inti Keselamatan & Teknik Gerak PJOK',
          points: [
            'Mendarat = ujung telapak kaki + lutut mengeper | Forward Roll = dagu ke dada + tumpu tengkuk.',
            'Tangkisan = kontak tahan serangan | Elakan = hindari lintasan tanpa sentuh.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Klasifikasi Permainan & Latihan Otot',
          content: 'Invasi (Basket/Bola) · Net (Voli/Badminton) · Lapangan (Kasti) · Target (Botol) || Push-up=Lengan/Dada · Sit-up=Perut.'
        },
        {
          label: 'Rumus Aman Senam & Pencak Silat',
          content: 'Forward roll = dagu ke dada + tengkuk | Kuda-kuda = kokohkan kaki | Tangkis = kontak >< Elak = tanpa kontak.'
        }
      ],
      mindsetTips: [
        'Ingat: guling depan (forward roll) bertumpu pada TENGKUK agar tulang leher aman dari cedera.',
        'Setelah berkeringat olahraga, segera cuci muka/tangan dan ganti seragam kering (PHBS).'
      ],
      officialSources: [
        {
          title: 'Buku Panduan Guru PJOK Kelas IV SD (Muhajir & Agus Gunawan)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Portal Pembinaan Olahraga & Kebugaran Jasmani Nasional',
          publisher: 'Kementerian Pemuda dan Olahraga RI',
          url: 'https://www.kemenpora.go.id/'
        },
        {
          title: 'Pengertian, Teknik Kuda-kuda, Pola Langkah, & Tangkisan Pencak Silat',
          publisher: 'Ruangguru Blog Edukasi',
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
      'Pendidikan Pancasila Kelas 4 Kemendikdasmen: Perisai Pancasila & Pengamalan, Suku Peranakan & Bhinneka Tunggal Ika, Desa/Kelurahan, 4 Norma, & Hak–Kewajiban.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Buku Siswa Pendidikan Pancasila Kelas 4 (Yusnawan Lubis & Dwi Nanta Priharto) disusun 1 tarikan napas sesuai 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Pancasila sebagai Nilai Kehidupan & Bhinneka Tunggal Ika',
          subtitle: 'Simbol Perisai & Sila 1–5, Keragaman Identitas (Peranakan, Joglo, Angklung), & Gotong Royong',
          questionRange: 'Soal 1 – 10',
          summary: 'Simbol perisai dan pengamalan Sila 1–5, keragaman suku asli/peranakan/rumah adat/musik, serta Kitab Sutasoma.',
          keyPoints: [
            '1 Bintang (Tuhan), 2 Rantai (Manusia), 3 Beringin (Persatuan), 4 Banteng (Musyawarah), 5 Padi Kapas (Adil).',
            'Bhinneka Tunggal Ika dari Kitab Sutasoma (Mpu Tantular) = berbeda-beda tetapi tetap satu jua.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Simbol Perisai Pancasila & Keragaman Budaya',
            headers: ['Istilah Asli Buku', 'Simbol / Pengertian', 'Ciri Nilai / Asal Daerah', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Sila 1 & Sila 2', 'Bintang Emas · Rantai Emas', 'Ketuhanan & toleransi · Kemanusiaan tulus', 'Berdoa & jenguk teman sakit (Soal 1–2)'],
                badge: 'SILA 1–2',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Sila 3, 4, & 5', 'Beringin · Banteng · Padi Kapas', 'Persatuan · Musyawarah mufakat · Adil & hemat', 'Diskusi wisata kelas; gotong royong (Soal 3, 10)'],
                badge: 'SILA 3–5',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Suku Asli & Peranakan', 'Suku lokal, perbauran, Joglo, Angklung', 'Gayo (Aceh), Batak (Sumut), Joglo (Jawa), Angklung (Jabar)', 'Tionghoa-Peranakan/Betawi; bambu Angklung (Soal 4–7)'],
                badge: 'BUDAYA',
                badgeColor: '#059669'
              },
              {
                cols: ['Bhinneka Tunggal Ika', 'Berbeda tetap satu jua', 'Dari Kitab Sutasoma karya Mpu Tantular', 'Hargai logat teman baru Sumatra (Soal 8–9)'],
                badge: 'PERSATUAN',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Pemerintahan Desa/Kelurahan & Lingkungan Sidoarjo',
          subtitle: 'Kades (Pilkades) vs Lurah ASN, Sekdes & BPD (Perdes), serta Kenampakan Alam vs Buatan',
          questionRange: 'Soal 11 – 18',
          summary: 'Sistem pemerintahan desa vs kelurahan, perangkat desa & BPD, pemimpin demokratis, dan kenampakan alam/buatan Sidoarjo.',
          keyPoints: [
            'Kepala Desa dipilih warga (Pilkades); Lurah berstatus ASN diangkat Bupati/Wali Kota atas usul Camat.',
            'Kenampakan alam terbentuk alami (sungai, laut); kenampakan buatan dibuat manusia (bendungan, jembatan, taman).'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Desa, Kelurahan, Perangkat, & Kenampakan',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Wewenang / Ciri Utama', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Kades vs Lurah ASN', 'Pimpinan desa vs kelurahan', 'Kades lewat Pilkades; Lurah ASN diangkat Bupati usul Camat', 'Desa Sukodono vs Kel. Sidokumpul (Soal 11–12)'],
                badge: 'PIMPINAN',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: ['Sekdes, BPD, & Kasun', 'Perangkat & wakil warga desa', 'Sekdes urus arsip surat; BPD serap aspirasi & Perdes', 'Musyawarah proyek desa adil (Soal 13–15)'],
                badge: 'PERANGKAT',
                badgeColor: '#059669'
              },
              {
                cols: ['Kenampakan Alam/Buatan', 'Ciptaan Tuhan vs karya manusia', 'Alam: gunung, sungai, laut; Buatan: bendungan, jembatan', 'Bendungan, tol, taman, pelabuhan (Soal 16–17)'],
                badge: 'BENTANG',
                badgeColor: '#d97706'
              },
              {
                cols: ['Delta Sungai Sidoarjo', 'Rawat aliran Kali Porong/Surabaya', 'Tidak buang limbah ke sungai & tanam bakau/mangrove', 'Cegah banjir & pencemaran tambak (Soal 18)'],
                badge: 'SIDOARJO',
                badgeColor: '#16a34a'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Aturan, Empat Norma Masyarakat, serta Hak & Kewajiban',
          subtitle: 'Aturan Tertulis & Tak Tertulis, 4 Norma (Agama, Kesusilaan, Kesopanan, Hukum), & Kewajiban–Hak',
          questionRange: 'Soal 19 – 30',
          summary: 'Aturan tertulis vs tidak tertulis, empat norma masyarakat dan sanksinya, serta keseimbangan kewajiban sebelum menuntut hak.',
          keyPoints: [
            'Norma Hukum bersifat memaksa dengan sanksi tegas (denda/penjara); Kesusilaan berasal dari hati nurani (penyesalan).',
            'Laksanakan KEWAJIBAN terlebih dahulu dengan penuh tanggung jawab baru menuntut HAK.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Empat Norma Masyarakat & Hak–Kewajiban',
            headers: ['Istilah Asli Buku', 'Sumber Aturan', 'Sanksi Bila Dilanggar', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Agama & Kesusilaan', 'Wahyu kitab suci · Hati nurani', 'Dosa di akhirat · Rasa sesal dan malu di batin', 'Ibadah · Jujur tak menyontek (Soal 20–21)'],
                badge: 'IMAN/HATI',
                badgeColor: '#059669'
              },
              {
                cols: ['Kesopanan & Tak Tertulis', 'Adat pergaulan & sopan rumah', 'Teguran, celaan, rasa malu warga sekitar', 'Ketuk pintu, permisi depan guru (Soal 19, 22)'],
                badge: 'SOPAN',
                badgeColor: '#d97706'
              },
              {
                cols: ['Norma Hukum', 'Undang-undang resmi negara', 'Tegas memaksa: denda uang atau penjara', 'Pakai helm SNI saat naik motor (Soal 23)'],
                badge: 'TEGAS',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: ['Kewajiban -> Hak', 'Tugas wajib vs hal layak diterima', 'Dahulukan kewajiban agar hidup tertib damai', 'Piket -> kelas bersih; jaga selokan (Soal 24–30)'],
                badge: 'SEIMBANG',
                badgeColor: '#2563eb'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Hafalan Inti Pancasila, Desa, & Norma',
          points: [
            'Lurah = ASN diangkat Bupati/Wali Kota atas usul Camat | Kepala Desa = dipilih langsung warga (Pilkades).',
            '4 Norma: Agama (kitab suci), Kesusilaan (hati nurani), Kesopanan (pergaulan), Hukum (undang-undang).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Hafalan 5 Lambang & 4 Norma',
          content: '1 Bintang · 2 Rantai · 3 Beringin · 4 Banteng · 5 Padi Kapas || Agama(dosa) · Susila(sesal) · Sopan(celaan) · Hukum(penjara).'
        },
        {
          label: 'Rumus Kewajiban & Hak',
          content: 'Kerjakan KEWAJIBAN dahulu (piket, jaga selokan, datang tepat waktu) -> Nikmati HAK (kelas bersih, ilmu, taman nyaman).'
        }
      ],
      mindsetTips: [
        'Cek sumber & sanksinya pada soal norma: menyesal di hati = Kesusilaan; dicela warga = Kesopanan; denda/polisi = Hukum.',
        'Bedakan Sila ke-2 (tolong sesama manusia) dengan Sila ke-5 (adil bagi seluruh rakyat & hidup hemat).'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Pendidikan Pancasila Kelas IV SD (Yusnawan Lubis & Dwi Nanta Priharto)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Portal Pembinaan Ideologi Pancasila & Nilai Kebangsaan',
          publisher: 'Badan Pembinaan Ideologi Pancasila (BPIP RI)',
          url: 'https://bpip.go.id/'
        },
        {
          title: 'Profil Wilayah & Pemerintahan Kabupaten Sidoarjo',
          publisher: 'Pemerintah Kabupaten Sidoarjo',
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
      'Seni Rupa Kelas 4 Kemendikdasmen Unit 1–5: Sketsa & Perspektif Rumah Tetangga, Busana, Daur Ulang 3R, Tekstur Frottage, Bendera Hias, Dekoratif, & Karya 2D/3D.',
    studyGuide: {
      summary:
        'Tabel hafalan istilah asli Buku Panduan Guru Seni Rupa Kelas 4 Kemendikdasmen Unit 1–5 disusun ringkas 1 tarikan napas sesuai 30 soal.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1 (Unit 1, 4, 5): Sketsa, Perspektif Rumah, Busana, Bendera Hias, & Dekoratif',
          subtitle: 'Schedios, Perspektif Rumah Tetangga, Formal/Kasual/Cosplay, Prinsip Ritme, Dekoratif, & K3',
          questionRange: 'Soal 1 – 10',
          summary: 'Sketsa pensil 2B & perspektif rumah tetangga, kategori busana, keseimbangan simetris, prinsip ritme bendera, dekoratif, & K3.',
          keyPoints: [
            'Perspektif: objek dekat tampak besar, objek jauh makin kecil ke cakrawala; Keseimbangan simetris kiri=kanan.',
            'Warna sekunder: Kuning + Biru = Hijau; Merah + Kuning = Jingga; Merah + Biru = Ungu.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 1: Perspektif Rumah, Busana, Dekoratif, & K3',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Prinsip Utama', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Sketsa & Perspektif (U1)', 'Schedios & gambar jarak nyata', 'Pensil 2B tanpa jiplak; dekat besar, jauh kecil', 'Rumah tetangga; rumah adat simetris (Soal 1–3, 6)'],
                badge: 'UNIT 1',
                badgeColor: '#7c3aed',
                highlight: true
              },
              {
                cols: ['Busana Formal/Kasual/Cosplay', 'Tiga kategori desain busana', 'Formal (resmi), Kasual (harian), Cosplay (fantasi)', 'Kostum berjubah & topeng = cosplay (Soal 4–5)'],
                badge: 'BUSANA',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Bendera (U4) & Dekor (U5)', 'Prinsip ritme & motif hias benda', 'Pengulangan bentuk/warna; motif flora/fauna/geometris', 'Hias taplak/teralis; Kuning+Biru=Hijau (Soal 7–9)'],
                badge: 'UNIT 4–5',
                badgeColor: '#059669'
              },
              {
                cols: ['Keselamatan Cutter K3', 'Aturan aman memotong karton', 'Alas cutting mat, penggaris besi, dorong menjauhi diri', 'Potong kardus maket dengan aman (Soal 10)'],
                badge: 'K3 AMAN',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2 (Unit 2 & 3): Bahan, Pewarna, Daur Ulang 3R, Unsur Rupa, & Frottage',
          subtitle: 'Butsir, Cat Air vs Akrilik Opaque, Teknik Resist, 3R Recycle, 5 Unsur Rupa, & Frottage',
          questionRange: 'Soal 11 – 20',
          summary: 'Alat bahan lunak (butsir) vs keras, pewarna kering vs basah, prinsip Recycle plastik 3R, 5 unsur rupa, serta teknik frottage.',
          keyPoints: [
            'Cat air bersifat transparan; Cat akrilik bersifat pekat (opaque), cepat kering, dan tahan air di plastik.',
            'Tekstur semu terlihat kasar secara visual padahal rata; Frottage memindahkan tekstur lewat gosokan pensil.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 2: Alat, Pewarna, Daur Ulang 3R, & Tekstur Frottage',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Sifat Bahan', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Bahan Lunak & Butsir', 'Tanah liat/plastisin vs karton', 'Lunak dibentuk pakai butsir; karton pakai cutter', 'Patung plastisin & maket kardus (Soal 11–12)'],
                badge: 'ALAT',
                badgeColor: '#d97706'
              },
              {
                cols: ['Cat Air, Akrilik, & Resist', 'Pewarna kering/basah & tolak air', 'Cat air transparan >< Akrilik opaque; krayon tolak air', 'Botol plastik pakai cat akrilik (Soal 13–15)'],
                badge: 'PEWARNA',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Prinsip 3R Recycle (U2)', 'Daur ulang limbah plastik jadi karya', 'Reduce, Reuse, Recycle: kurangi sampah & kreatif', 'Pot bunga dari botol plastik bekas (Soal 16–17)'],
                badge: 'UNIT 2 3R',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: ['5 Unsur & Frottage (U3)', 'Titik, garis, bidang, warna, tekstur', 'Tekstur nyata/semu; Frottage gosok di atas benda kasar', 'Arsir pensil di atas daun/koin (Soal 18–20)'],
                badge: 'UNIT 3',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Karya 2D vs 3D, Kolase–Mozaik–Grattage, Proporsi, & Apresiasi',
          subtitle: 'Dwimatra (2D) vs Trimatra (3D), Diorama & Instalasi, Kolase–Mozaik–Grattage, & Apresiasi',
          questionRange: 'Soal 21 – 30',
          summary: 'Karya 2D dwimatra vs 3D trimatra (diorama & instalasi), kolase–mozaik–grattage, proporsi, K3 limbah, serta apresiasi santun.',
          keyPoints: [
            'Kolase menempel ANEKA bahan berbeda; Mozaik menyusun kepingan SEJENIS; Grattage mengerik lapisan krayon.',
            'Karya 2D (dwimatra) hanya panjang & lebar; 3D (trimatra) bervolume meliputi patung, diorama, dan seni instalasi.'
          ],
          illustratedTable: {
            caption: 'Tabel Inti Bab 3: Dwimatra/Trimatra, Teknik Karya, & Apresiasi',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri / Aturan Utama', 'Contoh & Soal'],
            rows: [
              {
                cols: ['Dwimatra (2D) vs Trimatra (3D)', 'Bidang datar vs bervolume ruang', '2D dilihat dari depan; 3D punya volume segala arah', 'Poster/batik (2D); Patung/diorama (3D) (Soal 21–23)'],
                badge: '2D vs 3D',
                badgeColor: '#7c3aed',
                highlight: true
              },
              {
                cols: ['Seni Instalasi Ruang', 'Karya 3D merangkai ruang pamer', 'Rakitan banyak benda menyatu dalam satu ruang', 'Susunan botol daur ulang pamer (Soal 24)'],
                badge: 'INSTALASI',
                badgeColor: '#2563eb'
              },
              {
                cols: ['Kolase, Mozaik, Grattage', 'Tempel aneka/sejenis & kerik', 'Kolase (aneka) >< Mozaik (sejenis); Grattage kerik', 'Biji+daun; keramik; tusuk tumpul (Soal 25–26)'],
                badge: 'TEKNIK',
                badgeColor: '#d97706'
              },
              {
                cols: ['Proporsi, K3, & Apresiasi', 'Wajar ukuran, bahan aman, santun', 'Hindari kaca/kaleng karat; atap->dinding->alas; santun', 'Pintu > anak; saran bangun teman (Soal 27–30)'],
                badge: 'APRESIASI',
                badgeColor: '#059669'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Hafalan Inti Istilah & Teknik Seni Rupa',
          points: [
            'Frottage = gosok benda bertekstur | Grattage = kerik 2 lapis krayon | Resist = lilin krayon tolak air.',
            'Kolase = aneka bahan beda | Mozaik = kepingan bahan sejenis | Diorama & Instalasi = karya trimatra (3D).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Warna Sekunder & Teknik Khusus',
          content: 'Merah+Kuning=Jingga · Kuning+Biru=Hijau · Merah+Biru=Ungu | Frottage=gosok · Grattage=kerik · Resist=tolak air.'
        },
        {
          label: 'Dwimatra (2D), Trimatra (3D), Kolase, Mozaik',
          content: 'Kolase=aneka bahan | Mozaik=keping sejenis || 2D=lukisan/batik/poster | 3D=patung/gerabah/diorama/instalasi.'
        }
      ],
      mindsetTips: [
        'Bedakan Cat Air (transparan tembus pandang) dan Cat Akrilik (pekat/opaque menutupi warna dasar).',
        'Ingat urutan struktur maket rumah dari atas ke bawah: Atap -> Dinding/Pintu -> Pondasi/Alas.'
      ],
      officialSources: [
        {
          title: 'Buku Panduan Guru Seni Rupa Kelas IV SD (Samuel Indratma & Faisal Kamandobat)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Artikel Unsur-Unsur Seni Rupa, Tekstur, & Warna Lengkap',
          publisher: 'Ruangguru Blog Edukasi',
          url: 'https://www.ruangguru.com/blog/unsur-unsur-seni-rupa'
        },
        {
          title: 'Edukasi & Koleksi Karya Seni Rupa 2D/3D Nusantara',
          publisher: 'Galeri Nasional Indonesia',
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
