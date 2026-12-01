import type { RawQuestion } from './questionsBank';

export const MTK_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // BAB 1: BILANGAN CACAH SAMPAI 10.000 & OPERASI HITUNG — SOAL 1–9
  // =========================================================================
  {
    id: 'mtk-1',
    number: 1,
    question:
      'Dalam pelajaran Matematika kelas empat, bilangan cacah merupakan himpunan bilangan bulat tidak negatif yang dimulai dari angka nol (0, 1, 2, 3, ...), yang pada Bab 1 dipelajari sampai 10.000. Di bawah ini yang BUKAN termasuk anggota bilangan cacah adalah ....',
    options: [
      'bilangan nol (0) yang berada paling awal',
      'bilangan seribu dua ratus lima puluh (1.250)',
      'bilangan sepuluh ribu (10.000) pada tabel',
      'bilangan negatif lima (-5) dan pecahan 1/2'
    ],
    correctIndex: 3,
    explanation:
      'Bilangan cacah dimulai dari 0 dan bertambah satu (0, 1, 2, 3, ...). Bilangan bertanda negatif (-5) dan bilangan pecahan (1/2) BUKAN bilangan cacah.'
  },
  {
    id: 'mtk-2',
    number: 2,
    question:
      'Pada papan lomba lari di Sidoarjo tertulis nomor peserta "8.679", sedangkan ibu guru mendiktekan bilangan "tujuh ribu delapan belas". Cara membaca 8.679 dan penulisan lambang bilangan "tujuh ribu delapan belas" secara berurutan yang paling benar adalah ....',
    options: [
      'delapan ribu enam ratus tujuh puluh sembilan; 7.018',
      'delapan ribu tujuh ratus enam puluh sembilan; 7.180',
      'delapan puluh enam ribu tujuh puluh sembilan; 7.810',
      'delapan ribu enam ratus sembilan puluh tujuh; 718'
    ],
    correctIndex: 0,
    explanation:
      '8.679 dibaca "delapan ribu enam ratus tujuh puluh sembilan", sedangkan "tujuh ribu delapan belas" memiliki 0 ratusan sehingga ditulis 7.018.'
  },
  {
    id: 'mtk-3',
    number: 3,
    question:
      'Perhatikan tabel nilai tempat dan penguraian (dekomposisi) bilangan cacah empat angka berikut!\nBentuk penguraian yang benar untuk melengkapi bilangan 5.952 pada baris nomor 3 adalah ....',
    table: {
      caption: 'Tabel Nilai Tempat Bilangan Cacah Empat Angka',
      headers: ['Bilangan', 'Ribuan', 'Ratusan', 'Puluhan', 'Satuan'],
      rows: [
        ['8.679', '8 (8.000)', '6 (600)', '7 (70)', '9 (9)'],
        ['7.018', '7 (7.000)', '0 (0)', '1 (10)', '8 (8)'],
        ['5.952', '5 ([ ... ])', '9 ([ ... ])', '5 ([ ... ])', '2 ([ ... ])']
      ]
    },
    options: [
      '5.000 + 500 + 90 + 2',
      '5.000 + 900 + 50 + 2',
      '500 + 900 + 50 + 2',
      '5 + 9 + 5 + 2'
    ],
    correctIndex: 1,
    explanation:
      'Dekomposisi bilangan 5.952 berdasarkan nilai angkanya dari ribuan ke satuan adalah 5.000 + 900 + 50 + 2.'
  },
  {
    id: 'mtk-4',
    number: 4,
    question:
      'Komposisi bilangan dari susunan nilai tempat "9 ribuan + 7 ratusan + 4 puluhan + 7 satuan" membentuk lambang bilangan 9.747. Nilai tempat dan nilai angka dari angka 7 yang PERTAMA (setelah titik ribuan) pada bilangan 9.747 adalah ....',
    options: [
      'menempati tempat puluhan dan bernilai 70',
      'menempati tempat ribuan dan bernilai 7.000',
      'menempati tempat ratusan dan bernilai 700',
      'menempati tempat satuan dan bernilai 7'
    ],
    correctIndex: 2,
    explanation:
      'Pada bilangan 9.747, angka 9 adalah ribuan (9.000), angka 7 pertama adalah ratusan (bernilai 700), angka 4 puluhan (40), dan angka 7 kedua satuan (7).'
  },
  {
    id: 'mtk-5',
    number: 5,
    question:
      'Diketahui empat buah kartu bilangan: 4.320, 4.230, 4.302, dan 4.203. Apabila dibandingkan dan diurutkan mulai dari bilangan yang nilainya PALING BESAR menuju paling kecil, susunan yang benar adalah ....',
    options: [
      '4.302, 4.320, 4.230, 4.203',
      '4.320, 4.230, 4.302, 4.203',
      '4.203, 4.230, 4.302, 4.320',
      '4.320, 4.302, 4.230, 4.203'
    ],
    correctIndex: 3,
    explanation:
      'Keempat bilangan sama-sama beribuan 4. Bandingkan ratusannya: 4.320 > 4.302 (kelompok 3 ratusan) diikuti 4.230 > 4.203 (kelompok 2 ratusan).'
  },
  {
    id: 'mtk-6',
    number: 6,
    question:
      'Perpustakaan SD Negeri di Sidoarjo memiliki koleksi 485 buku cerita rakyat dan 368 buku ilmu pengetahuan alam. Jumlah seluruh buku cerita rakyat dan buku ilmu pengetahuan alam di perpustakaan tersebut adalah ....',
    options: [
      '853 buah buku bacaan',
      '743 buah buku bacaan',
      '843 buah buku bacaan',
      '753 buah buku bacaan'
    ],
    correctIndex: 0,
    explanation:
      'Penjumlahan bersusun: satuan 5+8=13 (tulis 3, simpan 1); puluhan 1+8+6=15 (tulis 5, simpan 1); ratusan 1+4+3=8 -> 853 buah buku.'
  },
  {
    id: 'mtk-7',
    number: 7,
    question:
      'Pak Budi memanen sebanyak 924 buah jeruk dari kebunnya. Sebanyak 468 buah jeruk telah terjual di pasar tradisional pada pagi hari. Sisa buah jeruk milik Pak Budi yang belum terjual adalah ....',
    options: [
      '544 buah jeruk segar',
      '456 buah jeruk segar',
      '466 buah jeruk segar',
      '556 buah jeruk segar'
    ],
    correctIndex: 1,
    explanation:
      'Pengurangan bersusun meminjam: 14-8=6 (satuan); 11-6=5 (puluhan); 8-4=4 (ratusan). Jadi 924 - 468 = 456 buah jeruk.'
  },
  {
    id: 'mtk-8',
    number: 8,
    question:
      'Dalam sebuah kotak penyimpanan terdapat 14 kantong plastik berisi kelereng. Jika setiap kantong berisi 6 butir kelereng warna-warni, maka jumlah seluruh kelereng di dalam kotak tersebut adalah ....',
    options: [
      '74 butir kelereng warna-warni',
      '64 butir kelereng warna-warni',
      '84 butir kelereng warna-warni',
      '94 butir kelereng warna-warni'
    ],
    correctIndex: 2,
    explanation:
      'Jumlah kelereng = 14 × 6 = (10 × 6) + (4 × 6) = 60 + 24 = 84 butir kelereng.'
  },
  {
    id: 'mtk-9',
    number: 9,
    question:
      'Di sebuah kebun terdapat beberapa pohon apel yang berbuah lebat. Setiap pohon apel menjatuhkan 6 buah apel matang ke tanah. Apabila jumlah seluruh apel yang jatuh ada 72 buah, banyaknya pohon apel di kebun itu adalah ....',
    options: [
      '10 pohon apel di kebun',
      '14 pohon apel di kebun',
      '16 pohon apel di kebun',
      '12 pohon apel di kebun'
    ],
    correctIndex: 3,
    explanation:
      'Banyak pohon = 72 ÷ 6 = 12 pohon apel (dicek balik: 12 × 6 = 72).'
  },

  // =========================================================================
  // BAB 2: KELIPATAN, FAKTOR, KPK & FPB DASAR — SOAL 10–14
  // =========================================================================
  {
    id: 'mtk-10',
    number: 10,
    question:
      'Kelipatan suatu bilangan adalah hasil perkalian bilangan tersebut dengan bilangan asli (1, 2, 3, 4, ...). Himpunan bilangan kelipatan dari bilangan 6 yang kurang dari 35 adalah ....',
    options: [
      '6, 12, 18, 24, 30',
      '6, 12, 16, 24, 32',
      '1, 2, 3, 6, 12, 18',
      '6, 14, 21, 28, 35'
    ],
    correctIndex: 0,
    explanation:
      'Kelipatan 6 diperoleh dari 6×1=6, 6×2=12, 6×3=18, 6×4=24, 6×5=30 (karena 6×6=36 sudah melebihi 35).'
  },
  {
    id: 'mtk-11',
    number: 11,
    question:
      'Faktor bilangan adalah semua bilangan asli yang dapat membagi habis suatu bilangan tanpa sisa. Himpunan semua faktor dari bilangan 12 secara lengkap adalah ....',
    options: [
      '1, 3, 5, 6, 10, dan 12',
      '1, 2, 3, 4, 6, dan 12',
      '2, 3, 4, 6, 9, dan 12',
      '1, 2, 3, 4, 8, dan 12'
    ],
    correctIndex: 1,
    explanation:
      'Pasangan perkalian bilangan asli menghasilkan 12 yaitu 1×12, 2×6, dan 3×4. Jadi faktor dari 12 adalah 1, 2, 3, 4, 6, dan 12.'
  },
  {
    id: 'mtk-12',
    number: 12,
    question:
      'Bacalah soal cerita KPK berikut dengan teliti!\n"Budi berlatih renang di GOR Sidoarjo setiap 4 hari sekali, sedangkan Andi berlatih renang setiap 6 hari sekali. Jika hari ini mereka berlatih bersama pada tanggal 2 November, pada tanggal berapa mereka akan berlatih renang bersama lagi untuk kedua kalinya?"',
    options: [
      'tanggal 10 November bulan ini',
      'tanggal 12 November bulan ini',
      'tanggal 14 November bulan ini',
      'tanggal 26 November bulan ini'
    ],
    correctIndex: 2,
    explanation:
      'Cari KPK dari 4 dan 6: kelipatan 4 = {4, 8, 12, 16, ...} dan kelipatan 6 = {6, 12, 18, ...}. KPK(4, 6) = 12 hari. Jadi mereka bertemu lagi pada tanggal 2 + 12 = 14 November.'
  },
  {
    id: 'mtk-13',
    number: 13,
    question:
      'Bacalah soal cerita FPB berikut dengan teliti!\n"Ibu membeli 18 kue lapis dan 24 kue lemper untuk dibagikan ke dalam beberapa kotak bingkisan dengan jumlah masing-masing kue sama banyak di setiap kotak. Berapa jumlah kotak bingkisan terbanyak yang dapat dibuat Ibu?"',
    options: [
      '4 buah kotak bingkisan',
      '8 buah kotak bingkisan',
      '12 buah kotak bingkisan',
      '6 buah kotak bingkisan'
    ],
    correctIndex: 3,
    explanation:
      'Untuk membagi rata terbanyak, cari FPB dari 18 dan 24: faktor 18 = {1,2,3,6,9,18}, faktor 24 = {1,2,3,4,6,8,12,24}. Faktor persekutuan terbesar (FPB) = 6 kotak (masing-masing isi 3 lapis dan 4 lemper).'
  },
  {
    id: 'mtk-14',
    number: 14,
    question:
      'Siti memiliki pita sepanjang 12/28 meter. Apabila pecahan 12/28 disederhanakan ke bentuk pecahan paling sederhana dengan membagi pembilang dan penyebutnya menggunakan FPB keduanya, hasilnya adalah ....',
    options: [
      '3/7 meter pita',
      '6/14 meter pita',
      '4/7 meter pita',
      '2/7 meter pita'
    ],
    correctIndex: 0,
    explanation:
      'FPB dari 12 dan 28 adalah 4. Membagi pembilang dan penyebut dengan 4: (12 ÷ 4)/(28 ÷ 4) = 3/7 meter pita.'
  },

  // =========================================================================
  // BAB 3: PECAHAN, OPERASI PECAHAN, DESIMAL, & PERSEN — SOAL 15–23
  // =========================================================================
  {
    id: 'mtk-15',
    number: 15,
    question:
      'Ibu memotong satu loyang kue bolu cokelat menjadi 8 potongan sama besar dan ayah memakan 1 potong kue (1/8). Selanjutnya, bandingkan dua pecahan berikut: 18/42 ... 1/2. Tanda ketidaksamaan yang tepat adalah ....',
    options: [
      '> (18/42 lebih dari 1/2)',
      '< (18/42 kurang dari 1/2)',
      '= (18/42 sama dengan 1/2)',
      '>= (18/42 lebih atau sama)'
    ],
    correctIndex: 1,
    explanation:
      'Sederhanakan 18/42 ÷ 6 = 3/7. Bandingkan 3/7 dengan 1/2 memakai perkalian silang: 3×2 = 6 dan 1×7 = 7. Karena 6 < 7, maka 18/42 < 1/2.'
  },
  {
    id: 'mtk-16',
    number: 16,
    question:
      'Perhatikan tabel perbandingan ukuran pecahan berpembilang 1 berikut: 1/2, 1/4, 1/8, dan 1/10!\nApabila keempat pecahan berpembilang satu tersebut diurutkan mulai dari yang nilainya PALING KECIL hingga yang paling besar, urutan yang tepat adalah ....',
    table: {
      caption: 'Tabel Perbandingan Ukuran Pecahan Pembilang 1',
      headers: ['Pecahan', 'Banyak Potongan Sama Besar', 'Ukuran Tiap 1 Bagian'],
      rows: [
        ['1/2', '1 kue dipotong menjadi 2 bagian', 'Paling besar (setengah)'],
        ['1/4', '1 kue dipotong menjadi 4 bagian', 'Lebih kecil dari 1/2'],
        ['1/8', '1 kue dipotong menjadi 8 bagian', 'Lebih kecil dari 1/4'],
        ['1/10', '1 kue dipotong menjadi 10 bagian', 'Paling kecil']
      ]
    },
    options: [
      '1/8, 1/10, 1/2, 1/4',
      '1/2, 1/4, 1/8, 1/10',
      '1/10, 1/8, 1/4, 1/2',
      '1/4, 1/2, 1/10, 1/8'
    ],
    correctIndex: 2,
    explanation:
      'Pada pecahan berpembilang 1, semakin besar angka penyebutnya maka potongan semakin kecil. Urutan dari terkecil ke terbesar adalah 1/10, 1/8, 1/4, 1/2.'
  },
  {
    id: 'mtk-17',
    number: 17,
    question:
      'Pecahan yang senilai dengan pecahan 2/4 apabila pembilang dan penyebutnya masing-masing dikalikan dengan bilangan 2 adalah ....',
    options: [
      '6/8 yang berpenyebut delapan',
      '4/4 yang bernilai satu utuh',
      '2/8 yang berpembilang dua',
      '4/8 yang nilainya sama setengah'
    ],
    correctIndex: 3,
    explanation:
      'Pecahan senilai diperoleh dengan mengalikan pembilang dan penyebut dengan angka yang sama: (2 × 2)/(4 × 2) = 4/8.'
  },
  {
    id: 'mtk-18',
    number: 18,
    question:
      'Siti memiliki 3/8 meter pita warna merah dan 2/8 meter pita warna putih untuk menghias kado ulang tahun sahabatnya. Panjang seluruh pita yang digunakan Siti adalah ....',
    options: [
      '5/8 meter pita hias',
      '5/16 meter pita hias',
      '1/8 meter pita hias',
      '6/8 meter pita hias'
    ],
    correctIndex: 0,
    explanation:
      'Untuk menjumlahkan pecahan berpenyebut sama, cukup jumlahkan pembilangnya sedangkan penyebutnya tetap: 3/8 + 2/8 = (3+2)/8 = 5/8 meter.'
  },
  {
    id: 'mtk-19',
    number: 19,
    question:
      'Sebuah botol minum berisi 7/10 liter air mineral. Sepulang olahraga, Raka meminum sebanyak 3/10 liter air dari botol tersebut. Sisa air mineral di dalam botol Raka sekarang adalah ....',
    options: [
      '10/10 liter atau satu liter penuh',
      '4/10 liter air di dalam botol',
      '4/20 liter air di dalam botol',
      '3/10 liter air di dalam botol'
    ],
    correctIndex: 1,
    explanation:
      'Untuk pengurangan pecahan berpenyebut sama, kurangkan pembilangnya dengan penyebut tetap: 7/10 - 3/10 = (7-3)/10 = 4/10 liter (senilai dengan 2/5 liter).'
  },
  {
    id: 'mtk-20',
    number: 20,
    question:
      'Bentuk bilangan desimal dari pecahan biasa 3/10 (tiga persepuluhan) yang ditulis dengan satu angka di belakang tanda koma adalah ....',
    options: ['3,10', '3,0', '0,3', '0,03'],
    correctIndex: 2,
    explanation:
      'Pecahan berpenyebut 10 (persepuluhan) memiliki tepat 1 angka di belakang tanda koma, sehingga 3/10 = 0,3.'
  },
  {
    id: 'mtk-21',
    number: 21,
    question:
      'Perhatikan bilangan desimal dua angka di belakang koma berikut: "0,35". Nilai tempat dari angka 3 dan angka 5 secara berurutan pada bilangan desimal tersebut adalah ....',
    options: [
      'angka 3 perseratusan dan angka 5 persepuluhan',
      'angka 3 satuan dan angka 5 persepuluhan',
      'angka 3 puluhan dan angka 5 satuan',
      'angka 3 persepuluhan dan angka 5 perseratusan'
    ],
    correctIndex: 3,
    explanation:
      'Pada bilangan 0,35: angka pertama setelah koma (3) menempati persepuluhan (0,3) dan angka kedua setelah koma (5) menempati perseratusan (0,05).'
  },
  {
    id: 'mtk-22',
    number: 22,
    question:
      'Perhatikan tabel konversi pecahan biasa ke perseratusan, desimal, dan persen berikut!\nBentuk bilangan desimal dan persen (%) dari pecahan 1/25 untuk melengkapi baris nomor 4 dalam tabel adalah ....',
    table: {
      caption: 'Tabel Konversi Pecahan, Perseratusan, Desimal, & Persen',
      headers: ['Pecahan Biasa', 'Berpenyebut 100', 'Bentuk Desimal', 'Bentuk Persen'],
      rows: [
        ['1/2', '50/100', '0,50', '50%'],
        ['1/4', '25/100', '0,25', '25%'],
        ['3/10', '30/100', '0,30', '30%'],
        ['1/25', '4/100', '[ ... ]', '[ ... ]']
      ]
    },
    options: ['0,04 dan 4%', '0,01 dan 1%', '0,25 dan 25%', '0,40 dan 40%'],
    correctIndex: 0,
    explanation:
      'Ubah penyebut 25 menjadi 100: 1/25 = (1×4)/(25×4) = 4/100. Bilangan perseratusan memiliki dua angka di belakang koma = 0,04 = 4%.'
  },
  {
    id: 'mtk-23',
    number: 23,
    question:
      'Hasil ulangan harian Matematika Raka memperoleh nilai 35% dari total nilai keseluruhan. Jika bilangan persen 35% tersebut diubah menjadi bentuk pecahan desimal yang tepat, hasilnya adalah ....',
    options: ['3,5', '0,35', '0,035', '35,0'],
    correctIndex: 1,
    explanation:
      '35% = 35/100, yang dalam bentuk bilangan desimal perseratusan (2 angka di belakang koma) ditulis 0,35.'
  },

  // =========================================================================
  // BAB 4: POLA BILANGAN, PENGUKURAN LUAS & VOLUME, SERTA SUDUT — SOAL 24–30
  // =========================================================================
  {
    id: 'mtk-24',
    number: 24,
    question:
      'Rina menyusun kancing baju membentuk pola gambar membesar: susunan ke-1 berisi 3 kancing, susunan ke-2 berisi 6 kancing, susunan ke-3 berisi 9 kancing, dan susunan ke-4 berisi 12 kancing. Banyak kancing baju pada susunan ke-6 adalah ....',
    options: [
      '15 buah kancing baju',
      '21 buah kancing baju',
      '18 buah kancing baju',
      '24 buah kancing baju'
    ],
    correctIndex: 2,
    explanation:
      'Pola bertambah tetap +3: U1=3, U2=6, U3=9, U4=12, U5=15, dan susunan ke-6 (U6) = 15 + 3 = 18 kancing baju.'
  },
  {
    id: 'mtk-25',
    number: 25,
    question:
      'Diketahui barisan pola bilangan ganjil membesar mulai dari suku pertama sebagai berikut: 1, 3, 5, 7, 9, .... Bilangan yang menempati urutan suku ke-10 pada barisan bilangan ganjil tersebut adalah ....',
    options: ['15', '17', '21', '19'],
    correctIndex: 3,
    explanation:
      'Pola bilangan ganjil selalu bertambah 2 (+2): 1, 3, 5, 7, 9, 11, 13, 15, 17, 19 (atau rumus cepat: 2 × 10 - 1 = 19).'
  },
  {
    id: 'mtk-26',
    number: 26,
    question:
      'Di dalam gedung pertunjukan seni, kursi penonton ditata membentuk pola bilangan membesar seperti pada tabel di bawah ini! Jumlah seluruh kursi pada baris ke-6 dan baris ke-8 adalah ....',
    table: {
      caption: 'Tabel Data Jumlah Kursi Penonton Gedung Pertunjukan Seni',
      headers: ['Urutan Baris', 'Baris 1', 'Baris 2', 'Baris 3', 'Baris 4', 'Selisih Tetap'],
      rows: [['Jumlah Kursi', '8 kursi', '13 kursi', '18 kursi', '23 kursi', '+5 kursi tiap baris']]
    },
    options: [
      '76 buah kursi penonton',
      '66 buah kursi penonton',
      '71 buah kursi penonton',
      '81 buah kursi penonton'
    ],
    correctIndex: 0,
    explanation:
      'Pola bertambah +5 tiap baris: Baris 5=28, Baris 6=33, Baris 7=38, Baris 8=43. Jumlah kursi baris ke-6 dan ke-8 = 33 + 43 = 76 kursi.'
  },
  {
    id: 'mtk-27',
    number: 27,
    question:
      'Pak Tani memanen buah tomat selama enam hari berturut-turut dengan pola mengecil tetap: hari ke-1 = 73 buah, hari ke-2 = 64 buah, hari ke-3 = 55 buah, dan hari ke-4 = 46 buah. Banyak buah tomat yang dipanen pada hari ke-6 adalah ....',
    options: [
      '37 buah tomat segar',
      '28 buah tomat segar',
      '19 buah tomat segar',
      '36 buah tomat segar'
    ],
    correctIndex: 1,
    explanation:
      'Pola mengecil dengan aturan dikurangi 9 (-9): Hari ke-5 = 46 - 9 = 37, Hari ke-6 = 37 - 9 = 28 buah tomat.'
  },
  {
    id: 'mtk-28',
    number: 28,
    question:
      'Sebuah papan gambar kelas empat berbentuk persegi panjang berukuran panjang 12 cm dan lebar 8 cm. Luas permukaan papan gambar tersebut dalam satuan persegi (cm²) adalah ....',
    options: [
      '40 cm² luas seluruhnya',
      '84 cm² luas seluruhnya',
      '96 cm² luas seluruhnya',
      '20 cm² luas seluruhnya'
    ],
    correctIndex: 2,
    explanation:
      'Luas persegi panjang = panjang × lebar = 12 cm × 8 cm = 96 cm². (Sedangkan kelilingnya = 2 × (12 + 8) = 40 cm).'
  },
  {
    id: 'mtk-29',
    number: 29,
    question:
      'Dalam pengukuran volume benda cair, 1 liter sama dengan 1.000 mililiter (ml). Ibu menuangkan 2 liter air minum dan menambahkan lagi 500 ml ke dalam teko besar. Volume seluruh air di dalam teko tersebut dalam satuan mililiter adalah ....',
    options: [
      '502 ml air bersih',
      '2.050 ml air bersih',
      '700 ml air bersih',
      '2.500 ml air bersih'
    ],
    correctIndex: 3,
    explanation:
      'Karena 1 liter = 1.000 ml, maka 2 liter = 2 × 1.000 ml = 2.000 ml. Volume total = 2.000 ml + 500 ml = 2.500 ml.'
  },
  {
    id: 'mtk-30',
    number: 30,
    question:
      'Perhatikan posisi jarum panjang (angka 12) dan jarum pendek (angka 3) pada jam dinding sekolah tepat pukul 03.00. Besar sudut yang dibentuk kedua jarum jam tersebut tepat 90°, sehingga termasuk jenis ....',
    options: [
      'sudut siku-siku tepat 90°',
      'sudut lancip kurang dari 90°',
      'sudut tumpul lebih dari 90°',
      'sudut lurus tepat 180°'
    ],
    correctIndex: 0,
    explanation:
      'Sudut yang besarnya tepat 90° disebut sudut siku-siku (seperti pukul 03.00 atau pojok buku tulis); sudut < 90° disebut sudut lancip, dan > 90° hingga < 180° disebut sudut tumpul.'
  }
];
