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
      'CP & ATP Fase B Kelas 4 Kemendikbudristek: Buku "Lihat Sekitar" Bab 1–4 (Tak Muat Lagi, Suka-Tidak Suka, SPOK, Transitif-Intransitif, Homonim, Steker, Prefiks me-, EYD V, Ide Pokok, & Wawancara).',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur sesuai CP & ATP Fase B Kemendikbudristek Kelas 4. Ditulis dengan pemisahan jelas (Pengertian, Ciri-ciri, Perbedaan, & Contoh) dalam 1 tarikan napas untuk persiapan SAS Sidoarjo.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Sudah Besar ("Tak Muat Lagi" & "Suka dan Tidak Suka")',
          subtitle: 'CP Menyimak & Membaca: Unsur SPOK, Kalimat Transitif–Intransitif & Pasif, Fobia, KBBI, Sinonim–Antonim',
          questionRange: 'Soal 1 – 7',
          summary: 'Memahami cerita Lala, makna kata KBBI, fobia, sinonim–antonim, serta struktur SPOK kalimat transitif & intransitif.',
          keyPoints: [
            'Kalimat Transitif: Memiliki Objek (O), Predikat berawalan me-, dan dapat diubah ke kalimat pasif (di-).',
            'Kalimat Intransitif: Lengkap tanpa Objek (hanya S-P atau S-P-K), tidak bisa dipasifkan.',
            'Sinonim = persamaan kata; Antonim = lawan kata; Fobia = ketakutan berlebihan yang tidak wajar.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 1: Bacaan, KBBI, & Kalimat Transitif–Intransitif',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Perbedaan Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Cerita "Tak Muat Lagi"',
                  'Kisah Lala tumbuh besar dan baju kesayangannya menjadi sesak.',
                  '• Tokoh: Lala & Kiki.\n• Amanat: Ikhlas berbagi baju ke adik.',
                  'Lala mewariskan baju polkadot ke adiknya (Soal 1).'
                ],
                badge: 'BACAAN',
                badgeColor: '#dc2626'
              },
              {
                cols: [
                  'Fobia & Entri KBBI',
                  'Ketakutan berlebih pada objek tertentu & makna kata baku.',
                  '• Ciri Fobia: Hambat aktivitas.\n• Ciri KBBI: PUSAT bahasa, cari berdasar kata dasar.',
                  'Konsentrasi = pusatkan pikiran; Araknofobia = takut laba-laba (Soal 2, 6).'
                ],
                badge: 'KBBI',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Sinonim & Antonim',
                  'Persamaan makna kata vs pertentangan makna kata.',
                  '• Sinonim: Padanan kata searti.\n• Antonim: Lawan kata berlawanan.',
                  'Gemar = suka; Pemberani >< Penakut (Soal 5).'
                ],
                badge: 'MAKNA',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Kalimat Transitif & Pasif',
                  'Kalimat aktif yang wajib memiliki Objek (O) agar utuh maknanya.',
                  '• Ciri 1: Berpola S – P – O.\n• Ciri 2: Predikat prefiks me-.\n• Ciri 3: Bisa diubah ke pasif (di-).',
                  'Ibu menjahit baju (Aktif) -> Baju dijahit Ibu (Pasif) (Soal 3, 7).'
                ],
                badge: 'TRANSITIF',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: [
                  'Kalimat Intransitif',
                  'Kalimat lengkap yang tidak memerlukan Objek (O).',
                  '• Ciri 1: Berpola S – P atau S – P – K.\n• Ciri 2: Tidak dapat diubah ke bentuk pasif.',
                  'Bunga melati bermekaran di taman sekolah (Soal 4).'
                ],
                badge: 'INTRANSITIF',
                badgeColor: '#7c3aed'
              }
            ],
            note: 'Trik uji transitif: ubah kalimat ke bentuk pasif berawalan "di-". Jika logis, itu transitif.'
          },
          mindsetTip: 'Cek kata setelah predikat me-: jika ada benda yang dikenai tindakan langsung, itu Objek (Transitif).'
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Di Bawah Atap ("Kepala Suku Len" & "Ada Vampir di Rumah Ini")',
          subtitle: 'CP Membaca & Menulis: Homonim Sukulen, Vampir Listrik (Steker), Prefiks me- (Luluh K-T-S-P), & Alomorf ber-',
          questionRange: 'Soal 8 – 15',
          summary: 'Memahami homonim, hemat energi steker, peluluhan huruf K-T-S-P pada prefiks me-, dan alomorf prefiks ber-.',
          keyPoints: [
            'Peluluhan me-: Huruf awal K, T, S, P luluh jika berupa konsonan tunggal diikuti huruf vokal.',
            'Pengecualian Luluh: Gugus konsonan (tr-, pr-, kr-, ny-) TIDAK luluh (contoh: memproses, mentraktir).',
            'Vampir Listrik: Arus listrik yang tetap tersedot saat steker menancap di stopkontak meski alat dimatikan.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 2: Homonim, Steker Listrik, & Prefiks me-/ber-',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Perbedaan Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Homonim & Suku Len',
                  'Kata yang sama ejaan/lafalnya tetapi berbeda arti makna.',
                  '• Makna ditentukan konteks kalimat.\n• Tigor mengira sukulen (kaktus) adalah nama suku.',
                  'Bisa (mampu/racun); Rapat (diskusi/dekat) (Soal 8–10).'
                ],
                badge: 'HOMONIM',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Vampir Listrik (Steker)',
                  'Konsumsi daya siaga saat steker dibiarkan menancap.',
                  '• Ciri: Boros listrik tak terlihat.\n• Solusi: Cabut steker usai memakai alat elektronik.',
                  'Cabut steker TV saat tidak ditonton (Soal 11, 30).'
                ],
                badge: 'HEMAT',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Prefiks me- (Luluh K-T-S-P)',
                  'Imbuhan awalan yang meleburkan konsonan awal kata dasar.',
                  '• Ciri luluh: Bertemu K, T, S, P konsonan tunggal.\n• Hasil: menyapu, mengunci, menulis.',
                  'sapu -> menyapu; kunci -> mengunci (Soal 12–13).'
                ],
                badge: 'LULUH',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Gugus Konsonan & Alomorf ber-',
                  'Kombinasi konsonan kebal luluh dan variasi bentuk ber-.',
                  '• Kebal luluh: tr-, pr-, kr- (mentraktir, memproses).\n• Alomorf ber-: bel- (belajar), be- (bekerja).',
                  'ber + ajar = belajar (Soal 14–15).'
                ],
                badge: 'IMBUHAN',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Lihat Sekitar ("Awas!" & "Jauh dan Dekat")',
          subtitle: 'CP Membaca & Menulis: Majemuk Setara, Argumentasi–Deskripsi, Preposisi di vs di-, Tanda Petik, Rambu, & Denah',
          questionRange: 'Soal 16 – 22',
          summary: 'Konjungsi majemuk setara, paragraf argumentasi vs deskripsi, preposisi di vs imbuhan di-, tanda petik EYD V, dan rambu.',
          keyPoints: [
            'Preposisi "di" (tempat): Ditulis terpisah (di rumah, di sekolah).',
            'Imbuhan pasif "di-" (tindakan): Ditulis dirangkai menyatu dengan kata kerja (diambil, dibaca).',
            'Warna Rambu Lalu Lintas: Kuning = Peringatan bahaya; Merah = Larangan; Biru = Perintah; Hijau = Petunjuk arah.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 3: Paragraf, Ejaan EYD V, Rambu, & Denah',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Perbedaan Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Kalimat Majemuk Setara',
                  'Penggabungan dua kalimat tunggal yang setara kedudukannya.',
                  '• Konjungsi gabung: dan.\n• Konjungsi perlawanan: sedangkan, tetapi.',
                  'Lala membaca buku, sedangkan Kiki menggambar (Soal 16).'
                ],
                badge: 'MAJEMUK',
                badgeColor: '#7c3aed'
              },
              {
                cols: [
                  'Argumentasi & Deskripsi',
                  'Paragraf alasan logis vs lukisan keadaan pancaindra.',
                  '• Ciri Argumentasi: Ada bukti dan alasan.\n• Ciri Deskripsi: Menggambarkan objek nyata.',
                  'Wajib helm; suasana jalan raya ("Jauh & Dekat") (Soal 17–18).'
                ],
                badge: 'PARAGRAF',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Preposisi di vs Imbuhan di-',
                  'Kata depan penunjuk tempat vs awalan pembentuk kalimat pasif.',
                  '• Preposisi di: Terpisah (di dapur).\n• Imbuhan di-: Digabung (digoreng).\n• Tanda Petik: Kutipan langsung.',
                  'di rumah · ditulis · Kak Lita, "Hati-hati di jalan!" (Soal 19–20).'
                ],
                badge: 'EYD V',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Rambu Lalu Lintas & Denah',
                  'Simbol peringatan jalan dan arah denah lokasi.',
                  '• Kuning: Hati-hati / Peringatan.\n• Denah: Bagian atas peta selalu menunjuk arah UTARA.',
                  'Rambu kuning anak sekolah; membaca denah (Soal 21–22).'
                ],
                badge: 'RAMBU',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4: Meliuk dan Menerjang ("Dikenal karena Menari" & "Tepuk Bulu")',
          subtitle: 'CP Membaca & Menulis: Ide Pokok–Pendukung, Surat Pribadi, ADiKSiMBa, Majas Personifikasi, & Poster Persuasif',
          questionRange: 'Soal 23 – 30',
          summary: 'Ide pokok & penjelas, surat pribadi, wawancara ADiKSiMBa, majas personifikasi, dan poster hemat energi.',
          keyPoints: [
            'Majas Personifikasi: Gaya bahasa yang menghidupkan benda mati seolah-olah berperilaku seperti manusia.',
            'ADiKSiMBa: Apa (peristiwa), Di mana (tempat), Kapan (waktu), Siapa (tokoh), Mengapa (sebab), Bagaimana (proses).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 4: Ide Pokok, Wawancara, Personifikasi, & Poster',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Perbedaan Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Ide Pokok & Pendukung',
                  'Gagasan utama paragraf & kalimat penjelas rinciannya.',
                  '• Ide Pokok: Terletak di kalimat utama (awal/akhir).\n• Pendukung: Kalimat penjelas.',
                  'Desa Olehsari melestarikan Tari Seblang (Soal 23).'
                ],
                badge: 'PARAGRAF',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Surat Pribadi & ADiKSiMBa',
                  'Surat kekeluargaan & rumus pertanyaan wawancara.',
                  '• ADiKSiMBa: Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana.\n• Mengapa: Menanyakan sebab.',
                  'Bagaimana cara menari? Mengapa menanam pohon? (Soal 24–26).'
                ],
                badge: 'WAWANCARA',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Majas Personifikasi',
                  'Gaya bahasa melukiskan benda mati berlaku seperti manusia.',
                  '• Ciri: Benda mati melakukan aktivitas makhluk hidup.\n• Tujuan: Memperindah isi karya sastra.',
                  'Kok, kok! Si kokak menari lincah di atas net ("Tepuk Bulu") (Soal 27–28).'
                ],
                badge: 'MAJAS',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Prosedur & Poster Persuasif',
                  'Langkah kerja sistematis & imbauan ajakan visual.',
                  '• Poster: Kalimat ajakan singkat, padat, & menarik.',
                  '"Matikan lampu dan cabut steker sekarang!" (Soal 29–30).'
                ],
                badge: 'POSTER',
                badgeColor: '#d97706'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Rangkuman Inti Tata Bahasa Indonesia Kelas 4',
          points: [
            'Kalimat Transitif wajib ada Objek dan bisa dipasifkan; Intransitif utuh tanpa Objek.',
            'Prefiks me- meluluhkan konsonan tunggal K-T-S-P (menyapu), kecuali gugus konsonan (mentraktir).',
            'Preposisi "di" tempat ditulis terpisah (di rumah), sedangkan imbuhan "di-" pasif digabung (ditulis).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Peluluhan K-T-S-P & Preposisi "di"',
          content: '• me- + [k, t, s, p] tunggal = Luluh (menyapu, menulis).\n• di + Tempat = Terpisah (di Sidoarjo).\n• di- + Kata Kerja = Digabung (dibaca).'
        },
        {
          label: 'Rumus Majas Personifikasi & ADiKSiMBa',
          content: '• Benda Mati + Sifat/Gerak Manusia = Majas Personifikasi.\n• ADiKSiMBa = Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana.'
        }
      ],
      mindsetTips: [
        'Teliti membaca teks cerita sampai tuntas sebelum menentukan ide pokok atau amanat paragraf.',
        'Periksa penulisan huruf kapital pada awal kalimat langsung sesudah tanda petik dua ("...").'
      ],
      officialSources: [
        {
          title: 'Buku Siswa Bahasa Indonesia: Lihat Sekitar Kelas IV SD (Eva Yulia Nukman)',
          publisher: 'SIBI Kemendikdasmen',
          url: 'https://buku.kemendikdasmen.go.id/katalog'
        },
        {
          title: 'Pedoman Umum Ejaan Bahasa Indonesia (EYD V)',
          publisher: 'Badan Bahasa Kemendikdasmen',
          url: 'https://ejaan.kemendikdasmen.go.id/'
        },
        {
          title: 'Panduan Kalimat Transitif, Intransitif, & Majas Personifikasi',
          publisher: 'Ruangguru Blog & Gramedia Literasi',
          url: 'https://www.ruangguru.com/blog/kalimat-transitif-dan-intransitif'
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
      'CP & ATP Fase B Kelas 4 Kemendikbudristek ("My Next Words"): Present Continuous, Numbers 50–100, Rooms & Prepositions, Household Habits, Can/Can’t, Telling Time, & Shapes.',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur sesuai CP & ATP Fase B My Next Words Grade 4. Disusun terpisah (Grammar, Ciri, & Contoh) dalam 1 tarikan napas untuk SAS Sidoarjo.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Unit 1 & 2: Activities Now, Numbers 50–100, & Morning Routine',
          subtitle: 'CP Menyimak & Berbicara: Present Continuous (am/is/are + V-ing), Cardinal Numbers, & Daily Habits',
          questionRange: 'Soal 1 – 8',
          summary: 'Present Continuous Tense kegiatan sedang berlangsung, angka 50–100, dan rutinitas pagi (Simple Present).',
          keyPoints: [
            'Present Continuous: Subject + to be (am/is/are) + Verb-ing (sedang dilakukan sekarang).',
            'Simple Present Routine: Subject tunggal (He/She/Nama) menggunakan kata kerja berakhiran -s/-es.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Unit 1–2: Present Continuous, Numbers, & Morning Routine',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Rumus Baku', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Present Continuous Tense',
                  'Kegiatan yang sedang berlangsung saat pembicaraan terjadi.',
                  '• Rumus: Subject + am/is/are + Verb-ing.\n• Ciri waktu: Now, right now, at the moment.',
                  'Made is reading a book; They are playing football (Soal 1–2).'
                ],
                badge: 'NOW',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: [
                  'Cardinal Numbers 50–100',
                  'Penyebutan angka 50 sampai 100 dan perhitungan dasar.',
                  '• Penulisan puluhan + satuan memakai tanda hubung (-).',
                  '78 = seventy-eight; 67 + 15 = 82 eighty-two (Soal 3–5).'
                ],
                badge: 'NUMBERS',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Morning Activities',
                  'Kegiatan rutin pagi hari sebelum berangkat sekolah.',
                  '• Contoh: Wake up, take a bath, make the bed, have breakfast.',
                  'Have dinner (malam) bukan kegiatan pagi hari (Soal 6–7).'
                ],
                badge: 'MORNING',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Simple Present Routine',
                  'Kebiasaan rutin yang berulang setiap hari.',
                  '• Rumus He/She: Subject + Verb-s/es.\n• Joshua studies English every morning.',
                  'Joshua has breakfast at 6 o’clock (Soal 8).'
                ],
                badge: 'HABIT',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Unit 3, 4, & 5: Rooms, Prepositions, & Household Habits',
          subtitle: 'CP Membaca & Menulis: Rooms in House, Things in Bedroom, Prepositions of Place, & Doesn’t + V1',
          questionRange: 'Soal 9 – 16',
          summary: 'Fungsi ruangan rumah, benda kamar tidur, kata depan tempat (Prepositions), dan kalimat negatif doesn’t + V1.',
          keyPoints: [
            'Prepositions of Place: in (di dalam), on (di atas), under (di bawah), beside (di samping), between (di antara).',
            'Negative Simple Present: Subjek tunggal He/She/Made memakai "doesn’t + Verb 1 polos" (tanpa -s).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Unit 3–5: Rooms, Prepositions, & Simple Present (-)',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Rumus Baku', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Rooms in the House',
                  'Nama ruangan di dalam rumah dan fungsi utamanya.',
                  '• Living room (tamu), Dining room (makan), Kitchen (dapur).',
                  'We welcome guests in the living room (Soal 9, 16).'
                ],
                badge: 'ROOMS',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Prepositions of Place',
                  'Kata depan penunjuk posisi letak suatu benda.',
                  '• in (dalam), on (atas), under (bawah), beside (samping), behind (belakang).',
                  'The pillow is on the bed; Cat under table (Soal 10, 13).'
                ],
                badge: 'POSISI',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: [
                  'Adjectives (Clean & Tidy)',
                  'Kata sifat untuk menggambarkan kerapian ruangan.',
                  '• Clean & tidy = bersih & rapi.\n• Dirty & messy = kotor & berantakan.',
                  'Sweeping floor & folding clothes -> clean & tidy (Soal 11).'
                ],
                badge: 'ADJECTIVE',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Negative Doesn’t + V1',
                  'Bentuk kalimat negatif Simple Present untuk subjek tunggal.',
                  '• Rumus: He/She/Name + doesn’t + Verb 1.\n• Kata kerja kembali ke bentuk dasar tanpa -s.',
                  'Mom cooks; He doesn’t watch TV at night (Soal 12, 14–15).'
                ],
                badge: 'GRAMMAR',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Unit 6 & 7: Kitchen, Bathroom, Can/Can’t, & Telling Time',
          subtitle: 'CP Menyimak & Berbicara: Kitchen/Bathroom Objects, Modal Can/Can’t, Past/To, & a.m./p.m.',
          questionRange: 'Soal 17 – 23',
          summary: 'Alat dapur vs kamar mandi, modal can/can’t, cara membaca jam (o’clock/past/to), serta a.m. dan p.m.',
          keyPoints: [
            'Modal Can / Can’t: Selalu diikuti kata kerja dasar (V1 polos tanpa to).',
            'Telling Time: Menit lewat (past) memakai o’clock/past; Menit kurang (>30) memakai "to" menuju jam berikutnya.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Unit 6–7: Kitchen–Bathroom, Can/Can’t, & Telling Time',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Rumus Baku', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Kitchen & Bathroom Objects',
                  'Peralatan memasak di dapur vs alat kebersihan di kamar mandi.',
                  '• Kitchen: stove, frying pan, plate.\n• Bathroom: soap, towel, dipper.',
                  'Soap, towel, & toothbrush are in the bathroom (Soal 17, 23).'
                ],
                badge: 'OBJECTS',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Modal Can / Can’t',
                  'Kata kerja bantu untuk menyatakan kemampuan/bisa.',
                  '• Rumus: Subject + can / can’t + Verb 1.\n• Made can make a fried egg in the kitchen.',
                  'Made can make a fried egg (Soal 18).'
                ],
                badge: 'MODAL',
                badgeColor: '#7c3aed'
              },
              {
                cols: [
                  'Telling Time (Past / To)',
                  'Cara membaca waktu jam tepat, lebih, dan kurang.',
                  '• :00 o’clock\n• Menit 1–30 = [menit] past [jam]\n• Menit 31–59 = [60-menit] to [jam+1]',
                  '07.50 = ten to eight; 08.45 = quarter to nine (Soal 19–21).'
                ],
                badge: 'CLOCK',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: [
                  'a.m. & p.m. Time Notation',
                  'Keterangan waktu pagi (Ante) dan siang–malam (Post).',
                  '• a.m. = 00.00 malam s.d. 11.59 siang.\n• p.m. = 12.00 siang s.d. 23.59 malam.',
                  'Have lunch at 12.30 p.m. (Soal 22).'
                ],
                badge: 'AM / PM',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Unit 8 (Pengayaan): Taste, Texture, Polite Borrowing, & Shapes',
          subtitle: 'CP Membaca & Menulis: Food Taste, Surface Texture, Polite Request, & 2D/3D Geometric Shapes',
          questionRange: 'Soal 24 – 30',
          summary: 'Kosakata rasa makanan, tekstur permukaan benda, ungkapan sopan meminjam barang, serta bangun 2D dan 3D.',
          keyPoints: [
            'Food Taste: sweet (manis), sour (asam), salty (asin), bitter (pahit).',
            'Shapes: 2D (circle, rectangle, square) memiliki luas bidang; 3D (sphere, cylinder, cube) memiliki ruang isi.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Unit 8: Taste, Texture, Polite Request, & Shapes',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Padanan Arti', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Food Taste (Rasa Makanan)',
                  'Karakteristik rasa makanan dan buah dalam bahasa Inggris.',
                  '• sweet (manis), sour (asam), salty (asin), bitter (pahit).',
                  'Lemon & tamarind (asam jawa) taste sour (Soal 24).'
                ],
                badge: 'TASTE',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Texture & Plushie Toys',
                  'Sifat rabaan permukaan benda dan boneka.',
                  '• soft / fluffy = empuk & halus.\n• rough = kasar.',
                  'Bread and plushie bear are soft & fluffy (Soal 25, 30).'
                ],
                badge: 'TEXTURE',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Polite Borrowing Expressions',
                  'Ungkapan sopan santun saat meminjam barang teman.',
                  '• Tanya: "May I borrow your...?"\n• Jawab: "Sure, here you are."',
                  'Borrowing Budi’s colorful kite (Soal 26).'
                ],
                badge: 'POLITE',
                badgeColor: '#7c3aed'
              },
              {
                cols: [
                  '2D & 3D Geometric Shapes',
                  'Bentuk bangun datar dua dimensi dan bangun ruang tiga dimensi.',
                  '• 2D: circle, square, rectangle.\n• 3D: sphere (bola), cylinder (tabung), cube (kubus).',
                  'Door = rectangle; Drum = cylinder (Soal 27–29).'
                ],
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
          title: 'Rumus Inti Grammar & Waktu Bahasa Inggris Kelas 4',
          points: [
            'Present Continuous: Subject + am/is/are + Verb-ing | Negative Simple Present tunggal: doesn’t + V1.',
            'Telling time menit lebih (>30) menggunakan "to" menuju jam berikutnya (07.50 = ten to eight).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Jam (Past / To) & To Be',
          content: '• :15 quarter past · :30 half past · :45 quarter to [jam+1].\n• I am · He/She/Name is · You/We/They are.'
        },
        {
          label: 'Rumus Modal Can & Negatif',
          content: '• Subject + can / can’t + Verb 1 polos.\n• He/She (+) Verb-s/es; (-) doesn’t + Verb 1 polos.'
        }
      ],
      mindsetTips: [
        'Perhatikan subjek kalimat: jika tunggal (1 orang), gunakan "is", "has", "cooks", atau "doesn’t".',
        'Pada jam kurang ("to"), pastikan angka jam ditambah 1 (07.50 menuju pukul 8 disebut ten to eight).'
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
          title: 'Grammar Panduan Belajar Bahasa Inggris Kelas 4 SD',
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
      'CP & ATP Fase B Kelas 4 Kurikulum Merdeka (Tantri Basa Jatim): Wulangan 1–4 (Geguritan "Sapu Sada", 4W Maca, Tembung Saroja, Gemi Energi, Pacelathon, Unggah-ungguh Ngoko–Krama Inggil, Guwa Ngerong, Pandhawa, & Aksara Jawa Carakan).',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur kados panduan Buku Tantri Basa Kelas IV SD/MI Dinas Pendidikan Jatim. Kapérang cetha (Teges, Titikan, & Tuladha) ing 1 tarikan napas kanggé SAS Sidoarjo.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Wulangan 1: Guyub Rukun ("Sapu Sada", Geguritan 4W, & Tembung Saroja)',
          subtitle: 'CP Membaca & Apresiasi: Geguritan Gagrag Anyar, Panggurit, Pada–Gatra, Teknik 4W, Parafrase, & Tembung Saroja',
          questionRange: 'Soal 1 – 8',
          summary: 'Amanat "Sapu Sada", panggurit/pada/gatra, teknik maca 4W, nggancarake (parafrase), gugur gunung, lan tembung saroja.',
          keyPoints: [
            'Geguritan Gagrag Anyar: Puisi Jawa modern yang tidak terikat aturan guru gatra, guru wilangan, dan guru lagu.',
            'Teknik Maca 4W: Wicara (lafal jelas), Wirama (irama/tempo), Wirasa (penghayatan), Wiraga (gerak tubuh pas).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Wulangan 1: Geguritan, 4W, & Tembung Saroja',
            headers: ['Istilah Asli Buku', 'Teges (1 Tarikan Napas)', 'Titikan & Aturan Baku', 'Tuladha & Soal SAS'],
            rows: [
              {
                cols: [
                  'Geguritan & "Sapu Sada"',
                  'Puisi Jawa gagrag anyar gegambaran nyawiji kuwat.',
                  '• Panggurit = pengarang puisi.\n• Pada = bait; Gatra = baris.\n• Ora kaiket paugeran purwakanthi.',
                  'Sapu sada yen dibanda siji gampang tugel, nyawiji angel pedhot (Soal 1–3).'
                ],
                badge: 'GEGURITAN',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: [
                  'Teknik Maca Geguritan 4W',
                  'Patokan sekawan unsur penting nalika maca geguritan.',
                  '• Wicara: cetha pangucapane tembung.\n• Wirama: irama alon rikat.\n• Wirasa: penjiwaan.\n• Wiraga: ekspresi gerak.',
                  'Wicara sing cetha lan trep selerane (Soal 4).'
                ],
                badge: '4W MACA',
                badgeColor: '#dc2626'
              },
              {
                cols: [
                  'Parafrase & Gugur Gunung',
                  'Nggancarake geguritan dadi prosa & gotong royong warga.',
                  '• Parafrase: Ngowahi puisi dadi ukara crita lumrah.\n• Gugur Gunung: Kerja bakti bebarengan.',
                  'Nggancarake bait sapu sada; kerja bakti warga Gelam Sidoarjo (Soal 5–6).'
                ],
                badge: 'GUYUB',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Tembung Saroja',
                  'Gabungan rong tembung meh padha tegese kanggo mbangetake.',
                  '• Ciri: Diucapake bebarengan kanggo negesake teges.',
                  'guyub rukun · saiyeg saeka praya · subur kang sarwa tinandur (Soal 7–8).'
                ],
                badge: 'SAROJA',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Wulangan 2: Gemi Energi, Pacelathon, & Unggah-ungguh Basa',
          subtitle: 'CP Berbicara & Menulis: Gemi Energi, Teks Pacelathon, Ngoko–Krama Inggil, Lingga–Andhahan, & Tanduk–Tanggap',
          questionRange: 'Soal 9 – 16',
          summary: 'Sikap gemi energi, aturan penulisan pacelathon, unggah-ungguh Ngoko–Krama Inggil, tembung lingga, lan ukara tanduk.',
          keyPoints: [
            'Unggah-ungguh Basa: Ngoko Lugu (kanca sebaya), Krama Inggil (laras kanggo wong tuwa/sesepuh).',
            'Ukara Tanduk: Kalimat aktif berater-ater anuswara (m-, n-, ny-, ng-); Ukara Tanggap: Kalimat pasif (di-, dak-, ko-).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Wulangan 2: Gemi, Pacelathon, Unggah-ungguh, & Ukara',
            headers: ['Istilah Asli Buku', 'Teges (1 Tarikan Napas)', 'Titikan & Aturan Baku', 'Tuladha & Soal SAS'],
            rows: [
              {
                cols: [
                  'Gemi Energi',
                  'Sikap hemat lan ngati-ati marang panggunaan daya listrik & banyu.',
                  '• Tumindak: Mateni lampu awan-awan, nutup kran banyu sadurunge luber.',
                  'Mateni TV yen ora disawang; mateni kipas angin (Soal 9).'
                ],
                badge: 'GEMI',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Teks Pacelathon',
                  'Guneman utawa dialog ing antarane wong loro utawa luwih.',
                  '• Ciri penulisan: Nggunakake jeneng paraga, tandha titik loro (:), lan tandha petik ("...").',
                  'Bima : "Ibu, kula nyuwun pirsa bab panel surya." (Soal 10–11).'
                ],
                badge: 'DIALOG',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Ngoko Lugu & Krama Inggil',
                  'Undang-undang unggah-ungguh basa Jawa marang wong liya.',
                  '• Ngoko: kanca sebaya.\n• Krama Inggil: wong tuwa.\n• Turu->sare, mangan->dhahar, lunga->tindak.',
                  'Ibu dhahar sega goring ing kamar (Soal 12–15).'
                ],
                badge: 'KRAMA',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: [
                  'Ukara Tanduk & Tanggap',
                  'Kalimat aktif (tanduk) lan kalimat pasif (tanggap).',
                  '• Tanduk: Ater-ater anuswara (nulis, nyapu).\n• Tanggap: Ater-ater (ditulis, dakgawa).',
                  'Budi nulis surat -> Surat ditulis Budi (Soal 16).'
                ],
                badge: 'UKARA',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Wulangan 3: Peduli Lingkungan ("Guwa Ngerong") & Budaya',
          subtitle: 'CP Membaca: Crita Rakyat Guwa Ngerong Tuban, Unsur Intrinsik, Tembung Kriya–Kahanan, Pandhawa, & Tembang Dolanan',
          questionRange: 'Soal 17 – 23',
          summary: 'Amanat Guwa Ngerong, unsur intrinsik crita, tembung kriya/kahanan, putra Pandhawa Lima, lan tembang dolanan.',
          keyPoints: [
            'Unsur Intrinsik Crita: Tema (gagasan), Paraga (tokoh), Watak (sifat), Latar (papan/wektu), Alur, lan Amanat.',
            'Urutan Pandhawa Lima: Yudhistira, Bima, Arjuna, Nakula, lan Sadewa.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Wulangan 3: Crita Rakyat, Jenis Tembung, & Budaya',
            headers: ['Istilah Asli Buku', 'Teges (1 Tarikan Napas)', 'Titikan & Aturan Baku', 'Tuladha & Soal SAS'],
            rows: [
              {
                cols: [
                  'Crita "Guwa Ngerong" & Latar',
                  'Crita rakyat Tuban lan unsur intrinsik panggonan/wektu.',
                  '• Latar: Papan, wektu, lan kahanan crita.\n• Amanat: Wajib njaga kelestarian sumber banyu & ulam.',
                  'Njaga resik guwa lan ora ngrusak alam (Soal 17–18).'
                ],
                badge: 'INTRINSIK',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Tembung Kriya & Kahanan',
                  'Tembung tumindak (kerja) vs tembung sifat (keadaan).',
                  '• Kriya: Nyirami, mangan, mlaku.\n• Kahanan: Resik, adhem, endah, pinter.',
                  'Ibu nyirami kembang (kriya); banyu bening (kahanan) (Soal 19).'
                ],
                badge: 'TEMBUNG',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Pandhawa Lima & Tembang',
                  'Putra Pandhu Dewanata & tembang dolanan anak.',
                  '• Pandhawa: Yudhistira, Bima, Arjuna, Nakula, Sadewa.\n• Tembang: Gundhul Pacul.',
                  'Sadewa ragil Pandhawa; tembang dolanan tradisional (Soal 20, 23).'
                ],
                badge: 'BUDAYA',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: [
                  'Panel Surya & Kalijaten',
                  'Energi alternatif surya lan kebersihan kali Sidoarjo.',
                  '• Panel surya: Nglebokake cahya srengenge dadi listrik.',
                  'Pemanfaatan panel surya SD Sidoarjo & resik kali (Soal 21–22).'
                ],
                badge: 'ALAM',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Wulangan 4: Sregep Makarya ("Loper Koran") & Aksara Jawa',
          subtitle: 'CP Menulis & Membaca: Crita Loper Koran, 20 Aksara Nglegena/Carakan, Sandhangan Swara, & Panyigeg Wanda',
          questionRange: 'Soal 24 – 30',
          summary: 'Tuladha loper koran, 20 Aksara Jawa Nglegena, Sandhangan Swara (Taling vs Pepet), lan Sandhangan Panyigeg Wanda.',
          keyPoints: [
            '20 Aksara Nglegena: Ha-Na-Ca-Ra-Ka | Da-Ta-Sa-Wa-La | Pa-Dha-Ja-Ya-Nya | Ma-Ga-Ba-Tha-Nga.',
            'Sandhangan Swara: Taling (/é/ sate) beda karo Pepet (/ê/ sega); Suku (/u/), Wulu (/i/), Tarung (/o/).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Wulangan 4: Loper Koran & Aksara Jawa Carakan',
            headers: ['Istilah Asli Buku', 'Teges (1 Tarikan Napas)', 'Titikan & Aturan Baku', 'Tuladha & Soal SAS'],
            rows: [
              {
                cols: [
                  'Crita "Loper Koran"',
                  'Tuladha bocah sregep makarya lan jujur nyambut gawe.',
                  '• Sifat: Ora gampang putus asa, mbantu wong tuwa.',
                  'Bocah sekolah sing dodolan koran kanthi jujur (Soal 24).'
                ],
                badge: 'TULADHA',
                badgeColor: '#059669'
              },
              {
                cols: ['Aksara Jawa Nglegena', '20 aksara pokok carakan Jawa durung disandhangi.', '• 4 baris: Ha..Ka | Da..La | Pa..Nya | Ma..Nga.', 'Larik ke-2 = Da-Ta-Sa-Wa-La (Soal 25).'],
                badge: 'CARAKAN',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Sandhangan Swara',
                  'Tandha vokal i, u, é, ê, o ing aksara Jawa.',
                  '• Wulu (i), Suku (u), Taling (é kaya sate), Pepet (ê kaya sega), Tarung (o).',
                  'Suku kanggo swara u; Taling kanggo é (Soal 26–27, 29).'
                ],
                badge: 'SWARA',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Panyigeg Wanda & Pangkon',
                  'Sandhangan mateni konsonan pungkasan suku kata.',
                  '• Layar (-r), Wignyan (-h), Cecak (-ng), Pangkon (mateni kabeh ing pungkasan).',
                  'Layar kanggo sigeg r; Wignyan kanggo sigeg h (Soal 28, 30).'
                ],
                badge: 'PANYIGEG',
                badgeColor: '#2563eb'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Ringkasan Inti Unggah-ungguh Basa & Aksara Jawa',
          points: [
            'Matur marang tiyang sepuh utawa guru wajib Nganggé Krama Inggil/Alus; kanca sakelas Ngoko Lugu.',
            'Sandhangan Taling (/é/ sate) béda kaliyan Pepet (/ê/ sega); Layar (-r), Wignyan (-h), Cecak (-ng).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Sandhangan Swara & Panyigeg',
          content: '• Swara: Wulu(i) · Suku(u) · Taling(é) · Pepet(ê) · Tarung(o).\n• Sigeg: Layar(-r) · Wignyan(-h) · Cecak(-ng) · Pangkon(mati).'
        },
        {
          label: 'Urutan Putra Pandhawa Lima',
          content: '1. Yudhistira (Darmakusuma) · 2. Bima (Werkudara) · 3. Arjuna (Janaka) · 4. Nakula · 5. Sadewa.'
        }
      ],
      mindsetTips: [
        'Kudu tliti bedakake swara Taling (é kados sate) lan Pepet (ê kados sega) nalika maca tulisan Jawa.',
        'Paugeran Krama Inggil: gunakake "nyuwun" kanggo kowé lan "tindak/dhahar/sare" kanggo sesepuh.'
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
          title: 'Materi Geguritan, Crita Rakyat, & Unggah-ungguh Basa',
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
      'CP & ATP Fase B BTQ Kemenag Sidoarjo: Hijaiah Bersambung (6 Pemisah), Harakat–Tasydid, Hukum Nun Sukun/Tanwin (Izhar Wajib), Mim Sukun, Alif Lam Ta’rif, Mad, Lam Jalalah, & Hukum Ra.',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur kaidah Ilmu Tajwid Kemenag RI & Kurikulum BTQ Sidoarjo. Disusun cetha (Hukum, Huruf, & Contoh) dalam 1 tarikan napas untuk SAS.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Menulis & Merangkai Huruf Hijaiah Bersambung serta Harakat',
          subtitle: 'CP Menulis Al-Qur’an: Arah Kanan-ke-Kiri, 6 Huruf Pemisah, Posisi Awal–Tengah–Akhir, & Harakat Tasydid',
          questionRange: 'Soal 1 – 7',
          summary: 'Arah tulis Arab, 6 huruf pemisah, bentuk awal–tengah–akhir, serta harakat sukun dan tasydid.',
          keyPoints: [
            '6 Huruf Pemisah (ا، د، ذ، ر، ز، و): Dapat menerima sambungan dari kanan, tetapi PUTUS sambungan ke kiri.',
            'Tasydid (ـّ): Membaca huruf ganda berturut-turut; Sukun (ـْ): Mematikan huruf.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 1: Rangkai Huruf Hijaiah, 6 Pemisah, & Harakat',
            headers: ['Istilah Asli Tajwid', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Aturan Baku', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Arah Tulis & Rangkai Huruf',
                  'Tata cara penulisan huruf hijaiah Arab bersambung.',
                  '• Aturan: Ditulis dari KANAN ke KIRI.\n• Huruf berubah bentuk di awal, tengah, dan akhir kata.',
                  'مَ - سْ - جِ - دٌ -> مَسْجِدٌ (Soal 1, 4).'
                ],
                badge: 'ARAH',
                badgeColor: '#059669'
              },
              {
                cols: [
                  '6 Huruf Pemisah',
                  'Enam hurufijaiah yang menolak disambung ke sebelah kiri.',
                  '• Daftar: Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), Wau (و).\n• Terima kanan, putus kiri.',
                  'رَسُوْلٌ (Ra dan Wau memutus sambungan kiri) (Soal 2, 7).'
                ],
                badge: 'PEMISAH',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Posisi Awal, Tengah, Akhir',
                  'Perubahan bentuk fisik huruf hijaiah berdasarkan letaknya.',
                  '• Huruf Kaf (ك) di tengah berubah wujud menjadi ـكـ menyambung dua sisi.',
                  'Bentuk huruf Kaf & Ha sambung (Soal 3).'
                ],
                badge: 'BENTUK',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Harakat & Tasydid',
                  'Tanda vokal dasar dan tasydid pengganda konsonan.',
                  '• Fathah (a), Kasrah (i), Dhammah (u).\n• Tasydid (ـّ) = konsonan ganda dibaca tekan.',
                  'إِنَّ رَبِّيْ bertasydid ganda (Soal 5–6).'
                ],
                badge: 'HARAKAT',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Hukum Nun Sukun/Tanwin, Mim Sukun, & Alif Lam Ta’rif',
          subtitle: 'CP Membaca Tajwid: Idzhar Halqi & Wajib, Idgham, Iqlab, Ikhfa, 3 Mim Sukun, & Qamariyah–Syamsiyah',
          questionRange: 'Soal 8 – 16',
          summary: 'Lima hukum Nun Sukun/Tanwin (termasuk Izhar Wajib), tiga hukum Mim Sukun, dan Alif Lam Qamariyah vs Syamsiyah.',
          keyPoints: [
            'Izhar Wajib (Mutlaq): Nun mati bertemu ya/wau dalam SATU KATA (الدُّنْيَا), dibaca jelas tanpa dengung.',
            'Alif Lam Qamariyah (Al-Qamariyah): Lam sukun dibaca jelas; Alif Lam Syamsiyah: Lam lebur ke huruf tasydid.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 2: Hukum Nun Sukun, Mim Sukun, & Alif Lam',
            headers: ['Istilah Asli Tajwid', 'Pengertian (1 Tarikan Napas)', 'Huruf & Cara Baca', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Idzhar Halqi & Wajib',
                  'Nun sukun/tanwin dibaca jelas terang tanpa dengung.',
                  '• Halqi (ء, هـ, ع, ح, غ, خ).\n• Wajib 1 kata (الدُّنْيَا, بُنْيَانٌ).',
                  'مِنْ خَوْفٍ · الدُّنْيَا (jelas tidak mendengung) (Soal 8–9).'
                ],
                badge: 'JELAS',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Idgham, Iqlab, & Ikhfa',
                  'Lebur dengung (idgham), tukar mim (iqlab), atau samar (ikhfa).',
                  '• Idgham (ي ن م و);\n• Iqlab (ب);\n• Ikhfa (15 huruf sisa).',
                  'مِنْ رَبِّهِمْ · مِنْ بَعْدِ · اِنْسَانٌ (Soal 10–11).'
                ],
                badge: 'NUN MATI',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: [
                  '3 Hukum Mim Sukun (مْ)',
                  'Aturan bacaan Mim mati bertemu huruf hijaiyah.',
                  '• Idgham Mimi (م)\n• Ikhfa Syafawi (ب)\n• Idzhar Syafawi (26 huruf sisa selain م dan ب).',
                  'لَهُمْ مَّا · تَرْمِيْهِمْ بِحِجَارَةٍ (Soal 12–13).'
                ],
                badge: 'MIM MATI',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Alif Lam Qamariyah/Syamsiyah',
                  'Hukum bacaan Alif Lam Ta’rif (الْـ) pada kata sandang.',
                  '• Qamariyah: Lam sukun terbaca jelas (الْحَمْدu).\n• Syamsiyah: Lam lebur ke tasydid (الشَّمْسu).',
                  'الْقَمَرُ vs الشَّمْسُ، النَّاسُ (Soal 14–16).'
                ],
                badge: 'ALIF LAM',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Hukum Bacaan Mad, Lam Jalalah, & Hukum Huruf Ra (ر)',
          subtitle: 'CP Membaca Tartil: Mad Thabi’i, Wajib Muttasil, Jaiz Munfasil, Mad Lazim, Lam & Ra Tafkhim–Tarqiq',
          questionRange: 'Soal 17 – 30',
          summary: 'Panjang harakat Mad (2, 4–5, 6 harakat), Lam Jalalah Tafkhim–Tarqiq, serta Ra Tafkhim, Tarqiq, dan Jawazul Wajhain.',
          keyPoints: [
            'Mad Lazim Mutsaqqal/Mukhaffaf Kilmi: Wajib dibaca sepanjang 6 harakat (3 alif panjang).',
            'Huruf Ra (ر): Tafkhim (tebal) jika berharakat fathah/dhammah; Tarqiq (tipis) jika kasrah.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 3: Hukum Mad, Lam Jalalah, & Huruf Ra',
            headers: ['Istilah Asli Tajwid', 'Pengertian (1 Tarikan Napas)', 'Syarat & Panjang Bacaan', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Mad Thabi’i, Wajib, & Jaiz',
                  'Mad asli 2 harakat & mad bertemu hamzah dalam kata.',
                  '• Thabi’i (2 harakat);\n• Wajib Muttasil 1 kata (4–5 hrk);\n• Jaiz Munfasil beda kata.',
                  'جَاءَ (Wajib 5 hrk) · قُلْ يَا أَيُّهَا (Jaiz) (Soal 17–19).'
                ],
                badge: 'MAD',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Mad Lazim Kilmi',
                  'Mad thabi’i bertemu tasydid atau sukun asli dalam satu kata.',
                  '• Mutsaqqal (tasydid) & Mukhaffaf (sukun).\n• Panjang wajib: 6 harakat.',
                  'وَلَا الضَّالِّيْنَ · آلْآنَ (Soal 20–21).'
                ],
                badge: '6 HARAKAT',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Lam Jalalah (اللّٰه)',
                  'Cara baca lafaz Allah tebal (tafkhim) atau tipis (tarqiq).',
                  '• Tafkhim (tebal): Didahului fathah atau dhammah.\n• Tarqiq (tipis): Didahului kasrah.',
                  'هُوَ اللّٰهُ (tebal) · بِسْمِ اللّٰهِ (tipis) (Soal 22–23).'
                ],
                badge: 'LAM',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Hukum Huruf Ra (ر)',
                  'Cara baca huruf Ra tebal (tafkhim), tipis (tarqiq), atau 2 cara.',
                  '• Tafkhim: Fathah/dhammah.\n• Tarqiq: Kasrah.\n• Jawazul Wajhain (2 cara): فِرْقٍ.',
                  'رِزْقًا (tipis) · وَالْعَصْرِ (tebal) (Soal 24–30).'
                ],
                badge: 'HUKUM RA',
                badgeColor: '#d97706'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Ringkasan Inti Tajwid Al-Qur’an Kelas 4',
          points: [
            '6 Huruf Pemisah (ا د ذ ر ز و) tidak bisa menyambung ke kiri; Idgham 1 kata (الدُّنْيَا) jadi Izhar Wajib.',
            'Mad Lazim dibaca paling panjang (6 harakat) > Mad Wajib Muttasil (4–5 harakat) > Mad Thabi’i (2 harakat).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: '6 Huruf Pemisah (Putus Sambung ke Kiri)',
          content: '• ا (Alif) · د (Dal) · ذ (Dzal) · ر (Ra) · ز (Zai) · و (Wau).'
        },
        {
          label: 'Rumus Cepat Lam Jalalah & Panjang Mad',
          content: '• [ Fathah / Dhammah ] + اللّٰه = Tafkhim (Tebal) | [ Kasrah ] + اللّٰه = Tarqiq (Tipis).\n• Thabi’i=2 hrk · Wajib=4-5 hrk · Lazim=6 hrk.'
        }
      ],
      mindsetTips: [
        'Perhatikan apakah hamzah berada dalam SATU kata (Wajib Muttasil: السَّمَاءُ) atau BEDA kata (Jaiz Munfasil: يَا أَيُّهَا).',
        'Cek apakah Alif Lam diikuti huruf bertasydid (Syamsiyah) atau huruf Lam bersukun (Qamariyah).'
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
      'CP & ATP Fase B Kelas 4 Kemendikbudristek: Tumbuhan & Fotosintesis, Wujud Zat & 6 Perubahan Wujud, Transformasi Energi, Gaya, Magnet, Peta Sidoarjo, Iklim, & Emisi Karbon.',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur sesuai CP & ATP Fase B IPAS Kelas 4 Kemendikbudristek. Disusun cetha (Istilah, Ciri, & Contoh) dalam 1 tarikan napas untuk SAS.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Tumbuhan, Sumber Kehidupan di Bumi (Organ & Fotosintesis)',
          subtitle: 'CP Pemahaman Sains: Akar Umbi, Pembuluh Xilem–Floem, Bunga Sempurna, Penyebaran Biji, Klorofil & Stomata',
          questionRange: 'Soal 1 – 8',
          summary: 'Fungsi organ tumbuhan (akar, xilem/floem, benang sari/putik), penyebaran biji, serta fotosintesis daun berklorofil.',
          keyPoints: [
            'Xilem (pembuluh kayu): Mengangkut air dan mineral dari akar naik ke daun.',
            'Floem (pembuluh tapis): Mengedarkan hasil fotosintesis (glukosa) dari daun ke seluruh tubuh tumbuhan.',
            'Fotosintesis: Memerlukan Air (H2O) + Karbon Dioksida (CO2) + Cahaya Matahari + Klorofil -> Glukosa + Oksigen.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 1: Organ Tubuh Tumbuhan & Fotosintesis',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Fungsi Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Akar & Xilem–Floem',
                  'Penyerap air tanah & pembuluh angkut zat makanan.',
                  '• Akar: Simpan cadangan (singkong/wortel).\n• Xilem: Angkut air ke atas.\n• Floem: Edar makanan.',
                  'Wortel simpan di akar; xilem angkut air tanah (Soal 1–2).'
                ],
                badge: 'AKAR',
                badgeColor: '#16a34a'
              },
              {
                cols: [
                  'Bunga Sempurna',
                  'Bunga yang memiliki benang sari (jantan) dan putik (betina).',
                  '• Ciri: Memiliki mahkota, kelopak, benang sari, dan putik lengkap.',
                  'Bunga sepatu dan bunga mangga (Soal 3).'
                ],
                badge: 'BUNGA',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Penyebaran Biji',
                  'Proses berpencarnya biji tanaman ke tempat baru.',
                  '• Dibantu angin (anemokori), air (hidrokori), hewan (zookori), atau manusia (antropokori).',
                  'Biji kapas oleh angin; kopi oleh musang (Soal 4–5).'
                ],
                badge: 'BIJI',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Proses Fotosintesis',
                  'Pembuatan makanan sendiri oleh tumbuhan hijau di daun.',
                  '• Syarat: Ada cahaya matahari, klorofil, air, dan CO2.\n• Hasil: Glukosa dan gas Oksigen (O2).',
                  'Daun hijau hasilkan oksigen bernapas (Soal 6–8).'
                ],
                badge: 'FOTOSINTESIS',
                badgeColor: '#dc2626',
                highlight: true
              }
            ]
          },
          mindsetTip: 'Ingat kata kunci angkut: Xilem naik ke atas (air), Floem edar ke seluruh tubuh (makanan).'
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Wujud Zat dan Perubahannya (Padat, Cair, Gas)',
          subtitle: 'CP Pemahaman Sains: Sifat Zat Padat/Cair/Gas, 6 Perubahan Wujud, Menyerap vs Melepas Kalor',
          questionRange: 'Soal 9 – 16',
          summary: 'Sifat materi padat, cair, gas, serta 6 jenis perubahan wujud berdasarkan penyerapan dan pelepasan kalor.',
          keyPoints: [
            'Menyerap Kalor (Panas): Mencair (es jadi air), Menguap (air jadi uap), Menyublim (kapur barus jadi gas).',
            'Melepas Kalor (Dingin): Membeku (air jadi es), Mengembun (uap jadi air embun), Mengkristal (gas jadi padat/salju).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 2: Wujud Zat & 6 Perubahan Wujud Kalor',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri Perubahan Kalor', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Padat, Cair, & Gas',
                  'Tiga wujud materi di Bumi beserta sifat bentuk volumenya.',
                  '• Padat: Bentuk & volume tetap.\n• Cair: Bentuk berubah ikuti wadah.\n• Gas: Penuhi seluruh ruangan.',
                  'Air dalam botol; gas mengisi balon (Soal 9–10).'
                ],
                badge: 'WUJUD',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Mencair & Menguap',
                  'Padat jadi cair (mencair) dan cair jadi gas (menguap).',
                  '• Keduanya MENYERAP kalor atau panas matahari/suhu.',
                  'Es batu mencair; jemuran pakaian basah menguap (Soal 11–12, 16).'
                ],
                badge: 'SERAP PANAS',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Menyublim',
                  'Perubahan wujud zat padat langsung berubah menjadi gas.',
                  '• Ciri: Menyerap kalor perlahan pada suhu ruangan tanpa jadi cairan.',
                  'Kapur barus/kamper di lemari mengecil habis (Soal 14, 16).'
                ],
                badge: 'SUBLIM',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Mengembun & Mengkristal',
                  'Gas jadi cair (mengembun) dan gas jadi padat (mengkristal).',
                  '• Keduanya MELEPAS kalor atau suhu dingin.',
                  'Embun pagi di daun; pembentukan kristal salju (Soal 13, 15).'
                ],
                badge: 'LEPAS PANAS',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Gaya di Sekitar Kita & Transformasi Energi',
          subtitle: 'CP Pemahaman Sains: Transformasi Energi, Gaya Pegas–Gravitasi–Gesek, Kutub Magnet, & Benda Magnetis',
          questionRange: 'Soal 17 – 23',
          summary: 'Perubahan bentuk energi pada alat listrik, gaya gesek/pegas/gravitasi, dan sifat tarik-menolak kutub magnet.',
          keyPoints: [
            'Transformasi Energi: Energi tidak dapat diciptakan atau dimusnahkan, melainkan berubah bentuk (contoh: dinamo gerak->listrik->cahaya).',
            'Magnet: Kutub senama (U-U atau S-S) tolak-menolak; kutub tak senama (U-S) tarik-menarik.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 3: Transformasi Energi, Gaya, & Magnet',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Hukum Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Transformasi Energi',
                  'Perubahan bentuk energi dari satu jenis ke jenis lainnya.',
                  '• Hukum kekekalan energi berlaku.\n• Kipas angin: Listrik menjadi Gerak.',
                  'Dinamo sepeda (gerak->listrik->cahaya) (Soal 17–18).'
                ],
                badge: 'ENERGI',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Gaya Gesek, Pegas, & Gravitasi',
                  'Tarikan atau dorongan yang mempengaruhi gerak benda.',
                  '• Gesek: Memperbesar gesekan lewat alur sol sepatu.\n• Gravitasi: Tarik benda ke pusat Bumi.',
                  'Alur sepatu cegah terpeleset; buah jatuh (Soal 19–21).'
                ],
                badge: 'GAYA',
                badgeColor: '#dc2626'
              },
              {
                cols: [
                  'Magnet & Feromagnetik',
                  'Benda yang dapat menarik kuat logam besi dan baja.',
                  '• Kutub senama tolak; tak senama tarik.\n• Benda feromagnetik: Besi, baja, nikel.',
                  'Paku besi & klip kertas menempel kuat (Soal 22–23).'
                ],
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
          subtitle: 'CP Pemahaman Sosial & Sains: Peta Korografi & Skala Numerik, Dataran Rendah, Iklim Tropis, & Emisi CO2',
          questionRange: 'Soal 24 – 30',
          summary: 'Peta umum berskala angka, dataran rendah Sidoarjo, perbedaan cuaca dan iklim, serta aksi hijau tekan gas rumah kaca.',
          keyPoints: [
            'Cuaca: Kondisi udara harian yang cepat berubah di wilayah sempit; Iklim: Pola cuaca rata-rata tahunan di wilayah luas.',
            'Gas Rumah Kaca (CO2): Emisi pembakaran bahan bakar yang memerangkap panas; diatasi dengan menanam pohon & bersepeda.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 4: Peta, Bentang Alam, Iklim, & Gas Rumah Kaca',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Kaidah Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Peta Umum & Skala Numerik',
                  'Gambaran permukaan Bumi pada bidang datar dengan skala angka.',
                  '• Skala numerik: Perbandingan angka peta (misal 1 : 250.000).\n• Peta korografi: Gambaran seluruh wilayah.',
                  'Membaca peta wilayah Sidoarjo (Soal 24–25).'
                ],
                badge: 'PETA',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Dataran Rendah & Danau',
                  'Bentang alam daratan rendah dan cekungan air luas.',
                  '• Dataran rendah: Ketinggian 0–200 mdpl (cocok permukiman & tambak).\n• Danau: Perairan darat.',
                  'Wilayah Sidoarjo dataran rendah delta sungai (Soal 26).'
                ],
                badge: 'BENTANG',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Cuaca vs Iklim Tropis',
                  'Kondisi udara sesaat vs pola cuaca jangka panjang.',
                  '• Indonesia beriklim Tropis (2 musim: hujan & kemarau).\n• Subtropis memiliki 4 musim.',
                  'Musim penghujan dan kemarau di Sidoarjo (Soal 27–28).'
                ],
                badge: 'IKLIM',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Gas Rumah Kaca (CO2)',
                  'Emisi karbon dioksida pemicu pemanasan global.',
                  '• Penyebab: Asap kendaraan & pabrik.\n• Solusi: Tanam pohon & hemat listrik.',
                  'Aksi penghijauan kurangi emisi CO2 (Soal 29–30).'
                ],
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
            'SERAP Kalor (Panas): Mencair, Menguap, Menyublim | LEPAS Kalor (Dingin): Membeku, Mengembun, Mengkristal.',
            'Fotosintesis daun butuh Air + Karbon Dioksida + Cahaya + Klorofil menghasilkan Glukosa dan Oksigen.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Fotosintesis & Wujud Kalor',
          content: '• H2O + CO2 + Cahaya + Klorofil -> Glukosa + Oksigen (O2).\n• Serap Panas = Cair, Uap, Sublim || Lepas Panas = Beku, Embun, Kristal.'
        },
        {
          label: 'Hukum Kutub Magnet & Gaya Gesek',
          content: '• Kutub Senama (U-U atau S-S) = Tolak-menolak.\n• Kutub Tidak Senama (U-S) = Tarik-menarik.'
        }
      ],
      mindsetTips: [
        'Teliti wujud AWAL dan wujud AKHIR suatu benda sebelum menentukan nama perubahan wujudnya.',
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
      'CP & ATP Fase B Kelas 4 Kemendikbudristek: Bilangan Cacah 0–10.000 (Komposisi & Dekomposisi), Kelipatan, Faktor, KPK, FPB Soal Cerita, Pecahan Senilai, Desimal, Persen, Luas cm², Volume Liter–mL, & Sudut.',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur sesuai CP & ATP Fase B Matematika Kelas 4 (Hobri dkk.). Disusun cetha (Konsep, Rumus, & Contoh) dalam 1 tarikan napas untuk SAS.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Bilangan Cacah sampai 10.000 & Operasi Hitung',
          subtitle: 'CP Bilangan: Himpunan Cacah, Komposisi & Dekomposisi Nilai Tempat, Urutan, & Soal Cerita (+ - x :)',
          questionRange: 'Soal 1 – 9',
          summary: 'Bilangan cacah mulai 0, komposisi & dekomposisi nilai tempat ribuan–satuan, membandingkan, dan soal cerita.',
          keyPoints: [
            'Bilangan Cacah: Himpunan bilangan bulat yang tidak negatif (mulai dari 0, 1, 2, 3, ...).',
            'Dekomposisi: Menguraikan bilangan berdasarkan nilai tempat (Ribuan + Ratusan + Puluhan + Satuan).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 1: Bilangan Cacah, Dekomposisi, & Operasi Hitung',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Rumus & Kaidah Baku', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Bilangan Cacah',
                  'Himpunan bilangan bulat mulai dari angka 0 dan seterusnya.',
                  '• Ciri: Bukan bilangan negatif (-5) dan bukan pecahan (1/2).',
                  '7.018 dibaca tujuh ribu delapan belas (Soal 1–2).'
                ],
                badge: 'CACAH',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Komposisi & Dekomposisi',
                  'Penyusunan dan penguraian nilai tempat bilangan.',
                  '• Nilai tempat: Ribuan, Ratusan, Puluhan, Satuan.\n• Urutkan dari angka kiri terbesar.',
                  '5.952 = 5000+900+50+2; 4.320 terbesar (Soal 3–5).'
                ],
                badge: 'DEKOMPOSISI',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: [
                  'Penjumlahan & Pengurangan',
                  'Operasi hitung gabungan (+) dan sisa pengurangan (-).',
                  '• Teknik susun ke bawah sejajarkan nilai tempat.',
                  '485 + 368 = 853 buku; 924 - 468 = 456 jeruk (Soal 6–7).'
                ],
                badge: 'TAMBAH/KURANG',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Perkalian & Pembagian',
                  'Penjumlahan berulang (kali) dan pengurangan berulang (bagi).',
                  '• Kali: Jumlah wadah x isi tiap wadah.\n• Bagi: Membagi jumlah merata.',
                  '14 x 6 = 84 butir; 72 : 6 = 12 pohon (Soal 8–9).'
                ],
                badge: 'KALI/BAGI',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Kelipatan, Faktor, KPK, FPB, & Menyederhanakan Pecahan',
          subtitle: 'CP Bilangan: Kelipatan Bilangan, Faktor Pembagi Habis, KPK (Jadwal Bersama), FPB (Bagi Sama), & Pecahan',
          questionRange: 'Soal 10 – 14',
          summary: 'Kelipatan & faktor bilangan, soal cerita KPK vs FPB, serta menyederhanakan pecahan dengan FPB.',
          keyPoints: [
            'Kata Kunci KPK: Menanyakan jadwal bersama lagi ("setiap ... hari sekali / bersamaan").',
            'Kata Kunci FPB: Menanyakan pembagian terbanyak ("dibagi sama rata / kotak terbanyak").',
            'Menyederhanakan Pecahan: Membagi pembilang dan penyebut dengan FPB kedua bilangan tersebut.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 2: Kelipatan, Faktor, KPK, FPB, & Sederhana',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Cara Hitung & Kata Kunci', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Kelipatan & Faktor Bilangan',
                  'Hasil kali bilangan dengan asli vs pembagi habis suatu angka.',
                  '• Kelipatan: Loncat perkalian (6, 12, 18..).\n• Faktor: Angka pembagi habis tanpa sisa.',
                  'Kelipatan 6; Faktor dari 12 adalah 1, 2, 3, 4, 6, 12 (Soal 10–11).'
                ],
                badge: 'FAKTOR',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Soal Cerita KPK',
                  'Kelipatan Persekutuan Terkecil untuk jadwal bersama.',
                  '• Kata kunci: "bersama-sama lagi", "setiap ... hari".',
                  'KPK 4 & 6 = 12 hari -> tanggal 2 + 12 = 14 Nov (Soal 12).'
                ],
                badge: 'JADWAL KPK',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: [
                  'Soal Cerita FPB',
                  'Faktor Persekutuan Terbesar untuk pembagian terbanyak.',
                  '• Kata kunci: "dibagi sama banyak", "jumlah kotak terbanyak".',
                  'FPB 18 & 24 = 6 kotak bingkisan terbanyak (Soal 13).'
                ],
                badge: 'BAGI FPB',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Penyederhanaan Pecahan',
                  'Mengubah pecahan ke bentuk paling kecil nilainya.',
                  '• Rumus: Bagi pembilang & penyebut dengan FPB.',
                  '12 / 28 dibagi FPB 4 -> 3 / 7 (Soal 14).'
                ],
                badge: 'SEDERHANA',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Pecahan, Operasi Penyebut Sama, Desimal, & Persen (%)',
          subtitle: 'CP Bilangan: Pembilang 1, Pecahan Senilai, Penjumlahan–Pengurangan Penyebut Sama, Desimal, & Persen',
          questionRange: 'Soal 15 – 23',
          summary: 'Pecahan pembilang 1, pecahan senilai, operasi hitung penyebut sama, desimal per 10/100, dan persen.',
          keyPoints: [
            'Operasi Pecahan Penyebut Sama: Penyebut tetap sama, yang dijumlah atau dikurangkan hanya pembilangnya saja.',
            'Desimal & Persen: Per 10 = 1 angka di belakang koma (0,3); Per 100 = 2 angka koma = Persen (4/100 = 0,04 = 4%).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 3: Pecahan Senilai, Operasi, Desimal, & Persen',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Rumus & Aturan Baku', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Pembilang 1 & Pecahan Senilai',
                  'Urutan pecahan pembilang satu dan nilai pecahan setara.',
                  '• Penyebut besar = nilai pecahan makin kecil (1/10 < 1/4).\n• Senilai: Kali/bagi pembilang & penyebut dengan angka sama.',
                  '1/10 < 1/8 < 1/4 < 1/2; 2/4 = 4/8 (Soal 15–17).'
                ],
                badge: 'SENILAI',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Operasi Pecahan Penyebut Sama',
                  'Penjumlahan dan pengurangan pecahan berpenyebut sama.',
                  '• Aturan: Penyebut TETAP, hitung pembilangnya saja.',
                  '3/8 + 2/8 = 5/8; 7/10 - 3/10 = 4/10 (Soal 18–19).'
                ],
                badge: 'OPERASI',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: [
                  'Desimal Per 10 & Per 100',
                  'Pecahan berpenyebut 10 dan 100 ditulis dalam bentuk koma.',
                  '• /10 = 1 angka koma (0,3).\n• /100 = 2 angka koma (0,35).',
                  '3/10 = 0,3; 35/100 = 0,35 (Soal 20–21).'
                ],
                badge: 'DESIMAL',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Persen (%)',
                  'Pecahan khusus dengan penyebut seratus (per seratus).',
                  '• Rumus: x / 100 = x% = 0,0x atau 0,xx.',
                  '4/100 = 0,04 = 4%; 35% = 0,35 (Soal 22–23).'
                ],
                badge: 'PERSEN',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4: Pola Gambar & Bilangan, Luas, Volume, serta Jenis Sudut',
          subtitle: 'CP Pengukuran & Aljabar: Pola Membesar/Mengecil, Luas Persegi Panjang (cm²), Liter ke mL, & Sudut Siku-siku 90°',
          questionRange: 'Soal 24 – 30',
          summary: 'Pola barisan bilangan, luas persegi panjang cm², volume liter–mililiter, dan sudut lancip/siku-siku/tumpul.',
          keyPoints: [
            'Luas Persegi Panjang: Panjang x Lebar dengan satuan cm²; Volume cairan: 1 Liter = 1.000 mililiter (mL).',
            'Jenis Sudut: Sudut Lancip (<90°), Sudut Siku-siku (=90° pada pukul 03.00), Sudut Tumpul (>90°).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 4: Pola Bilangan, Luas–Volume, & Sudut',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Rumus & Aturan Baku', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Pola Barisan Membesar',
                  'Barisan angka yang bertambah secara tetap setiap suku.',
                  '• Cara: Cari selisih (+) antar suku berurutan lalu lanjutkan.',
                  '3, 6, 9, 12 (+3) -> suku ke-6 = 18 (Soal 24–26).'
                ],
                badge: 'POLA +',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Pola Barisan Mengecil',
                  'Barisan angka yang berkurang secara tetap setiap suku.',
                  '• Cara: Cari selisih (-) suku pertama dikurangi berikutnya.',
                  '73, 64, 55 (-9) -> suku ke-6 = 28 (Soal 27).'
                ],
                badge: 'POLA -',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Luas (cm²) & Volume (Liter)',
                  'Besaran luas bidang datar dan isi zat cair.',
                  '• Luas Persegi Panjang = p x l (cm²).\n• 1 Liter = 1.000 mililiter (mL).',
                  '12 x 8 = 96 cm²; 2 L + 500 mL = 2.500 mL (Soal 28–29).'
                ],
                badge: 'UKUR',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: [
                  'Jenis Sudut (Lancip/Siku/Tumpul)',
                  'Besaran bukaan dua garis yang berpotongan di satu titik.',
                  '• Lancip (<90°), Siku-siku (=90°), Tumpul (>90°).',
                  'Jarum jam pukul 03.00 membentuk sudut siku-siku 90° (Soal 30).'
                ],
                badge: 'SUDUT',
                badgeColor: '#dc2626'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Ringkasan Rumus Hitung Matematika Kelas 4',
          points: [
            'KPK = jadwal bertemu bersamaan | FPB = dibagi sama rata kotak terbanyak.',
            '4/100 = 0,04 = 4% | Luas Persegi Panjang = p x l (cm²) | 1 Liter = 1.000 mL | Siku-siku = 90°.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Desimal, Persen, Luas, & Volume',
          content: '• a/10 = 0,a · ab/100 = 0,ab = ab%.\n• Luas Persegi Panjang = p x l (cm²).\n• 1 Liter = 1.000 mL.'
        },
        {
          label: 'Kata Kunci Soal Cerita KPK vs FPB',
          content: '• KPK = "setiap ... hari / tanggal bersamaan lagi".\n• FPB = "dibagi sama banyak / kotak terbanyak".'
        }
      ],
      mindsetTips: [
        'Hati-hati pada penulisan 4/100: tulis 0,04 (dua angka di belakang koma), bukan 0,4!',
        'Selalu cek satuan akhir pertanyaan sebelum memilih pilihan ganda (cm², liter, atau mililiter).'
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
      'CP & ATP Fase B Kelas 4 Kemendikbudristek (Ahmad Faozan): Q.S. Al-Hujurat/49:13, 5 Asmaulhusna (Al-Malik, Al-’Aziz, Al-Quddus, As-Salam, Al-Mu’min), Tasamuh, Birrul Walidain, Mukallaf Balig, & Piagam Madinah.',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur sesuai CP & ATP Fase B PAI Kelas 4 (Ahmad Faozan). Disusun cetha (Ayat, Arti, & Teladan) dalam 1 tarikan napas untuk SAS Sidoarjo.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Mari Mengaji Q.S. Al-Hujurat/49:13 & Hadis Keragaman',
          subtitle: 'CP Al-Qur’an: Arti Al-Hujurat, Lita’aarafuu & Atqaakum, Tajwid Ayat, & Khotbah Haji Wada’',
          questionRange: 'Soal 1 – 5',
          summary: 'Kandungan Q.S. Al-Hujurat/49:13 (saling mengenal & kemuliaan takwa), tajwid, dan Hadis Haji Wada’.',
          keyPoints: [
            'Al-Hujurat = Artinya "kamar-kamar" (Surah ke-49, 18 ayat Madaniyah).',
            'Pesan Pokok: Allah menciptakan manusia bersuku-suku agar saling mengenal (lita’aarafuu), dan yang paling mulia di sisi Allah adalah yang paling bertakwa (atqaakum).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 1: Q.S. Al-Hujurat/49:13, Tajwid, & Hadis',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Kandungan & Kaidah Pokok', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Surah Al-Hujurat',
                  'Surah Madaniyah ke-49 dalam Al-Qur’an terdiri dari 18 ayat.',
                  '• Arti bahasa: Kamar-kamar (merujuk kamar kediaman istri Nabi).',
                  'Surah Al-Hujurat urutan ke-49 (Soal 1).'
                ],
                badge: 'SURAH',
                badgeColor: '#0d9488'
              },
              {
                cols: [
                  'lita’aarafuu & atqaakum',
                  'Inti pesan mulia Q.S. Al-Hujurat ayat 13.',
                  '• lita’aarafuu: Agar kamu saling mengenal.\n• atqaakum: Orang paling bertakwa.',
                  'Rukun sesama beda suku di Sidoarjo (Soal 2–3).'
                ],
                badge: 'MAKNA',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: [
                  'Tajwid & Haji Wada’',
                  'Hukum bacaan ayat & hadis persamaan derajat manusia.',
                  '• Tajwid: syu’uubaw wa (Idgham Bighunnah).\n• Hadis: Kemuliaan hanya karena takwa.',
                  'Manusia sama di sisi Allah kecuali takwa (Soal 4–5).'
                ],
                badge: 'TAJWID/HR',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Teladan Mulia 5 Asmaulhusna',
          subtitle: 'CP Akidah: Makna Bahasa & Keteladanan Al-Malik, Al-’Aziz, Al-Quddus, As-Salam, & Al-Mu’min',
          questionRange: 'Soal 6 – 10',
          summary: 'Makna lima Asmaulhusna pilihan kelas 4 beserta cara meneladaninya dalam akhlak harian.',
          keyPoints: [
            'Al-Malik (Maharaja), Al-’Aziz (Mahamulia/Perkasa), Al-Quddus (Mahasuci), As-Salam (Pemberi Damai), Al-Mu’min (Pemberi Rasa Aman).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 2: Lima Asmaulhusna Kelas 4 & Teladannya',
            headers: ['Istilah Asli Buku', 'Arti Bahasa', 'Ciri Keteladanan Harian', 'Contoh Sikap & Soal SAS'],
            rows: [
              {
                cols: [
                  'Al-Malik',
                  'Maharaja Penguasa mutlak seluruh alam semesta.',
                  '• Ciri: Menyadari kekuasaan Allah yang abadi.',
                  'Tidak sombong atas jabatan atau harta (Soal 6).'
                ],
                badge: 'MAHARAJA',
                badgeColor: '#0d9488'
              },
              {
                cols: [
                  'Al-’Aziz',
                  'Mahamulia dan Pemilik Perkasa.',
                  '• Ciri: Menjaga harga diri dan tegar menghadapi ujian.',
                  'Tabah dan tidak mudah menyerah (Soal 7).'
                ],
                badge: 'MULIA',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: [
                  'Al-Quddus',
                  'Mahasuci dari segala kekurangan dan cela.',
                  '• Ciri: Menjaga kebersihan lahir (badan/pakaian) & batin (hati).',
                  'Rajin berwudu dan menjauhi iri dengki (Soal 8).'
                ],
                badge: 'SUCI',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'As-Salam & Al-Mu’min',
                  'Pemberi Keselamatan/Damai & Pemberi Rasa Aman.',
                  '• Ciri: Menyebar kedamaian dan melindungi teman dari ketakutan.',
                  'Melerai pertengkaran dan menjaga titipan (Soal 9–10).'
                ],
                badge: 'DAMAI/AMAN',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Indahnya Saling Menghargai (Tasamuh) & Birrul Walidain',
          subtitle: 'CP Akhlak: Sunnatullah Keragaman, "Lakum diinukum wa liya diin", Khuluqun, & Birrul Walidain',
          questionRange: 'Soal 11 – 15',
          summary: 'Keragaman sunnatullah, tasamuh (Q.S. Al-Kafirun:6), arti akhlak (khuluqun), birrul walidain, dan adab bersaudara.',
          keyPoints: [
            'Tasamuh (Toleransi): Saling menghargai perbedaan keyakinan/suku tanpa mencampuradukkan urusan ibadah.',
            'Birrul Walidain: Berbakti kepada ibu dan ayah; ridha Allah tergantung pada ridha kedua orang tua.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 3: Tasamuh Keragaman & Birrul Walidain',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Dalil & Kaidah Kunci', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Tasamuh & Khuluqun',
                  'Toleransi keragaman beragama & budi pekerti mulia.',
                  '• Q.S. Al-Kafirun:6 "Lakum diinukum wa liya diin".\n• Khuluqun = tabiat/akhlak.',
                  'Gotong royong warga tanpa mencampur ibadah (Soal 11–12).'
                ],
                badge: 'TASAMUH',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: [
                  'Birrul Walidain',
                  'Kewajiban berbakti, patuh, dan berbuat baik kepada orang tua.',
                  '• Dalil: Q.S. Al-Isra ayat 23 melarang berkata "ah" (uff) pada orang tua.',
                  'Mendengar nasihat ibu dan mendoakan ayah (Soal 13–14).'
                ],
                badge: 'ORANG TUA',
                badgeColor: '#dc2626'
              },
              {
                cols: [
                  'Adab Bersaudara',
                  'Sikap kasih sayang sesama saudara kandung di rumah.',
                  '• Aturan: Yang muda menghormati, yang tua menyayangi.',
                  'Kakak membimbing adik belajar dengan sabar (Soal 15).'
                ],
                badge: 'KELUARGA',
                badgeColor: '#2563eb'
              }
            ]
          }
        },
        {
          chapterNumber: 4,
          title: 'Bab 4 & 5: Menyambut Usia Balig & Kisah Hijrah ke Madinah',
          subtitle: 'CP Fikih & Sejarah: Mukallaf Balig (Ihtilam/Haid/15 Th), Mandi Janabah, Aurat, Gua Tsur, & Piagam Madinah',
          questionRange: 'Soal 16 – 30',
          summary: 'Kewajiban mukallaf usia balig (fikih vs biologi), mandi wajib, serta hijrah ke Madinah 622 M dan Piagam Madinah.',
          keyPoints: [
            'Tanda Balig Fikih: Ihtilam (mimpi basah) bagi anak laki-laki, mengalami haid bagi perempuan, atau genap usia 15 tahun Hijriah.',
            'Piagam Madinah (Shahifah Madinah): Perjanjian damai persatuan antara kaum Muhajirin Makkah dan Ansar Madinah.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 4–5: Usia Balig & Hijrah Nabi ke Madinah',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Tanda & Fakta Sejarah', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Mukallaf & Tanda Balig',
                  'Anak Islam yang telah dewasa dan wajib memikul syariat.',
                  '• Tanda Fikih: Ihtilam, haid, atau genap 15 tahun Hijriah.',
                  'Mulai wajib salat 5 waktu dan puasa Ramadan (Soal 16–18, 21).'
                ],
                badge: 'BALIG',
                badgeColor: '#0d9488'
              },
              {
                cols: [
                  'Mandi Janabah & Batas Aurat',
                  'Tata cara bersuci hadats besar & batas aurat muslim.',
                  '• Mandi wajib mengguyur seluruh badan.\n• Aurat Laki: Pusar–lutut; Perempuan: Seluruh tubuh kecuali wajah & telapak.',
                  'Mandi wajib usai haid atau ihtilam (Soal 19–20).'
                ],
                badge: 'FIKIH',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Gua Tsur & Tokoh Hijrah (622 M)',
                  'Perjalanan hijrah Nabi Muhammad SAW ke Yatsrib (Madinah).',
                  '• Ali bin Abi Thalib (tidur di kasur Nabi);\n• Abu Bakar (sahabat setia);\n• Asma’ binti Abu Bakar (Dzatin Nithaqain).',
                  'Asma’ dijuluki wanita berikat pinggang dua (Soal 22–24, 28).'
                ],
                badge: 'HIJRAH',
                badgeColor: '#d97706',
                highlight: true
              },
              {
                cols: [
                  'Masjid Quba & Piagam Madinah',
                  'Masjid pertama Nabi & konstitusi persaudaraan Madinah.',
                  '• Masjid Quba = masjid pertama.\n• Piagam Madinah = menyatukan suku Aus & Khazraj (Ansar) dengan Muhajirin.',
                  'Membangun kedamaian kota Madinah (Soal 25–27, 29–30).'
                ],
                badge: 'MADINAH',
                badgeColor: '#059669'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Hafalan Inti Fikih Balig & Sirah Nabawiyah Kelas 4',
          points: [
            '3 Tanda Balig Fikih: Ihtilam (mimpi basah), haid (haid perempuan), atau usia genap 15 tahun Hijriah.',
            'Kaum Muhajirin (pendatang Makkah) dipersaudarakan dengan Kaum Ansar (Aus & Khazraj Madinah) lewat Piagam Madinah.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Batas Aurat & Tanda Balig Fikih',
          content: '• Aurat Laki-laki = Pusar sampai Lutut.\n• Aurat Perempuan = Seluruh tubuh kecuali wajah & telapak tangan.\n• Balig = Ihtilam / Haid / 15 Tahun Hijriah.'
        },
        {
          label: 'Tokoh Utama Peristiwa Hijrah 622 M',
          content: '• Ali (ganti tidur) · Abu Bakar (Gua Tsur) · Asma’ (Dzatin Nithaqain) · Masjid Quba (masjid pertama).'
        }
      ],
      mindsetTips: [
        'Bedakan tanda BALIG FIKIH (ihtilam, haid, 15 tahun Hijriah) dari pubertas biologis (suara membesar, jakun).',
        'Masjid pertama yang dibangun Rasulullah SAW dalam perjalanan hijrah adalah Masjid Quba.'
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
      'CP & ATP Fase B Kelas 4 Kemendikbudristek (Muhajir): Pola Gerak Dasar Lokomotor, Nonlokomotor, Manipulatif, Aktivitas Air (Streamline), 4 Kategori Permainan, Senam Lantai (Forward Roll & Tengkuk), & PHBS.',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur sesuai CP & ATP Fase B PJOK Kelas 4 (Muhajir). Disusun cetha (Gerak, Teknik, & Aturan) dalam 1 tarikan napas untuk SAS.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Pola Gerak Dasar (Lokomotor, Nonlokomotor, Manipulatif) & Aktivitas Air',
          subtitle: 'CP Keterampilan Gerak: Fase Melayang Lari vs Jalan, Mendarat Mengeper, Kontrol Bola, & Meluncur Streamline',
          questionRange: 'Soal 1 – 9',
          summary: 'Membedakan gerak lokomotor, nonlokomotor, manipulatif, teknik mendarat aman, kontrol bola, dan meluncur streamline.',
          keyPoints: [
            'Gerak Lokomotor: Gerakan berpindah tempat (berjalan, berlari, melompat); Lari memiliki fase melayang di udara.',
            'Mendarat Aman: Menggunakan ujung telapak kaki dan lutut mengeper lentur untuk meredam benturan sendi.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 1: Pola Gerak Dasar & Aktivitas Air',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Teknik Aman', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Gerak Lokomotor',
                  'Gerakan tubuh yang menyebabkan seluruh posisi berpindah tempat.',
                  '• Ciri: Ada perpindahan posisi.\n• Jalan selalu menapak, lari ada fase melayang.',
                  'Lari estafet, lompat jauh, permainan Bentengan (Soal 1–4).'
                ],
                badge: 'PINDAH',
                badgeColor: '#e11d48',
                highlight: true
              },
              {
                cols: [
                  'Gerak Nonlokomotor',
                  'Gerakan fisik tanpa berpindah posisi tempat berdiri.',
                  '• Ciri: Poros sendi tetap di tempat untuk melatih kelenturan.',
                  'Memutar bahu, meliukkan pinggang, membungkuk (Soal 5–6).'
                ],
                badge: 'DI TEMPAT',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Gerak Manipulatif',
                  'Gerakan terampil menggunakan alat atau benda eksternal.',
                  '• Ciri: Melibatkan koordinasi mata, tangan, dan kaki pada objek.',
                  'Menangkap bola, melempar, menendang bola (Soal 7–8).'
                ],
                badge: 'PAKAI ALAT',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Meluncur Streamline (Renang)',
                  'Gerakan meluncur di air dengan posisi tubuh lurus horizontal.',
                  '• Ciri: Kedua lengan lurus mengapit telinga, badan sejajar air.',
                  'Tolak dinding kolam dengan kaki lurus (Soal 9).'
                ],
                badge: 'RENANG',
                badgeColor: '#059669'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Kategori Permainan, Gerak Berirama, & Aktivitas Senam Lantai',
          subtitle: 'CP Keterampilan Gerak: Invasi, Net, Lapangan, Target, Looppas, Sikap Lilin, & Forward Roll',
          questionRange: 'Soal 10 – 22',
          summary: 'Empat kategori permainan, gerak berirama (looppas/kruispas), sikap lilin, dan guling depan (forward roll).',
          keyPoints: [
            'Guling Depan (Forward Roll): Bertumpu pada TENGKUK (bukan ubun-ubun kepala) dengan dagu menempel ke dada.',
            'Kategori Permainan: Invasi (cetak poin ke wilayah lawan), Net (dibatasi jaring), Lapangan (lari base), Target (bidik sasaran).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 2: Permainan, Senam Irama, & Senam Lantai',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Aturan Baku', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Permainan Invasi & Net',
                  'Permainan beregu merebut wilayah vs permainan dipisah net.',
                  '• Invasi: Sepak bola, basket (ada kontak/rebut wilayah).\n• Net: Voli, bulu tangkis (tanpa kontak langsung).',
                  'Bola basket (invasi); Bulu tangkis (net) (Soal 10–11, 14).'
                ],
                badge: 'INVASI/NET',
                badgeColor: '#e11d48'
              },
              {
                cols: [
                  'Lapangan & Target',
                  'Permainan pukul lari base vs melempar bidik sasaran.',
                  '• Lapangan: Kasti, rounders.\n• Target: Menjatuhkan target botol dengan bola.',
                  'Permainan kasti & lempar sasaran botol (Soal 12–13).'
                ],
                badge: 'KASTI/TARGET',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Gerak Berirama (Senam)',
                  'Langkah kaki luwes mengikuti ketukan birama musik.',
                  '• Macam langkah: Looppas (langkah biasa), kruispas (silang).',
                  'Looppas melangkah tumit dilanjut ujung kaki (Soal 15–17).'
                ],
                badge: 'IRAMA',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Senam Lantai (Forward Roll)',
                  'Gerakan mengguling ke depan di atas matras senam.',
                  '• Teknik Aman: Dagu menempel dada, tumpukan beban di TENGKUK.\n• Jangan bertumpu pada kepala/ubun-ubun!',
                  'Guling depan bertumpu pada tengkuk leher (Soal 18–22).'
                ],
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
          subtitle: 'CP Pemahaman Kesehatan: Kuda-kuda, Pola Langkah, Tangkisan vs Elakan, Push-up, Sit-up, & PHBS',
          questionRange: 'Soal 23 – 30',
          summary: 'Seni bela diri pencak silat, latihan kebugaran otot dasar, dan kebiasaan bersih PHBS usai berolahraga.',
          keyPoints: [
            'Tangkisan: Melakukan kontak langsung untuk menangkis/menahan pukulan atau tendangan lawan.',
            'Elakan: Menghindari serangan dengan menggeser posisi tubuh tanpa melakukan kontak sentuhan.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 3: Pencak Silat, Kebugaran, & PHBS Olahraga',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Teknik Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Pencak Silat & Kuda-kuda',
                  'Seni bela diri tradisional dengan tumpuan kaki kokoh.',
                  '• Ciri: Menjunjung kedamaian; kuda-kuda merendahkan titik berat.',
                  'Sikap pasang dan kuda-kuda kokoh (Soal 23–24, 28).'
                ],
                badge: 'SILAT',
                badgeColor: '#e11d48'
              },
              {
                cols: [
                  'Pola Langkah & Bela Diri',
                  'Teknik perpindahan kaki dan pembelaan tubuh.',
                  '• Tangkisan: Kontak menahan serangan.\n• Elakan: Geser badan tanpa sentuh.',
                  'Tangkisan lengan luar & elakan samping (Soal 25–27).'
                ],
                badge: 'BELA DIRI',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: [
                  'Kebugaran (Push-up & Sit-up)',
                  'Latihan fisik peningkatan kekuatan otot tubuh.',
                  '• Push-up: Melatih otot lengan, dada, dan bahu.\n• Sit-up: Melatih kekuatan otot perut.',
                  'Latihan push-up modifikasi lutut anak (Soal 29).'
                ],
                badge: 'KEBUGARAN',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'PHBS Selepas Olahraga',
                  'Pola Hidup Bersih dan Sehat menjaga kebugaran tubuh.',
                  '• Tindakan: Cuci tangan dan kaki, ganti seragam kering.',
                  'Segera ganti baju basah keringat agar tidak gatal (Soal 30).'
                ],
                badge: 'PHBS',
                badgeColor: '#059669'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Inti Keselamatan & Teknik Gerak PJOK Kelas 4',
          points: [
            'Mendarat senam = Ujung telapak kaki menapak + lutut mengeper lentur meredam benturan.',
            'Guling Depan (Forward Roll) = Dagu menempel dada + tumpuan utama pada TENGKUK (bukan kepala).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Klasifikasi Permainan & Latihan Otot',
          content: '• Invasi (Sepak bola/Basket) · Net (Voli/Badminton) · Lapangan (Kasti) · Target (Panahan/Botol).\n• Push-up = Lengan/Dada || Sit-up = Otot Perut.'
        },
        {
          label: 'Rumus Tangkisan vs Elakan & Senam',
          content: '• Tangkisan = Kontak menahan serangan lawan.\n• Elakan = Menghindar tanpa sentuhan.\n• Forward Roll = Dagu dada + Tengkuk.'
        }
      ],
      mindsetTips: [
        'Ingat aturan keselamatan senam lantai: guling depan wajib bertumpu pada TENGKUK leher agar tulang aman.',
        'Selesai berolahraga berkeringat, biasakan cuci muka/tangan dan berganti pakaian bersih (PHBS).'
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
      'CP & ATP Fase B Kelas 4 Kemendikbudristek (Yusnawan Lubis): Perisai Sila 1–5, Keragaman Budaya & Suku Peranakan, Bhinneka Tunggal Ika (Sutasoma), Kades vs Lurah ASN, 4 Norma, & Hak–Kewajiban.',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur sesuai CP & ATP Fase B Pendidikan Pancasila Kelas 4. Disusun cetha (Sila, Norma, & Aturan) dalam 1 tarikan napas untuk SAS Sidoarjo.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1: Pancasila sebagai Nilai Kehidupan & Bhinneka Tunggal Ika',
          subtitle: 'CP Pancasila: Simbol Perisai Sila 1–5, Keragaman Identitas Suku, Angklung, & Kitab Sutasoma',
          questionRange: 'Soal 1 – 10',
          summary: 'Simbol perisai dan pengamalan Sila 1–5, keragaman suku asli/peranakan, rumah adat Joglo, serta Kitab Sutasoma.',
          keyPoints: [
            'Lambang Perisai Pancasila: 1 Bintang (Ketuhanan), 2 Rantai (Kemanusiaan), 3 Pohon Beringin (Persatuan), 4 Kepala Banteng (Kerakyatan), 5 Padi & Kapas (Keadilan sosial).',
            'Bhinneka Tunggal Ika: Berasal dari Kitab Sutasoma karya Mpu Tantular (berbeda-beda tetapi tetap satu jua).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 1: Simbol Perisai Pancasila & Keragaman Budaya',
            headers: ['Istilah Asli Buku', 'Simbol & Pengertian', 'Ciri Nilai & Asal Daerah', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Sila 1 & Sila 2',
                  'Ketuhanan Yang Maha Esa & Kemanusiaan yang Adil dan Beradab.',
                  '• Sila 1: Bintang Emas (toleransi ibadah).\n• Sila 2: Rantai Emas (membantu sesama manusia).',
                  'Berdoa sebelum belajar & menjenguk teman sakit (Soal 1–2).'
                ],
                badge: 'SILA 1–2',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Sila 3, 4, & 5',
                  'Persatuan, Kerakyatan yang Dipimpin Hikmat, & Keadilan Sosial.',
                  '• Sila 3: Beringin (cinta tanah air).\n• Sila 4: Banteng (musyawarah).\n• Sila 5: Padi Kapas (adil & hemat).',
                  'Musyawarah kelas & gotong royong warga (Soal 3, 10).'
                ],
                badge: 'SILA 3–5',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Suku Asli & Peranakan',
                  'Keragaman suku bangsa, rumah adat, dan alat musik Nusantara.',
                  '• Suku Gayo (Aceh), Batak (Sumut), Joglo (Jateng), Angklung (Jabar).',
                  'Menghormati tetangga suku berbeda di Sidoarjo (Soal 4–7).'
                ],
                badge: 'BUDAYA',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Bhinneka Tunggal Ika',
                  'Semboyan persatuan bangsa Indonesia berbeda-beda tapi satu.',
                  '• Sumber: Kitab Sutasoma karya Mpu Tantular.',
                  'Menghargai logat bahasa teman baru (Soal 8–9).'
                ],
                badge: 'PERSATUAN',
                badgeColor: '#d97706'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2: Pemerintahan Desa/Kelurahan & Lingkungan Sidoarjo',
          subtitle: 'CP NKRI: Kades (Pilkades) vs Lurah ASN, Sekdes & BPD (Perdes), serta Kenampakan Alam vs Buatan',
          questionRange: 'Soal 11 – 18',
          summary: 'Sistem pemerintahan desa vs kelurahan, perangkat desa & BPD, pemimpin demokratis, dan kenampakan alam/buatan Sidoarjo.',
          keyPoints: [
            'Kepala Desa (Kades): Dipilih langsung oleh warga melalui Pilkades; Lurah: Berstatus Pegawai Negeri Sipil (ASN) diangkat Bupati/Wali Kota.',
            'Kenampakan Alam: Ciptaan Tuhan (gunung, sungai, laut); Kenampakan Buatan: Dibuat manusia (waduk, jembatan, jalan tol).'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 2: Desa, Kelurahan, Perangkat, & Kenampakan',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Wewenang & Ciri Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Kades vs Lurah ASN',
                  'Pemimpin wilayah administrasi desa vs kelurahan.',
                  '• Kades dipilih lewat Pilkades masa jabatan 6 tahun.\n• Lurah adalah pegawai ASN diangkat Bupati atas usul Camat.',
                  'Desa Sukodono vs Kelurahan Sidokumpul (Soal 11–12).'
                ],
                badge: 'PIMPINAN',
                badgeColor: '#2563eb',
                highlight: true
              },
              {
                cols: [
                  'Sekdes, BPD, & Kasun',
                  'Perangkat desa dan badan perwakilan musyawarah.',
                  '• BPD: Menyusun Peraturan Desa (Perdes) bersama Kades.\n• Sekdes: Pimpinan administrasi surat desa.',
                  'Musyawarah mufakat di balai desa (Soal 13–15).'
                ],
                badge: 'PERANGKAT',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Kenampakan Alam & Buatan',
                  'Bentang alam ciptaan Tuhan vs hasil karya manusia.',
                  '• Alam: Gunung, sungai, laut.\n• Buatan: Waduk, jalan tol, jembatan, pelabuhan.',
                  'Waduk & jalan tol Porong Sidoarjo (Soal 16–17).'
                ],
                badge: 'BENTANG',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Delta Sungai Sidoarjo',
                  'Kawasan perairan darat dan pelestarian lingkungan air.',
                  '• Kewajiban warga: Tidak membuang sampah sembarangan ke sungai.',
                  'Menjaga kebersihan Kali Porong / Surabaya (Soal 18).'
                ],
                badge: 'SIDOARJO',
                badgeColor: '#16a34a'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Aturan, Empat Norma Masyarakat, serta Hak & Kewajiban',
          subtitle: 'CP Undang-Undang: Aturan Tertulis & Tak Tertulis, 4 Norma (Agama, Susila, Sopan, Hukum), & Hak–Kewajiban',
          questionRange: 'Soal 19 – 30',
          summary: 'Aturan tertulis vs tidak tertulis, empat norma masyarakat beserta sanksinya, serta keseimbangan kewajiban dan hak.',
          keyPoints: [
            'Norma Hukum: Bersifat memaksa dengan sanksi tegas (denda/penjara dari aparat negara); Norma Kesusilaan: Bersumber dari hati nurani (sanksi rasa penyesalan batin).',
            'Prinsip Hidup: Laksanakan KEWAJIBAN terlebih dahulu dengan penuh tanggung jawab baru kemudian menuntut HAK kita.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 3: Empat Norma Masyarakat & Hak–Kewajiban',
            headers: ['Istilah Asli Buku', 'Sumber Aturan', 'Sanksi Bila Dilanggar', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Agama & Kesusilaan',
                  'Wahyu kitab suci Tuhan vs suara hati nurani manusia.',
                  '• Agama: Sanksi dosa dari Tuhan.\n• Kesusilaan: Sanksi rasa menyesal dan malu dalam batin.',
                  'Jujur saat ujian; tidak mencontek (Soal 20–21).'
                ],
                badge: 'IMAN/HATI',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Kesopanan & Aturan Rumah',
                  'Tata krama pergaulan hidup masyarakat dan keluarga.',
                  '• Sumber: Kebiasaan masyarakat.\n• Sanksi: Teguran, celaan, atau dikucilkan warga.',
                  'Mengucapkan salam dan mengetuk pintu (Soal 19, 22).'
                ],
                badge: 'SOPAN',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Norma Hukum Negara',
                  'Peraturan resmi tertulis yang dibuat oleh lembaga berwenang.',
                  '• Ciri: Mengikat dan memaksa.\n• Sanksi: Tegas berupa denda uang atau kurungan penjara.',
                  'Memakai helm SNI saat naik sepeda motor (Soal 23).'
                ],
                badge: 'TEGAS',
                badgeColor: '#dc2626',
                highlight: true
              },
              {
                cols: [
                  'Kewajiban Mendahului Hak',
                  'Tugas yang wajib dikerjakan sebelum menerima hak.',
                  '• Prinsip: Dahulukan kewajiban (piket kelas, taat aturan) baru terima hak (ilmu, rasa aman).',
                  'Melaksanakan piket kebersihan kelas (Soal 24–30).'
                ],
                badge: 'SEIMBANG',
                badgeColor: '#2563eb'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Hafalan Inti Pancasila, Desa, & Norma Kewarganegaraan Kelas 4',
          points: [
            'Lurah = Pegawai ASN diangkat Bupati atas usul Camat | Kepala Desa = Dipilih langsung warga lewat Pilkades.',
            '4 Norma Masyarakat: Agama (kitab suci), Kesusilaan (hati nurani), Kesopanan (pergaulan), Hukum (undang-undang).'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Hafalan 5 Lambang Pancasila & Sanksi 4 Norma',
          content: '• 1 Bintang · 2 Rantai · 3 Beringin · 4 Banteng · 5 Padi Kapas.\n• Agama (dosa) · Kesusilaan (sesal) · Kesopanan (celaan) · Hukum (penjara/denda).'
        },
        {
          label: 'Rumus Keseimbangan Kewajiban & Hak',
          content: '• Kerjakan KEWAJIBAN dahulu (belajar, piket, bayar pajak/atur lalu lintas) -> Nikmati HAK.'
        }
      ],
      mindsetTips: [
        'Cek sumber & sanksi pada soal norma: menyesal di hati = Kesusilaan; dicela tetangga = Kesopanan; dipenjara = Hukum.',
        'Bedakan Sila ke-2 (kemanusiaan adil beradab) dengan Sila ke-5 (keadilan sosial bagi seluruh rakyat & hidup hemat).'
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
      'CP & ATP Fase B Kelas 4 Kemendikbudristek (Samuel Indratma): Sketsa Schedios & Perspektif Rumah, Busana Formal/Kasual/Cosplay, Daur Ulang 3R, 5 Unsur Rupa, Frottage, Grattage, Kolase vs Mozaik, Dwimatra–Trimatra, & Apresiasi.',
    studyGuide: {
      summary:
        'Ringkasan materi terstruktur sesuai CP & ATP Fase B Seni Rupa Kelas 4 (Samuel Indratma). Disusun cetha (Teknik, Unsur, & Contoh) dalam 1 tarikan napas untuk SAS.',
      chapters: [
        {
          chapterNumber: 1,
          title: 'Bab 1 (Unit 1, 4, 5): Sketsa, Perspektif Rumah, Busana, Bendera Hias, & Dekoratif',
          subtitle: 'CP Mengalami & Mencipta: Schedios, Perspektif Rumah Tetangga, Formal/Kasual/Cosplay, Ritme, & K3 Cutter',
          questionRange: 'Soal 1 – 10',
          summary: 'Sketsa pensil 2B & perspektif rumah, kategori busana, keseimbangan simetris, prinsip ritme bendera, & K3 cutter.',
          keyPoints: [
            'Perspektif: Objek yang dekat tampak besar, sedangkan objek yang posisinya jauh makin mengecil ke titik cakrawala.',
            'Warna Sekunder: Kuning + Biru = Hijau; Merah + Kuning = Jingga; Merah + Biru = Ungu.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 1: Perspektif Rumah, Busana, Dekoratif, & K3 Cutter',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Prinsip Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Sketsa & Perspektif (Unit 1)',
                  'Schedios (sketsa awal) dan teknik menggambar jarak pandang nyata.',
                  '• Ciri: Memakai pensil 2B tanpa penggaris jiplak.\n• Dekat besar, jauh kecil.',
                  'Gambar sketsa rumah tetangga & rumah adat simetris (Soal 1–3, 6).'
                ],
                badge: 'UNIT 1',
                badgeColor: '#7c3aed',
                highlight: true
              },
              {
                cols: [
                  'Busana Formal, Kasual, & Cosplay',
                  'Tiga kategori desain pakaian manusia dalam seni.',
                  '• Formal: Resmi bekerja/sekolah.\n• Kasual: Santai harian.\n• Cosplay: Kostum tokoh fiksi.',
                  'Kostum pahlawan fiksi berjubah = cosplay (Soal 4–5).'
                ],
                badge: 'BUSANA',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Bendera Hias (U4) & Dekoratif (U5)',
                  'Penerapan prinsip ritme pengulangan dan ragam hias.',
                  '• Ritme: Pengulangan bentuk/warna yang teratur indah.\n• Kuning + Biru = Hijau.',
                  'Hiasan bendera kelas berpola & warna sekunder (Soal 7–9).'
                ],
                badge: 'UNIT 4–5',
                badgeColor: '#059669'
              },
              {
                cols: [
                  'Keselamatan K3 Cutter',
                  'Aturan bekerja aman memakai cutter dan alas potong.',
                  '• Aturan: Menggunakan cutting mat, penggaris besi, dan arah dorong pisau menjauhi tubuh.',
                  'Memotong karton maket rumah dengan aman (Soal 10).'
                ],
                badge: 'K3 AMAN',
                badgeColor: '#dc2626'
              }
            ]
          }
        },
        {
          chapterNumber: 2,
          title: 'Bab 2 (Unit 2 & 3): Bahan, Pewarna, Daur Ulang 3R, Unsur Rupa, & Frottage',
          subtitle: 'CP Merefleksikan: Butsir, Cat Air vs Akrilik Opaque, 3R Recycle, 5 Unsur Rupa, & Teknik Frottage',
          questionRange: 'Soal 11 – 20',
          summary: 'Alat bahan lunak (butsir), cat air vs akrilik opaque, prinsip daur ulang 3R, 5 unsur rupa, dan teknik frottage.',
          keyPoints: [
            'Cat Air: Bersifat transparan (tembus pandang); Cat Akrilik: Bersifat pekat (opaque), cepat kering, dan tahan air.',
            'Teknik Frottage: Memindahkan tekstur permukaan kasar ke atas kertas dengan cara menggosokkan pensil/krayon.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 2: Alat, Pewarna, Daur Ulang 3R, & Frottage',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Sifat Bahan', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Bahan Lunak & Butsir',
                  'Tanah liat atau plastisin dan alat ukir pه‌m‌b‌e‌n‌t‌u‌k‌nya.',
                  '• Bahan lunak dibentuk tangan & dirapikan pakai alat butsir.',
                  'Membuat patung relief plastisin (Soal 11–12).'
                ],
                badge: 'ALAT',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Cat Air, Akrilik, & Resist',
                  'Pewarna transparan vs pekat dan teknik tahan lilin.',
                  '• Cat air: Transparan basah.\n• Akrilik: Pekat opaque di plastik.\n• Resist: Lilin krayon menolak cat air.',
                  'Mewarnai botol plastik bekas dengan akrilik (Soal 13–15).'
                ],
                badge: 'PEWARNA',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Prinsip 3R Recycle (Unit 2)',
                  'Pengolahan limbah sampah plastik menjadi karya berguna.',
                  '• Reduce (kurangi), Reuse (pakai ulang), Recycle (daur ulang sampah).',
                  'Membuat pot bunga dari botol plastik bekas (Soal 16–17).'
                ],
                badge: 'UNIT 2 3R',
                badgeColor: '#059669',
                highlight: true
              },
              {
                cols: [
                  '5 Unsur Rupa & Frottage (U3)',
                  'Titik, garis, bidang, warna, tekstur & teknik gosok.',
                  '• Frottage: Gosok kertas di atas permukaan uang koin/daun.',
                  'Arsir pensil di atas koin bertekstur (Soal 18–20).'
                ],
                badge: 'UNIT 3',
                badgeColor: '#7c3aed'
              }
            ]
          }
        },
        {
          chapterNumber: 3,
          title: 'Bab 3: Karya 2D vs 3D, Kolase–Mozaik–Grattage, Proporsi, & Apresiasi',
          subtitle: 'CP Berdampak: Dwimatra vs Trimatra, Diorama, Kolase–Mozaik–Grattage, Proporsi, & Apresiasi Santun',
          questionRange: 'Soal 21 – 30',
          summary: 'Karya 2D dwimatra vs 3D trimatra, teknik kolase/mozaik/grattage, proporsi, K3 limbah, dan apresiasi karya.',
          keyPoints: [
            'Kolase: Menempel ANEKA bahan berbeda jenis (kertas, daun, kain); Mozaik: Menyusun kepingan SEJENIS (keramik/kertas warna).',
            'Grattage: Teknik menggambar dengan cara mengerik lapisan krayon di atas kertas.'
          ],
          illustratedTable: {
            caption: 'Tabel Terstruktur Bab 3: Dwimatra/Trimatra, Teknik Karya, & Apresiasi',
            headers: ['Istilah Asli Buku', 'Pengertian (1 Tarikan Napas)', 'Ciri-Ciri & Aturan Utama', 'Contoh & Soal SAS'],
            rows: [
              {
                cols: [
                  'Dwimatra (2D) vs Trimatra (3D)',
                  'Karya bidang datar dua sisi vs karya ruang bervolume.',
                  '• 2D (Dwimatra): Panjang & lebar (lukisan, poster).\n• 3D (Trimatra): Punya ruang volume (patung, diorama, maket).',
                  'Maket rumah adat & patung gerabah (Soal 21–23).'
                ],
                badge: '2D vs 3D',
                badgeColor: '#7c3aed',
                highlight: true
              },
              {
                cols: [
                  'Seni Instalasi Ruang',
                  'Karya seni 3D yang menata seluruh sudut ruang pamer.',
                  '• Ciri: Gabungan berbagai objek benda rakitan menyatu dalam satu tema ruang.',
                  'Pameran instalasi botol daur ulang (Soal 24).'
                ],
                badge: 'INSTALASI',
                badgeColor: '#2563eb'
              },
              {
                cols: [
                  'Kolase, Mozaik, & Grattage',
                  'Teknik tempel aneka/sejenis dan teknik kerik.',
                  '• Kolase: Aneka bahan.\n• Mozaik: Keping sejenis.\n• Grattage: Kerik krayon.',
                  'Menempel biji-bijian & kerik krayon (Soal 25–26).'
                ],
                badge: 'TEKNIK',
                badgeColor: '#d97706'
              },
              {
                cols: [
                  'Proporsi, K3, & Apresiasi',
                  'Kesesuaian ukuran wajar, bahan aman, & komentar santun.',
                  '• Apresiasi: Memberi saran dan pujian karya teman secara santun.',
                  'Pemberian masukan positif ke karya teman (Soal 27–30).'
                ],
                badge: 'APRESIASI',
                badgeColor: '#059669'
              }
            ]
          }
        }
      ],
      keyPoints: [
        {
          title: 'Hafalan Inti Istilah & Teknik Seni Rupa Kelas 4',
          points: [
            'Frottage = Gosok di atas benda bertekstur | Grattage = Kerik lapisan krayon | Resist = Lilin tolak air.',
            'Kolase = Tempel aneka bahan berbeda | Mozaik = Susun kepingan bahan sejenis.'
          ]
        }
      ],
      rulesOrFormulas: [
        {
          label: 'Rumus Warna Sekunder & Teknik Tempel/Kerik',
          content: '• Merah + Kuning = Jingga · Kuning + Biru = Hijau · Merah + Biru = Ungu.\n• Kolase = Aneka bahan || Mozaik = Kepingan sejenis.'
        },
        {
          label: 'Klasifikasi Dwimatra (2D) & Trimatra (3D)',
          content: '• 2D (Dwimatra): Lukisan, Poster, Batik, Gambar.\n• 3D (Trimatra): Patung, Maket, Diorama, Seni Instalasi.'
        }
      ],
      mindsetTips: [
        'Bedakan Cat Air (sifat transparan) dengan Cat Akrilik (sifat pekat/opaque menutup warna dasar).',
        'Ingat urutan merakit maket rumah dari atas ke bawah: Atap -> Dinding/Jendela -> Lantai/Pondasi.'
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
