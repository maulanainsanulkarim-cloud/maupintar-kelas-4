import type { RawQuestion } from './questionsBank';

export const BINDO_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // BAB 1: SUDAH BESAR ("TAK MUAT LAGI", "SUKA DAN TIDAK SUKA") — SOAL 1–7
  // =========================================================================
  {
    id: 'bindo-1',
    number: 1,
    question:
      'Bacalah cuplikan cerita "Tak Muat Lagi" dari buku Lihat Sekitar berikut!\n"Lala kesal karena Kiki memakai baju biru polkadot kesayangannya. Namun saat Lala mencoba memakainya sendiri, lengannya terasa sesak dan jahitan ketiak baju itu berbunyi \'kret!\' hingga robek. Akhirnya Lala sadar bahwa dirinya sudah bertambah besar."\nBerdasarkan bacaan asli tersebut, keputusan bijak yang diambil Lala terhadap baju biru polkadotnya adalah ....',
    options: [
      'mengikhlaskan baju biru polkadot itu dipakai adiknya Kiki',
      'membuang baju biru polkadot itu ke tempat sampah rumah',
      'menyimpan baju robek itu di lemari agar tidak disentuh',
      'memaksa ibu menjahit ulang baju itu hingga melar kembali'
    ],
    correctIndex: 0,
    explanation:
      'Dalam cerita "Tak Muat Lagi" karya Eva Yulia Nukman (Bab 1 Sudah Besar), Lala akhirnya menyadari tubuhnya tumbuh besar sehingga ia dengan rela memberikan baju biru polkadot kesayangannya kepada adiknya, Kiki.'
  },
  {
    id: 'bindo-2',
    number: 2,
    question:
      'Dalam teks "Suka dan Tidak Suka" (Bab 1 Sudah Besar), diceritakan bahwa ada anak yang merasa takut berlebihan dan gemetar hebat ketika melihat benda tertentu, seperti laba-laba atau ketinggian. Istilah baku dalam KBBI untuk ketakutan yang sangat berlebihan terhadap benda atau keadaan tertentu adalah ....',
    options: [
      'euforia dalam perasaan gembira',
      'fobia terhadap suatu hal tertentu',
      'alergi akibat makanan laut segar',
      'anemia karena kurang zat besi'
    ],
    correctIndex: 1,
    explanation:
      'Menurut bacaan "Suka dan Tidak Suka" dan KBBI, ketakutan yang sangat berlebihan terhadap benda atau keadaan tertentu yang dapat menghambat kehidupan penderitanya disebut fobia (misalnya araknofobia atau ofidiofobia).'
  },
  {
    id: 'bindo-3',
    number: 3,
    question:
      'Pada Bab 1 buku Bahasa Indonesia: Lihat Sekitar, siswa belajar membedakan kalimat transitif dan kalimat intransitif. Kalimat transitif adalah kalimat yang memerlukan objek (O) setelah predikat. Contoh kalimat transitif yang sesuai kaidah tata bahasa adalah ....',
    options: [
      'Kiki berlari kencang menuju halaman belakang rumah',
      'Lala menangis tersedu di depan pintu kamarnya',
      'Ibu menjahit baju biru polkadot dengan benang rapi',
      'Adik tertidur pulas di atas sofa ruang keluarga'
    ],
    correctIndex: 2,
    explanation:
      'Kalimat "Ibu menjahit baju biru polkadot dengan benang rapi" memiliki Subjek (Ibu), Predikat (menjahit), dan Objek (baju biru polkadot), sehingga tergolong kalimat transitif.'
  },
  {
    id: 'bindo-4',
    number: 4,
    question:
      'Perhatikan tabel hasil pengamatan kalimat siswa kelas 4 SD Sidoarjo berikut!\nKalimat yang tergolong kalimat intransitif (bermakna utuh tanpa memerlukan objek) ditunjukkan pada baris nomor ....',
    table: {
      caption: 'Tabel Analisis Kalimat Transitif dan Intransitif',
      headers: ['Nomor', 'Kalimat Contoh', 'Keterangan Pola'],
      rows: [
        ['1', 'Lala memeluk baju biru polkadotnya erat-erat.', 'S – P – O – K'],
        ['2', 'Kiki meminjam sepatu olahraga milik kakaknya.', 'S – P – O'],
        ['3', 'Ayah membaca berita pagi di teras rumah.', 'S – P – O – K'],
        ['4', 'Bunga melati bermekaran indah di taman sekolah.', 'S – P – K (tanpa O)']
      ]
    },
    options: [
      'kalimat nomor 1 karena memakai kata kerja memeluk',
      'kalimat nomor 2 karena diakhiri kata milik kakaknya',
      'kalimat nomor 3 karena dilengkapi keterangan di teras',
      'kalimat nomor 4 karena kata kerjanya tanpa objek'
    ],
    correctIndex: 3,
    explanation:
      'Kalimat nomor 4 ("Bunga melati bermekaran indah di taman sekolah") hanya berpola S – P – K tanpa membutuhkan Objek, sehingga termasuk kalimat intransitif.'
  },
  {
    id: 'bindo-5',
    number: 5,
    question:
      'Perhatikan kalimat dari bacaan Bab 1 berikut: "Lala memiliki sifat pemberani dan sangat gemar membaca buku cerita di rumah." Pasangan sinonim (persamaan kata) dari kata "gemar" dan antonim (lawan kata) dari kata "pemberani" secara berurutan adalah ....',
    options: [
      'suka sebagai sinonim dan penakut sebagai antonim',
      'benci sebagai sinonim dan gagah sebagai antonim',
      'malas sebagai sinonim dan nekat sebagai antonim',
      'enggan sebagai sinonim dan cekatan sebagai antonim'
    ],
    correctIndex: 0,
    explanation:
      'Sinonim adalah kata yang maknanya sama atau mirip ("gemar" bersinonim dengan "suka" atau "hobi"), sedangkan antonim adalah kata yang maknanya berlawanan ("pemberani" berantonim dengan "penakut").'
  },
  {
    id: 'bindo-6',
    number: 6,
    question:
      'Dalam bacaan "Suka dan Tidak Suka", siswa dilatih mencari arti kata sulit melalui Kamus Besar Bahasa Indonesia (KBBI). Ketika mencari arti kata baku "konsentrasi" di KBBI, makna yang paling tepat ditemukan adalah ....',
    options: [
      'kebiasaan menunda pekerjaan rumah sampai malam tiba',
      'pemusatan perhatian atau pikiran pada suatu hal',
      'pertukaran barang kebutuhan tanpa memakai uang tunai',
      'perpindahan penduduk desa menuju wilayah perkotaan'
    ],
    correctIndex: 1,
    explanation:
      'Menurut KBBI Daring Kemendikdasmen, "konsentrasi" berarti pemusatan perhatian atau pikiran pada suatu hal atau kegiatan tertentu.'
  },
  {
    id: 'bindo-7',
    number: 7,
    question:
      'Perhatikan perubahan bentuk kalimat berikut! Kalimat transitif "Lala merapikan kamar tidur setiap pagi" apabila diubah menjadi kalimat pasif yang baku sesuai EYD V akan berbunyi ....',
    options: [
      'Kamar tidur merapikan diri setiap pagi bersama Lala',
      'Setiap pagi Lala dirapikan oleh kamar tidur bersih',
      'Kamar tidur dirapikan oleh Lala setiap pagi hari',
      'Lala merapikan oleh kamar tidur pada pagi hari'
    ],
    correctIndex: 2,
    explanation:
      'Ciri kalimat transitif adalah dapat diubah ke kalimat pasif dengan menukar Objek menjadi Subjek dan mengganti awalan me- menjadi di-: "Kamar tidur dirapikan oleh Lala setiap pagi."'
  },

  // =========================================================================
  // BAB 2: DI BAWAH ATAP ("KEPALA SUKU LEN", "ADA VAMPIR", HOMONIM, ME-/BER-) — SOAL 8–15
  // =========================================================================
  {
    id: 'bindo-8',
    number: 8,
    question:
      'Pada Bab 2 buku Lihat Sekitar ("Di Bawah Atap"), siswa mengenal kata homonim, yaitu kata yang memiliki ejaan dan lafal sama persis tetapi artinya berbeda sesuai konteks kalimat. Pasangan kalimat berikut yang memuat kata homonim "bisa" secara tepat adalah ....',
    options: [
      'Surya berangkat pagi; ibu memasak sayur bayam segar',
      'Adik makan roti manis; kakak minum susu hangat pagi',
      'Langit terlihat cerah; awan putih berarak sangat pelan',
      'Tigor bisa menyiram tanaman; ular kobra memiliki bisa'
    ],
    correctIndex: 3,
    explanation:
      'Kata "bisa" pada kalimat pertama berarti dapat/mampu ("Tigor bisa menyiram tanaman"), sedangkan pada kalimat kedua berarti racun berbisa yang dihasilkan ular.'
  },
  {
    id: 'bindo-9',
    number: 9,
    question:
      'Perhatikan tabel daftar kata homonim dari materi Bab 2 buku Lihat Sekitar berikut!\nBerdasarkan tabel tersebut, dua makna yang tepat untuk kata homonim "rapat" pada baris nomor 3 adalah ....',
    table: {
      caption: 'Tabel Daftar Kata Homonim Buku Lihat Sekitar Kelas 4',
      headers: ['Nomor', 'Kata Homonim', 'Makna Konteks Pertama', 'Makna Konteks Kedua'],
      rows: [
        ['1', 'Bulan', 'Satelit alami penerang malam', 'Nama satuan waktu dalam kalender'],
        ['2', 'Kali', 'Sungai kecil berair mengalir', 'Penanda perulangan atau perkalian'],
        ['3', 'Rapat', 'Pertemuan musyawarah warga', 'Jarak antarbenda sangat berdekatan'],
        ['4', 'Hak', 'Bagian tumit alas sepatu', 'Kewenangan yang dimiliki seseorang']
      ]
    },
    options: [
      'pertemuan diskusi resmi dan berdekatan tanpa celah',
      'benda penerang langit malam dan nama penanggalan',
      'aliran air sungai besar dan perkalian bilangan bulat',
      'bagian tumit sepatu baru dan milik pribadi seseorang'
    ],
    correctIndex: 0,
    explanation:
      'Sesuai tabel baris nomor 3 dan KBBI, homonim "rapat" dapat bermakna pertemuan/sidang musyawarah (rapat pengurus kelas) maupun jarak yang sangat berdekatan/tidak renggang.'
  },
  {
    id: 'bindo-10',
    number: 10,
    question:
      'Bacalah cerita singkat "Kepala Suku Len" (Bab 2 Di Bawah Atap) berikut!\n"Setiap pagi, Tigor bertugas menyiram tanaman di halaman rumah. Tigor sangat menyukai tanaman yang daunnya tebal berair karena tidak cepat layu. Kucing peliharaannya bernama Molen ikut menemani Tigor. Kak Tiur menjelaskan bahwa nama tanaman tersebut adalah sukulen, bukan berasal dari Suku Len."\nBerdasarkan cerita asli Kemendikbud tersebut, kesalahpahaman lucu yang terjadi pada tokoh Tigor adalah ....',
    options: [
      'Tigor lupa nama kucing peliharaannya sendiri saat pagi',
      'Tigor mengira tanaman sukulen berasal dari nama suku Len',
      'Tigor melarang Kak Tiur menyiram tanaman hias di rumah',
      'Tigor menyiram tanaman hias halaman dengan air mendidih'
    ],
    correctIndex: 1,
    explanation:
      'Dalam cerita "Kepala Suku Len" karya Eva Yulia Nukman (Bab 2), Tigor memplesetkan kata "sukulen" (jenis tanaman penyimpan air) seolah-olah sebuah nama suku bernama "Suku Len".'
  },
  {
    id: 'bindo-11',
    number: 11,
    question:
      'Bacalah cuplikan teks "Ada Vampir di Rumah Ini" (Bab 2 Di Bawah Atap) berikut!\n"Kak Lita menegur Sani karena selesai menonton televisi dan mengisi daya baterai, kabel steker listriknya masih menancap di stopkontak. Kak Lita menjelaskan ada \'vampir listrik\' yang terus mengisap daya listrik secara diam-diam."\nPesan utama yang diajarkan kepada siswa kelas 4 dalam bacaan asli Kemendikbud tersebut adalah ....',
    options: [
      'membiarkan televisi menyala semalaman agar tidak rusak',
      'membeli banyak kabel panjang untuk setiap kamar tidur',
      'mencabut kabel alat elektronik setelah selesai digunakan',
      'menyalakan seluruh kipas angin saat udara masih sejuk'
    ],
    correctIndex: 2,
    explanation:
      'Teks "Ada Vampir di Rumah Ini" mengajarkan kebiasaan hemat energi listrik di rumah dengan mematikan alat elektronik dan mencabut steker dari stopkontak agar listrik tidak terus tersedot.'
  },
  {
    id: 'bindo-12',
    number: 12,
    question:
      'Dalam kaidah pembentukan kata bahasa Indonesia (Bab 2 Di Bawah Atap), huruf pertama kata dasar berkonsonan tunggal K, T, S, atau P akan luluh apabila mendapat awalan "me-". Hasil pengimbuhan "me- + sapu" dan "me- + potong" yang baku sesuai EYD V adalah ....',
    options: [
      'mensapu halaman rumah dan mempotong kertas karton',
      'mesapu halaman rumah dan mepotong kertas karton',
      'menyapukan halaman rumah dan pemotong kertas karton',
      'menyapu halaman rumah dan memotong kertas karton'
    ],
    correctIndex: 3,
    explanation:
      'Menurut kaidah peluluhan K-T-S-P, huruf awal tunggal "s" pada "sapu" luluh menjadi "menyapu" dan huruf awal tunggal "p" pada "potong" luluh menjadi "memotong".'
  },
  {
    id: 'bindo-13',
    number: 13,
    question:
      'Perhatikan tabel aturan peluluhan awalan "me-" pada kata kerja berikut!\nKata berimbuhan yang ditulis BENAR sesuai kaidah peluluhan K-T-S-P ditunjukkan oleh baris nomor ....',
    table: {
      caption: 'Tabel Uji Peluluhan Awalan me- (Kaidah K-T-S-P)',
      headers: ['Nomor', 'Bentuk Dasar', 'Huruf Awal Dasar', 'Hasil Tulisan Siswa'],
      rows: [
        ['1', 'me- + tulis', 'T (konsonan tunggal)', 'mentulis'],
        ['2', 'me- + kunci', 'K (konsonan tunggal)', 'mengunci'],
        ['3', 'me- + siram', 'S (konsonan tunggal)', 'mensiram'],
        ['4', 'me- + pijit', 'P (konsonan tunggal)', 'mempijit']
      ]
    },
    options: [
      'nomor 2 karena huruf k pada kunci luluh menjadi mengunci',
      'nomor 1 karena huruf t pada tulis tetap menjadi mentulis',
      'nomor 3 karena huruf s pada siram tidak boleh luluh',
      'nomor 4 karena huruf p pada pijit berubah menjadi mempijit'
    ],
    correctIndex: 0,
    explanation:
      'Pada "me- + kunci", huruf konsonan tunggal "k" luluh sehingga menjadi "mengunci". Adapun nomor 1, 3, dan 4 seharusnya luluh menjadi menulis, menyiram, dan memijit.'
  },
  {
    id: 'bindo-14',
    number: 14,
    question:
      'Berbeda dari konsonan tunggal, kata dasar yang diawali gugus konsonan (dua huruf mati berurutan seperti pr-, tr-, kr-, st-) TIDAK luluh ketika diberi awalan "me-". Penulisan baku untuk kata "traktir" dan "proses" adalah ....',
    options: [
      'menraktir teman sekelas dan memroses tugas sekolah',
      'mentraktir teman sekelas dan memproses tugas sekolah',
      'metraktir teman sekelas dan meproses tugas sekolah',
      'menyaktir teman sekelas dan menproses tugas sekolah'
    ],
    correctIndex: 1,
    explanation:
      'Kata dasar berawalan gugus konsonan seperti "tr-" (traktir) dan "pr-" (proses) tidak mengalami peluluhan saat diberi awalan me-, sehingga bentuk bakunya adalah "mentraktir" dan "memproses".'
  },
  {
    id: 'bindo-15',
    number: 15,
    question:
      'Pada Bab 2–3 buku Lihat Sekitar, siswa mempelajari awalan "ber-" yang dapat berubah bentuk menjadi "bel-" atau "be-" pada kata dasar tertentu. Penulisan kata berimbuhan "ber-" yang benar pada kalimat berikut adalah ....',
    options: [
      'Anak kelas empat rajin berajar dan berkerja sama',
      'Anak kelas empat rajin belkerja dan beajar kelompok',
      'Anak kelas empat rajin belajar dan bekerja bakti',
      'Anak kelas empat rajin berpelajar dan bekerja bakti'
    ],
    correctIndex: 2,
    explanation:
      'Menurut EYD V, "ber- + ajar" berubah menjadi "belajar", sedangkan "ber- + kerja" (suku kata pertama berakhiran -er-) berubah menjadi "bekerja".'
  },

  // =========================================================================
  // BAB 3: LIHAT SEKITAR ("AWAS!", "JAUH DAN DEKAT", ARGUMENTASI, EYD V, DENAH) — SOAL 16–22
  // =========================================================================
  {
    id: 'bindo-16',
    number: 16,
    question:
      'Kalimat majemuk setara menggabungkan dua klausa menggunakan konjungsi seperti "dan", "tetapi", "atau", dan "sedangkan". Penggunaan kata hubung yang menyatakan pertentangan atau perbedaan terdapat pada kalimat ....',
    options: [
      'Ibu membeli bayam hijau dan wortel merah di pasar',
      'Kamu boleh memilih jus mangga segar atau teh hangat',
      'Ayah berangkat kerja pagi dan pulang menjelang petang',
      'Lala gemar membaca buku cerita, sedangkan Kiki suka melukis'
    ],
    correctIndex: 3,
    explanation:
      'Kata hubung "sedangkan" (bersama "tetapi" dan "melainkan") digunakan pada kalimat majemuk setara untuk menyatakan hubungan pertentangan atau perbandingan.'
  },
  {
    id: 'bindo-17',
    number: 17,
    question:
      'Pada Bab 3 buku Lihat Sekitar, siswa belajar menyusun paragraf argumentasi yang berisi pendapat pribadi disertai alasan logis. Contoh kalimat argumentasi yang tepat mengenai keselamatan di jalan raya adalah ....',
    options: [
      'Pesepeda wajib memakai helm agar kepala terlindungi saat terjatuh',
      'Lampu lalu lintas di simpang empat berwarna merah dan hijau',
      'Ambillah helm sepedamu sebelum berangkat ke taman kota sekarang',
      'Kemarin sore beberapa anak menyeberang di zebra cross depan sekolah'
    ],
    correctIndex: 0,
    explanation:
      'Kalimat pertama menyampaikan pendapat ("pesepeda wajib memakai helm") beserta alasan logis ("agar kepala terlindungi saat terjatuh"), yang merupakan ciri utama teks argumentasi.'
  },
  {
    id: 'bindo-18',
    number: 18,
    question:
      'Bacalah teks bacaan "Jauh dan Dekat" (Bab 3 Lihat Sekitar) yang disarikan berikut!\n"Di jalan raya sekitar Sidoarjo, kendaraan bermotor melaju bergantian. Bus antarkota berjalan gagah menyusuri jalur aspal, sementara perahu nelayan berlayar di perairan Selat Madura dengan embusan angin laut yang sejuk di kulit."\nBerdasarkan pelibatan pancaindra (penglihatan dan perabaan) dalam melukiskan suasana, teks tersebut termasuk jenis paragraf ....',
    options: [
      'paragraf prosedur tentang cara menyetir kendaraan umum',
      'paragraf deskripsi yang menggambarkan keadaan secara rinci',
      'paragraf eksposisi yang berisi daftar tarif angkutan kota',
      'paragraf persuasi yang mengajak membeli kendaraan pribadi'
    ],
    correctIndex: 1,
    explanation:
      'Paragraf deskripsi melukiskan objek atau suasana secara rinci sehingga pembaca seakan-akan melihat (kendaraan melaju, perahu berlayar) dan merasakan langsung (angin laut yang sejuk).'
  },
  {
    id: 'bindo-19',
    number: 19,
    question:
      'Perhatikan tabel uji penulisan kata depan "di" (tempat, ditulis terpisah) dan awalan "di-" (kata kerja pasif, ditulis serangkai) berikut!\nPenulisan kata depan dan imbuhan pasif yang seluruhnya benar sesuai EYD V terdapat pada baris nomor ....',
    table: {
      caption: 'Tabel Uji Ejaan Kata Depan di vs Awalan di- (EYD V)',
      headers: ['Nomor', 'Kalimat A (Kata Depan Tempat)', 'Kalimat B (Kata Kerja Pasif)'],
      rows: [
        ['1', 'Sepatu diletakkan diteras rumah.', 'Lantai teras disapu oleh kakak.'],
        ['2', 'Buku cerita disimpan dilemari kaca.', 'Kue lumpur di makan oleh adik.'],
        ['3', 'Ibu menggoreng bandeng di dapur bersih.', 'Ikan bandeng digoreng oleh ibu.'],
        ['4', 'Tigor bermain ditaman bersama Molen.', 'Tanaman sukulen di siram setiap pagi.']
      ]
    },
    options: [
      'nomor 1 karena diteras harus ditulis serangkai',
      'nomor 2 karena di makan ditulis terpisah spasi',
      'nomor 3 karena di dapur terpisah dan digoreng serangkai',
      'nomor 4 karena di siram dipisah sebagai kata kerja'
    ],
    correctIndex: 2,
    explanation:
      'Menurut EYD V, "di" penunjuk tempat ditulis terpisah ("di dapur"), sedangkan awalan kata kerja pasif "di-" ditulis serangkai ("digoreng").'
  },
  {
    id: 'bindo-20',
    number: 20,
    question:
      'Saat menuliskan kalimat langsung dalam cerita atau laporan hasil wawancara, tanda petik ganda ("...") harus dipakai secara tepat sesuai EYD V. Kalimat langsung dengan tanda baca yang paling benar adalah ....',
    options: [
      '"Kak Lita berpesan," cabut kabel televisi setelah selesai menonton.',
      'Kak Lita berpesan "Cabut kabel televisi setelah selesai menonton".',
      'Kak Lita "berpesan cabut kabel televisi" setelah selesai menonton.',
      'Kak Lita berpesan, "Cabut kabel televisi setelah selesai menonton."'
    ],
    correctIndex: 3,
    explanation:
      'Dalam EYD V, tanda koma memisahkan kalimat pengiring dan kutipan langsung, awal petikan memakai huruf kapital, dan tanda titik penutup terletak di dalam tanda petik akhir.'
  },
  {
    id: 'bindo-21',
    number: 21,
    question:
      'Dalam teks "Awas!" pada Bab 3 buku Lihat Sekitar, siswa mengenal fungsi warna rambu lalu lintas di jalan raya. Perhatikan tabel klasifikasi rambu berikut! Jika pengendara melihat rambu kuning berbentuk belah ketupat bergambar anak sekolah menyeberang, artinya adalah ....',
    table: {
      caption: 'Tabel Klasifikasi Warna Rambu Lalu Lintas (Bab 3 Lihat Sekitar)',
      headers: ['Warna Dasar', 'Bentuk Umum', 'Arti / Fungsi Rambu Lalu Lintas'],
      rows: [
        ['Merah-Putih', 'Lingkaran bertepi merah', 'Rambu larangan (contoh: dilarang berhenti)'],
        ['Kuning', 'Belah ketupat kuning', 'Rambu peringatan waspada bahaya di depan'],
        ['Biru', 'Lingkaran penuh biru', 'Rambu perintah wajib dipatuhi pengendara'],
        ['Hijau / Biru', 'Persegi panjang', 'Rambu petunjuk arah kota dan fasilitas umum']
      ]
    },
    options: [
      'peringatan agar berhati-hati karena ada penyeberang jalan',
      'larangan bagi seluruh pelajar melewati jalan raya tersebut',
      'perintah wajib menghentikan mobil sepanjang pagi hari',
      'petunjuk arah menuju taman bermain terdekat di kota'
    ],
    correctIndex: 0,
    explanation:
      'Sesuai materi "Awas!" dan tabel rambu, rambu berdasar kuning berbentuk belah ketupat merupakan rambu peringatan agar pengendara melambatkan laju dan waspada terhadap anak sekolah menyeberang.'
  },
  {
    id: 'bindo-22',
    number: 22,
    question:
      'Bacalah petunjuk denah rute menuju sekolah berikut!\n"Rumah Sani berada di Jalan Pahlawan menghadap ke selatan. Sani berjalan ke arah timur sejauh 300 meter hingga pertigaan Alun-Alun Sidoarjo, lalu berbelok ke utara menuju gerbang SD Negeri."\nApabila sepulang sekolah Sani berjalan dari gerbang SD Negeri ke selatan sampai pertigaan lalu belok ke barat sejauh 300 meter, tempat yang dituju Sani adalah ....',
    options: [
      'kantor kelurahan di ujung sebelah utara desa',
      'rumah Sani di Jalan Pahlawan tempat ia berangkat',
      'stadion olahraga di sebelah timur alun-alun kota',
      'perpustakaan daerah di persimpangan arah timur'
    ],
    correctIndex: 1,
    explanation:
      'Untuk rute pulang pada denah mata angin, arah dibalikkan: kebalikan utara adalah selatan (dari sekolah ke pertigaan), lalu kebalikan timur adalah barat menuju rumah Sani.'
  },

  // =========================================================================
  // BAB 4: MELIUK DAN MENERJANG ("DIKENAL KARENA MENARI", "TEPUK BULU", SURAT PRIBADI, WAWANCARA) — SOAL 23–30
  // =========================================================================
  {
    id: 'bindo-23',
    number: 23,
    question:
      'Bacalah cuplikan bacaan "Dikenal karena Menari" (Bab 4 Meliuk dan Menerjang) berikut!\n"Desa Olehsari di Banyuwangi, Jawa Timur, terkenal dengan tradisi Tari Seblang yang digelar setiap tahun sebagai wujud syukur warga. Para penari menari berputar khidmat diiringi gamelan tradisional. Selain Banyuwangi, desa-desa lain di Nusantara juga menjaga kelestarian tari adatnya masing-masing."\nIde pokok yang paling tepat dari paragraf bacaan asli Kemendikbud di atas adalah ....',
    options: [
      'cara membuat hiasan kepala penari dari janur kuning',
      'asal-usul nama kabupaten Banyuwangi di Jawa Timur',
      'Desa Olehsari terkenal karena melestarikan tradisi Tari Seblang',
      'daftar harga tiket pertunjukan tari tradisional di desa'
    ],
    correctIndex: 2,
    explanation:
      'Kalimat utama terletak di awal paragraf (deduktif) yang menjelaskan ketenaran Desa Olehsari Banyuwangi berkat tradisi Tari Seblang; kalimat berikutnya adalah ide pendukung.'
  },
  {
    id: 'bindo-24',
    number: 24,
    question:
      'Lala menulis surat pribadi kepada sahabatnya di Surabaya untuk menceritakan pengalamannya belajar menari. Di bagian awal surat tertulis: "Sidoarjo, 14 November 2026. Salam kangen untuk Sahabatku Rani,". Unsur yang tercantum pada bagian awal surat pribadi tersebut adalah ....',
    options: [
      'isi pokok surat dan kalimat penutup ucapan terima kasih',
      'nomor surat resmi dan stempel kepala sekolah',
      'tanda tangan pengirim dan nama lengkap wali kelas',
      'tempat dan tanggal penulisan surat serta salam pembuka'
    ],
    correctIndex: 3,
    explanation:
      'Surat pribadi (berbeda dengan surat dinas) tidak memakai kop/nomor surat resmi, melainkan memuat tempat dan tanggal penulisan surat, alamat tujuan, salam pembuka akrab, isi surat, salam penutup, dan nama/tanda tangan pengirim.'
  },
  {
    id: 'bindo-25',
    number: 25,
    question:
      'Bacalah cuplikan bacaan "Kuat untuk Melindungi" (Bab 4 Meliuk dan Menerjang) berikut!\n"Siswa kelas 4 mewawancarai Kak Bayu, seorang pesilat muda berprestasi. Kak Bayu menjelaskan bahwa gerakan kuda-kuda dan jurus pencak silat bertujuan melatih kebugaran sekaligus melindungi diri saat terancam bahaya. Ia berlatih rutin di padepokan setiap sore pukul 16.00 WIB."\nPertanyaan wawancara menggunakan kata tanya "Mengapa" yang paling sesuai dengan jawaban narasumber di atas adalah ....',
    options: [
      'Mengapa seseorang perlu mempelajari seni bela diri pencak silat?',
      'Kapan jadwal rutin latihan pencak silat di padepokan?',
      'Di mana lokasi padepokan tempat Kak Bayu biasa berlatih?',
      'Siapa nama pesilat muda berprestasi yang diwawancarai siswa?'
    ],
    correctIndex: 0,
    explanation:
      'Kata tanya "Mengapa" dalam ADiKSiMBa menanyakan tujuan atau alasan terjadinya sesuatu (tujuan belajar silat untuk kebugaran dan melindungi diri).'
  },
  {
    id: 'bindo-26',
    number: 26,
    question:
      'Perhatikan tabel pedoman penyusunan daftar pertanyaan wawancara (ADiKSiMBa) berikut!\nKata tanya yang tepat untuk melengkapi baris nomor 3 guna menanyakan cara meraih prestasi atlet bulu tangkis dalam teks "Tepuk Bulu" adalah ....',
    table: {
      caption: 'Tabel Pedoman Wawancara Unsur ADiKSiMBa (Bab 4)',
      headers: ['Nomor', 'Kata Tanya', 'Sasaran Informasi Wawancara'],
      rows: [
        ['1', 'Apa', 'Nama cabang olahraga atau peristiwa utama'],
        ['2', 'Siapa', 'Nama atlet atau tokoh narasumber'],
        ['3', '[ ... ]', 'Cara dan proses berlatih hingga menjadi juara'],
        ['4', 'Di mana', 'Lokasi arena pertandingan atau latihan']
      ]
    },
    options: [
      'Mengapa sebagai penanya jumlah medali emas diraih',
      'Bagaimana sebagai penanya cara dan proses berlatih',
      'Kapan sebagai penanya tanggal lahir atlet tersebut',
      'Siapa sebagai penanya asal daerah pelatih utama'
    ],
    correctIndex: 1,
    explanation:
      'Dalam rumus wawancara ADiKSiMBa, kata tanya "Bagaimana" digunakan untuk menanyakan cara, keadaan, atau proses melakukan suatu kegiatan.'
  },
  {
    id: 'bindo-27',
    number: 27,
    question:
      'Bacalah kutipan asli dari teks "Tepuk Bulu" (Bab 4 Meliuk dan Menerjang) berikut!\n"Olahraga tepuk bulu ini perlahan meniti tangga menjadi favorit dunia."\nKalimat di atas mengumpamakan olahraga bulu tangkis seolah-olah bisa berjalan menaiki tangga seperti manusia. Gaya bahasa yang dipakai pada kutipan buku Kemendikbud tersebut adalah ....',
    options: [
      'majas hiperbola yang melebih-lebihkan kenyataan',
      'majas metafora yang membandingkan langsung dua benda',
      'majas personifikasi yang menghidupkan benda seperti manusia',
      'majas asosiasi yang memakai kata penghubung bagaikan'
    ],
    correctIndex: 2,
    explanation:
      'Dalam Bab 4 "Meliuk dan Menerjang", kutipan "meniti tangga" dan "tumbuh dan berkembang" pada teks "Tepuk Bulu" diajarkan sebagai contoh majas personifikasi.'
  },
  {
    id: 'bindo-28',
    number: 28,
    question:
      'Masih berkaitan dengan teks "Tepuk Bulu" pada Bab 4, di bawah ini kalimat yang juga menggunakan majas personifikasi dengan tepat adalah ....',
    options: [
      'Atlet bulu tangkis Indonesia berhasil meraih medali emas olimpiade',
      'Pelari jarak pendek itu berlari sangat kencang di lintasan',
      'Penonton bertepuk tangan meriah menyambut tim juara bertahan',
      'Kok berbulu putih itu menari lincah di atas net lapangan'
    ],
    correctIndex: 3,
    explanation:
      '"Menari lincah" adalah perilaku manusia yang dilekatkan pada benda mati ("kok berbulu putih"), sehingga kalimat tersebut bermajas personifikasi.'
  },
  {
    id: 'bindo-29',
    number: 29,
    question:
      'Perhatikan tabel langkah kegiatan literasi kelas 4 berikut!\nApabila siswa kelas 4 diminta membuat ringkasan bacaan panjang dari teks "Dikenal karena Menari", langkah paling awal yang tepat dilakukan adalah ....',
    table: {
      caption: 'Tabel Langkah Kerja Literasi Kelas 4 (Lihat Sekitar)',
      headers: ['Kegiatan', 'Tujuan Utama', 'Hasil yang Diharapkan'],
      rows: [
        ['Membaca Memindai', 'Menemukan informasi spesifik dengan cepat', 'Arti kata atau jadwal kegiatan'],
        ['Meringkas Teks', 'Merangkai inti bacaan dengan kalimat sendiri', 'Paragraf singkat padat dan runtut'],
        ['Membuat Poster', 'Mengajak pembaca melakukan tindakan positif', 'Kalimat persuasif singkat dan jelas']
      ]
    },
    options: [
      'membaca teks secara utuh lalu mencatat setiap ide pokoknya',
      'menyalin seluruh kalimat bacaan dari awal sampai akhir halaman',
      'menghapus seluruh tanda baca agar terlihat lebih pendek',
      'mengganti seluruh tokoh cerita dengan nama teman di kelas'
    ],
    correctIndex: 0,
    explanation:
      'Meringkas teks dilakukan dengan membaca bacaan secara menyeluruh terlebih dahulu, mencatat ide pokok tiap paragraf, lalu merangkainya kembali dengan kalimat sendiri secara runtut.'
  },
  {
    id: 'bindo-30',
    number: 30,
    question:
      'Berdasarkan isi bacaan "Ada Vampir di Rumah Ini" dan tabel langkah literasi poster, kalimat poster imbauan yang paling efektif dipasang di dekat sakelar kelas SD di Sidoarjo adalah ....',
    options: [
      'Lampu kelas ini dipasang di atas plafon ruang belajar',
      'Matikan lampu dan cabut kabel sebelum meninggalkan ruang kelas!',
      'Berapa jumlah sakelar lampu yang terpasang di dinding kelas?',
      'Lampu ruang kelas empat dinyalakan setiap hari oleh petugas'
    ],
    correctIndex: 1,
    explanation:
      'Poster imbauan menggunakan kalimat persuasif atau ajakan/perintah sopan yang singkat, padat, jelas, dan langsung mendorong tindakan positif mematikan lampu serta mencabut kabel.'
  }
];
