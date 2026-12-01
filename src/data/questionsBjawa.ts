import type { RawQuestion } from './questionsBank';

export const BJAWA_QUESTIONS: RawQuestion[] = [
  // =========================================================================
  // WULANGAN 1: GUYUB RUKUN ("SAPU SADA", GEGURITAN 4W, GUGUR GUNUNG) — SOAL 1–8
  // =========================================================================
  {
    id: 'bjawa-1',
    number: 1,
    question:
      'Ing buku paket Tantri Basa Kelas 4 SD/MI terbitan Dinas Pendidikan Jawa Timur (Wulangan 1 Guyub Rukun), karya sastra Jawa awujud puisi gagrag anyar (modern) sing ora kaiket paugeran guru gatra, guru wilangan, lan guru lagu, nanging ngugemi kaendahan basa diarani ....',
    options: [
      'geguritan kang endah tembung lan surasane',
      'tembang macapat kang kaiket paugeran baku',
      'parikan rong gatra kanggo gegojegan padinan',
      'cangkriman awujud unen-unen kang kudu dibatang'
    ],
    correctIndex: 0,
    explanation:
      'Geguritan yaiku puisi Jawa gagrag anyar (modern) kang bebas saka paugeran guru gatra, guru wilangan, lan guru lagu kaya macapat, nanging tetep nggatekake pamilihing tembung (diksi) lan isi.'
  },
  {
    id: 'bjawa-2',
    number: 2,
    question:
      'Wacanen pethikan geguritan asli "Sapu Sada" ing buku Tantri Basa Wulangan 1 iki!\n"Sada siji gampang banget ditugelake,\nnanging yen sada atusan ditaleni dadi sapu,\nbisa nyapu rereged latar nganti resik gumrining.\nRukun agawe santosa, crah agawe bubrah."\nPesen utama (amanat) saka geguritan "Sapu Sada" kasebut yaiku ....',
    options: [
      'yen wong urip padha tukaran mula bakal cepet rukun',
      'yen nyawiji lan guyub rukun mula dadi kuwat santosa',
      'yen tuku sapu sada kudu milih sing regane paling larang',
      'yen nyapu latar omah cukup nganggo sebatang sada wae'
    ],
    correctIndex: 1,
    explanation:
      'Geguritan "Sapu Sada" lan paribasan "rukun agawe santosa, crah agawe bubrah" mulangake yen persatuan lan kerukunan ndadekake kita kuwat, dene pasulayan nyebabake karusakan.'
  },
  {
    id: 'bjawa-3',
    number: 3,
    question:
      'Ing pasinaon geguritan buku Tantri Basa, wong sing ngarang utawa nyipta geguritan diarani panggurit, larikane diarani gatra, dene kumpulan sawetara gatra sing mbentuk bait diarani ....',
    options: [
      'pupuh utawa tembang ing macapat',
      'wanda utawa suku kata tembung',
      'pada utawa bait ing geguritan',
      'ukara pakon ing teks pacelathon'
    ],
    correctIndex: 2,
    explanation:
      'Unsur mbangun geguritan yaiku gatra (larik/baris), pada (bait), diksi (pilihan tembung), tema, lan amanat; dene pangarange diarani panggurit.'
  },
  {
    id: 'bjawa-4',
    number: 4,
    question:
      'Gatekna tabel teknik maca geguritan (4W) ing buku Tantri Basa ngisor iki!\nUnsur kang nuduhake kajelasan lan benere pangucapan saben aksara vokal sarta konsonan supaya gampang dirungu pamirsa dituduhake nomer ....',
    table: {
      caption: 'Tabel Teknik Maca Geguritan (4W - Tantri Basa Kelas 4)',
      headers: ['Nomor', 'Istilah Jawa', 'Tegese / Katrangan Utama'],
      rows: [
        ['1', 'Wirama', 'Banter lirih, dawa cendhak, lan cepet rindhike swara'],
        ['2', 'Wirasa', 'Panghayatan isi geguritan (seneng, sedhih, semangat)'],
        ['3', 'Wiraga', 'Polatan rai (ekspresi) lan obahing awak kang trep'],
        ['4', 'Wicara', 'Kajelasan pangucapan tembung lan aksara (artikulasi)']
      ]
    },
    options: [
      'nomer 1 amarga ngatur banter lirihe swara',
      'nomer 2 amarga ngrasakake sedhih lan seneng',
      'nomer 3 amarga nuduhake obahing tangan awak',
      'nomer 4 amarga nyethakake pangucapan saben tembung'
    ],
    correctIndex: 3,
    explanation:
      'Wicara yaiku kajelasan lafal utawa pangucapan saben aksara lan tembung (artikulasi) nalika maca geguritan ing ngarep kelas.'
  },
  {
    id: 'bjawa-5',
    number: 5,
    question:
      'Supaya luwih gampang mangerteni surasane geguritan "Sapu Sada", siswa diajak ngowahi wujud puisi dadi wacan gancaran (prosa/crita bebas) kanthi basa dhewe tanpa ngowahi maknane. Kagiyatan kasebut diarani ....',
    options: [
      'parafrase utawa nggancarake teks geguritan',
      'ngarang tembang dolanan anak ing sekolah',
      'nulis aksara Jawa legena nganggo sandhangan',
      'nindakake pacelathon nganggo basa krama alus'
    ],
    correctIndex: 0,
    explanation:
      'Ngowahi teks geguritan utawa tembang dadi karangan gancaran (prosa) supaya maknane luwih cetha diarani parafrase utawa nggancarake.'
  },
  {
    id: 'bjawa-6',
    number: 6,
    question:
      'Wacanen crita guyub rukun ing Sidoarjo iki!\n"Dina Minggu esuk, warga Desa Gelam Sidoarjo padha gugur gunung ngresiki kalen lan ndandani dalan kampung. Bapak-bapak nyangkul suket, dene bocah-bocah melu ngumpulake sampah godhong garing."\nTegese tembung "gugur gunung" ing crita kasebut yaiku ....',
    options: [
      'bencana lemah longsor ing pereng gunung',
      'kerja bakti utawa gotong royong bebarengan',
      'lomba munggah gunung kanggo bocah sekolah',
      'adhedhasar aturan adat nalika panen pari'
    ],
    correctIndex: 1,
    explanation:
      'Ing basa Jawa lan buku Tantri Basa, "gugur gunung" minangka tembung entar/paribasan kang tegese kerja bakti utawa gotong royong bebarengan tanpa pamrih.'
  },
  {
    id: 'bjawa-7',
    number: 7,
    question:
      'Ing sajroning teks Tantri Basa asring tinemu tembung saroja, yaiku rong tembung sing tegese padha utawa meh padha digandheng dadi siji kanggo mbangetake surasa. Tuladhane tembung saroja kang bener yaiku ....',
    options: [
      'gedhe cilik lan dawa cendhak ing lapangan',
      'esuk sore lan awan bengi saben dina',
      'guyub rukun lan ayem tentrem ing masyarakat',
      'mangan turu lan lungguh ngadeg ing omah'
    ],
    correctIndex: 2,
    explanation:
      'Tembung saroja kayata "guyub rukun" lan "ayem tentrem" dumadi saka rong tembung kang tegese padha kanggo mbangetake makna, dene gedhe-cilik lan awan-bengi iku tembung kosok balen.'
  },
  {
    id: 'bjawa-8',
    number: 8,
    question:
      'Gatekna ukara ing ngisor iki: "Para siswa kelas papat padha saiyeg saeka praya ngresiki taman sekolah." Tegese paribasan "saiyeg saeka praya" ing ukara kasebut yaiku ....',
    options: [
      'mlayu cepet banget supaya ora telat mlebu',
      'sinau dhewekan ing omah nganti tengah wengi',
      'tuku buku wacan anyar ing toko cedhak pasar',
      'rukun nyawiji kanthi tujuan becik sing padha'
    ],
    correctIndex: 3,
    explanation:
      '"Saiyeg saeka praya" tegese sarujuk, nyawiji, lan kerja bareng kanthi tujuan becik kang padha.'
  },

  // =========================================================================
  // WULANGAN 2: GEMI NGGUNAKAKE ENERGI, PACELATHON, UNGGAH-UNGGUH — SOAL 9–16
  // =========================================================================
  {
    id: 'bjawa-9',
    number: 9,
    question:
      'Ing Wulangan 2 Tantri Basa ("Gemi Nggunakake Energi"), tembung "gemi" tegese irit utawa ngati-ati supaya sumber energi ora cepet entek. Tuladha tumindak gemi energi listrik lan banyu ing omah yaiku ....',
    options: [
      'mateni lampu lan nutup kran banyu yen ora kanggo',
      'nyetel televisi sedina muput sanajan lagi turu',
      'nguripake kipas angin lan AC bebarengan ing kelas',
      'mbuwang banyu resik ing bak nganti luber terus'
    ],
    correctIndex: 0,
    explanation:
      'Gemi tegese hemat/ora boros. Mateni lampu wayah awan lan nutup kran banyu sawise dienggo iku tumindak nyata gemi energi.'
  },
  {
    id: 'bjawa-10',
    number: 10,
    question:
      'Ing Wulangan 2 uga diwulangake teks pacelathon, yaiku guneman utawa rembugan antarane wong loro utawa luwih ngenani sawenehing bab. Titikane panulisan teks pacelathon kang bener yaiku ....',
    options: [
      'ditulis awujud bait geguritan tanpa jeneng paraga',
      'ditulis awujud dialog mawa tandha titik loro lan petik',
      'nggunakake paugeran guru gatra lan guru lagu baku',
      'ditulis nganggo aksara murda tanpa tandha wacan'
    ],
    correctIndex: 1,
    explanation:
      'Teks pacelathon ditulis awujud dialog antarparaga: jeneng paraga diwenehi tandha titik loro (:) banjur ukarane diapit tandha petik ("...") kanthi ukara cekak aos.'
  },
  {
    id: 'bjawa-11',
    number: 11,
    question:
      'Wacanen pethikan pacelathon Wulangan 2 iki kanthi cermat!\nBima : "Ibu, kula badhe nyuwun pirsa. Kenging menapa lampu teras kedah dipunpejahi menawi sampun enjang?"\nIbu : "Supaya awake dhewe gemi listrik, Le. Yen srengengene wis padhang, ora perlu lampu."\nIng pacelathon kasebut, Bima matur marang ibune nganggo basa ....',
    options: [
      'ngoko lugu kanggo guneman karo kanca sakelas',
      'basa Indonesia baku supaya gampang dimangerteni',
      'krama alus minangka tandha ngajeni wong tuwa',
      'krama kasar sing ora trep karo unggah-ungguh'
    ],
    correctIndex: 2,
    explanation:
      'Bima nggunakake tembung "kula", "nyuwun pirsa", "kenging menapa", "dipunpejahi", lan "enjang" sing kalebu basa Krama Alus kanggo ngajeni wong tuwa.'
  },
  {
    id: 'bjawa-12',
    number: 12,
    question:
      'Gatekna tabel unggah-ungguh basa Jawa ing ngisor iki!\nRagam basa kang trep digunakake dening bocah kelas 4 nalika guneman karo kanca sapantaran sing wis raket dituduhake nomer ....',
    table: {
      caption: 'Tabel Unggah-Ungguh Basa Jawa (Undha-Usuk)',
      headers: ['Nomor', 'Jinise Basa', 'Panganggone ing Padinan'],
      rows: [
        ['1', 'Ngoko Lugu', 'Karo kanca sebaya utawa wong sing wis akrab banget'],
        ['2', 'Ngoko Alus', 'Karo wong sing akrab nanging tetep ngajeni (campur krama)'],
        ['3', 'Krama Lugu', 'Karo wong sing durung pati tepung utawa sakpantaran alus'],
        ['4', 'Krama Alus / Inggil', 'Anak marang wong tuwa, murid marang guru, wong enom marang sepuh']
      ]
    },
    options: [
      'nomer 2 yaiku ngoko alus kanggo bapak ibu guru',
      'nomer 3 yaiku krama lugu kanggo dhawuh marang adhi',
      'nomer 4 yaiku krama alus kanggo guneman dhewe',
      'nomer 1 yaiku ngoko lugu kanggo kanca akrab'
    ],
    correctIndex: 3,
    explanation:
      'Nalika guneman karo kanca sebaya sing wis akrab banget, ragam basa kang lumrah lan trep digunakake yaiku Ngoko Lugu.'
  },
  {
    id: 'bjawa-13',
    number: 13,
    question:
      'Ibu ngendika marang Bapak, "Pak, mangke jam pitu enjang Bapak tindak kantor ngangge sepedha motor napa nitih bis?" Tegese tembung krama inggil "tindak" lan "nitih" ing ukara kasebut yaiku ....',
    options: [
      'lunga menyang kantor lan numpak kendaraan umum',
      'mulih menyang omah lan mudhun saka kendaraan',
      'turu ing kamar lan tangi esuk sadurunge subuh',
      'mangan ing meja lan ngombe wedang teh anget'
    ],
    correctIndex: 0,
    explanation:
      'Tembung krama inggil "tindak" tegese lunga/budhal (berangkat/pergi), dene "nitih" tegese numpak kendaraan (naik kendaraan).'
  },
  {
    id: 'bjawa-14',
    number: 14,
    question:
      'Gatekna tabel kosakata Ngoko lan Krama Inggil ing ngisor iki!\nPasangan tembung sing bener kanggo ngisi titik-titik nomer 3 nalika nyritakake kahanane Simbah yaiku ....',
    table: {
      caption: 'Tabel Pamilihing Tembung Ngoko – Krama Alus (Tantri Basa)',
      headers: ['Nomor', 'Basa Ngoko', 'Basa Krama Alus / Inggil', 'Tegese Basa Indonesia'],
      rows: [
        ['1', 'Lunga', 'Tindak', 'Pergi'],
        ['2', 'Adus', 'Siram', 'Mandi'],
        ['3', 'Turu', '[ ... ]', 'Tidur'],
        ['4', 'Mangan / Ngombe', 'Dhahar / Ngunjuk', 'Makan / Minum']
      ]
    },
    options: [
      'tilem kanggo wong tuwa utawa bapak guru',
      'sare kanggo wong tuwa utawa simbah',
      'nedha kanggo wong tuwa utawa ibu guru',
      'kondur kanggo wong tuwa utawa simbah'
    ],
    correctIndex: 1,
    explanation:
      'Krama inggile "turu" kanggo wong tuwa, simbah, utawa guru yaiku "sare", dene "tilem" iku krama lugu kanggo awake dhewe.'
  },
  {
    id: 'bjawa-15',
    number: 15,
    question:
      'Siti arep matur marang Ibu Guru yen dheweke njaluk ijin menyang kamar mandi. Ukara basa Krama Alus kang paling sopan lan trep diucapake Siti marang gurune yaiku ....',
    options: [
      'Nyuwun sewu Bu, aku arep njaluk ijin menyang kamar mandi',
      'Nuwun sewu Bu, sampeyan kula ajak menyang kamar mandi',
      'Nyuwun sewu Bu, kula badhe nyuwun ijin dhateng pakiwan',
      'Permisi Bu, panjenengan badhe tindak dhateng pakiwan niki'
    ],
    correctIndex: 2,
    explanation:
      'Kanggo awake dhewe marang guru, Siti nyebut awake "kula" lan nggunakake basa Krama Alus: "badhe nyuwun ijin dhateng pakiwan" (kamar mandi).'
  },
  {
    id: 'bjawa-16',
    number: 16,
    question:
      'Gatekna ukara tanduk (kalimat aktif) iki ing Wulangan 2 Tantri Basa: "Budi nulis surat kanggo kancane ing Surabaya." Yen ukara tanduk kasebut diowahi dadi ukara tanggap (kalimat pasif), wujude dadi ....',
    options: [
      'Budi ditulis dening surat kanggo kancane ing Surabaya',
      'Kancane ing Surabaya nulis surat kanggo Budi wingi',
      'Surat ing Surabaya lagi nulis jenenge Budi saiki',
      'Surat kanggo kancane ing Surabaya ditulis dening Budi'
    ],
    correctIndex: 3,
    explanation:
      'Ukara tanduk (ater-ater anuswara n-/m-/ny-/ng-) yen diowahi dadi ukara tanggap, lesane (objek) pindhah ing ngarep lan kriyane diwenehi ater-ater di-: "Surat ... ditulis dening Budi."'
  },

  // =========================================================================
  // WULANGAN 3: PEDULI MARANG LINGKUNGAN ("GUWA NGERONG", UNSUR INTRINSIK, TEMBUNG, PANDHAWA) — SOAL 17–23
  // =========================================================================
  {
    id: 'bjawa-17',
    number: 17,
    question:
      'Wacanen ringkesan crita rakyat Jawa Timur "Asal-Usul Guwa Ngerong" ing Tantri Basa Wulangan 3 iki!\n"Raja Gumenggeng sedhih amarga negarane ngalami mangsa ketiga dawa nganti kali asat lan warga kekurangan banyu. Pungkasane, lumantar donga lan usaha bebarengan, sumber banyu bening metu saka jero guwa sing dijaga kanthi resik nganti saiki."\nPiwulang luhur (amanat) saka crita rakyat kasebut tumrap kita kabeh yaiku ....',
    options: [
      'kudu njaga lestarine sumber banyu lan lingkungan alam',
      'kudu mbuwang sampah menyang guwa yen lagi udan',
      'kudu nggunakake banyu resik kanthi boros saben dina',
      'kudu nebang kabeh wit gedhe ing sacedhake sumber'
    ],
    correctIndex: 0,
    explanation:
      'Crita rakyat "Asal-Usul Guwa Ngerong" (Wulangan 3 Peduli Marang Lingkungan, Kab. Tuban Jawa Timur) mulangake pentinge njaga kelestarian sumber banyu lan alam sekitar.'
  },
  {
    id: 'bjawa-18',
    number: 18,
    question:
      'Ing pasinaon crita rakyat Wulangan 3, saben crita nduweni unsur intrinsik kayata tema, paraga, watak, latar (setting), lan amanat. Unsur intrinsik kang nuduhake panggonan, wektu, lan kahanan kedadeyan crita (kayata ing Kerajaan Gumenggeng nalika mangsa ketiga) diarani ....',
    options: [
      'paraga utawa tokoh sing nglakoni crita',
      'latar utawa setting kedadeyaning crita',
      'amanat utawa piwulang becik kanggo pamaca',
      'panggurit utawa wong sing nulis geguritan'
    ],
    correctIndex: 1,
    explanation:
      'Latar (setting) yaiku unsur intrinsik crita kang nerangake papan panggonan, wektu, lan swasana kedadeyan sajroning crita.'
  },
  {
    id: 'bjawa-19',
    number: 19,
    question:
      'Gatekna ukara ing ngisor iki: "Saben esuk, Bima nyirami tanduran kembang ing latar omah sing resik banget." Miturut jinising tembung basa Jawa (tembung aran, kriya, kahanan), tembung "nyirami" lan "resik" kanthi urut kalebu ....',
    options: [
      'tembung aran (benda) lan tembung wilangan (angka)',
      'tembung kahanan (sifat) lan tembung sesulih (ganti)',
      'tembung kriya (kerja) lan tembung kahanan (sifat)',
      'tembung panggandheng (hubung) lan tembung aran (benda)'
    ],
    correctIndex: 2,
    explanation:
      'Ing paramasastra basa Jawa: tembung kriya nuduhake pagawean/tindakan ("nyirami"), tembung kahanan nuduhake sifat ("resik"), lan tembung aran nuduhake wujud barang ("kembang").'
  },
  {
    id: 'bjawa-20',
    number: 20,
    question:
      'Ing crita budaya lan pewayangan Jawa kang asring metu ing ulangan SD Jawa Timur, putra Pandhu Dewanata cacah lima diarani Pandhawa Lima kanthi watak satriya utama. Urutan tokoh Pandhawa Lima wiwit mbarep nganti ragil kang bener yaiku ....',
    options: [
      'Bima, Yudhistira, Nakula, Arjuna, lan Sadewa',
      'Arjuna, Bima, Sadewa, Yudhistira, lan Nakula',
      'Nakula, Sadewa, Bima, Arjuna, lan Yudhistira',
      'Yudhistira, Bima, Arjuna, Nakula, lan Sadewa'
    ],
    correctIndex: 3,
    explanation:
      'Urutan Pandhawa Lima saka mbarep nganti ragil yaiku: (1) Yudhistira/Puntadewa, (2) Bima/Werkudara, (3) Arjuna/Janaka, (4) Nakula, lan (5) Sadewa.'
  },
  {
    id: 'bjawa-21',
    number: 21,
    question:
      'Wacanen teks hemat energi lingkungan sekolah iki!\n"Ing Desa Sedati, sekolah SD wis masang panel surya ing ndhuwur gendheng. Panase srengenge ing wayah awan diowahi dadi tenaga listrik kanggo lampu kelas lan kipas angin."\nEnergi utama kang dimanfaatake panel surya ing wacan kasebut asale saka ....',
    options: [
      'cahya lan panase srengenge ing wayah awan',
      'aliran banyu kali gedhe ing mburi sekolah',
      'tiupan angin segara ing pinggir pesisir wetan',
      'pembakaran batu bara ing njero mesin diesel'
    ],
    correctIndex: 0,
    explanation:
      'Panel surya (solar panel) ngowahi energi cahya lan panas srengenge (matahari) dadi energi listrik sing ramah lingkungan.'
  },
  {
    id: 'bjawa-22',
    number: 22,
    question:
      'Wacanen crita lingkungan ing Sidoarjo iki!\n"Kali Pucang ing Kabupaten Sidoarjo biyen resik lan akeh iwake. Saiki banyune katon keruh amarga ana wong sing isih mbuwang sampah plastik menyang kali. Siswa kelas 4 ngajak warga masang papan ajakan njaga kali."\nUkara ajakan kang trep ditulis ing papan kasebut yaiku ....',
    options: [
      'Mangga mbuwang sampah plastik ing kali wayah wengi',
      'Ayo njaga resike kali supaya ora banjir lan lestari',
      'Ayo padha mancing iwak cilik nganggo obat beracun',
      'Aja ngresiki selokan ngarep omah sadurunge udan teka'
    ],
    correctIndex: 1,
    explanation:
      'Teks papan ajakan kudu ngemot pitutur becik lan ringkes kanggo ngajak masyarakat njaga kali tetep resik lan bebas banjir.'
  },
  {
    id: 'bjawa-23',
    number: 23,
    question:
      'Tembang dolanan Jawa kayata "Gundhul-Gundhul Pacul", "Cublak-Cublak Suweng", lan "Padhang Bulan" diwarisake para leluhur ora mung kanggo dolanan, nanging uga ngemot piwulang luhur. Pesen moral utama saka tembang "Gundhul-Gundhul Pacul" yaiku ....',
    options: [
      'bocah cilik kudu mangan sega akeh saben esuk',
      'para tani ora perlu nandur pari ing sawah',
      'wong kang dadi pemimpin kudu amanah lan ora sombong',
      'bocah sekolah oleh dolanan nganti lali sinau'
    ],
    correctIndex: 2,
    explanation:
      'Tembang "Gundhul-Gundhul Pacul" (gembelengan -> nyunggi wakul -> ngglimpang) ngelingake supaya pemimpin utawa sapa wae ora sombong/gembelengan amarga bisa kelangan amanah.'
  },

  // =========================================================================
  // WULANGAN 4: SREGEP MAKARYA ("LOPER KORAN") & AKSARA JAWA — SOAL 24–30
  // =========================================================================
  {
    id: 'bjawa-24',
    number: 24,
    question:
      'Wacanen pethikan crita Wulangan 4 "Sregep Makarya" kanthi irah-irahan "Loper Koran" iki!\n"Saben esuk sadurunge budhal sekolah, Haris wis mlaku ngeterake koran menyang omah-omah warga. Dhuwit asile ditabung kanggo tuku buku lan mbantu wong tuwane. Sanajan uripe prasaja, Haris tetep sregep sinau lan jujur."\nWatak becik paraga Haris ing teks "Loper Koran" Tantri Basa sing patut ditiru yaiku ....',
    options: [
      'seneng ngentekake dhuwit jajan kanggo dolanan wae',
      'gampang sambat nalika entuk tugas sekolah sing angel',
      'lumuh tangi esuk amarga kakehan nonton televisi',
      'sregep nyambut gawe, jujur, lan gemati wong tuwa'
    ],
    correctIndex: 3,
    explanation:
      'Ing teks narasi "Loper Koran" (Wulangan 4 Sregep Makarya buku Tantri Basa Kelas 4), Haris digambarake dadi bocah kang sregep makarya, mandiri, jujur, lan bekti marang wong tuwa.'
  },
  {
    id: 'bjawa-25',
    number: 25,
    question:
      'Cacahe aksara Jawa pokok (carakan/legena) wiwit saka "ha, na, ca, ra, ka" nganti "ma, ga, ba, tha, nga" kabeh ana 20 aksara. Urutan limang aksara sabanjure sawise "ha - na - ca - ra - ka" yaiku ....',
    options: [
      'da - ta - sa - wa - la',
      'pa - dha - ja - ya - nya',
      'ma - ga - ba - tha - nga',
      'ka - ga - nga - ca - ja'
    ],
    correctIndex: 0,
    explanation:
      'Urutan 20 aksara Jawa legena kaperang dadi 4 larik: (1) ha na ca ra ka, (2) da ta sa wa la, (3) pa dha ja ya nya, (4) ma ga ba tha nga.'
  },
  {
    id: 'bjawa-26',
    number: 26,
    question:
      'Gatekna tabel sandhangan swara aksara Jawa ing ngisor iki!\nSandhangan swara kang mapane ing sangisore aksara lan gunane kanggo ngowahi swara /a/ dadi swara /u/ (kayata "tuku" utawa "buku") yaiku ....',
    table: {
      caption: 'Tabel Sandhangan Swara Aksara Jawa (Tantri Basa)',
      headers: ['Nomor', 'Jeneng Sandhangan', 'Swara Vokal', 'Tuladha Tembung'],
      rows: [
        ['1', 'Wulu', 'i', 'siji, pipi, siti'],
        ['2', 'Suku', 'u', 'buku, tuku, guru'],
        ['3', 'Taling', 'é / è', 'sate, lele, jahe'],
        ['4', 'Taling Tarung', 'o', 'soto, loro, toko'],
        ['5', 'Pepet', 'ê (pepet)', 'sega, telu, kelas']
      ]
    },
    options: [
      'sandhangan wulu sing wujude bunderan cilik dhuwur',
      'sandhangan suku sing wujude kaya pancing ngisor',
      'sandhangan pepet sing wujude bunderan gedhe dhuwur',
      'sandhangan taling sing mapan ing sisih kiwa aksara'
    ],
    correctIndex: 1,
    explanation:
      'Sandhangan Suku mapane ing sangisore aksara legena lan fungsinya ngowahi swara vokal /a/ dadi /u/ (contoh: buku, tuku, guru).'
  },
  {
    id: 'bjawa-27',
    number: 27,
    question:
      'Beda antara swara /é/ ing tembung "sate" lan swara /ê/ ing tembung "sega" iku penting banget ing aksara Jawa. Sandhangan swara kang digunakake kanggo nulis tembung "sega" lan "telu" yaiku ....',
    options: [
      'taling amarga swarane é kaya tembung lele',
      'taling tarung amarga swarane o kaya soto',
      'pepet amarga swarane ê kaya tembung kelas',
      'wulu amarga swarane i kaya tembung siji'
    ],
    correctIndex: 2,
    explanation:
      'Sandhangan Pepet ngowahi swara /a/ dadi /ê/ (swara samar kaya ing tembung sega, telu, sepet, kelas), dene Taling ngasilake swara /é/ utawa /è/ (sate, lele).'
  },
  {
    id: 'bjawa-28',
    number: 28,
    question:
      'Saliyane sandhangan swara, ana sandhangan panyigeg wanda kanggo mateni konsonan ing pungkasan wanda. Gatekna tabel sandhangan panyigeg ing ngisor iki! Kanggo nulis tembung "layar" utawa "pasar" (sigeg huruf -r), sandhangan kang dianggo yaiku ....',
    table: {
      caption: 'Tabel Sandhangan Panyigeg Wanda (Penutup Suku Kata)',
      headers: ['Nomor', 'Jeneng Sandhangan', 'Huruf Mati (Sigeg)', 'Tuladha Tembung'],
      rows: [
        ['1', 'Wignyan', '-h', 'sawah, omah, gajah'],
        ['2', 'Layar', '-r', 'pasar, layar, bubar'],
        ['3', 'Cecak', '-ng', 'kacang, abang, wayang'],
        ['4', 'Pangkon', 'mateni konsonan liya ing pungkasan ukara', 'mangan, bapak, sekolah']
      ]
    },
    options: [
      'cecak sing fungsinya mateni swara huruf -ng',
      'wignyan sing fungsinya mateni swara huruf -h',
      'pangkon sing dipasang ing mburine tembung sawah',
      'layar sing mapane ana ing dhuwure aksara'
    ],
    correctIndex: 3,
    explanation:
      'Sandhangan Layar (garis miring cilik ing ndhuwure aksara) digunakake kanggo nambah swara mati -r ing pungkasan wanda, kayata ing tembung "pasar" lan "layar".'
  },
  {
    id: 'bjawa-29',
    number: 29,
    question:
      'Aksara Jawa legena "sa" lan "ta" yen diwenehi sandhangan Taling ing ngarepe "ta" dadi wacan "sate". Dene yen tembung "soto" ditulis nganggo aksara Jawa, aksara "sa" lan "ta" loro-lorone kudu diwenehi sandhangan ....',
    options: [
      'taling tarung supaya muni swara vokal o',
      'wulu cilik ing ndhuwur supaya muni vokal i',
      'suku ing ngisor supaya muni swara vokal u',
      'cecak ing ndhuwur supaya muni sigeg -ng'
    ],
    correctIndex: 0,
    explanation:
      'Sandhangan Taling Tarung (ngapit aksara ing kiwa lan tengen) ngowahi swara /a/ dadi /o/, saengga "sa" dadi "so" lan "ta" dadi "to" -> soto.'
  },
  {
    id: 'bjawa-30',
    number: 30,
    question:
      'Ing ukara basa Jawa, tandha pangkon mung oleh dipasang ing pungkasan ukara utawa kanggo mateni aksara paling buri, ora oleh ing tengah ukara tanpa pasangan. Menawa arep nulis tembung "omah" lan "gajah", panulise sigeg -h ing mburi luwih bener nganggo ....',
    options: [
      'sandhangan pangkon ing aksara ha pungkasan',
      'sandhangan wignyan kanggo mateni swara h',
      'sandhangan layar ing aksara ma lan ja',
      'sandhangan cecak ing ndhuwure aksara ga'
    ],
    correctIndex: 1,
    explanation:
      'Manut paugeran panulisan aksara Jawa, swara mati -h ing pungkasan wanda kudu ditulis nganggo sandhangan Wignyan, ora kena nganggo aksara ha dipangku.'
  }
];
