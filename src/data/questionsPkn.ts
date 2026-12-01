import type { RawQuestion } from './questionsBank';

export const PKN_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // BAB 1: PANCASILA SEBAGAI NILAI KEHIDUPAN & BHINNEKA TUNGGAL IKA — SOAL 1–10
  // =========================================================================
  {
    id: 'pkn-1',
    number: 1,
    question:
      'Perhatikan tabel pasangan simbol perisai Garuda Pancasila beserta nilai maknanya di bawah ini!\nManakah pasangan sila, lambang pada perisai, dan makna sila Pancasila yang paling tepat?',
    table: {
      caption: 'Tabel Simbol dan Makna Sila Pancasila',
      headers: ['Nomor Sila', 'Lambang Perisai', 'Nilai Utama Sila'],
      rows: [
        ['Sila ke-1', 'Bintang Emas berlatar hitam', 'Ketuhanan, beribadah & toleransi agama'],
        ['Sila ke-2', 'Pohon Beringin rindang', 'Kemanusiaan yang adil dan beradab'],
        ['Sila ke-3', 'Rantai Emas bulat-persegi', 'Persatuan dan kesatuan bangsa Indonesia'],
        ['Sila ke-4', 'Padi dan Kapas', 'Kerakyatan dan musyawarah mufakat']
      ]
    },
    options: [
      'Sila ke-1 dengan lambang Bintang Emas tentang Ketuhanan',
      'Sila ke-2 dengan lambang Pohon Beringin tentang Kemanusiaan',
      'Sila ke-3 dengan lambang Rantai Emas tentang Persatuan',
      'Sila ke-4 dengan lambang Padi dan Kapas tentang Musyawarah'
    ],
    correctIndex: 0,
    explanation:
      'Sila ke-1 dilambangkan Bintang Emas berlatar hitam (Ketuhanan Yang Maha Esa). Simbol yang benar untuk Sila ke-2 adalah Rantai Emas, Sila ke-3 Pohon Beringin, Sila ke-4 Kepala Banteng, dan Sila ke-5 Padi dan Kapas.'
  },
  {
    id: 'pkn-2',
    number: 2,
    question:
      'Sila kedua Pancasila berbunyi "Kemanusiaan yang adil dan beradab" dan dilambangkan oleh Rantai Emas bermata persegi dan lingkaran. Contoh pengamalan nyata sila kedua oleh siswa kelas 4 adalah ....',
    options: [
      'berdoa sebelum pelajaran sesuai keyakinan masing-masing',
      'menjenguk teman sakit dan berbagi alat tulis dengan tulus',
      'mengikuti pemilihan ketua kelas secara musyawarah bersama',
      'menabung sebagian uang jajan untuk keperluan akhir semester'
    ],
    correctIndex: 1,
    explanation:
      'Sila ke-2 menekankan rasa kemanusiaan, kasih sayang, menolong teman yang kesusahan/sakit, dan menghormati sesama manusia tanpa membeda-bedakan. Berdoa = sila ke-1; musyawarah = sila ke-4; hemat/menabung = sila ke-5.'
  },
  {
    id: 'pkn-3',
    number: 3,
    question:
      'Warga kelas 4A berdiskusi menentukan tujuan karya wisata akhir semester. Meskipun pendapat berbeda, semua siswa bermusyawarah dengan tertib hingga tercapai mufakat, lalu menghormati keputusan bersama. Sikap tersebut mengamalkan nilai Pancasila sila ke- ....',
    options: [
      'kesatu dengan lambang Bintang Emas di tengah perisai',
      'kedua dengan lambang Rantai Emas berlatar merah',
      'keempat dengan lambang Kepala Banteng berlatar merah',
      'kelima dengan lambang Padi dan Kapas berlatar putih'
    ],
    correctIndex: 2,
    explanation:
      'Bermusyawarah untuk mencapai mufakat, menghargai perbedaan pendapat saat rapat, dan melaksanakan hasil keputusan bersama dengan tanggung jawab adalah pengamalan inti Sila ke-4 Pancasila (Kepala Banteng).'
  },
  {
    id: 'pkn-4',
    number: 4,
    question:
      'Indonesia memiliki ratusan suku bangsa yang tersebar dari Sabang hingga Merauke, salah satunya Suku Jawa yang banyak mendiami wilayah Sidoarjo dan Jawa Tengah. Selain Suku Jawa, pasangan nama suku dan provinsi asal yang tepat adalah ....',
    options: [
      'Suku Minangkabau berasal dari Kalimantan Barat, Suku Badui dari Riau',
      'Suku Asmat berasal dari Provinsi Bali, Suku Sasak dari Maluku',
      'Suku Dayak berasal dari Sulawesi Selatan, Suku Bugis dari Papua',
      'Suku Gayo berasal dari Provinsi Aceh, Suku Batak dari Sumatra Utara'
    ],
    correctIndex: 3,
    explanation:
      'Suku Gayo berasal dari Provinsi Aceh dan Suku Batak berasal dari Sumatra Utara. Sedangkan Asmat dari Papua, Sasak dari Nusa Tenggara Barat, Dayak dari Kalimantan, Bugis dari Sulawesi Selatan, Minangkabau dari Sumatra Barat, dan Badui dari Banten.'
  },
  {
    id: 'pkn-5',
    number: 5,
    question:
      'Di Indonesia terdapat suku bangsa yang terbentuk dari hasil percampuran budaya bangsa pendatang dengan penduduk Nusantara pada masa lampau, seperti Suku Betawi, Tionghoa-Peranakan, dan Arab-Indonesia. Kelompok tersebut disebut ....',
    options: [
      'suku pengembara di wilayah samudra bagian selatan',
      'suku peranakan yang ikut memperkaya budaya Indonesia',
      'penduduk musiman yang hanya tinggal selama satu bulan',
      'rombongan penjelajah kutub utara dari benua Eropa'
    ],
    correctIndex: 1,
    explanation:
      'Dalam buku Pendidikan Pancasila Kelas 4, suku peranakan lahir dari perbauran budaya pendatang dan penduduk lokal sepanjang sejarah, misalnya masyarakat Tionghoa Peranakan, Arab Peranakan, dan Betawi yang menjadi bagian utuh bangsa Indonesia.'
  },
  {
    id: 'pkn-6',
    number: 6,
    question:
      'Perhatikan tabel ragam rumah adat dan daerah asalnya berikut ini!\nBaris pasangan rumah adat beserta provinsi asalnya yang tepat ditunjukkan oleh nomor ....',
    table: {
      caption: 'Tabel Rumah Adat Nusantara Kelas 4',
      headers: ['Nomor', 'Nama Rumah Adat', 'Provinsi Asal'],
      rows: [
        ['1', 'Rumah Joglo', 'Jawa Timur dan Jawa Tengah'],
        ['2', 'Rumah Gadang', 'Kalimantan Selatan'],
        ['3', 'Rumah Tongkonan', 'Sumatra Barat'],
        ['4', 'Rumah Honai', 'Nusa Tenggara Timur']
      ]
    },
    options: [
      'nomor 3 karena Rumah Tongkonan berada di Sumatra Barat',
      'nomor 2 karena Rumah Gadang berdiri di Kalimantan Selatan',
      'nomor 1 karena Rumah Joglo berasal dari Jawa Timur dan Tengah',
      'nomor 4 karena Rumah Honai terletak di Nusa Tenggara Timur'
    ],
    correctIndex: 2,
    explanation:
      'Rumah Joglo berasal dari Jawa Timur, Jawa Tengah, dan DI Yogyakarta (benar pada baris 1). Rumah Gadang berasal dari Sumatra Barat, Tongkonan dari Sulawesi Selatan (Toraja), dan Honai dari Papua Pegunungan.'
  },
  {
    id: 'pkn-7',
    number: 7,
    question:
      'Indonesia kaya akan alat musik tradisional daerah. Alat musik khas dari Jawa Barat yang terbuat dari tabung bambu bernada dan dimainkan dengan cara digoyangkan sehingga diakui UNESCO sebagai warisan dunia adalah ....',
    options: [
      'Sasando dari Nusa Tenggara Timur yang dipetik senarnya',
      'Gamelan Gong dari Jawa yang dipukul pemukul kain',
      'Tifa dari Papua dan Maluku yang ditabuh memanjang',
      'Angklung dari Jawa Barat yang digoyangkan serentak'
    ],
    correctIndex: 3,
    explanation:
      'Angklung adalah alat musik tradisional dari Jawa Barat (Tanah Sunda) berbahan bambu yang menghasilkan bunyi harmonis saat digoyangkan dan telah ditetapkan sebagai Warisan Budaya Takbenda UNESCO.'
  },
  {
    id: 'pkn-8',
    number: 8,
    question:
      'Pada pita yang dicengkeram kaki Burung Garuda Pancasila tertulis semboyan negara kita, yakni "Bhinneka Tunggal Ika". Semboyan tersebut berasal dari kitab Sutasoma karya Mpu Tantular pada masa Majapahit dan memiliki arti ....',
    options: [
      'berbeda-beda tetapi tetap satu jua dalam kesatuan bangsa',
      'bersatu hanya jika berasal dari satu suku yang sama',
      'setiap daerah bebas memisahkan diri sesuai kemauannya',
      'keberagaman bahasa harus diganti satu bahasa daerah saja'
    ],
    correctIndex: 0,
    explanation:
      'Bhinneka Tunggal Ika berarti "Berbeda-beda tetapi tetap satu jua" (dikutip dari Kitab Sutasoma karya Mpu Tantular). Artinya meski suku, agama, bahasa daerah, dan adat istiadat berbeda, kita tetap bersatu sebagai bangsa Indonesia.'
  },
  {
    id: 'pkn-9',
    number: 9,
    question:
      'Kelas 4 kedatangan murid pindahan dari Sumatra yang masih kental berlogat daerahnya ketika membaca teks di depan kelas. Sikap yang paling mencerminkan persatuan sesuai Sila ke-3 dan Bhinneka Tunggal Ika adalah ....',
    options: [
      'menertawakan logatnya bersama teman sebangku diam-diam',
      'menjauhinya karena logat bicaranya dianggap asing bagi warga kelas',
      'menghargai keberaniannya dan mengajak berteman akrab saat istirahat',
      'melarangnya berbicara sebelum logatnya persis logat Jawa Timur'
    ],
    correctIndex: 2,
    explanation:
      'Menghargai keunikan logat teman, menyimak dengan sopan, dan bersahabat akrab tanpa mengolok-olok mewujudkan Sila ke-3 Pancasila (Persatuan Indonesia) dan semangat Bhinneka Tunggal Ika.'
  },
  {
    id: 'pkn-10',
    number: 10,
    question:
      'Hari Jumat pagi warga sekolah bergotong royong membersihkan taman dan ruang kelas dengan membagi tugas sesuai kemampuan tanpa memandang latar belakang siswa. Manfaat utama gotong royong di sekolah adalah ....',
    options: [
      'lingkungan menjadi bersih tanpa perlu kerja sama antar kelas',
      'siswa mendapat alasan untuk tidak mengikuti pelajaran di kelas',
      'tugas kebersihan bisa diserahkan sepenuhnya kepada satu kelompok',
      'pekerjaan berat terasa ringan dan persaudaraan makin erat'
    ],
    correctIndex: 3,
    explanation:
      'Gotong royong merupakan budaya luhur bangsa Indonesia yang membuat pekerjaan berat selesai lebih cepat, terasa ringan, sekaligus menumbuhkan rasa kebersamaan dan persatuan.'
  },

  // =========================================================================
  // BAB 2: LINGKUNGAN SEKITAR, DESA/KELURAHAN, & KENAMPAKAN — SOAL 11–18
  // =========================================================================
  {
    id: 'pkn-11',
    number: 11,
    question:
      'Di Kabupaten Sidoarjo, terdapat wilayah pemerintahan tingkat terendah bernama desa (seperti Desa Sukodono atau Desa Sedati) dan kelurahan (seperti Kelurahan Sidokumpul). Perbedaan pemimpin keduanya adalah ....',
    options: [
      'desa dipimpin kepala desa pilihan warga, kelurahan dipimpin lurah ASN',
      'desa dipimpin langsung oleh camat, kelurahan dipimpin kepala dusun',
      'desa tidak memiliki kantor pelayanan, kelurahan tidak memiliki warga',
      'kepala desa ditunjuk gubernur, lurah dipilih langsung oleh siswa'
    ],
    correctIndex: 0,
    explanation:
      'Kepala Desa (Kades) dipilih langsung oleh warga desa melalui Pemilihan Kepala Desa (Pilkades), sedangkan Lurah adalah Pegawai Negeri Sipil (ASN) yang diangkat oleh Bupati/Wali Kota atas usul Camat.'
  },
  {
    id: 'pkn-12',
    number: 12,
    question:
      'Seorang Lurah di wilayah perkotaan berbeda tata cara pengangkatannya dibandingkan Kepala Desa. Siapakah pejabat pemerintah daerah yang berwenang mengangkat Lurah sebagai pimpinan kelurahan?',
    options: [
      'ketua RT berdasarkan hasil pemungutan suara di balai warga',
      'Bupati atau Wali Kota atas usulan resmi dari Camat setempat',
      'kepala sekolah dasar negeri yang berada di wilayah kecamatan',
      'ketua karang taruna bersama pengurus koperasi kelurahan'
    ],
    correctIndex: 1,
    explanation:
      'Sesuai sistem pemerintahan daerah di Indonesia, Lurah berstatus Aparatur Sipil Negara (ASN) yang diangkat dan diberhentikan oleh Bupati atau Wali Kota atas usulan Camat setempat.'
  },
  {
    id: 'pkn-13',
    number: 13,
    question:
      'Perhatikan tabel perangkat pemerintahan desa berikut ini!\nBerdasarkan tabel, tugas dan fungsi Sekretaris Desa (Sekdes) ditunjukkan oleh baris ....',
    table: {
      caption: 'Tabel Tugas Perangkat Pemerintahan Desa',
      headers: ['Nomor', 'Jabatan Perangkat', 'Tugas Utama Pemerintahan'],
      rows: [
        ['1', 'Sekretaris Desa', 'Membantu kepala desa di bidang administrasi surat dan arsip'],
        ['2', 'Kepala Dusun', 'Mengadili pelanggaran lalu lintas di jalan raya nasional'],
        ['3', 'Ketua BPD', 'Menjaga pos keamanan gerbang masuk wilayah provinsi'],
        ['4', 'Kepala Urusan Keuangan', 'Memimpin upacara tingkat kabupaten setiap hari Senin']
      ]
    },
    options: [
      'nomor 4 karena urusan keuangan selalu memimpin upacara kabupaten',
      'nomor 2 karena kepala dusun bertugas mengatur lalu lintas tol',
      'nomor 3 karena BPD hanya menjaga pos gerbang provinsi',
      'nomor 1 karena mengurus administrasi surat-menyurat serta arsip desa'
    ],
    correctIndex: 3,
    explanation:
      'Sekretaris Desa (Sekdes) bertugas membantu kepala desa melaksanakan administrasi pemerintahan desa, pengelolaan arsip, tata usaha, dan penyusunan dokumen desa. Kepala Dusun membantu kepala desa di wilayah bagian desa (dusun).'
  },
  {
    id: 'pkn-14',
    number: 14,
    question:
      'Dalam struktur pemerintahan desa terdapat lembaga perwakilan masyarakat desa bernama BPD (Badan Permusyawaratan Desa) serta Kepala Dusun (Kasun). Fungsi utama BPD bersama Kepala Desa adalah ....',
    options: [
      'menampung aspirasi warga serta membahas peraturan desa bersama',
      'membangun gedung sekolah tinggi swasta di setiap kecamatan',
      'menggantikan tugas tentara menjaga perbatasan laut antarnegara',
      'menentukan harga jual gabah di seluruh pasar induk ibu kota'
    ],
    correctIndex: 0,
    explanation:
      'BPD merupakan lembaga perwujudan demokrasi desa yang menampung dan menyalurkan aspirasi warga, membahas serta menyepakati Rancangan Peraturan Desa bersama Kepala Desa, dan mengawasi kinerja Kepala Desa.'
  },
  {
    id: 'pkn-15',
    number: 15,
    question:
      'Pak Budi sebagai kepala desa baru mendapat usulan pembangunan posyandu dan taman baca anak. Sikap pemimpin desa yang adil dan demokratis dalam menanggapi usulan warga adalah ....',
    options: [
      'menolak semua usulan karena tidak berasal dari kerabat dekatnya',
      'mengadakan musyawarah warga menimbang manfaat dan anggaran desa',
      'menggunakan seluruh dana desa untuk menghias gerbang rumahnya sendiri',
      'memutuskan proyek secara diam-diam tanpa melibatkan perangkat desa'
    ],
    correctIndex: 1,
    explanation:
      'Pemimpin yang demokratis dan amanah selalu mengajak perangkat desa serta perwakilan masyarakat bermusyawarah secara terbuka agar pembangunan tepat sasaran dan adil bagi seluruh warga.'
  },
  {
    id: 'pkn-16',
    number: 16,
    question:
      'Lingkungan di desa maupun kelurahan terdiri atas kenampakan alam dan kenampakan buatan. Pengertian kenampakan alam adalah segala bentang muka bumi yang ....',
    options: [
      'dibangun manusia memakai mesin berat untuk fasilitas umum',
      'dirancang arsitek kota sebagai tempat rekreasi keluarga',
      'terbentuk secara alami oleh kekuasaan Tuhan tanpa buatan manusia',
      'berupa jalan layang beton penghubung dua wilayah kabupaten'
    ],
    correctIndex: 2,
    explanation:
      'Kenampakan alam terbentuk secara alami (ciptaan Tuhan), seperti sungai, pantai, laut, gunung, dan lembah. Sedangkan kenampakan buatan sengaja dibuat manusia untuk memenuhi kebutuhan hidupnya.'
  },
  {
    id: 'pkn-17',
    number: 17,
    question:
      'Di sekitar wilayah Sidoarjo dan daerah perkotaan lainnya, warga sering menjumpai bendungan/dam air, jembatan tol, pelabuhan, sawah terasering, dan taman kota. Seluruh bentukan tersebut dikelompokkan sebagai ....',
    options: [
      'kenampakan buatan hasil karya manusia guna menunjang kehidupan',
      'kenampakan alam asli yang tidak pernah disentuh tangan manusia',
      'bencana geologi akibat letusan gunung berapi di masa lalu',
      'wilayah hutan lindung yang dilarang dimasuki siapa pun'
    ],
    correctIndex: 0,
    explanation:
      'Bendungan, jembatan, jalan raya, tambak ikan, pelabuhan, bandara, dan taman kota termasuk kenampakan buatan karena dibuat oleh manusia untuk memudahkan transportasi, pengairan, dan ekonomi.'
  },
  {
    id: 'pkn-18',
    number: 18,
    question:
      'Wilayah Sidoarjo berada di delta sungai besar seperti Kali Porong dan Kali Surabaya yang dekat ke pesisir pantai. Kerja sama nyata warga sekolah maupun desa untuk menjaga kelestarian sungai dan tambak adalah ....',
    options: [
      'membuang sampah plastik rumah tangga ke aliran sungai saat hujan',
      'menebang seluruh pohon peneduh di sepanjang bantaran kali',
      'tidak membuang limbah ke sungai dan menanam bakau di pesisir',
      'menutup saluran drainase dengan beton agar air tidak mengalir'
    ],
    correctIndex: 2,
    explanation:
      'Menjaga kebersihan aliran sungai dari sampah/limbah serta menanam mangrove (bakau) di kawasan pesisir Sidoarjo mencegah banjir, abrasi, dan pencemaran tambak ikan maupun bandeng.'
  },

  // =========================================================================
  // BAB 3: ATURAN, NORMA, HAK & KEWAJIBAN — SOAL 19–30
  // =========================================================================
  {
    id: 'pkn-19',
    number: 19,
    question:
      'Di lingkungan rumah dan masyarakat terdapat aturan tertulis maupun tidak tertulis. Manakah di bawah ini yang merupakan contoh aturan tidak tertulis yang wajib dibiasakan di rumah?',
    options: [
      'mematuhi rambu lampu pengatur lalu lintas di perempatan jalan',
      'mengetuk pintu, mengucap salam, dan pamit kepada orang tua',
      'membayar pajak bumi bangunan tepat sebelum tanggal jatuh tempo',
      'membawa surat izin mengemudi saat berkendara di jalan raya'
    ],
    correctIndex: 1,
    explanation:
      'Aturan tidak tertulis bersumber dari kebiasaan baik serta kesopanan yang hidup dalam keluarga/masyarakat, seperti mengetuk pintu, mengucap salam, mencium tangan orang tua, dan merapikan sandal di rak.'
  },
  {
    id: 'pkn-20',
    number: 20,
    question:
      'Dalam kehidupan masyarakat, dikenal empat macam norma: agama, kesusilaan, kesopanan, dan hukum. Norma yang bersumber langsung dari wahyu Tuhan Yang Maha Esa dalam kitab suci adalah ....',
    options: [
      'norma kesopanan dari kebiasaan pergaulan warga setempat',
      'norma kesusilaan yang berasal dari suara hati nurani',
      'norma hukum yang ditetapkan lembaga negara secara tertulis',
      'norma agama dengan sanksi dosa di akhirat nanti'
    ],
    correctIndex: 3,
    explanation:
      'Norma agama berisi perintah dan larangan Tuhan Yang Maha Esa yang termuat dalam kitab suci masing-masing agama; pelanggarannya mendapat sanksi berupa dosa.'
  },
  {
    id: 'pkn-21',
    number: 21,
    question:
      'Perhatikan tabel empat macam norma beserta sanksinya berikut ini!\nBerdasarkan tabel tersebut, pasangan norma dan sumber/sanksinya yang tepat ditunjukkan oleh baris ....',
    table: {
      caption: 'Tabel Empat Norma Dalam Masyarakat',
      headers: ['Nomor', 'Nama Norma', 'Sumber & Sanksi Jika Dilanggar'],
      rows: [
        ['1', 'Norma Kesusilaan', 'Hati nurani; sanksi rasa menyesal dan malu di hati'],
        ['2', 'Norma Kesopanan', 'Undang-undang negara; sanksi denda uang atau penjara'],
        ['3', 'Norma Hukum', 'Bisikan hati nurani; sanksi hanya teguran tetangga'],
        ['4', 'Norma Agama', 'Tata krama pesta; sanksi dicemooh teman bermain']
      ]
    },
    options: [
      'nomor 2 karena norma kesopanan dimuat dalam undang-undang negara',
      'nomor 1 karena norma kesusilaan berasal dari hati nurani manusia',
      'nomor 3 karena norma hukum hanya berasal dari bisikan hati nurani',
      'nomor 4 karena norma agama bersumber dari tata krama pesta'
    ],
    correctIndex: 1,
    explanation:
      'Norma kesusilaan bersumber dari hati nurani manusia (seperti jujur, tidak mencuri), pelanggarannya menimbulkan rasa bersalah/menyesal (baris 1 benar). Norma kesopanan sanksinya celaan/dikucilkan masyarakat; norma hukum sanksinya tegas (denda/penjara).'
  },
  {
    id: 'pkn-22',
    number: 22,
    question:
      'Ketika melintas di depan Bapak dan Ibu Guru yang sedang duduk di teras sekolah, Gilang berjalan sedikit membungkuk sambil mengucapkan "Permisi, Pak/Bu" dengan ramah. Sikap Gilang sesuai dengan penerapan ....',
    options: [
      'ketentuan pertandingan olahraga tingkat nasional',
      'norma hukum lalu lintas jalan raya di wilayah provinsi',
      'peraturan tertulis undang-undang pajak daerah',
      'norma kesopanan dalam tata pergaulan lingkungan sekolah'
    ],
    correctIndex: 3,
    explanation:
      'Bertutur kata halus, menyapa guru, membungkuk sopan saat melewati orang yang lebih tua, dan tidak menyela pembicaraan merupakan perwujudan norma kesopanan (adat pergaulan).'
  },
  {
    id: 'pkn-23',
    number: 23,
    question:
      'Di antara keempat norma yang berlaku di Indonesia, norma yang bersifat paling tegas, memaksa, tertulis resmi oleh lembaga negara, serta memiliki sanksi nyata berupa denda atau hukuman kurungan penjara adalah ....',
    options: [
      'norma hukum seperti aturan memakai helm saat naik motor',
      'norma kesusilaan yang dirasakan oleh batin pelakunya',
      'norma kesopanan yang bergantung pada kebiasaan desa',
      'norma olahraga dalam permainan kasti antar-kelas'
    ],
    correctIndex: 0,
    explanation:
      'Norma hukum dibuat resmi oleh pemerintah/negara (misalnya UU Lalu Lintas memakai helm SNI, larangan menerobos lampu merah) dan ditegakkan aparat berwenang dengan sanksi tegas serta memaksa.'
  },
  {
    id: 'pkn-24',
    number: 24,
    question:
      'Pada awal semester ganjil, wali kelas 4 mengajak seluruh siswa bermusyawarah menyusun kesepakatan kelas (tata tertib kelas). Mengapa aturan kelas sebaiknya disepakati bersama seluruh murid?',
    options: [
      'supaya daftar aturan dapat ditempel tinggi tanpa perlu dibaca',
      'agar ketua kelas dapat menghukum teman seenaknya tanpa alasan',
      'supaya siswa merasa memiliki sehingga menaati aturan dengan sadar',
      'agar guru tidak perlu lagi membimbing siswa saat jam belajar'
    ],
    correctIndex: 2,
    explanation:
      'Aturan kelas yang disusun lewat musyawarah bersama menumbuhkan rasa tanggung jawab bersama sehingga setiap siswa menaatinya dengan kesadaran sendiri, bukan karena terpaksa.'
  },
  {
    id: 'pkn-25',
    number: 25,
    question:
      'Setiap warga negara termasuk anak sekolah memiliki hak dan kewajiban yang berjalan seimbang. Hubungan yang benar antara pelaksanaan hak dan kewajiban dalam kehidupan sehari-hari adalah ....',
    options: [
      'mendahulukan menuntut hak sebelum melaksanakan kewajiban',
      'hanya menuntut hak penuh tanpa mau mengerjakan kewajiban sedikit pun',
      'melaksanakan kewajiban dengan tanggung jawab lalu menerima hak',
      'menghindari hak sekaligus menolak semua kewajiban di rumah'
    ],
    correctIndex: 2,
    explanation:
      'Prinsip keseimbangan hak dan kewajiban: kita harus menjalankan kewajiban (tugas yang harus dilakukan) terlebih dahulu dengan penuh tanggung jawab sebelum menuntut hak (sesuatu yang layak diterima).'
  },
  {
    id: 'pkn-26',
    number: 26,
    question:
      'Sebagai seorang anak di lingkungan keluarga, manakah yang termasuk hak yang layak diperoleh anak dari kedua orang tuanya?',
    options: [
      'mendapat kasih sayang, perlindungan, pendidikan, serta makanan bergizi',
      'menghormati nasihat orang tua dan merapikan kamar tidur sendiri',
      'membantu pekerjaan rumah tangga sesuai kemampuan dan usia',
      'mematikan televisi dan lampu belajar setelah selesai digunakan'
    ],
    correctIndex: 0,
    explanation:
      'Hak anak di rumah meliputi mendapatkan kasih sayang, rasa aman, makanan bergizi, tempat tinggal layak, waktu bermain, dan pendidikan. Menghormati orang tua serta merapikan kamar adalah kewajiban anak.'
  },
  {
    id: 'pkn-27',
    number: 27,
    question:
      'Perhatikan tabel hak dan kewajiban siswa di sekolah dasar berikut ini!\nBerdasarkan tabel tersebut, pasangan kelompok kewajiban murid di sekolah ditunjukkan oleh nomor ....',
    table: {
      caption: 'Tabel Daftar Hak dan Kewajiban di Sekolah',
      headers: ['Nomor', 'Contoh Tindakan Siswa'],
      rows: [
        ['1', 'Memperoleh nilai ulangan secara adil dari guru'],
        ['2', 'Memakai seragam rapi dan datang tepat waktu sebelum bel'],
        ['3', 'Menggunakan buku bacaan di perpustakaan sekolah'],
        ['4', 'Menjaga ketenangan kelas saat guru menjelaskan pelajaran']
      ]
    },
    options: [
      'nomor 1 dan 2 tentang nilai dan seragam',
      'nomor 3 dan 4 tentang pemakaian fasilitas buku bacaan',
      'nomor 1 dan 3 tentang nilai serta buku perpustakaan',
      'nomor 2 dan 4 tentang tata tertib serta ketenangan kelas'
    ],
    correctIndex: 3,
    explanation:
      'Memakai seragam rapi/datang tepat waktu (nomor 2) dan menjaga ketenangan belajar (nomor 4) adalah kewajiban murid. Memperoleh nilai adil (1) dan memakai fasilitas perpustakaan (3) termasuk hak siswa.'
  },
  {
    id: 'pkn-28',
    number: 28,
    question:
      'Semua anggota regu piket hari Rabu menjalankan tugas menyapu, membersihkan papan tulis, dan menata meja sebelum pukul 07.00 WIB. Akibat positif langsung bagi siswa sebagai pemenuhan hak di kelas adalah ....',
    options: [
      'siswa dibebaskan dari ulangan harian selama satu minggu penuh',
      'seluruh siswa berhak belajar dengan nyaman di kelas yang bersih dan sehat',
      'hanya anggota regu piket saja yang boleh masuk ruang kelas',
      'kelas menjadi sepi karena jam pelajaran langsung dipulangkan'
    ],
    correctIndex: 1,
    explanation:
      'Ketika kewajiban piket dilaksanakan dengan disiplin, seluruh warga kelas memperoleh haknya yaitu belajar dalam ruangan yang bersih, segar, rapi, dan nyaman.'
  },
  {
    id: 'pkn-29',
    number: 29,
    question:
      'Di lingkungan masyarakat maupun fasilitas umum seperti taman kota dan jalan kampung, setiap warga memiliki kewajiban bersama. Contoh kewajiban anak maupun warga di lingkungan masyarakat adalah ....',
    options: [
      'menikmati udara sejuk dan bermain ayunan di taman kota',
      'mendapat layanan kesehatan di puskesmas terdekat',
      'menggunakan jalan raya yang rata untuk bersepeda sore',
      'tidak mencoret tembok dan tidak membuang sampah di selokan'
    ],
    correctIndex: 3,
    explanation:
      'Menjaga kebersihan fasilitas umum, merawat tanaman taman kota, serta tidak membuang sampah di selokan adalah kewajiban warga masyarakat; sedangkan menikmati fasilitas taman, jalan, dan puskesmas adalah hak warga.'
  },
  {
    id: 'pkn-30',
    number: 30,
    question:
      'Secara keseluruhan, mengapa semua siswa dan warga masyarakat perlu mematuhi aturan dan norma yang berlaku di rumah, sekolah, maupun lingkungan sekitar?',
    options: [
      'supaya warga tidak perlu saling mengenal satu dengan yang lain',
      'agar kehidupan bersama menjadi tertib, aman, damai, dan rukun',
      'agar setiap orang bebas berbuat sesuka hati tanpa batas waktu',
      'supaya petugas keamanan kampung tidak perlu berpatroli lagi'
    ],
    correctIndex: 1,
    explanation:
      'Tujuan utama aturan dan norma adalah menciptakan ketertiban, keamanan, rasa keadilan, serta keharmonisan hidup bermasyarakat di mana pun kita berada.'
  }
];
