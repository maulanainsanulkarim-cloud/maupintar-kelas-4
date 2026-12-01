import type { RawQuestion } from './questionsBank';

export const IPAS_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // BAB 1: BAGIAN TUBUH TUMBUHAN & PROSES FOTOSINTESIS — SOAL 1–8
  // =========================================================================
  {
    id: 'ipas-1',
    number: 1,
    question:
      'Dalam Bab 1 Buku IPAS Kelas 4 (Tumbuhan, Sumber Kehidupan di Bumi), setiap bagian tubuh tumbuhan memiliki fungsi khusus. Selain menyerap air dan zat hara dari tanah serta menopang berdirinya tumbuhan, fungsi tambahan akar pada tumbuhan wortel dan singkong adalah untuk ....',
    options: [
      'tempat berlangsungnya fotosintesis daun',
      'menyimpan cadangan makanan tumbuhan',
      'alat perkembangbiakan generatif bunga',
      'mengedarkan oksigen lewat stomata'
    ],
    correctIndex: 1,
    explanation:
      'Akar berfungsi utama menyerap air dan mineral serta memperkokoh tumbuhan. Pada tumbuhan tertentu seperti wortel, lobak, dan singkong, akar juga mengalami modifikasi untuk menyimpan cadangan makanan (umbi akar).'
  },
  {
    id: 'ipas-2',
    number: 2,
    question:
      'Batang tumbuhan berperan penting sebagai jalur transportasi zat makanan di dalam tubuh tumbuhan. Di dalam batang terdapat dua pembuluh pengangkut, di mana pembuluh yang bertugas mengangkut air dan mineral dari akar menuju daun disebut ....',
    options: [
      'stomata di permukaan bawah daun',
      'floem pengedar hasil fotosintesis',
      'xilem atau pembuluh kayu tumbuhan',
      'klorofil pemberi warna hijau daun'
    ],
    correctIndex: 2,
    explanation:
      'Di dalam batang terdapat dua jaringan pengangkut: Xilem (pembuluh kayu) mengangkut air dan unsur hara dari akar ke daun, sedangkan Floem (pembuluh tapis) mengedarkan hasil fotosintesis dari daun ke seluruh bagian tumbuhan.'
  },
  {
    id: 'ipas-3',
    number: 3,
    question:
      'Perhatikan tabel bagian-bagian bunga sempurna dan fungsinya pada Bab 1 Buku IPAS Kelas 4 berikut!\nBagian bunga yang berperan sebagai alat kelamin jantan penghasil serbuk sari untuk proses penyerbukan ditunjukkan pada baris nomor ....',
    table: {
      caption: 'Tabel Bagian Bunga Sempurna dan Fungsi Perkembangbiakan',
      headers: ['No', 'Bagian Bunga', 'Fungsi Utama pada Tumbuhan'],
      rows: [
        ['1', 'Kelopak Bunga', 'Melindungi kuncup bunga sebelum mekar'],
        ['2', 'Mahkota Bunga', 'Berwarna cerah untuk menarik serangga penyerbuk'],
        ['3', 'Benang Sari', 'Alat kelamin jantan penghasil serbuk sari'],
        ['4', 'Putik', 'Alat kelamin betina tempat pembuahan biji']
      ]
    },
    options: [
      'nomor 1 yaitu kelopak pelindung kuncup',
      'nomor 2 yaitu mahkota penarik lebah',
      'nomor 4 yaitu putik penghasil bakal biji',
      'nomor 3 yaitu benang sari penghasil serbuk'
    ],
    correctIndex: 3,
    explanation:
      'Benang sari adalah alat kelamin jantan pada bunga yang menghasilkan serbuk sari, sedangkan putik adalah alat kelamin betina. Penyerbukan terjadi saat serbuk sari jatuh ke kepala putik.'
  },
  {
    id: 'ipas-4',
    number: 4,
    question:
      'Setelah penyerbukan dan pembuahan menghasilkan biji, tumbuhan perlu menyebarkan bijinya agar tumbuh jauh dari induknya dan tidak berebut cahaya. Biji buah kelapa yang berongga udara dan bersabut tebal disebarkan secara alami dengan bantuan ....',
    options: [
      'aliran air laut atau sungai',
      'tiupan angin kencang di gunung',
      'hewan pemakan daging di hutan',
      'gaya listrik statis pada awan'
    ],
    correctIndex: 0,
    explanation:
      'Buah kelapa memiliki sabut berongga sehingga mudah mengapung dan disebarkan oleh aliran air (hidrokori). Sementara kapuk dan dandelion bersayap ringan disebarkan oleh angin (anemokori), dan biji kopi/jambu oleh hewan.'
  },
  {
    id: 'ipas-5',
    number: 5,
    question:
      'Tumbuhan hijau merupakan produsen yang mampu membuat makanannya sendiri melalui proses fotosintesis dengan memanfaatkan energi cahaya matahari. Bagian utama tumbuhan tempat berlangsungnya fotosintesis karena kaya akan zat hijau daun (klorofil) adalah ....',
    options: [
      'kelopak bunga yang berwarna cerah',
      'daun tumbuhan yang mengandung klorofil',
      'batang berkayu yang keras cokelat',
      'akar tunggang di dalam tanah'
    ],
    correctIndex: 1,
    explanation:
      'Fotosintesis terutama terjadi pada daun karena memiliki klorofil penangkap energi cahaya matahari dan stomata (mulut daun) sebagai pintu masuk karbon dioksida (CO2) dan keluarnya oksigen (O2).'
  },
  {
    id: 'ipas-6',
    number: 6,
    question:
      'Agar proses fotosintesis pada tumbuhan hijau berjalan sempurna, tumbuhan memerlukan empat bahan dan komponen utama, yaitu ....',
    options: [
      'oksigen, karbohidrat, tanah liat, dan pupuk',
      'air hujan, gas oksigen, cahaya bulan, dan akar',
      'air, karbon dioksida, cahaya matahari, dan klorofil',
      'gula pasir, gas nitrogen, cahaya lampu, dan bunga'
    ],
    correctIndex: 2,
    explanation:
      'Empat kebutuhan utama fotosintesis adalah: air (dari akar), gas karbon dioksida/CO2 (lewat stomata daun), cahaya matahari (sumber energi), dan klorofil (zat hijau daun).'
  },
  {
    id: 'ipas-7',
    number: 7,
    question:
      'Reaksi fotosintesis pada daun menghasilkan dua zat penting yaitu karbohidrat (glukosa) dan gas oksigen (O2). Manfaat utama gas oksigen yang dilepaskan tumbuhan melalui stomata ke udara bagi manusia dan hewan di Bumi adalah untuk ....',
    options: [
      'menyuburkan tanah pertanian di sawah',
      'menggerakkan mesin kendaraan bermotor',
      'memasak makanan di dapur rumah tangga',
      'bernapas setiap saat agar tetap hidup'
    ],
    correctIndex: 3,
    explanation:
      'Hasil fotosintesis berupa glukosa/karbohidrat sebagai energi tumbuhan dan gas oksigen (O2) yang dilepaskan ke udara agar manusia serta hewan dapat bernapas.'
  },
  {
    id: 'ipas-8',
    number: 8,
    question:
      'Surya meletakkan sebuah pot tanaman di tempat gelap tanpa sinar matahari sama sekali selama satu minggu, meski tetap disiram air. Lama-kelamaan daun tanaman menguning dan layu karena tumbuhan tidak dapat ....',
    options: [
      'melakukan fotosintesis tanpa cahaya matahari',
      'menyerap air bersih memakai pembuluh xilem',
      'menyimpan air tawar di dalam kelopak bunga',
      'mengambil oksigen lewat akar serabut di tanah'
    ],
    correctIndex: 0,
    explanation:
      'Tanpa energi cahaya matahari, klorofil tidak dapat mengolah air dan CO2 menjadi makanan (glukosa), sehingga fotosintesis terhenti dan tumbuhan menguning lalu layu.'
  },

  // =========================================================================
  // BAB 2: WUJUD ZAT & 6 PERUBAHAN WUJUD BENDA — SOAL 9–16
  // =========================================================================
  {
    id: 'ipas-9',
    number: 9,
    question:
      'Dalam Bab 2 Buku IPAS Kelas 4 (Wujud Zat dan Perubahannya), segala sesuatu yang memiliki massa dan menempati ruang disebut materi. Berdasarkan sifat wujud zat padat, cair, dan gas, benda berwujud CAIR memiliki ciri khas yaitu ....',
    options: [
      'bentuk dan volumenya selalu tetap tidak berubah',
      'volume tetap, tetapi bentuknya mengikuti wadah',
      'bentuk dan volumenya berubah memenuhi ruangan',
      'tidak memiliki massa dan tidak menempati ruang'
    ],
    correctIndex: 1,
    explanation:
      'Zat padat memiliki bentuk dan volume tetap; zat cair memiliki volume tetap tetapi bentuknya selalu mengikuti wadah dan mengalir ke tempat lebih rendah; zat gas memiliki bentuk dan volume berubah memenuhi ruang.'
  },
  {
    id: 'ipas-10',
    number: 10,
    question:
      'Ketika Rudi memompa ban sepeda hingga terasa kencang dan meniup balon karet hingga mengembang besar, peristiwa tersebut membuktikan sifat wujud zat GAS yaitu ....',
    options: [
      'memiliki bentuk balok kaku seperti kayu jati',
      'mengalir dari tempat tinggi ke tempat rendah',
      'menempati seluruh ruang dan menekan ke segala arah',
      'volumenya selalu tetap meskipun dipindah wadahnya'
    ],
    correctIndex: 2,
    explanation:
      'Gas (udara) memenuhi seluruh ruang yang ditempatinya dan menekan ke segala arah secara merata sehingga balon dan ban dapat mengembang.'
  },
  {
    id: 'ipas-11',
    number: 11,
    question:
      'Rani menaruh beberapa potong es batu ke dalam piring di meja halaman yang terkena sinar matahari. Setelah 15 menit, es batu berubah seluruhnya menjadi air cair. Perubahan wujud benda dari padat menjadi cair pada peristiwa tersebut beserta peran kalornya adalah ....',
    options: [
      'membeku karena benda melepas panas ke udara',
      'mengembun karena uap air menjadi dingin kembali',
      'menguap karena air menyerap panas hingga mendidih',
      'mencair karena es batu menyerap energi panas'
    ],
    correctIndex: 3,
    explanation:
      'Perubahan wujud dari benda padat (es batu) menjadi benda cair (air) disebut mencair (melebur), yang terjadi karena benda menyerap kalor (panas) dari lingkungan.'
  },
  {
    id: 'ipas-12',
    number: 12,
    question:
      'Perhatikan tabel 6 jenis perubahan wujud zat dan pengaruh kalor (panas) berikut!\nIbu menjemur seragam sekolah yang basah di bawah terik matahari Sidoarjo hingga menjadi kering. Nama perubahan wujud untuk melengkapi baris nomor 3 adalah ....',
    table: {
      caption: 'Tabel 6 Perubahan Wujud Zat & Pengaruh Kalor (Bab 2 IPAS)',
      headers: ['No', 'Perubahan Wujud', 'Istilah Baku', 'Peran Kalor (Panas)'],
      rows: [
        ['1', 'Padat -> Cair', 'Mencair', 'Menyerap kalor (es meleleh)'],
        ['2', 'Cair -> Padat', 'Membeku', 'Melepas kalor (air jadi es)'],
        ['3', 'Cair -> Gas', '[ ... ]', 'Menyerap kalor (baju kering / air mendidih)'],
        ['4', 'Gas -> Cair', 'Mengembun', 'Melepas kalor (embun pagi / luar gelas es)']
      ]
    },
    options: [
      'menguap (evaporasi)',
      'menyublim (sublimasi)',
      'mengkristal (deposisi)',
      'membeku (solidifikasi)'
    ],
    correctIndex: 0,
    explanation:
      'Air pada pakaian basah atau air yang dipanaskan berubah dari wujud cair menjadi gas (uap air) disebut menguap karena menyerap energi panas (kalor).'
  },
  {
    id: 'ipas-13',
    number: 13,
    question:
      'Pada pagi hari yang sejuk, di permukaan daun tanaman halaman rumah sering muncul titik-titik air bening, demikian pula pada dinding luar gelas yang berisi es sirup dingin. Perubahan wujud dari gas uap air di udara menjadi titik-titik air karena melepas kalor tersebut dinamakan ....',
    options: [
      'mencair akibat kenaikan suhu pagi hari',
      'mengembun karena uap air mendingin',
      'menyublim dari es batu langsung ke udara',
      'membeku akibat udara sangat dingin'
    ],
    correctIndex: 1,
    explanation:
      'Mengembun adalah perubahan wujud dari gas (uap air di udara) menjadi zat cair (titik-titik air) ketika udara bersentuhan dengan permukaan dingin dan melepas kalor.'
  },
  {
    id: 'ipas-14',
    number: 14,
    question:
      'Ibu meletakkan kapur barus (kamper) pewangi di dalam lemari pakaian. Setelah satu bulan, ukuran kapur barus mengecil hingga akhirnya habis tak bersisa sementara lemari berbau wangi. Perubahan wujud langsung dari padat menjadi gas pada kapur barus disebut ....',
    options: [
      'mengkristal menjadi butiran kristal halus',
      'mengembun menjadi tetesan cairan wangi',
      'menyublim dari padat menjadi gas',
      'mencair menjadi cairan kental bening'
    ],
    correctIndex: 2,
    explanation:
      'Kapur barus (kamper) yang menyusut dan habis tanpa melewati fase cair merupakan contoh nyata peristiwa menyublim (perubahan wujud dari padat langsung menjadi gas).'
  },
  {
    id: 'ipas-15',
    number: 15,
    question:
      'Kebalikan dari menyublim adalah perubahan wujud dari GAS langsung menjadi PADAT karena melepaskan kalor (suhu sangat dingin), seperti terbentuknya bunga es pada dinding freezer kulkas dan terbentuknya salju dari uap air di awan. Peristiwa ini disebut ....',
    options: [
      'mencair atau melebur secara cepat',
      'menguap karena terkena sinar matahari',
      'membeku dari air cair menjadi es',
      'mengkristal atau mendeposisi langsung'
    ],
    correctIndex: 3,
    explanation:
      'Mengkristal (deposisi) adalah perubahan wujud langsung dari zat gas menjadi zat padat tanpa menjadi cair terlebih dahulu, contohnya terbentuknya salju dan bunga es di freezer.'
  },
  {
    id: 'ipas-16',
    number: 16,
    question:
      'Perhatikan kelompok tiga perubahan wujud benda yang seluruhnya terjadi karena benda MENYERAP kalor (energi panas) dari lingkungan sekitarnya berikut ini adalah ....',
    options: [
      'mencair, menguap, dan menyublim',
      'membeku, mengembun, dan mengkristal',
      'membeku, menguap, dan mengembun',
      'mencair, membeku, dan mengkristal'
    ],
    correctIndex: 0,
    explanation:
      'Tiga perubahan wujud yang membutuhkan/menyerap kalor adalah Mencair (padat -> cair), Menguap (cair -> gas), dan Menyublim (padat -> gas). Sebaliknya Membeku, Mengembun, dan Mengkristal terjadi dengan melepaskan kalor.'
  },

  // =========================================================================
  // BAB 3: TRANSFORMASI ENERGI, GAYA, & SIFAT MAGNET — SOAL 17–23
  // =========================================================================
  {
    id: 'ipas-17',
    number: 17,
    question:
      'Energi tidak dapat diciptakan atau dimusnahkan, namun dapat diubah ke bentuk lain. Perubahan energi utama yang terjadi pada mikser/blender (saat membuat adonan) dan setrika listrik (saat merapikan seragam) secara berurutan adalah ....',
    options: [
      'listrik menjadi bunyi; listrik menjadi cahaya',
      'listrik menjadi gerak; listrik menjadi panas',
      'kimia menjadi gerak; gerak menjadi panas',
      'panas menjadi gerak; listrik menjadi kimia'
    ],
    correctIndex: 1,
    explanation:
      'Mikser dan blender mengubah energi listrik menjadi energi gerak (memutar pengaduk/pisau), sedangkan setrika listrik dan rice cooker mengubah energi listrik menjadi energi panas.'
  },
  {
    id: 'ipas-18',
    number: 18,
    question:
      'Perhatikan tabel pengamatan transformasi energi berikut!\nSepeda ontel kakek memakai dinamo di ban depan agar lampu setang menyala, sedangkan kelas SD menggantung kertas spiral di atas nyala lilin sehingga kertas berputar terus. Perubahan energi pada dinamo sepeda untuk melengkapi baris 2 adalah ....',
    table: {
      caption: 'Tabel Pengamatan Transformasi Energi Alat & Percobaan IPAS',
      headers: ['Nomor', 'Alat / Percobaan', 'Energi Awal', 'Energi Hasil Akhir'],
      rows: [
        ['1', 'Lilin & Kompor Gas', 'Energi Kimia', 'Energi Panas & Cahaya'],
        ['2', 'Dinamo Sepeda Ontel', 'Energi Gerak Roda', '[ ... ]'],
        ['3', 'Kertas Spiral di Atas Lilin', 'Energi Panas Lilin', 'Energi Gerak (Konveksi Udara)'],
        ['4', 'Panel Surya Atap', 'Cahaya Matahari', 'Energi Listrik']
      ]
    },
    options: [
      'energi panas lalu berubah bunyi',
      'energi kimia lalu berubah cahaya',
      'energi listrik lalu berubah cahaya',
      'energi listrik lalu berubah kimia'
    ],
    correctIndex: 2,
    explanation:
      'Putaran roda (gerak) memutar dinamo menghasilkan arus listrik, lalu menyalakan lampu sepeda (cahaya): energi gerak -> energi listrik -> energi cahaya.'
  },
  {
    id: 'ipas-19',
    number: 19,
    question:
      'Gaya adalah tarikan atau dorongan pada benda. Peristiwa di bawah ini yang membuktikan pengaruh gaya dapat mengubah ARAH GERAK benda, berbeda dengan menekan plastisin yang mengubah bentuk benda, adalah ....',
    options: [
      'penjaga gawang menangkap bola tendangan penalti',
      'ayah mendorong meja belajar diam hingga bergeser',
      'pengrajin memahat balok kayu menjadi patung burung',
      'pemain kasti memukul bola datang ke arahnya'
    ],
    correctIndex: 3,
    explanation:
      'Ketika pemain kasti memukul bola yang datang ke arahnya, bola berbalik arah menuju lapangan lawan—membuktikan gaya mengubah arah gerak benda.'
  },
  {
    id: 'ipas-20',
    number: 20,
    question:
      'Surya menarik tali busur panah yang lentur lalu melepaskannya hingga anak panah melesat, sementara buah mangga yang matang di pohon selalu jatuh ke tanah dengan sendirinya. Kedua gaya yang bekerja pada peristiwa tersebut secara berurutan adalah ....',
    options: [
      'gaya pegas elastis dan gaya gravitasi Bumi',
      'gaya otot tangan dan gaya listrik statis',
      'gaya magnet batang dan gaya gesek udara',
      'gaya gravitasi Bumi dan gaya pegas karet'
    ],
    correctIndex: 0,
    explanation:
      'Busur panah dan ketapel memanfaatkan sifat lentur benda disebut gaya pegas, sedangkan jatuhnya buah mangga menuju tanah disebabkan gaya tarik gravitasi Bumi.'
  },
  {
    id: 'ipas-21',
    number: 21,
    question:
      'Perhatikan tabel uji gaya gesek (gaya yang arahnya selalu berlawanan dengan arah gerak benda) di bawah ini!\nAgar pengendara dan pemain sepak bola tidak mudah terpeleset saat berjalan maupun berlari di lapangan basah, tujuan perlakuan pada baris nomor 3 adalah untuk ....',
    table: {
      caption: 'Tabel Uji Pengaruh Gaya Gesek pada Benda Sekitar',
      headers: ['Nomor', 'Perlakuan Permukaan', 'Tujuan Tindakan', 'Dampak Nyata'],
      rows: [
        ['1', 'Memberi oli pelumas pada rantai sepeda', 'Memperkecil gaya gesek', 'Putaran rantai lebih licin'],
        ['2', 'Memasang roda di bawah lemari berat', 'Memperkecil gaya gesek', 'Lemari ringan digeser'],
        ['3', 'Membuat alur ban & pul sepatu bola', '[ ... ]', 'Tidak mudah terpeleset'],
        ['4', 'Menghaluskan lantai dengan lilin', 'Memperkecil gaya gesek', 'Permukaan menjadi licin']
      ]
    },
    options: [
      'menghilangkan gaya gravitasi bumi',
      'memperbesar gaya gesek permukaan',
      'memperkecil gaya gesek permukaan',
      'menambah gaya magnet pada sepatu'
    ],
    correctIndex: 1,
    explanation:
      'Membuat alur kembangan ban dan pul sepatu bola bertujuan memperbesar gaya gesek agar permukaan lebih mencengkeram sehingga tidak licin dan tidak terpeleset.'
  },
  {
    id: 'ipas-22',
    number: 22,
    question:
      'Magnet batang memiliki Kutub Utara (U) dan Kutub Selatan (S). Apabila Kutub Utara sebuah magnet didekatkan dengan Kutub Utara magnet lainnya (kutub senama), reaksi yang terjadi adalah ....',
    options: [
      'kedua kutub akan saling tarik-menarik erat',
      'kedua magnet kehilangan sifat kemagnetannya',
      'kedua kutub magnet akan saling tolak-menolak',
      'kedua magnet berubah menjadi benda nonmagnetis'
    ],
    correctIndex: 2,
    explanation:
      'Dua kutub magnet yang senama (Utara–Utara atau Selatan–Selatan) jika didekatkan akan saling tolak-menolak, sedangkan kutub tidak senama (Utara–Selatan) saling tarik-menarik.'
  },
  {
    id: 'ipas-23',
    number: 23,
    question:
      'Benda di sekitar kita dibedakan menjadi benda magnetis (dapat ditarik kuat magnet) dan nonmagnetis. Kelompok benda di bawah ini yang seluruhnya termasuk benda MAGNETIS adalah ....',
    options: [
      'pensil kayu, penghapus karet, dan gelas kaca',
      'penggaris plastik, kertas lipat, dan daun kering',
      'sendok aluminium, cincin emas, dan kabel tembaga',
      'paku besi, jarum jahit, dan penjepit kertas baja'
    ],
    correctIndex: 3,
    explanation:
      'Paku besi, jarum jahit, dan penjepit baja terbuat dari besi/baja (feromagnetik) yang ditarik kuat magnet. Aluminium, tembaga, emas, kayu, kaca, dan plastik termasuk benda nonmagnetis.'
  },

  // =========================================================================
  // BAB 4: PETA, BENTANG ALAM, CUACA–IKLIM, & AKSI EMISI KARBON — SOAL 24–30
  // =========================================================================
  {
    id: 'ipas-24',
    number: 24,
    question:
      'Peta menggambarkan permukaan bumi pada bidang datar dengan skala tertentu dan dilengkapi legenda (keterangan arti simbol seperti segitiga merah untuk gunung berapi). Contoh PETA UMUM (bukan peta khusus/tematik) di bawah ini adalah ....',
    options: [
      'peta topografi dan peta korografi wilayah',
      'peta persebaran curah hujan dan iklim',
      'peta kepadatan penduduk Provinsi Jawa Timur',
      'peta jalur transportasi dan pariwisata daerah'
    ],
    correctIndex: 0,
    explanation:
      'Peta umum menggambarkan kenampakan permukaan bumi secara umum, seperti peta topografi dan peta korografi/atlas. Peta curah hujan, kepadatan penduduk, dan pariwisata adalah peta khusus (tematik).'
  },
  {
    id: 'ipas-25',
    number: 25,
    question:
      'Perhatikan tabel jenis penulisan skala pada peta di bawah ini!\nPada pojok peta wilayah Kabupaten Sidoarjo tertulis "Skala 1 : 2.000.000" (artinya 1 cm pada peta mewakili 20 km jarak sebenarnya). Nama jenis skala untuk melengkapi baris nomor 1 adalah ....',
    table: {
      caption: 'Tabel Jenis-Jenis Penulisan Skala pada Peta',
      headers: ['Nomor', 'Jenis Skala Peta', 'Bentuk Penulisan di Peta', 'Keterangan'],
      rows: [
        ['1', '[ ... ]', 'Skala 1 : 2.000.000', 'Perbandingan bilangan angka'],
        ['2', 'Skala Garis (Grafis)', 'Garis beruas ukuran cm : km', 'Menggunakan ruas garis lurus'],
        ['3', 'Skala Verbal (Kalimat)', '1 cm sama dengan 20 km', 'Dinyatakan dalam kalimat']
      ]
    },
    options: [
      'skala verbal berbentuk kalimat',
      'skala angka atau skala numerik',
      'skala garis atau skala grafis',
      'legenda peta yang memuat simbol'
    ],
    correctIndex: 1,
    explanation:
      'Skala peta yang ditulis dalam bentuk perbandingan angka seperti 1 : 2.000.000 disebut skala angka atau skala numerik.'
  },
  {
    id: 'ipas-26',
    number: 26,
    question:
      'Kabupaten Sidoarjo dan Kota Surabaya memiliki bentang alam daratan luas berketinggian 0 sampai 200 meter di atas permukaan laut yang cocok untuk permukiman, pertanian, dan industri (wilayah dataran rendah). Sementara itu, cekungan luas di daratan yang terisi air dan dikelilingi daratan (seperti Ranu Kumbolo) disebut ....',
    options: [
      'selat yang memisahkan dua pulau besar',
      'teluk yang menjorok masuk ke daratan',
      'danau yang dikelilingi oleh daratan',
      'tanjung yang menjorok jauh ke lautan'
    ],
    correctIndex: 2,
    explanation:
      'Danau adalah cekungan luas di daratan yang terisi air dan dikelilingi sepenuhnya oleh daratan. Sidoarjo sendiri berada di dataran rendah (0–200 mdpl).'
  },
  {
    id: 'ipas-27',
    number: 27,
    question:
      'Keadaan udara pada suatu wilayah yang sempit dan dalam jangka waktu singkat (misalnya pagi cerah lalu siang hari hujan deras) disebut cuaca. Sebaliknya, rata-rata keadaan cuaca pada wilayah yang luas dalam jangka waktu puluhan tahun disebut ....',
    options: [
      'ramalan cuaca harian di televisi',
      'musim kemarau dalam setengah tahun',
      'suhu udara pada ruangan tertutup',
      'iklim pada kawasan wilayah luas'
    ],
    correctIndex: 3,
    explanation:
      'Cuaca terjadi dalam waktu singkat di wilayah sempit dan cepat berubah, sedangkan iklim merupakan kondisi rata-rata cuaca di wilayah sangat luas selama puluhan tahun.'
  },
  {
    id: 'ipas-28',
    number: 28,
    question:
      'Perhatikan tabel perbedaan iklim tropis dan iklim subtropis/sedang berikut!\nIndonesia yang beriklim tropis memiliki dua musim (musim hujan dan musim kemarau). Sementara negara beriklim subtropis dan sedang seperti Jepang, Korea Selatan, dan Inggris mengalami empat musim yaitu ....',
    table: {
      caption: 'Tabel Perbedaan Iklim Tropis dan Iklim Subtropis/Sedang',
      headers: ['Jenis Iklim', 'Wilayah Negara Contoh', 'Jumlah Musim', 'Rincian Musim dalam Setahun'],
      rows: [
        ['Iklim Tropis', 'Indonesia, Malaysia, Brasil', '2 Musim', 'Musim hujan dan musim kemarau'],
        ['Iklim Subtropis / Sedang', 'Jepang, Korea Selatan, Inggris', '4 Musim', '[ ... ]']
      ]
    },
    options: [
      'musim semi, panas, gugur, dan dingin',
      'musim hujan, kemarau, tanam, dan panen',
      'musim angin barat, timur, pancaroba, dan hujan',
      'musim dingin, es abadi, salju, dan badai'
    ],
    correctIndex: 0,
    explanation:
      'Negara beriklim subtropis dan sedang (Jepang, Korea Selatan, Inggris) mengalami empat musim bergantian: musim semi (spring), panas (summer), gugur (autumn), dan dingin (winter).'
  },
  {
    id: 'ipas-29',
    number: 29,
    question:
      'Efek rumah kaca alami membantu menjaga Bumi tetap hangat, tetapi emisi gas karbon berlebih dari pembakaran bahan bakar fosil dan pembakaran hutan memerangkap terlalu banyak panas sehingga memicu pemanasan global (es kutub mencair dan permukaan laut naik). Gas emisi karbon utama dari asap kendaraan dan pabrik tersebut adalah ....',
    options: [
      'gas oksigen (O2) hasil fotosintesis daun',
      'gas karbon dioksida (CO2) di atmosfer',
      'uap air bersih dari embun pagi hari',
      'gas nitrogen murni pembentuk udara bersih'
    ],
    correctIndex: 1,
    explanation:
      'Pembakaran bahan bakar fosil kendaraan dan pabrik melepaskan gas karbon dioksida (CO2) berlebih yang memperparah efek rumah kaca dan memicu pemanasan global.'
  },
  {
    id: 'ipas-30',
    number: 30,
    question:
      'Sebagai pelajar kelas empat di Sidoarjo, kita dapat ikut mengurangi emisi gas karbon dan mencegah dampak pemanasan global dalam kehidupan sehari-hari dengan cara ....',
    options: [
      'menyalakan lampu dan AC sepanjang siang hari',
      'membakar sampah plastik di halaman setiap sore',
      'menghemat listrik, bersepeda, dan menanam pohon',
      'menggunakan sepeda motor untuk jarak sangat dekat'
    ],
    correctIndex: 2,
    explanation:
      'Pelajar SD dapat mengurangi emisi karbon dengan menghemat listrik, berjalan kaki atau bersepeda ke sekolah untuk jarak dekat, serta ikut menanam pohon (reboisasi).'
  }
];
