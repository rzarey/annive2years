import {
  BabakMeta,
  CouponItem,
  OpenWhenItem,
  PolaroidItem,
  QuizItem,
  ScratchCardItem,
  TimelinePhase,
} from '../types/anniversary';

export const WHATSAPP_NUMBER = '62895612710209';
export const ANNIVERSARY_START_ISO = '2024-12-03T00:00:00+07:00';

export const BABAK_LIST: BabakMeta[] = [
  { id: 1, shortLabel: 'Babak I', navLabel: 'Gerbang', fullName: 'Babak I: Gerbang Kejutan' },
  { id: 2, shortLabel: 'Babak II', navLabel: 'Jejak', fullName: 'Babak II: Jejak Langkah' },
  { id: 3, shortLabel: 'Babak III', navLabel: 'Rahasia', fullName: 'Babak III: Kotak Rahasia' },
  { id: 4, shortLabel: 'Babak IV', navLabel: 'Kuis & Kupon', fullName: 'Babak IV: Kuis & Kupon' },
  { id: 5, shortLabel: 'Babak V', navLabel: 'Penutup', fullName: 'Babak V: Surat & Harapan' },
];

export const COVER_PHOTO = '/photos/cover-sampul.jpg';

export const WELCOME_LETTER_PARAGRAPHS = [
  'Hai Sayang... kalau kamu udah sampai di halaman ini, berarti kamu baru aja selesai nonton video dari Mas dan berhasil buka gerbang pertamanya.',
  'Mas sengaja bikin lima babak kecil di dalam website ini supaya kita bisa sama sama napak tilas perjalanan dua tahun kita, mulai dari potongan memori lama, hal hal rahasia yang mungkin jarang Mas ucapkan langsung, sampai harapan kita buat tahun ketiga nanti.',
  'Nggak usah buru buru ya Sayang, nikmati tiap halamannya pelan pelan. Mas temenin dari sini.',
];

export const POLAROIDS: PolaroidItem[] = [
  {
    id: 1,
    img: '/photos/foto-01.jpg',
    orientation: 'portrait',
    title: 'Babak Awal (3 Desember 2024)',
    front: 'Titik mula perjalanan kita berdua.',
    back: 'Hari di mana dua langkah mulai berjalan searah. Nggak pernah nyangka dari obrolan sederhana, kamu bakal jadi tempat pulang paling nyaman buat Mas selama dua tahun ini.',
  },
  {
    id: 2,
    img: '/photos/foto-02.jpg',
    orientation: 'portrait',
    objectPosition: '50% 72%',
    title: 'Tawa Tanpa Beban (Awal 2025)',
    front: 'Momen momen sederhana yang selalu bikin rindu.',
    back: 'Hal yang paling Mas syukuri dari masa masa ini adalah cara kita bisa ketawa lepas cuma gara gara hal receh. Di samping kamu, capeknya hari selalu kerasa lebih ringan.',
  },
  {
    id: 3,
    img: '/photos/foto-03.jpg',
    orientation: 'portrait',
    title: 'Belajar Jadi Satu Tim (Pertengahan 2025)',
    front: 'Memahami bahasa dan ritme satu sama lain.',
    back: 'Kita belajar bahwa dua kepala yang berbeda pasti punya cara pandang masing masing. Bukan soal siapa yang paling benar, tapi gimana kita tetap milih duduk bareng di tim yang sama.',
  },
  {
    id: 4,
    img: '/photos/foto-04.jpg',
    orientation: 'portrait',
    title: 'Saling Menguatkan (Awal 2026)',
    front: 'Hadir saat fase hidup terasa menantang.',
    back: 'Di saat kesibukan dan fase hidup lagi diuji, kehadiran kamu tetap jadi pengingat buat Mas bahwa setiap proses punya waktunya. Mas selalu bangga sama perjuangan kamu.',
  },
  {
    id: 5,
    img: '/photos/foto-05.jpg',
    orientation: 'portrait',
    title: 'Teman Diskusi & Rumah Pulang (Pertengahan 2026)',
    front: 'Tempat bercerita tanpa rasa sungkan.',
    back: 'Mas belajar untuk lebih banyak mendengar sebelum menjelaskan, dan menjadi ruang aman tempat kamu bisa cerita apa pun tanpa harus selalu terlihat kuat.',
  },
  {
    id: 6,
    img: '/photos/foto-06.jpg',
    orientation: 'portrait',
    title: 'Hadir di Setiap Langkah (2026)',
    front: 'Langkah kita selalu terasa lebih ringan saat berjalan berdua.',
    back: 'Apa pun momen yang lagi kita jalani, bagian terbaiknya selalu sama: ada kamu yang tetap berdiri di samping Mas, ikut tersenyum dan saling menemani dari awal sampai akhir.',
  },
  {
    id: 7,
    img: '/photos/foto-07.jpg',
    orientation: 'portrait',
    objectPosition: '50% 80%',
    title: 'Setia Saling Menemani (2026)',
    front: 'Nggak pernah membiarkan satu sama lain berjalan sendirian.',
    back: 'Kita mungkin punya kesibukan dan perjalanan masing masing, tapi kita selalu berusaha hadir. Saling duduk berdampingan, saling jaga, dan terus saling menemani di tiap langkahnya.',
  },
  {
    id: 8,
    img: '/photos/foto-08.jpg',
    orientation: 'portrait',
    objectPosition: '50% 18%',
    title: 'Menuju Tahun Ketiga (3 Desember 2026)',
    front: '730 hari terlewati, ribuan hari menanti.',
    back: 'Dua tahun udah kita lewati dengan segala warna ceritanya. Masih banyak halaman kosong di depan yang siap kita isi dengan langkah yang lebih matang dan hangat.',
  },
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    id: 'fase-1',
    label: 'Fase 01, Desember 2024',
    title: 'Awal Langkah & Rasa Penasaran',
    description:
      'Tanggal 3 Desember 2024 menjadi garis mula. Obrolan obrolan kecil mulai terasa akrab, dan kehadiran kamu pelan pelan menjadi bagian paling dinanti setiap harinya.',
  },
  {
    id: 'fase-2',
    label: 'Fase 02, Pertengahan 2025',
    title: 'Mengenal Ritme & Bahasa Satu Sama Lain',
    description:
      'Kita mulai belajar memahami hal hal kecil yang disukai dan tidak disukai. Dari tawa ringan sampai obrolan panjang, semuanya membentuk fondasi kedekatan kita.',
  },
  {
    id: 'fase-3',
    label: 'Fase 03, Memasuki 2026',
    title: 'Ujian Fase Hidup & Belajar Jadi Satu Tim',
    description:
      'Saat kesibukan dan ritme hidup kita mulai berbeda, kita diuji lewat salah paham dan lelah. Di titik ini Mas belajar bahwa kamu bukan beban, melainkan partner yang butuh didengarkan dan divalidasi.',
  },
  {
    id: 'fase-4',
    label: 'Fase 04, Desember 2026 & Seterusnya',
    title: 'Dewasa Bersama Menuju Tahun Ketiga',
    description:
      'Genap dua tahun kita berdiri di titik ini. Lebih jujur dalam berkomunikasi, lebih peka menjaga perasaan, dan siap melangkah ke babak ketiga dengan hati yang lebih hangat.',
  },
];

export const SCRATCH_CARDS: ScratchCardItem[] = [
  {
    id: 'scratch-1',
    tag: 'Kartu 01: Hal kecil yang bikin kangen',
    text: 'Mas paling suka tiap denger suara antusias kamu pas lagi cerita hal random, atau pas kamu ketawa lepas tanpa beban. Itu selalu jadi obat capek paling ampuh buat Mas.',
  },
  {
    id: 'scratch-2',
    tag: 'Kartu 02: Janji tahun ketiga',
    text: 'Di tahun ketiga ini, Mas berkomitmen buat lebih peka nangkap sinyal kamu, nggak buru buru defensif, dan selalu jadi teman diskusi yang asik buat kamu.',
  },
  {
    id: 'scratch-3',
    tag: 'Kartu 03: Kunci rahasia',
    text: 'Screenshot bagian ini dan kirim ke Mas kapan aja: berlaku untuk 1 sesi quality time bebas ngomel, bebas jajan apa pun yang kamu mau, dan Mas yang urus semuanya.',
  },
];

export const OPEN_WHEN_ENVELOPES: OpenWhenItem[] = [
  {
    id: 'ow-1',
    title: 'Buka saat kamu lagi capek banget atau ngerasa sendirian',
    body: 'Tarik napas dulu pelan pelan ya, Sayang. Kamu nggak harus selalu kelihatan kuat atau nge handle semuanya sendirian di depan Mas. Kalau hari ini berat, istirahat dulu. Kamu nggak pernah jadi beban buat Mas. Justru Mas selalu pengen jadi tempat paling aman buat kamu pulang dan cerita apa aja tanpa rasa sungkan.',
  },
  {
    id: 'ow-2',
    title: 'Buka saat kita habis beda pendapat atau kamu lagi sebel sama Mas',
    body: 'Kalau kamu buka amplop ini, berarti Mas lagi keliru atau kurang peka nanggepin kamu. Maafin Mas ya Sayang. Tarik napas sebentar, inget kalau kita ini satu tim, bukan musuh. Kapan pun kamu udah siap ngomong, Mas janji bakal duduk, dengerin semuanya sampai tuntas tanpa motong atau cari alasan.',
  },
  {
    id: 'ow-3',
    title: 'Buka saat kamu lagi overthinking soal fase hidup & masa depan',
    body: 'Setiap orang punya garis start dan ritme waktunya masing masing, Sayang. Fase kamu sekarang sama sekali nggak ngurangin nilai kamu di mata Mas. Mas bangga banget sama proses kamu yang terus nyoba dan nggak nyerah. Mas bakal terus di samping kamu nemenin sampai kamu nemu titik terbaik kamu nanti.',
  },
  {
    id: 'ow-4',
    title: 'Buka saat kamu lagi kangen Mas tapi kita sama sama sibuk',
    body: 'Meskipun kesibukan kadang bikin waktu ngobrol kita kepotong, pikiran Mas nggak pernah jauh dari kamu. Kirim satu chat singkat atau foto apa pun yang lagi kamu liat sekarang ke Mas, nanti begitu ada jeda, Mas langsung hubungin kamu.',
  },
];

export const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    question:
      '1. Kalau Jeni lagi sebel dan bilang "aku pengen ngomel sebentar", sikap terbaik Mas adalah...',
    options: [
      {
        label: 'A',
        text: 'Dengerin sampai tuntas dulu & validasi perasaan kamu tanpa motong',
        feedback:
          '100% tepat. Mas bakal simpan penjelasan Mas sampai kamu selesai tumpahin semuanya dulu.',
      },
      {
        label: 'B',
        text: 'Langsung kasih penjelasan panjang lebar biar cepat kelar',
        feedback:
          'Eits, itu pola lama yang udah Mas perbaiki. Sekarang Mas dengerin kamu dulu sampai tuntas.',
      },
    ],
  },
  {
    id: 2,
    question: '2. Saat kita lagi beda pendapat atau capek, posisi kita berdua sebenarnya adalah...',
    options: [
      {
        label: 'A',
        text: 'Satu tim yang saling melengkapi, bukan musuh yang saling menyalahkan',
        feedback:
          'Betul banget Sayang. Kita selalu ada di tim yang sama untuk nyari jalan keluar bareng.',
      },
      {
        label: 'B',
        text: 'Lomba siapa yang paling kuat mendem perasaan',
        feedback:
          'Nggak lagi dong. Mulai tahun ketiga kita nggak perlu saling mendem dan jaim lagi.',
      },
    ],
  },
  {
    id: 3,
    question: '3. Hal paling sederhana yang paling ampuh bikin mood kamu balik cerah?',
    options: [
      {
        label: 'A',
        text: 'Didengarkan dengan tulus + ditemani jajan makanan enak',
        feedback: 'Kombinasi paling valid. Siap laksanakan kapan pun Sayang butuh.',
      },
      {
        label: 'B',
        text: 'Ditinggal tidur duluan tanpa kabar',
        feedback: 'Waduh, kalau yang ini jangan sampai kejadian lagi ya Sayang.',
      },
    ],
  },
  {
    id: 4,
    question: '4. Harapan utama kita memasuki tahun ketiga hubungan ini?',
    options: [
      {
        label: 'A',
        text: 'Komunikasi makin jujur, saling dukung proses masing masing, dan makin hangat',
        feedback:
          'Aamiin paling kenceng. Mari kita wujudkan pelan pelan bareng ya Sayang.',
      },
      {
        label: 'B',
        text: 'Saling tebak tebakan isi pikiran tanpa ngomong',
        feedback:
          'Kita bukan peramal ya Sayang, jadi mending ngobrol jujur dan terbuka terus.',
      },
    ],
  },
];

export const COUPONS: CouponItem[] = [
  {
    code: 'ANNIV 01',
    title: 'Kupon Bebas Ngomel & Didengerin Full',
    desc: 'Berlaku kapan saja saat kepala penuh. Mas wajib duduk tenang, dengerin 100%, dan peluk setelahnya.',
  },
  {
    code: 'ANNIV 02',
    title: 'Kupon Jajan & Kuliner Bebas Pilih',
    desc: 'Bebas pilih makanan, kopi, atau dessert favorit kamu tanpa perlu mikir, Mas yang traktir.',
  },
  {
    code: 'ANNIV 03',
    title: 'Kupon Quality Time Full Seharian',
    desc: 'Satu hari penuh bebas gangguan buat jalan santai, nonton, atau sekadar ngobrol tanpa buru buru.',
  },
  {
    code: 'ANNIV 04',
    title: 'Kupon Teman Diskusi & Brainstorming',
    desc: 'Sesi tukar pikiran santai soal karier, rencana masa depan, atau hal random tanpa solusi instan.',
  },
];

export const MAIN_LETTER_PARAGRAPHS = [
  'Sayangku, Jeni...',
  'Selamat ulang tahun yang kedua untuk perjalanan kita. Dua tahun bukan waktu yang sebentar, dan kalau Mas menoleh lagi ke belakang sejak 3 Desember 2024, rasa syukur Mas selalu jauh lebih besar daripada apa pun.',
  'Mas tahu, perjalanan dua tahun ini nggak selalu diisi langit yang cerah. Ada hari hari di mana kita capek sama kesibukan dan tekanan masing masing, ada saat di mana Mas masih kurang peka, terlalu cepat menjelaskan sebelum mendengarkan, atau bikin kamu merasa harus mengulang hal yang sama berkali kali.',
  'Terima kasih ya Sayang, karena di balik semua rasa lelah itu, kamu tetap memilih bertahan. Terima kasih udah selalu jujur menyuarakan isi hati kamu, sabar meluruskan langkah Mas, dan ngajarin Mas arti menjadi pasangan yang benar benar hadir: bukan sekadar ada, tapi mau mendengar, memvalidasi, dan berjalan berdampingan sebagai satu tim.',
  'Apa pun fase hidup yang lagi kamu perjuangkan sekarang, Mas mau kamu selalu ingat satu hal: kamu nggak pernah sendirian, dan kamu nggak pernah jadi beban buat Mas. Mas bangga sama setiap proses kamu, dan Mas bakal terus ada di samping kamu untuk menemani sampai kamu menemukan titik terbaikmu nanti.',
  'Terima kasih udah jadi bagian paling berharga dalam hidup Mas selama dua tahun ini. Mas sayang banget sama kamu.',
];
