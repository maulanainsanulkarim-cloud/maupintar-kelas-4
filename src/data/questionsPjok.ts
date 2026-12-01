import type { RawQuestion } from './questionsBank';

export const PJOK_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // BAB 1: VARIASI & KOMBINASI POLA GERAK DASAR + RENANG — SOAL 1–9
  // =========================================================================
  {
    id: 'pjok-1',
    number: 1,
    question:
      'Pada pelajaran PJOK kelas 4 di lapangan SD Negeri Sidoarjo, siswa berlomba lari estafet memindahkan bendera dari garis start ke keranjang. Gerakan berpindah tempat dari satu titik ke titik lain tersebut tergolong pola gerak dasar ....',
    options: [
      'lokomotor karena disertai perpindahan posisi tubuh',
      'nonlokomotor karena tubuh tetap diam di tempat',
      'manipulatif karena tidak menggunakan langkah kaki',
      'keseimbangan statis dengan berdiri satu kaki'
    ],
    correctIndex: 0,
    explanation:
      'Gerak lokomotor adalah gerak berpindah tempat dari satu titik ke titik lain, seperti berjalan, berlari, melompat, meloncat, dan merangkak.'
  },
  {
    id: 'pjok-2',
    number: 2,
    question:
      'Perbedaan utama antara gerak dasar berjalan dengan gerak dasar berlari ketika diamati pada posisi telapak kaki terhadap tanah adalah ....',
    options: [
      'saat berjalan kedua kaki melayang bersamaan, saat berlari kedua kaki selalu menempel lantai',
      'saat berjalan selalu ada satu kaki menumpu di tanah, saat berlari ada saat kedua kaki melayang',
      'saat berjalan lengan diayunkan sangat cepat, saat berlari lengan tidak digerakkan sama sekali',
      'saat berjalan pandangan menunduk ke bawah, saat berlari mata harus dipejamkan rapat'
    ],
    correctIndex: 1,
    explanation:
      'Ciri pembeda jalan dan lari: pada gerak jalan selalu ada fase salah satu kaki menyentuh tanah (tidak ada fase melayang), sedangkan pada gerak lari terdapat momen singkat kedua kaki berada di udara (fase melayang).'
  },
  {
    id: 'pjok-3',
    number: 3,
    question:
      'Raka berlatih variasi jalan lalu melompati rintangan bilah bambu rendah. Agar lutut dan pergelangan kaki aman dari cedera saat mendarat, teknik pendaratan yang benar adalah ....',
    options: [
      'mendarat memakai tumit dengan kedua tungkai diluruskan kaku',
      'mendarat menggunakan satu kaki saja supaya terlihat lebih cepat',
      'mendarat dengan ujung telapak kaki sambil mengeperkan kedua lutut',
      'menjatuhkan badan ke samping kanan agar segera berguling'
    ],
    correctIndex: 2,
    explanation:
      'Mendarat menggunakan kedua ujung telapak kaki diikuti tekukan/mengepernya lutut berfungsi meredam gaya benturan sehingga mencegah cedera sendi lutut dan engkel.'
  },
  {
    id: 'pjok-4',
    number: 4,
    question:
      'Di halaman sekolah, anak-anak memainkan permainan tradisional "Bentengan". Gerak dasar yang paling dominan dikombinasikan siswa untuk mengejar lawan sekaligus menghindar agar tidak tertangkap adalah ....',
    options: [
      'duduk bersila dan memejamkan mata di tengah lapangan',
      'berdiri tegak membeku seperti patung di depan tiang',
      'tidur telentang mengangkat kedua kaki lurus ke atas',
      'berlari cepat, berkelok-kelok (zig-zag), serta menghindar lincah'
    ],
    correctIndex: 3,
    explanation:
      'Permainan Bentengan melatih kebugaran serta kelincahan melalui variasi kombinasi lari cepat, mengubah arah (zig-zag), dan menghindar.'
  },
  {
    id: 'pjok-5',
    number: 5,
    question:
      'Sebelum berolahraga inti, guru PJOK memimpin pemanasan dengan memutar persendian bahu, menekuk lutut, dan meliukkan pinggang tanpa berpindah tempat. Gerakan tersebut termasuk pola gerak dasar ....',
    options: [
      'lokomotor karena menggerakkan anggota tubuh bagian atas',
      'nonlokomotor karena dilakukan di tempat tanpa berpindah',
      'manipulatif karena memakai perlengkapan lapangan',
      'renang gaya dada karena lengan ikut berputar'
    ],
    correctIndex: 1,
    explanation:
      'Gerak nonlokomotor adalah gerak yang tidak disertai perpindahan tempat, seperti mengayun lengan, membungkuk, memutar pinggang, menekuk lutut, dan meregangkan otot.'
  },
  {
    id: 'pjok-6',
    number: 6,
    question:
      'Pada gerakan meliukkan badan ke kiri dan kanan saat pemanasan statis maupun dinamis, tujuan utamanya adalah ....',
    options: [
      'melatih kekuatan pukulan jarak jauh pada permainan kasti',
      'menurunkan suhu badan supaya langsung terasa sangat dingin',
      'meningkatkan kelenturan otot pinggang dan punggung bawah',
      'membuat kaki lebih tinggi saat menendang bola ke gawang'
    ],
    correctIndex: 2,
    explanation:
      'Meliukkan dan membungkukkan badan secara benar bermanfaat meregangkan serta meningkatkan kelenturan (fleksibilitas) otot punggung dan pinggang sebelum berolahraga.'
  },
  {
    id: 'pjok-7',
    number: 7,
    question:
      'Perhatikan tabel pengelompokan gerak dasar olahraga berikut ini!\nBaris manakah yang tepat mengelompokkan jenis pola gerak dasar beserta contohnya?',
    table: {
      caption: 'Tabel Klasifikasi Pola Gerak Dasar PJOK',
      headers: ['Jenis Pola Gerak', 'Ciri Utama', 'Contoh Aktivitas Siswa'],
      rows: [
        ['1. Lokomotor', 'Menggunakan alat bola/raket', 'Memutar leher dan mengayun lengan'],
        ['2. Nonlokomotor', 'Berpindah tempat cepat', 'Lari zig-zag melewati kerucut'],
        ['3. Manipulatif', 'Melibatkan objek/alat di luar tubuh', 'Melempar, menangkap, menendang bola'],
        ['4. Manipulatif', 'Diam di tempat tanpa alat', 'Berdiri satu kaki selama sepuluh detik']
      ]
    },
    options: [
      'Baris nomor 1 karena lokomotor memutar leher',
      'Baris nomor 2 karena nonlokomotor berlari cepat',
      'Baris nomor 4 karena manipulatif tanpa memakai alat',
      'Baris nomor 3 karena manipulatif menggunakan objek luar tubuh'
    ],
    correctIndex: 3,
    explanation:
      'Gerak manipulatif (nomor 3) adalah gerak terampil yang melibatkan benda atau alat di luar tubuh, seperti melempar, menangkap, menggiring, memukul, atau menendang bola.'
  },
  {
    id: 'pjok-8',
    number: 8,
    question:
      'Saat menerima operan datar dari teman dalam permainan sepak bola, bagian tubuh yang paling mudah dan umum digunakan untuk menghentikan (mengontrol) bola adalah ....',
    options: [
      'kaki bagian dalam atau telapak kaki dengan meredam laju bola',
      'ujung jari tangan sambil menahan bola hingga peluit berbunyi',
      'bagian belakang kepala sambil memejamkan kedua mata',
      'punggung atas dengan cara menjatuhkan badan ke rumput'
    ],
    correctIndex: 0,
    explanation:
      'Dalam teknik dasar sepak bola siswa SD, mengontrol/menghentikan bola datar paling efektif dilakukan memakai kaki bagian dalam atau telapak kaki sambil menarik kaki sedikit ke belakang untuk meredam pantulan.'
  },
  {
    id: 'pjok-9',
    number: 9,
    question:
      'Dalam pembelajaran aktivitas air (renang) di kolam dangkal, latihan dasar sebelum menggerakkan kaki gaya bebas adalah meluncur dari dinding kolam. Posisi tubuh saat meluncur yang benar agar hambatan air minimal (streamline) adalah ....',
    options: [
      'kepala mendongak tinggi dan lutut ditekuk selebar bahu',
      'kedua tangan membuka ke samping seperti sayap pesawat',
      'kedua lengan lurus rapat di samping telinga, badan sejajar air',
      'tubuh dibuat membungkuk dengan pinggul terangkat keluar air'
    ],
    correctIndex: 2,
    explanation:
      'Teknik meluncur (gliding) yang streamline dilakukan dengan menolakkan kaki di dinding kolam, kedua lengan diluruskan rapat ke depan mengapit telinga, wajah menghadap dasar kolam, dan tubuh lurus sejajar permukaan air.'
  },

  // =========================================================================
  // BAB 2: PERMAINAN INVASI/NET/LAPANGAN, SENAM IRAMA, & SENAM LANTAI — SOAL 10–22
  // =========================================================================
  {
    id: 'pjok-10',
    number: 10,
    question:
      'Perhatikan tabel klasifikasi permainan olahraga Kurikulum Merdeka berikut!\nPasangan kategori permainan dan contoh cabangnya yang tepat ditunjukkan oleh nomor ....',
    table: {
      caption: 'Tabel Lima Kategori Permainan PJOK Fase B',
      headers: ['Nomor', 'Kategori Permainan', 'Contoh Permainan Sesuai Kategori'],
      rows: [
        ['1', 'Permainan Invasi', 'Sepak bola, bola basket, bola tangan'],
        ['2', 'Permainan Net', 'Kasti, rounders, bola bakar'],
        ['3', 'Permainan Lapangan', 'Bulu tangkis, bola voli, tenis meja'],
        ['4', 'Permainan Target', 'Lari estafet dan lompat jauh']
      ]
    },
    options: [
      'nomor 4 karena target hanya berupa perlombaan lari lintasan',
      'nomor 2 karena net dimainkan memakai tongkat pemukul kayu',
      'nomor 3 karena lapangan dipisahkan oleh jaring tinggi di tengah',
      'nomor 1 karena invasi bertujuan memasuki wilayah lawan mencetak skor'
    ],
    correctIndex: 3,
    explanation:
      'Permainan invasi (nomor 1) bertujuan menyerang memasuki area lawan untuk mencetak angka (sepak bola, basket, bola tangan). Nomor 2 dan 3 tertukar (voli/bulu tangkis = net; kasti/rounders = lapangan). Nomor 4 contoh target seharusnya boling, panahan, atau lempar sasaran.'
  },
  {
    id: 'pjok-11',
    number: 11,
    question:
      'Dalam permainan bulu tangkis dan bola voli mini, setiap regu berada di bidang lapangannya sendiri dan dipisahkan oleh jaring tengah. Jenis permainan tersebut digolongkan sebagai ....',
    options: [
      'permainan net tanpa kontak badan langsung antar-pemain',
      'permainan invasi dengan berebut wilayah pertahanan lawan',
      'permainan lapangan memakai pemukul dan base tempat hinggap',
      'permainan target dengan membidik kaleng susun dari jauh'
    ],
    correctIndex: 0,
    explanation:
      'Permainan net memisahkan dua regu dengan jaring (net) di tengah lapangan, sehingga tidak terjadi benturan fisik langsung, seperti bola voli, bulu tangkis, tenis meja, dan sepak takraw.'
  },
  {
    id: 'pjok-12',
    number: 12,
    question:
      'Siswa kelas 4 bermain kasti di lapangan. Ketika mendapat giliran menjadi regu pemukul dan bola berhasil dipukul jauh ke tengah lapangan, gerak lanjutan yang harus segera dilakukan pemukul adalah ....',
    options: [
      'berdiri menanti wasit memberi bola cadangan',
      'meletakkan pemukul di tempatnya lalu berlari menuju tiang hinggap',
      'melempar tongkat pemukul ke arah penjaga lapangan',
      'berjalan santai ke bangku cadangan sambil minum air'
    ],
    correctIndex: 1,
    explanation:
      'Dalam permainan lapangan kasti/rounders, setelah memukul bola, pemukul meletakkan tongkat pemukul secara tertib di kotak ruang pemukul (tidak dilempar demi keamanan) lalu segera berlari menuju tiang hinggap (base).'
  },
  {
    id: 'pjok-13',
    number: 13,
    question:
      'Guru menyiapkan lima botol plastik berisi air berjajar di ujung lapangan, lalu siswa diminta menggulirkan bola plastik dari jarak 6 meter agar botol jatuh sebanyak mungkin. Aktivitas tersebut melatih ketepatan dalam ....',
    options: [
      'senam lantai menjaga keseimbangan berdiri satu kaki',
      'permainan net untuk mengembalikan serangan smash lawan',
      'permainan invasi mempertahankan gawang bersama tim',
      'permainan target atau membidik sasaran tetap'
    ],
    correctIndex: 3,
    explanation:
      'Menggulirkan bola atau melempar bola menuju sasaran diam seperti botol/kaleng termasuk permainan target (target games) yang melatih fokus, koordinasi mata-tangan, dan akurasi.'
  },
  {
    id: 'pjok-14',
    number: 14,
    question:
      'Saat bermain bola basket mini, tim Dika tertinggal dua poin. Walaupun demikian, Dika tetap mengoper bola kepada teman yang posisinya bebas dan memberi semangat tanpa menyalahkan siapa pun. Sikap Dika mencerminkan nilai ....',
    options: [
      'kerja sama tim dan sportivitas (fair play)',
      'egois ingin mencetak poin seorang diri',
      'curang agar wasit segera meniup peluit akhir',
      'menyerah sebelum waktu pertandingan habis'
    ],
    correctIndex: 0,
    explanation:
      'Permainan beregu menanamkan nilai kerja sama (kooperatif), saling percaya antar-teman, serta sportivitas (fair play) baik saat menang maupun tertinggal skor.'
  },
  {
    id: 'pjok-15',
    number: 15,
    question:
      'Aktivitas gerak berirama (senam irama) memadukan keluwesan gerakan tubuh dengan ketukan musik atau hitungan berpola. Ketukan birama yang paling sering digunakan dalam senam irama anak SD adalah ....',
    options: [
      'irama sangat acak tanpa hitungan teratur sama sekali',
      'hitungan birama teratur seperti 3/4 atau 4/4 (1–8)',
      'hitungan mundur cepat sambil menahan napas selama satu menit',
      'suara peluit panjang satu kali sebagai penanda selesai'
    ],
    correctIndex: 1,
    explanation:
      'Senam irama mengutamakan keserasian gerak langkah dan ayunan lengan mengikuti ketukan/birama teratur (seperti birama 2/4, 3/4, atau 4/4 dengan hitungan 1 sampai 8).'
  },
  {
    id: 'pjok-16',
    number: 16,
    question:
      'Perhatikan tabel jenis langkah kaki dalam aktivitas gerak berirama berikut!\nPasangan nama langkah dan deskripsi gerakannya yang benar ditunjukkan oleh baris ....',
    table: {
      caption: 'Tabel Teknik Langkah Kaki Senam Irama',
      headers: ['Nomor', 'Nama Langkah', 'Cara Melakukan Gerakan'],
      rows: [
        ['1', 'Langkah Biasa (Looppas)', 'Melangkah bergantian kanan-kiri tumit ke ujung jari'],
        ['2', 'Langkah Rapat (Bijtrekpas)', 'Melompat tinggi lalu berputar di udara 360 derajat'],
        ['3', 'Langkah Keseimbangan', 'Duduk bersimpuh sambil memutar pergelangan tangan'],
        ['4', 'Langkah Samping (Zijpas)', 'Melangkah satu kaki disilangkan ke belakang kepala']
      ]
    },
    options: [
      'nomor 3 karena langkah keseimbangan dilakukan dalam posisi duduk',
      'nomor 2 karena bijtrekpas mengharuskan lompatan berputar penuh',
      'nomor 1 karena looppas dilakukan melangkah bergantian tumit ke jari',
      'nomor 4 karena zijpas meletakkan kaki di belakang kepala'
    ],
    correctIndex: 2,
    explanation:
      'Langkah biasa (looppas) dilakukan dengan melangkahkan kaki kiri dan kanan bergantian secara wajar (tumit menyentuh lantai lebih dulu lalu telapak). Bijtrekpas = langkah rapat merapatkan kaki kiri dan kanan; zijpas = langkah ke samping.'
  },
  {
    id: 'pjok-17',
    number: 17,
    question:
      'Saat melakukan variasi langkah silang (kruispas) ke kiri dan ke kanan disertai ayunan kedua lengan setinggi bahu, unsur utama yang dilatih agar seluruh barisan siswa tampak kompak adalah ....',
    options: [
      'keluwesan, koordinasi gerak, serta ketepatan irama hitungan',
      'kekuatan maksimal mengangkat beban sangat berat',
      'kecepatan lari jarak jauh mengitari kelurahan',
      'ketahanan menahan napas di dalam kolam renang'
    ],
    correctIndex: 0,
    explanation:
      'Kunci keberhasilan senam irama adalah keluwesan (fleksibilitas), kontinuitas gerakan yang tidak patah-patah, koordinasi langkah-lengan, dan ketepatan mengikuti irama hitungan.'
  },
  {
    id: 'pjok-18',
    number: 18,
    question:
      'Di atas matras senam lantai, Citra tidur telentang, lalu mengangkat kedua tungkainya lurus ke atas sementara pinggang ditopang kedua tangan sehingga siku bertumpu di matras. Gerakan senam lantai ini bernama ....',
    options: [
      'guling belakang dengan menolakkan telapak tangan ke lantai',
      'sikap kayang yang melengkungkan punggung menghadap langit',
      'sikap lilin yang melatih keseimbangan dan otot perut',
      'lompat harimau melewati peti kayu bertingkat dua'
    ],
    correctIndex: 2,
    explanation:
      'Sikap lilin dilakukan dengan posisi awal tidur telentang, lalu mengangkat pinggul dan kedua kaki lurus vertikal ke atas menyerupai batang lilin sambil ditopang kedua tangan di pinggang dan bahu menempel matras.'
  },
  {
    id: 'pjok-19',
    number: 19,
    question:
      'Sebagai latihan keseimbangan bertumpu pada satu kaki tanpa matras, siswa merentangkan kedua lengan ke samping, membungkukkan badan lurus ke depan sejajar lantai, sambil meluruskan satu kaki ke belakang. Sikap ini disebut ....',
    options: [
      'sikap kangkang duduk sambil mencium lutut kaki',
      'sikap kapal terbang untuk melatih keseimbangan statis',
      'sikap jongkok persiapan sebelum menendang bola jauh',
      'sikap berdiri tegak sempurna saat upacara bendera'
    ],
    correctIndex: 1,
    explanation:
      'Sikap kapal terbang melatih keseimbangan statis dengan satu kaki tumpuan terkuat, badan condong sejajar lantai, kaki belakang lurus ke belakang, dan kedua lengan terentang seperti sayap pesawat.'
  },
  {
    id: 'pjok-20',
    number: 20,
    question:
      'Saat berlatih gerakan guling depan (forward roll) di atas matras, bagian tubuh yang pertama kali menyentuh matras ketika badan mulai berguling setelah tangan bertumpu adalah ....',
    options: [
      'ubun-ubun kepala bagian atas dengan leher ditekan kaku',
      'perut dan dada secara bersamaan langsung menempel matras',
      'dahi bagian depan sambil mengangkat pandangan ke atas',
      'tengkuk atau punggung bagian atas dengan dagu menempel dada'
    ],
    correctIndex: 3,
    explanation:
      'Keselamatan guling depan (forward roll): tempelkan dagu rapat ke dada dan letakkan tengkuk (leher bagian belakang/punggung atas) di atas matras—BUKAN ubun-ubun atau dahi—agar tulang leher aman dari cedera.'
  },
  {
    id: 'pjok-21',
    number: 21,
    question:
      'Pada latihan bertumpu menggunakan kedua tangan dengan kaki diangkat ke atas menyandar dinding (atau dibantu guru), beban seluruh tubuh ditopang oleh kekuatan kedua lengan. Gerakan ini dikenal dengan istilah ....',
    options: [
      'headstand karena kepala diletakkan di tengah kedua siku',
      'handstand atau berdiri menggunakan tumpuan kedua tangan',
      'berguling ke samping kanan mengikuti garis lurus matras',
      'sikap lilin dengan bahu menempel erat pada lantai'
    ],
    correctIndex: 1,
    explanation:
      'Handstand adalah sikap berdiri terbalik dengan bertumpu sepenuhnya pada kedua telapak tangan yang menekan lantai/matras, lengan lurus, dan tubuh beserta tungkai lurus ke atas.'
  },
  {
    id: 'pjok-22',
    number: 22,
    question:
      'Mengapa setiap kegiatan senam lantai seperti guling depan, sikap lilin, maupun meroda wajib memakai matras empuk dan diawali peregangan leher serta pergelangan tangan?',
    options: [
      'supaya sepatu olahraga tidak cepat kotor terkena debu lantai',
      'memenuhi aturan agar warna ruang olahraga tampak cerah',
      'agar gerakan siswa terlihat lebih lambat oleh tim juri',
      'melindungi tulang belakang, sendi, dan kepala dari benturan keras'
    ],
    correctIndex: 3,
    explanation:
      'Matras berfungsi meredam benturan tubuh dengan lantai keras, sedangkan peregangan leher, bahu, dan pergelangan tangan menyiapkan sendi agar tidak terkilir saat menumpu atau berguling.'
  },

  // =========================================================================
  // BAB 3: PENCAK SILAT, KEBUGARAN JASMANI, & POLA HIDUP BERSIH — SOAL 23–30
  // =========================================================================
  {
    id: 'pjok-23',
    number: 23,
    question:
      'Pencak silat adalah seni bela diri tradisional warisan bangsa Indonesia yang diakui UNESCO sebagai warisan budaya takbenda. Pengertian istilah "pencak" dalam pencak silat adalah ....',
    options: [
      'gerak dasar bela diri yang terikat aturan dan indah',
      'pertandingan keras yang boleh dilakukan tanpa aturan',
      'pukulan bebas menggunakan tongkat kayu panjang di jalan',
      'latihan berenang cepat menyeberangi aliran sungai deras'
    ],
    correctIndex: 0,
    explanation:
      'Dalam buku PJOK Kelas 4, "pencak" bermakna gerak dasar bela diri yang terikat pada peraturan serta mengandung unsur keindahan gerak, sedangkan "silat" adalah gerak bela diri sempurna yang bersumber pada kerohanian dan keselamatan diri.'
  },
  {
    id: 'pjok-24',
    number: 24,
    question:
      'Sikap awal terpenting dalam pencak silat untuk menjaga keseimbangan tubuh, memperkokoh tumpuan kaki, serta bersiap melakukan serangan maupun pembelaan diri adalah ....',
    options: [
      'sikap jongkok merapat tanpa membuka jarak kedua kaki',
      'sikap melompat tinggi dengan menutup kedua telapak tangan',
      'sikap kuda-kuda dengan merendahkan titik berat badan',
      'sikap berlari mundur sambil menoleh ke arah belakang'
    ],
    correctIndex: 2,
    explanation:
      'Kuda-kuda merupakan posisi dasar memperkokoh pijakan kedua kaki dengan menekuk lutut dan merendahkan pusat massa tubuh agar pesilat tidak mudah terjatuh ketika menyerang atau menangkis.'
  },
  {
    id: 'pjok-25',
    number: 25,
    question:
      'Saat berlatih pencak silat di aula sekolah Sidoarjo, pelatih menggambar garis lantai berbentuk segi empat dan garis lengkung menyerupai huruf S. Latihan berpindah pijakan mengikuti garis tersebut dinamakan ....',
    options: [
      'elakan bawah untuk menghindari sapuan ke arah betis',
      'tangkisan luar untuk menahan tendangan lawan dari samping',
      'pola langkah untuk mengatur posisi serang dan bela',
      'pukulan lurus ke depan sejajar ulu hati lawan'
    ],
    correctIndex: 2,
    explanation:
      'Pola langkah (seperti pola lurus, zig-zag, segitiga, segi empat, huruf U, dan huruf S) adalah gerak berpindah tempat dalam pencak silat agar pesilat mendapatkan sudut posisi yang menguntungkan untuk menyerang atau menghindar.'
  },
  {
    id: 'pjok-26',
    number: 26,
    question:
      'Perhatikan tabel gerakan pembelaan diri pencak silat di bawah ini!\nBaris manakah yang secara tepat membedakan teknik tangkisan dengan teknik elakan?',
    table: {
      caption: 'Tabel Perbedaan Teknik Pembelaan Pencak Silat',
      headers: ['Nomor', 'Nama Teknik', 'Cara Kerja Gerakan Pembelaan'],
      rows: [
        ['1', 'Tangkisan', 'Kontak langsung memakai lengan/kaki menahan serangan lawan'],
        ['2', 'Elakan', 'Menarik atau memukul keras tubuh lawan dengan kepalan'],
        ['3', 'Hindaran', 'Diam terpaku sambil menempelkan kedua tangan ke dada'],
        ['4', 'Tangkisan Atas', 'Menjatuhkan seluruh badan ke matras agar tidak terlihat']
      ]
    },
    options: [
      'nomor 1 karena tangkisan melakukan kontak menahan arah serangan',
      'nomor 2 karena elakan memukul balik sasaran dada lawan',
      'nomor 3 karena hindaran hanya berdiam tanpa menggeser badan',
      'nomor 4 karena tangkisan atas dilakukan sambil berbaring'
    ],
    correctIndex: 0,
    explanation:
      'Tangkisan (nomor 1) membendung/membelokkan serangan lawan melalui kontak langsung lengan atau tungkai (tangkisan dalam, luar, atas, bawah). Sebaliknya, elakan/hindaran TIDAK melakukan kontak badan dengan serangan lawan melainkan menggeser tubuh menjauh.'
  },
  {
    id: 'pjok-27',
    number: 27,
    question:
      'Jika ada pukulan lurus mengarah ke dada dan pesilat segera menggeser atau memiringkan tubuh ke samping tanpa berpindah pijakan kaki agar serangan lewat begitu saja, gerakan pembelaan tanpa kontak itu disebut ....',
    options: [
      'kuda-kuda belakang sambil menahan tarikan baju',
      'tangkisan dalam dengan membenturkan tulang lengan',
      'tendangan sabit ke arah pinggang lawan',
      'elakan samping untuk menghindari lintasan serangan'
    ],
    correctIndex: 3,
    explanation:
      'Elakan adalah usaha pembelaan diri tanpa menyentuh serangan lawan dengan cara memindahkan bagian tubuh sasaran (mengelak ke belakang, samping, atau bawah) sementara pijakan kaki tetap bertahan atau hanya bergeser sedikit.'
  },
  {
    id: 'pjok-28',
    number: 28,
    question:
      'Nilai budi pekerti luhur wajib dimiliki siswa yang mempelajari pencak silat di sekolah maupun perguruan. Sikap pelajar berkarakter pendekar sejati apabila melihat teman sekelas bertengkar adalah ....',
    options: [
      'menonton sambil merekam untuk dibagikan ke media sosial',
      'meleraikan pertengkaran dengan tenang dan mengajak berdamai',
      'menggunakan jurus pencak silat untuk memukul kedua teman',
      'mendukung teman akrab agar membalas pukulan lebih keras'
    ],
    correctIndex: 1,
    explanation:
      'Ilmu pencak silat diajarkan untuk membela diri dari bahaya dan membina kedamaian (bukan untuk pamer atau menindas teman). Pendekar sejati bersikap rendah hati, berani membela kebenaran, dan mendamaikan perselisihan.'
  },
  {
    id: 'pjok-29',
    number: 29,
    question:
      'Siswa kelas 4 melaksanakan tes kebugaran jasmani dasar di sekolah berupa latihan push-up bertumpu lutut (modifikasi) dan sit-up menekuk lutut. Kedua latihan kebugaran tersebut secara berurutan berguna melatih kekuatan otot ....',
    options: [
      'otot punggung bawah (push-up) dan daun telinga (sit-up)',
      'otot betis bawah (push-up) dan otot leher belakang (sit-up)',
      'kelenturan pergelangan kaki (push-up) dan jari tangan (sit-up)',
      'otot lengan-bahu-dada (push-up) dan otot perut (sit-up)'
    ],
    correctIndex: 3,
    explanation:
      'Push-up (termasuk modifikasi bertumpu lutut bagi siswa SD) melatih daya tahan dan kekuatan otot lengan, bahu, serta dada; sedangkan sit-up melatih kekuatan otot perut.'
  },
  {
    id: 'pjok-30',
    number: 30,
    question:
      'Setelah selesai pelajaran praktik PJOK dan berkeringat cukup banyak, guru selalu mengingatkan siswa untuk minum air secukupnya, mencuci muka serta tangan, dan mengganti kaus olahraga dengan seragam sekolah yang kering. Tujuan utama kebiasaan tersebut adalah ....',
    options: [
      'menghabiskan waktu jam istirahat sebelum masuk kelas lagi',
      'menjaga kesehatan kulit, kebersihan diri, dan mencegah biang keringat/jamur',
      'menunjukkan bahwa siswa memiliki banyak baju seragam cadangan',
      'mengurangi berat badan tubuh secara tiba-tiba dalam satu hari'
    ],
    correctIndex: 1,
    explanation:
      'Mengganti pakaian basah oleh keringat, mencuci tangan/wajah dengan sabun, serta mencukupi cairan tubuh menjaga kebersihan diri (PHBS), mencegah penyakit kulit akibat jamur/bakteri, dan mengembalikan kebugaran mengikuti pelajaran berikutnya.'
  }
];
