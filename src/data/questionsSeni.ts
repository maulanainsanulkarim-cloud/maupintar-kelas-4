import type { RawQuestion } from './questionsBank';

export const SENI_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // BAB 1: MENGGAMBAR SKETSA, PERSPEKTIF RUMAH, DEKORATIF & K3 — SOAL 1–10
  // =========================================================================
  {
    id: 'seni-1',
    number: 1,
    question:
      'Dalam seni rupa, sebelum mewarnai gambar rumah atau pakaian, perupa biasanya membuat rancangan garis tipis terlebih dahulu yang disebut sketsa (dari kata Yunani "schedios"). Alat utama yang paling tepat untuk membuat sketsa di kertas gambar adalah ....',
    options: [
      'pensil grafit 2B dan penghapus karet yang lentur',
      'kuas lebar dan cat akrilik kental berwarna gelap',
      'pisau cutter tajam dan lem tembak bertenaga listrik',
      'butsir kayu bergerigi dan papan landasan tanah liat'
    ],
    correctIndex: 0,
    explanation:
      'Sketsa adalah gambar rancangan awal/kasar sebelum karya diselesaikan. Pensil 2B (atau HB) bersama penghapus karet lentur paling tepat digunakan karena garis tipisnya mudah diperbaiki sebelum ditebalkan atau diwarnai.'
  },
  {
    id: 'seni-2',
    number: 2,
    question:
      'Dalam buku Seni Rupa Kelas 4 Kemendikbudristek, siswa diajak berkarya secara mandiri mulai dari pengamatan objek di sekitar, membuat sketsa, hingga pewarnaan. Mengapa siswa tidak dianjurkan menjiplak langsung karya gambar orang lain?',
    options: [
      'agar kertas gambar menjadi jauh lebih hemat dan tidak sobek',
      'menghambat keberanian berekspresi, kreativitas, dan kejujuran berkarya',
      'karena menjiplak membuat pensil cepat tumpul dalam sekejap',
      'supaya waktu mengerjakan tugas di kelas selesai paling akhir'
    ],
    correctIndex: 1,
    explanation:
      'Mengamati langsung lingkungan sekitar (seperti rumah tetangga) dan menggambar tanpa menjiplak melatih kepekaan mata, rasa percaya diri, orisinalitas ide, serta kejujuran artistik anak.'
  },
  {
    id: 'seni-3',
    number: 3,
    question:
      'Pada Unit 1 "Menggambar Rumah Tetangga", Dodi berdiri di depan halaman melihat deretan rumah tetangga dari dekat hingga jauh ke ujung jalan. Menurut kaidah perspektif sederhana agar gambar terlihat nyata berjarak, benda yang letaknya lebih jauh harus digambar ....',
    options: [
      'ukurannya persis sama rata mulai dari pagar depan sampai ujung jalan',
      'jauh lebih besar dan warnanya jauh lebih mencolok daripada depan',
      'tampak lebih kecil dan garisnya semakin menyatu ke arah cakrawala',
      'terbalik posisinya agar atap genting menghadap ke tanah halaman'
    ],
    correctIndex: 2,
    explanation:
      'Prinsip perspektif sederhana dalam menggambar pemandangan/rumah tetangga: objek yang dekat dengan mata tampak lebih besar dan detail, sedangkan objek yang makin jauh tampak semakin kecil menuju titik hilang di garis cakrawala.'
  },
  {
    id: 'seni-4',
    number: 4,
    question:
      'Perhatikan tabel pengelompokan jenis desain busana berikut ini!\nBerdasarkan tabel, pasangan kategori busana dan contoh fungsinya yang benar ditunjukkan oleh baris ....',
    table: {
      caption: 'Tabel Tiga Kategori Busana dalam Sketsa Desain',
      headers: ['Nomor', 'Kategori Busana', 'Contoh Ciri & Kegunaan'],
      rows: [
        ['1', 'Busana Formal', 'Gaun atau jas rapi untuk acara resmi kenegaraan'],
        ['2', 'Busana Kasual', 'Pakaian zirah besi berat seperti tokoh komik fantasi'],
        ['3', 'Busana Cosplay', 'Kaus polos dan celana santai untuk bermain di rumah'],
        ['4', 'Busana Formal', 'Pakaian tidur tipis berbahan kaus untuk beristirahat']
      ]
    },
    options: [
      'nomor 4 karena busana formal dipakai untuk tidur malam',
      'nomor 2 karena busana kasual berupa baju zirah tokoh komik',
      'nomor 3 karena busana cosplay berupa kaus polos santai',
      'nomor 1 karena busana formal dikenakan pada acara resmi'
    ],
    correctIndex: 3,
    explanation:
      'Busana formal dipakai untuk acara resmi (jas, kebaya, gaun resmi, seragam upacara). Nomor 2 dan 3 tertukar antara busana kasual (santai sehari-hari) dan busana cosplay (kostum tokoh film/komik/fantasi).'
  },
  {
    id: 'seni-5',
    number: 5,
    question:
      'Dalam menggambar sketsa kostum karakter pahlawan super (cosplay) untuk karnaval sekolah, ciri khas rancangan kostum yang paling membedakannya dengan busana kasual sehari-hari adalah ....',
    options: [
      'model sangat sederhana polos tanpa hiasan aksesoris apa pun',
      'memiliki elemen fantasi seperti sayap, jubah, topeng, atau lambang khas',
      'selalu berwarna putih bersih seperti seragam wajib hari Senin',
      'hanya boleh digambar memakai penggaris besi tanpa garis lengkung'
    ],
    correctIndex: 1,
    explanation:
      'Busana kasual bersifat ringan, praktis, dan nyaman untuk aktivitas harian; sedangkan busana cosplay menonjolkan ciri kostum karakter fiksi dengan hiasan khusus seperti jubah, mahkota, sayap, atau atribut khas tokoh.'
  },
  {
    id: 'seni-6',
    number: 6,
    question:
      'Nadia menggambar tampak depan rumah adat tradisional dengan pintu utama persis di tengah, lalu satu jendela ukir di sisi kiri dan satu jendela ukir berukuran sama di sisi kanan. Prinsip komposisi yang diterapkan Nadia adalah ....',
    options: [
      'irama berulang tak beraturan tanpa garis sumbu tengah bangunan',
      'keseimbangan acak karena ukuran jendela berbeda sangat jauh',
      'keseimbangan simetris karena sisi kiri dan kanan sama seimbang',
      'perspektif mata burung yang dilihat dari atas awan tinggi'
    ],
    correctIndex: 2,
    explanation:
      'Keseimbangan simetris tercapai apabila unsur-unsur di sebelah kiri dan kanan garis sumbu tengah memiliki bentuk, ukuran, serta penempatan yang sama persis sehingga terasa kokoh dan harmonis.'
  },
  {
    id: 'seni-7',
    number: 7,
    question:
      'Pada Unit 4 "Membuat dan Mengenal Benda Hias (Bendera Hias)", siswa menggunting kertas warna berbentuk segitiga lalu merangkainya berselang-seling merah, kuning, biru secara teratur di sepanjang tali. Prinsip seni rupa yang tampak kuat pada rangkaian tersebut adalah ....',
    options: [
      'prinsip proporsi tinggi badan manusia dewasa di kanvas',
      'prinsip gelap-terang dengan arsiran pensil arang hitam',
      'prinsip tekstur kasar akibat torehan semen pada dinding',
      'prinsip ritme (irama) melalui pengulangan bentuk dan warna'
    ],
    correctIndex: 3,
    explanation:
      'Bendera hias (penjor/bunting) menonjolkan prinsip ritme atau irama (pengulangan unsur bentuk, ukuran, dan susunan warna kontras secara teratur) sehingga menghadirkan kesan meriah dan ceria.'
  },
  {
    id: 'seni-8',
    number: 8,
    question:
      'Pada Unit 5 "Seni Dekoratif", siswa diminta menggambar ragam hias untuk motif taplak meja maupun teralis jendela. Ciri utama seni rupa dekoratif yang tepat adalah ....',
    options: [
      'berfungsi menghias permukaan benda memakai motif geometris, flora, atau fauna yang digayakan',
      'selalu berupa foto realistis wajah manusia tanpa hiasan garis tepi sedikit pun',
      'hanya boleh memakai warna hitam putih menggunakan spidol papan tulis',
      'dibuat tanpa perencanaan pola sehingga bentuk kanan dan kiri saling bertumpuk kacau'
    ],
    correctIndex: 0,
    explanation:
      'Seni dekoratif bertujuan memperindah permukaan benda (taplak meja, batik, keramik, teralis besi, dinding) dengan menyederhanakan/menggayakan bentuk motif alam (flora, fauna) maupun pola geometris.'
  },
  {
    id: 'seni-9',
    number: 9,
    question:
      'Saat mewarnai gambar motif dekoratif, cat air berwarna biru milik Siti tertinggal sedikit, padahal ia membutuhkan warna hijau untuk gambar dedaunan. Warna primer lain yang harus dicampurkan Siti dengan cat biru agar menghasilkan warna hijau sekunder adalah ....',
    options: [
      'warna hitam karena hitam membuat biru berubah jadi hijau cerah',
      'warna merah karena merah dicampur biru menghasilkan hijau',
      'warna kuning karena kuning dicampur biru menghasilkan hijau',
      'warna ungu karena ungu termasuk kelompok warna primer dasar'
    ],
    correctIndex: 2,
    explanation:
      'Tiga warna primer adalah Merah, Kuning, dan Biru. Campuran dua warna primer menghasilkan warna sekunder: Kuning + Biru = Hijau; Merah + Kuning = Jingga (Oranye); Merah + Biru = Ungu.'
  },
  {
    id: 'seni-10',
    number: 10,
    question:
      'Saat membuat maket rumah dari kardus tebal bekas, guru mengingatkan prinsip keselamatan kerja (K3) memakai pisau cutter. Langkah keselamatan paling aman bagi siswa kelas 4 ketika memotong kardus adalah ....',
    options: [
      'memotong di atas meja kaca tanpa alas dan mengarahkan pisau ke badan',
      'berjalan keliling kelas sambil memegang cutter terbuka tanpa penutup pengaman',
      'mengeluarkan seluruh bilah mata pisau sepanjang-panjangnya agar cepat putus',
      'menggunakan alas potong (cutting mat), penggaris besi, dan mendorong pisau menjauhi tubuh'
    ],
    correctIndex: 3,
    explanation:
      'Aturan K3 memakai pisau cutter: gunakan alas potong (cutting mat/karton tebal), tahan penggaris besi dengan jari aman di belakang tepi potong, keluarkan mata pisau secukupnya, arahkan potongan menjauhi tubuh, serta selalu tutup mata pisau setelah selesai.'
  },

  // =========================================================================
  // BAB 2: BAHAN, PEWARNA, DAUR ULANG 3R, UNSUR RUPA & FROTTAGE — SOAL 11–20
  // =========================================================================
  {
    id: 'seni-11',
    number: 11,
    question:
      'Kelompok kelas 4 membuat kerajinan patung hewan kecil berbahan tanah liat dan plastisin yang mudah dibentuk dengan tekanan jari. Untuk merapikan detail lekukan serta menghaluskan permukaan tanah liat tersebut, alat khusus yang digunakan bernama ....',
    options: [
      'butsir yang ujungnya pipih maupun berkawat lengkung',
      'gergaji besi bergerigi rapat pemotong pipa logam',
      'jangka logam berujung jarum untuk membuat lingkaran',
      'palet plastik datar tempat mencampur cat minyak'
    ],
    correctIndex: 0,
    explanation:
      'Tanah liat, plastisin, dan malam termasuk bahan lunak. Alat utama pembentuk dan perapi bahan lunak adalah butsir (terbuat dari kayu atau plastik bermata kawat lengkung).'
  },
  {
    id: 'seni-12',
    number: 12,
    question:
      'Dalam berkarya kerajinan 3 dimensi, kita mengenal bahan keras alam (batu, kayu jati, bambu) dan bahan keras buatan (kaleng, kaca, kardus tebal). Jika siswa memotong karton/kardus tebal untuk kerangka maket, alat potong yang lebih kuat daripada gunting kertas biasa adalah ....',
    options: [
      'kuas cat air berujung runcing dari bulu sintetis',
      'pisau cutter yang tajam dengan bantuan penggaris logam',
      'pensil warna kayu yang diraut hingga ujungnya runcing',
      'penghapus karet putih untuk membersihkan goresan pensil'
    ],
    correctIndex: 1,
    explanation:
      'Gunting kertas cocok untuk memotong kertas tipis atau kain, sedangkan karton/kardus tebal memerlukan pisau cutter dengan pendampingan penggaris besi dan alas potong.'
  },
  {
    id: 'seni-13',
    number: 13,
    question:
      'Perhatikan tabel perbandingan alat pewarna seni rupa berikut ini!\nBaris manakah yang tepat mengelompokkan jenis pewarna kering dan pewarna basah beserta contoh medianya?',
    table: {
      caption: 'Tabel Klasifikasi Teknik Pewarna Kering dan Basah',
      headers: ['Nomor', 'Kelompok Pewarna', 'Contoh Media & Ciri Pengenceran'],
      rows: [
        ['1', 'Pewarna Kering', 'Pensil warna, krayon, spidol — tidak butuh pengencer air'],
        ['2', 'Pewarna Basah', 'Pensil 2B dan kapur tulis tanpa air maupun minyak'],
        ['3', 'Pewarna Kering', 'Cat air dan cat akrilik yang wajib dilarutkan air'],
        ['4', 'Pewarna Basah', 'Krayon minyak yang digores langsung tanpa kuas sama sekali']
      ]
    },
    options: [
      'nomor 4 karena krayon minyak dioleskan memakai kuas air',
      'nomor 2 karena pensil 2B termasuk kelompok pewarna basah cair',
      'nomor 3 karena cat air termasuk kategori pewarna kering',
      'nomor 1 karena pewarna kering dipakai langsung tanpa pengencer cair'
    ],
    correctIndex: 3,
    explanation:
      'Pewarna kering (pensil warna, krayon, pastel, spidol) digunakan langsung tanpa bahan pengencer cair (baris 1 benar). Pewarna basah (cat air, cat poster, cat akrilik, tinta bak) berbentuk pasta/cair dan memerlukan air atau pelarut beserta kuas.'
  },
  {
    id: 'seni-14',
    number: 14,
    question:
      'Siska hendak mewarnai poster di atas kertas tebal serta botol plastik daur ulang. Apabila menginginkan warna yang pekat menutup rata permukaan (opaque) dan cepat kering, cat yang paling sesuai dibandingkan cat air transparan adalah ....',
    options: [
      'cat akrilik yang pekat, tahan air, dan cepat mengering',
      'cat air tipis yang selalu tembus pandang melihat kertas dasar',
      'pensil grafit lunak yang mudah pudar bila tersentuh jari',
      'kapur papan tulis berwarna yang cepat rontok terkena angin'
    ],
    correctIndex: 0,
    explanation:
      'Cat air bersifat transparan (tembus pandang) dan hanya melekat baik di kertas penyerap air; sedangkan cat akrilik bersifat opaque (pekat menutup), cepat kering, serta dapat menempel di plastik, kayu, maupun kanvas.'
  },
  {
    id: 'seni-15',
    number: 15,
    question:
      'Rendi menggambar pemandangan bawah laut memakai teknik mixed media (teknik resist): ia menggambar ikan dengan krayon minyak, lalu menyapukan cat air biru encer di seluruh permukaan kertas. Yang terjadi pada goresan krayon minyak adalah ....',
    options: [
      'krayon langsung larut hilang tercampur rata dengan cat air biru',
      'lapisan lilin krayon menolak cat air sehingga gambar ikan tetap cemerlang',
      'kertas gambar langsung sobek menjadi potongan kecil tak berbentuk',
      'kuas cat air menjadi kaku seperti kayu hanya dalam lima detik'
    ],
    correctIndex: 1,
    explanation:
      'Teknik resist memanfaatkan sifat lilin/minyak pada krayon yang menolak air (hidrofobik). Ketika disapu cat air encer, latar belakang kertas terwarnai biru sementara gambar krayon tetap muncul utuh.'
  },
  {
    id: 'seni-16',
    number: 16,
    question:
      'Pada Unit 2 "Daur Ulang: Kerajinan dari Plastik Bekas", siswa kelas 4 mengumpulkan botol air mineral dan sedotan bersih untuk disulap menjadi pot tanaman gantung serta bunga hias kelas. Kegiatan tersebut menerapkan prinsip pengelolaan sampah 3R bagian ....',
    options: [
      'membakar sampah plastik di tengah lapangan upacara saat istirahat',
      'membuang seluruh botol plastik bekas ke sungai dekat perumahan',
      'Recycle atau mendaur ulang limbah menjadi benda karya baru berguna',
      'membeli puluhan botol plastik baru setiap hari tanpa digunakan ulang'
    ],
    correctIndex: 2,
    explanation:
      'Dalam prinsip 3R (Reduce, Reuse, Recycle), mengolah sampah plastik bekas menjadi produk bernilai seni dan berguna (pot bunga, tempat pensil, mozaik tutup botol) merupakan penerapan Recycle (daur ulang).'
  },
  {
    id: 'seni-17',
    number: 17,
    question:
      'Mengubah limbah plastik kemasan menjadi karya kerajinan hias atau benda pakai di sekolah memberikan manfaat ganda bagi siswa dan lingkungan sekitar, yaitu ....',
    options: [
      'mengurangi pencemaran limbah sekaligus mengasah kreativitas ekonomi anak',
      'menambah tumpukan sampah plastik baru yang sulit terurai di tanah',
      'membuat saluran air sekolah tersumbat oleh sisa potongan plastik',
      'menggantikan fungsi seluruh pelajaran berhitung dan membaca di sekolah'
    ],
    correctIndex: 0,
    explanation:
      'Plastik membutuhkan waktu ratusan tahun untuk terurai di alam. Mendaur ulang plastik mengurangi sampah lingkungan sekaligus melatih kreativitas serta kepekaan siswa terhadap karya guna.'
  },
  {
    id: 'seni-18',
    number: 18,
    question:
      'Perhatikan tabel lima unsur dasar seni rupa berikut ini!\nBerdasarkan tabel tersebut, pasangan nama unsur seni rupa dan penjelasannya yang benar ditunjukkan oleh baris ....',
    table: {
      caption: 'Tabel Unsur-Unsur Dasar Seni Rupa',
      headers: ['Nomor', 'Unsur Seni Rupa', 'Pengertian Singkat Unsur'],
      rows: [
        ['1', 'Titik', 'Unsur terkecil seni rupa sebagai awal terbentuknya garis'],
        ['2', 'Garis', 'Susunan gelap terang akibat pencahayaan lampu studio'],
        ['3', 'Bidang', 'Nilai raba kasar atau halus pada permukaan kulit kayu'],
        ['4', 'Warna', 'Pertemuan pangkal dan ujung goresan datar dua dimensi']
      ]
    },
    options: [
      'nomor 3 karena bidang adalah nilai raba permukaan kulit kayu',
      'nomor 2 karena garis dihasilkan oleh pencahayaan lampu studio saja',
      'nomor 1 karena titik merupakan unsur paling dasar pembentuk garis',
      'nomor 4 karena warna adalah pertemuan pangkal dengan ujung garis'
    ],
    correctIndex: 2,
    explanation:
      'Titik adalah unsur terkecil seni rupa (baris 1 benar). Garis = deretan titik memanjang; Bidang = pertemuan ujung garis membentuk luas 2D (persegi, lingkaran); Tekstur = nilai raba permukaan (kasar/halus); Warna = kesan pantulan cahaya pada mata.'
  },
  {
    id: 'seni-19',
    number: 19,
    question:
      'Saat melihat gambar batu bata pada buku cerita bergambar, permukaannya tampak kasar berlubang-lubang secara visual, padahal ketika kertas bukunya diraba dengan jari tetap terasa halus licin. Sifat permukaan gambar tersebut disebut ....',
    options: [
      'tekstur nyata karena permukaannya menonjol tajam melukai telapak jari',
      'tekstur semu karena terlihat kasar tetapi terasa halus saat diraba',
      'bidang geometris simetris yang dibatasi empat ruas garis sama panjang',
      'warna tersier hasil pencampuran tiga warna sekunder yang berbeda'
    ],
    correctIndex: 1,
    explanation:
      'Tekstur terbagi dua: tekstur nyata (antara yang dilihat mata dan diraba tangan sama-sama kasar/halus, seperti kulit kayu atau pasir) dan tekstur semu (terlihat kasar di gambar/lukisan, namun tetap rata halus bila diraba).'
  },
  {
    id: 'seni-20',
    number: 20,
    question:
      'Pada Unit 3 "Bereksperimen dengan Tekstur", siswa meletakkan daun mangga berurat kasar atau uang koin di bawah selembar kertas HVS, lalu mengarsir permukaan kertas memakai sisi samping pensil/krayon hingga muncul jiplakan teksturnya. Teknik membuat tekstur ini disebut ....',
    options: [
      'teknik sulam benang wol pada kain strimin berlubang teratur',
      'teknik cor atau tuang memakai cetakan gips cair di bak plastik',
      'teknik butsir dengan menekan-nekan gumpalan tanah liat basah',
      'teknik frottage dengan menggosok kertas di atas benda bertekstur'
    ],
    correctIndex: 3,
    explanation:
      'Frottage (menggosok) adalah teknik memindahkan jejak tekstur nyata dari benda (daun, kulit kayu, koin logam, lantai relief) ke permukaan kertas dengan cara menggosokkan pensil atau krayon di atasnya.'
  },

  // =========================================================================
  // BAB 3: KARYA 2D VS 3D, KOLASE-MOZAIK, GRATTAGE, & APRESIASI — SOAL 21–30
  // =========================================================================
  {
    id: 'seni-21',
    number: 21,
    question:
      'Sebuah karya seni rupa dikatakan karya dua dimensi (2D) apabila karya tersebut ....',
    options: [
      'memiliki ukuran panjang, lebar, tinggi/volume, serta bisa diraba keliling',
      'hanya memiliki ukuran panjang dan lebar serta dinikmati dari arah depan',
      'harus digantung berayun di tengah ruangan gedung pameran besar',
      'selalu dibentuk menggunakan alat putar kaki berbahan tanah liat'
    ],
    correctIndex: 1,
    explanation:
      'Seni rupa dua dimensi (dwimatra) hanya mempunyai dua ukuran pokok yakni panjang dan lebar (tidak bervolume/tebal nyata), sehingga hanya dapat dinikmati keindahannya dari sisi depan.'
  },
  {
    id: 'seni-22',
    number: 22,
    question:
      'Sekelompok siswa mengamati ruang pameran kesenian daerah di Sidoarjo. Contoh kelompok karya yang seluruhnya tergolong seni rupa dua dimensi (2D) adalah ....',
    options: [
      'seni instalasi botol gantung, celengan tanah liat, dan wayang golek',
      'patung kayu, kendi gerabah, miniatur candi, dan vas bunga keramik',
      'diorama hutan lindung, topeng ukir tebal, dan anyaman bakul bambu',
      'lukisan pemandangan, batik tulis, poster lingkungan, dan kaligrafi'
    ],
    correctIndex: 3,
    explanation:
      'Lukisan, batik kain, poster, fotografi, dan kaligrafi berbidang datar (hanya memiliki panjang dan lebar) sehingga tergolong karya 2D; sedangkan patung, gerabah, diorama, wayang golek, bakul, dan instalasi tergolong karya 3D.'
  },
  {
    id: 'seni-23',
    number: 23,
    question:
      'Perhatikan tabel perbandingan ciri karya seni rupa 2 dimensi dan 3 dimensi berikut!\nManakah pasangan nama karya dan klasifikasi dimensinya yang paling tepat sesuai tabel?',
    table: {
      caption: 'Tabel Perbandingan Karya Seni Rupa 2D dan 3D',
      headers: ['Nomor', 'Contoh Karya Seni', 'Kategori & Ciri Ruang'],
      rows: [
        ['1', 'Diorama miniatur ekosistem laut dalam kotak', 'Karya 3D karena bervolume dan memiliki kedalaman ruang'],
        ['2', 'Poster ajakan hemat air bersih di papan mading', 'Karya 3D karena bisa dilihat berputar dari empat sisi'],
        ['3', 'Patung pahlawan tanah liat di atas meja pameran', 'Karya 2D karena permukaannya datar seperti kertas HVS'],
        ['4', 'Lukisan kanvas bunga matahari di dinding aula', 'Karya 3D karena memakai bingkai kayu persegi panjang']
      ]
    },
    options: [
      'nomor 1 karena diorama merupakan karya tiga dimensi bervolume',
      'nomor 2 karena poster bisa diputar dilihat dari segala arah',
      'nomor 3 karena patung bersifat datar tanpa volume sedikit pun',
      'nomor 4 karena bingkai kayu mengubah lukisan jadi karya 3D'
    ],
    correctIndex: 0,
    explanation:
      'Diorama adalah sajian miniatur tiga dimensi yang menampilkan pemandangan atau peristiwa nyata di dalam kotak bervolume (panjang, lebar, tinggi/kedalaman), sehingga termasuk karya 3D.'
  },
  {
    id: 'seni-24',
    number: 24,
    question:
      'Di halaman galeri seni dipasang rangkaian ratusan botol plastik daur ulang warna-warni yang dirakit menjulang memenuhi sudut ruangan hingga pengunjung bisa berjalan mengelilinginya. Karya seni rupa ruang tersebut dinamakan ....',
    options: [
      'karya seni grafis cukil kayu di atas lembaran kertas koran',
      'gambar sketsa pensil hitam putih pada buku gambar berukuran A4',
      'seni instalasi karena merangkai beragam benda mengisi satu ruang pamer',
      'teknik lukis aquarel sapuan tipis menggunakan kuas bulat'
    ],
    correctIndex: 2,
    explanation:
      'Seni instalasi adalah karya seni rupa 3 dimensi yang menyusun/merangkai berbagai benda atau material menjadi satu kesatuan utuh di dalam suatu ruang sehingga menyatu dengan lingkungan sekitar.'
  },
  {
    id: 'seni-25',
    number: 25,
    question:
      'Pada pelajaran prakarya menempel, kelas 4 membuat dua karya berbeda. Karya A menempelkan aneka bahan berbeda (daun kering, biji jagung, kancing baju, dan kain perca), sedangkan Karya B menempelkan kepingan sejenis (hanya potongan kecil keramik/kertas warna). Perbedaan tepat keduanya adalah ....',
    options: [
      'Karya A adalah patung pahat batu, Karya B adalah anyaman rotan',
      'Karya A adalah mozaik (aneka bahan), Karya B adalah kolase (keping sejenis)',
      'Karya A adalah kolase (aneka bahan), Karya B adalah mozaik (keping sejenis)',
      'Karya A adalah cetakan sablon tinta, Karya B adalah lukisan akrilik'
    ],
    correctIndex: 2,
    explanation:
      'Kolase memadukan berbagai jenis bahan berbeda dalam satu gambar (biji-bijian, daun, kain, kertas), sedangkan mozaik menyusun kepingan-kepingan kecil dari satu jenis material serupa (misalnya pecahan kaca, kepingan keramik, atau potongan kecil kertas warna).'
  },
  {
    id: 'seni-26',
    number: 26,
    question:
      'Tari mewarnai kertas penuh menggunakan krayon warna-warni cerah terlebih dahulu, lalu menimpanya seluruh permukaan dengan krayon hitam pekat, dan terakhir menggoresinya dengan tusuk gigi tumpul hingga warna cerah di bawahnya muncul menjadi gambar garis indah. Teknik ini dikenal sebagai ....',
    options: [
      'teknik grattage atau teknik kerik menggunakan dua lapis krayon',
      'teknik arsir silang memakai penggaris mika bening di atas kanvas',
      'teknik dusel menggosok serbuk pensil memakai ujung jari telunjuk',
      'teknik plakat menutup kertas menggunakan cat minyak super tebal'
    ],
    correctIndex: 0,
    explanation:
      'Grattage (kerik) adalah teknik berkarya dengan menumpuk lapisan warna cerah lalu ditutup krayon gelap/hitam, kemudian dikerik dengan benda tumpul (tusuk sate/stik es krim) agar warna dasar muncul sebagai garis bercahaya.'
  },
  {
    id: 'seni-27',
    number: 27,
    question:
      'Ketika menggambar pemandangan rumah dan pohon mangga di halaman, Arya menggambar pintu rumah sedikit lebih tinggi daripada seorang anak berdiri dan ukuran pohon lebih tinggi daripada atap rumah. Prinsip seni rupa yang diperhatikan Arya agar perbandingan ukuran benda tampak wajar adalah ....',
    options: [
      'prinsip penekanan aksen hanya pada sudut pojok kiri atas kertas',
      'prinsip kontras ekstrem antara warna putih dan hitam pekat',
      'prinsip tekstur kasar yang dibentuk dari tempelan pasir pantai',
      'prinsip proporsi yang membandingkan kewajaran ukuran antar bagian'
    ],
    correctIndex: 3,
    explanation:
      'Proporsi adalah perbandingan ukuran yang serasi dan masuk akal antara satu bagian dengan bagian lainnya pada sebuah objek atau antar objek dalam satu gambar (misalnya tinggi manusia lebih pendek dari pintu rumah).'
  },
  {
    id: 'seni-28',
    number: 28,
    question:
      'Dalam proyek kerajinan daur ulang sekolah dasar, tidak semua barang bekas aman dipakai langsung oleh siswa kelas 4. Contoh limbah rumah tangga yang sebaiknya DIHINDARI tanpa pengawasan ketat demi keamanan tangan adalah ....',
    options: [
      'botol plastik air mineral bersih, kardus bekas sereal, dan tutup galon',
      'pecahan kaca jendela tajam, kaleng berkarat, dan bekas wadah bahan kimia',
      'gulungan kertas tisu bekas, sedotan warna-warni, dan koran lama',
      'cangkang telur bersih kering, daun gugur, dan stik es krim kayu'
    ],
    correctIndex: 1,
    explanation:
      'Siswa SD harus mengutamakan keselamatan bahan: hindari pecahan kaca tajam, logam berkarat, atau bekas botol bahan kimia beracun. Pilih bahan aman seperti botol air mineral bersih, kardus, tutup botol, atau koran bekas.'
  },
  {
    id: 'seni-29',
    number: 29,
    question:
      'Saat membuat maket rumah adat tradisional dari kardus, urutan susunan struktur bangunan dari bagian paling atas hingga bagian paling bawah yang logis adalah ....',
    options: [
      'dinding diletakkan terbalik di atas atap supaya tampak lebih tinggi',
      'bagian pondasi lantai bawah, atap genting di tengah, lalu jendela di paling atas',
      'hanya bagian atap miring tanpa dinding maupun alas penyangga sama sekali',
      'bagian atap/bubungan rumah, badan dinding-pintu-jendela, lalu bagian alas kaki/pondasi'
    ],
    correctIndex: 3,
    explanation:
      'Struktur dasar rumah terdiri dari tiga bagian utama dari atas ke bawah: bagian atas (atap pelindung panas/hujan), bagian tengah (badan rumah meliputi dinding, tiang, pintu, jendela), dan bagian bawah (pondasi/alas atau tiang panggung).'
  },
  {
    id: 'seni-30',
    number: 30,
    question:
      'Pada akhir pelajaran Seni Rupa, kelas mengadakan pameran kecil (gelar karya) di meja kelas. Bagaimanakah sikap apresiasi yang santun dan membangun ketika mengamati gambar karya teman sekelas?',
    options: [
      'mengejek gambar teman yang warnanya belum rata agar merasa malu',
      'menghargai keunikan karyanya, memuji hal baik, dan memberi saran sopan',
      'mencoret sudut kertas karya teman memakai spidol permanen tanpa izin',
      'hanya melihat gambar diri sendiri tanpa mau memperhatikan karya teman'
    ],
    correctIndex: 1,
    explanation:
      'Apresiasi seni berarti menghargai, memahami, serta menilai sebuah karya dengan santun. Memuji kelebihan karya teman dan memberi masukan positif menumbuhkan semangat berkarya bagi seluruh kelas.'
  }
];
