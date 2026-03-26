// Fitur-fitur Tambahan untuk Kursus
// Flashcard, Writing Practice, Interactive Dialogs, dan Notes

// Course features - Flashcard, Writing, Dialog, Notes systems

// ==========================================
// FLASHCARD SYSTEM
// ==========================================

export interface Flashcard {
  id: string
  lessonId: string
  front: string // Question or word
  back: string // Answer or meaning
  hint?: string
  category: 'vocabulary' | 'grammar' | 'phrase' | 'culture'
  difficulty: 'easy' | 'medium' | 'hard'
}

export const flashcards: Record<string, Flashcard[]> = {
  'lesson-1': [
    { id: 'fc1', lessonId: 'lesson-1', front: 'Selamat pagi', back: 'Good morning', hint: 'Used before noon', category: 'phrase', difficulty: 'easy' },
    { id: 'fc2', lessonId: 'lesson-1', front: 'Apa kabar?', back: 'How are you?', hint: 'Common greeting question', category: 'phrase', difficulty: 'easy' },
    { id: 'fc3', lessonId: 'lesson-1', front: 'Terima kasih', back: 'Thank you', hint: 'Expression of gratitude', category: 'phrase', difficulty: 'easy' },
    { id: 'fc4', lessonId: 'lesson-1', front: 'Sama-sama', back: "You're welcome", hint: 'Response to thank you', category: 'phrase', difficulty: 'easy' },
    { id: 'fc5', lessonId: 'lesson-1', front: 'Nama saya...', back: 'My name is...', hint: 'Self introduction', category: 'phrase', difficulty: 'easy' },
    { id: 'fc6', lessonId: 'lesson-1', front: 'Senang berkenalan', back: 'Nice to meet you', hint: 'After introduction', category: 'phrase', difficulty: 'medium' },
    { id: 'fc7', lessonId: 'lesson-1', front: 'Sampai jumpa', back: 'See you / Goodbye', hint: 'Parting phrase', category: 'phrase', difficulty: 'easy' },
    { id: 'fc8', lessonId: 'lesson-1', front: 'Bapak/Pak', back: 'Mr./Sir', hint: 'Formal address for men', category: 'culture', difficulty: 'easy' }
  ],
  'lesson-2': [
    { id: 'fc9', lessonId: 'lesson-2', front: 'Sepuluh', back: '10', category: 'vocabulary', difficulty: 'easy' },
    { id: 'fc10', lessonId: 'lesson-2', front: 'Dua puluh lima', back: '25', category: 'vocabulary', difficulty: 'medium' },
    { id: 'fc11', lessonId: 'lesson-2', front: 'Seratus', back: '100', category: 'vocabulary', difficulty: 'medium' },
    { id: 'fc12', lessonId: 'lesson-2', front: 'Seribu', back: '1000', category: 'vocabulary', difficulty: 'medium' },
    { id: 'fc13', lessonId: 'lesson-2', front: 'Pertama', back: 'First (1st)', category: 'vocabulary', difficulty: 'easy' },
    { id: 'fc14', lessonId: 'lesson-2', front: 'Kedua', back: 'Second (2nd)', category: 'vocabulary', difficulty: 'easy' }
  ],
  'eyd-1': [
    { id: 'fc15', lessonId: 'eyd-1', front: 'Kapan huruf kapital digunakan?', back: 'Awal kalimat, nama orang, nama geografi, kata ganti "Anda"', category: 'grammar', difficulty: 'medium' },
    { id: 'fc16', lessonId: 'eyd-1', front: 'Kapan huruf miring digunakan?', back: 'Judul buku, kata asing, nama ilmiah', category: 'grammar', difficulty: 'medium' }
  ],
  'eyd-3': [
    { id: 'fc17', lessonId: 'eyd-3', front: '"Di rumah" - tulis terpisah atau serangkai?', back: 'Terpisah (kata depan lokasi)', category: 'grammar', difficulty: 'medium' },
    { id: 'fc18', lessonId: 'eyd-3', front: '"Dimakan" - tulis terpisah atau serangkai?', back: 'Serangkai (awalan kata kerja pasif)', category: 'grammar', difficulty: 'medium' },
    { id: 'fc19', lessonId: 'eyd-3', front: 'Cara mudah membedakan "di" kata depan?', back: 'Bisa diganti dengan "dari"', hint: 'di rumah = dari rumah', category: 'grammar', difficulty: 'hard' }
  ],
  'ga-1': [
    { id: 'fc20', lessonId: 'ga-1', front: 'me- + tulis = ?', back: 'menulis', hint: 'T luluh', category: 'grammar', difficulty: 'medium' },
    { id: 'fc21', lessonId: 'ga-1', front: 'me- + sapu = ?', back: 'menyapu', hint: 'S luluh', category: 'grammar', difficulty: 'medium' },
    { id: 'fc22', lessonId: 'ga-1', front: 'Apa itu peluluhan?', back: 'Huruf K, P, S, T hilang jika diikuti vokal saat diberi awalan me-/pe-', category: 'grammar', difficulty: 'hard' }
  ]
}

// ==========================================
// WRITING PRACTICE SYSTEM
// ==========================================

export interface WritingPrompt {
  id: string
  lessonId: string
  type: 'sentence_completion' | 'short_answer' | 'translation' | 'composition' | 'correction'
  prompt: string
  instruction: string
  sampleAnswer?: string
  keyPoints?: string[]
  maxWords?: number
  minWords?: number
}

export const writingPrompts: Record<string, WritingPrompt[]> = {
  'lesson-1': [
    {
      id: 'wp1',
      lessonId: 'lesson-1',
      type: 'sentence_completion',
      prompt: 'Selamat ____, apa ____?',
      instruction: 'Lengkapi kalimat sapaan berikut dengan kata yang tepat.',
      sampleAnswer: 'Selamat pagi, apa kabar?'
    },
    {
      id: 'wp2',
      lessonId: 'lesson-1',
      type: 'translation',
      prompt: 'Hello, my name is John. Nice to meet you!',
      instruction: 'Terjemahkan kalimat berikut ke Bahasa Indonesia.',
      sampleAnswer: 'Halo, nama saya John. Senang berkenalan!'
    },
    {
      id: 'wp3',
      lessonId: 'lesson-1',
      type: 'composition',
      prompt: 'Perkenalkan diri Anda!',
      instruction: 'Tulis paragraf pendek (3-5 kalimat) untuk memperkenalkan diri Anda dalam Bahasa Indonesia.',
      sampleAnswer: 'Halo, nama saya Maria. Saya berasal dari Amerika. Saya tinggal di Jakarta. Saya suka belajar Bahasa Indonesia. Senang berkenalan dengan Anda!',
      keyPoints: ['Nama', 'Asal/negara', 'Tempat tinggal', 'Hobi/kegiatan'],
      minWords: 20,
      maxWords: 50
    }
  ],
  'aw-1': [
    {
      id: 'wp4',
      lessonId: 'aw-1',
      type: 'composition',
      prompt: 'Latar Belakang Penelitian',
      instruction: 'Tulis satu paragraf latar belakang masalah untuk penelitian tentang "Pengaruh Media Sosial terhadap Produktivitas Mahasiswa".',
      keyPoints: ['Konteks/fenomena', 'Data pendukung', 'Urgensi masalah', 'Gap penelitian'],
      minWords: 100,
      maxWords: 200
    },
    {
      id: 'wp5',
      lessonId: 'aw-1',
      type: 'sentence_completion',
      prompt: 'Rumusan Masalah: Bagaimana pengaruh _______ terhadap _______?',
      instruction: 'Lengkapi rumusan masalah dengan variabel yang tepat.',
      sampleAnswer: 'Bagaimana pengaruh intensitas penggunaan media sosial terhadap produktivitas belajar mahasiswa?'
    }
  ],
  'fw-1': [
    {
      id: 'wp6',
      lessonId: 'fw-1',
      type: 'composition',
      prompt: 'Surat Izin Tidak Masuk',
      instruction: 'Tulis surat izin tidak masuk kerja karena sakit. Sertakan semua bagian surat resmi.',
      keyPoints: ['Kepala surat', 'Tanggal', 'Tujuan', 'Salam pembuka', 'Isi', 'Salam penutup', 'Tanda tangan'],
      minWords: 80,
      maxWords: 150
    },
    {
      id: 'wp7',
      lessonId: 'fw-1',
      type: 'correction',
      prompt: 'kepada yth. bapak direktur\ndi tempat\n\ndengan hormat\nsaya yang bertandatangan dibawah ini...',
      instruction: 'Perbaiki kesalahan ejaan dan format dalam surat resmi berikut.',
      sampleAnswer: 'Yth. Bapak Direktur\ndi Tempat\n\nDengan hormat,\nSaya yang bertanda tangan di bawah ini...',
      keyPoints: ['Tidak perlu "Kepada"', 'Huruf kapital', 'Tanda koma setelah salam', '"di bawah" terpisah']
    }
  ],
  'daily-1': [
    {
      id: 'wp8',
      lessonId: 'daily-1',
      type: 'translation',
      prompt: 'I would like to order fried rice, not too spicy, and iced tea please.',
      instruction: 'Terjemahkan pesanan makanan berikut ke Bahasa Indonesia.',
      sampleAnswer: 'Saya mau pesan nasi goreng, tidak terlalu pedas, dan es teh manis.'
    }
  ]
}

// ==========================================
// INTERACTIVE DIALOG SYSTEM
// ==========================================

export interface DialogLine {
  speaker: string
  text: string
  translation?: string
  audio?: string
}

export interface InteractiveDialog {
  id: string
  lessonId: string
  title: string
  situation: string
  characters: string[]
  dialog: DialogLine[]
  practicePrompts?: {
    role: string
    cue: string
    expectedResponse: string
  }[]
}

export const interactiveDialogs: Record<string, InteractiveDialog[]> = {
  'lesson-1': [
    {
      id: 'id1',
      lessonId: 'lesson-1',
      title: 'Perkenalan di Kampus',
      situation: 'Dua mahasiswa bertemu untuk pertama kali di kantin kampus.',
      characters: ['Andi', 'Sarah'],
      dialog: [
        { speaker: 'Andi', text: 'Halo! Permisi, kursi ini kosong?', translation: 'Hello! Excuse me, is this seat empty?' },
        { speaker: 'Sarah', text: 'Ya, silakan duduk!', translation: 'Yes, please sit down!' },
        { speaker: 'Andi', text: 'Terima kasih. Perkenalkan, nama saya Andi.', translation: 'Thank you. Let me introduce myself, my name is Andi.' },
        { speaker: 'Sarah', text: 'Salam kenal, Andi. Saya Sarah.', translation: 'Nice to meet you, Andi. I am Sarah.' },
        { speaker: 'Andi', text: 'Sarah dari jurusan apa?', translation: 'What major is Sarah from?' },
        { speaker: 'Sarah', text: 'Saya dari jurusan Ekonomi. Kalau Andi?', translation: 'I am from the Economics department. What about Andi?' },
        { speaker: 'Andi', text: 'Saya dari jurusan Teknik. Senang berkenalan, Sarah!', translation: 'I am from the Engineering department. Nice to meet you, Sarah!' },
        { speaker: 'Sarah', text: 'Senang berkenalan juga, Andi!', translation: 'Nice to meet you too, Andi!' }
      ],
      practicePrompts: [
        { role: 'You', cue: 'Introduce yourself', expectedResponse: 'Perkenalkan, nama saya [nama].' },
        { role: 'You', cue: 'Ask about their major', expectedResponse: 'Kamu dari jurusan apa?' },
        { role: 'You', cue: 'Say nice to meet you', expectedResponse: 'Senang berkenalan!' }
      ]
    }
  ],
  'daily-1': [
    {
      id: 'id2',
      lessonId: 'daily-1',
      title: 'Memesan Makanan di Restoran',
      situation: 'Seorang pelanggan memesan makanan di restoran Indonesia.',
      characters: ['Pelayan', 'Tamu'],
      dialog: [
        { speaker: 'Pelayan', text: 'Selamat siang! Selamat datang. Mau pesan apa?', translation: 'Good afternoon! Welcome. What would you like to order?' },
        { speaker: 'Tamu', text: 'Boleh lihat menunya dulu?', translation: 'May I see the menu first?' },
        { speaker: 'Pelayan', text: 'Silakan, ini menunya.', translation: 'Please, here is the menu.' },
        { speaker: 'Tamu', text: 'Terima kasih. Saya mau pesan nasi goreng satu.', translation: 'Thank you. I would like to order one fried rice.' },
        { speaker: 'Pelayan', text: 'Nasi gorengnya mau pedas atau tidak pedas?', translation: 'Would you like the fried rice spicy or not spicy?' },
        { speaker: 'Tamu', text: 'Tidak terlalu pedas, ya.', translation: 'Not too spicy, please.' },
        { speaker: 'Pelayan', text: 'Baik. Untuk minumnya?', translation: 'Alright. For the drink?' },
        { speaker: 'Tamu', text: 'Es teh manis satu.', translation: 'One sweet iced tea.' },
        { speaker: 'Pelayan', text: 'Ada lagi?', translation: 'Anything else?' },
        { speaker: 'Tamu', text: 'Tidak, itu saja. Berapa semuanya?', translation: 'No, that is all. How much is the total?' },
        { speaker: 'Pelayan', text: 'Tiga puluh ribu rupiah, Pak/Bu.', translation: 'Thirty thousand rupiah, Sir/Madam.' },
        { speaker: 'Tamu', text: 'Ini uangnya. Terima kasih!', translation: 'Here is the money. Thank you!' }
      ]
    }
  ],
  'daily-2': [
    {
      id: 'id3',
      lessonId: 'daily-2',
      title: 'Tawar-Menawar di Pasar',
      situation: 'Pembeli menawar harga kaos di pasar tradisional.',
      characters: ['Penjual', 'Pembeli'],
      dialog: [
        { speaker: 'Pembeli', text: 'Permisi, Bu. Kaos ini berapa?', translation: 'Excuse me, Madam. How much is this shirt?' },
        { speaker: 'Penjual', text: 'Yang ini seratus ribu.', translation: 'This one is one hundred thousand.' },
        { speaker: 'Pembeli', text: 'Wah, kemahalan! Lima puluh ribu, ya?', translation: 'Wow, too expensive! Fifty thousand, okay?' },
        { speaker: 'Penjual', text: 'Aduh, tidak bisa. Delapan puluh ribu deh.', translation: 'Oh no, cannot. Eighty thousand then.' },
        { speaker: 'Pembeli', text: 'Enam puluh ribu, Bu. Saya ambil dua.', translation: 'Sixty thousand, Madam. I will take two.' },
        { speaker: 'Penjual', text: 'Ya sudah, tujuh puluh ribu karena beli dua.', translation: 'Alright, seventy thousand because you buy two.' },
        { speaker: 'Pembeli', text: 'Oke, deal! Ini uangnya seratus empat puluh ribu.', translation: 'OK, deal! Here is one hundred forty thousand.' },
        { speaker: 'Penjual', text: 'Terima kasih. Ini kaosnya.', translation: 'Thank you. Here are the shirts.' }
      ]
    }
  ],
  'biz-2': [
    {
      id: 'id4',
      lessonId: 'biz-2',
      title: 'Rapat Kantor',
      situation: 'Manager memimpin rapat mingguan dengan tim.',
      characters: ['Manager', 'Andi', 'Dewi'],
      dialog: [
        { speaker: 'Manager', text: 'Selamat pagi, semuanya. Mari kita mulai rapat.', translation: 'Good morning, everyone. Lets start the meeting.' },
        { speaker: 'Manager', text: 'Agenda hari ini adalah evaluasi proyek bulan lalu.', translation: 'Todays agenda is the evaluation of last months project.' },
        { speaker: 'Andi', text: 'Izin menyampaikan, Bu. Proyek sudah selesai 90%.', translation: 'May I report, Madam. The project is 90% complete.' },
        { speaker: 'Manager', text: 'Bagus. Ada kendala?', translation: 'Good. Any obstacles?' },
        { speaker: 'Dewi', text: 'Ada sedikit keterlambatan di bagian desain.', translation: 'There is a slight delay in the design section.' },
        { speaker: 'Manager', text: 'Bagaimana solusinya?', translation: 'What is the solution?' },
        { speaker: 'Dewi', text: 'Kami akan menambah jam kerja minggu ini.', translation: 'We will add working hours this week.' },
        { speaker: 'Manager', text: 'Baik. Ada pertanyaan lain? Kalau tidak, rapat ditutup.', translation: 'Alright. Any other questions? If not, the meeting is closed.' }
      ]
    }
  ]
}

// ==========================================
// NOTES & BOOKMARKS SYSTEM
// ==========================================

export interface StudyNote {
  id: string
  lessonId: string
  title: string
  content: string
  category: 'summary' | 'tip' | 'example' | 'question'
  createdAt: Date
  updatedAt: Date
}

export interface Bookmark {
  id: string
  lessonId: string
  type: 'vocabulary' | 'material' | 'quiz' | 'dialog'
  itemId: string
  note?: string
  createdAt: Date
}

// Pre-made study notes for important concepts
export const presetNotes: Record<string, StudyNote[]> = {
  'eyd-3': [
    {
      id: 'note1',
      lessonId: 'eyd-3',
      title: 'Rumus Cepat: di- Awalan vs di Kata Depan',
      content: '1. Kalau bisa diganti "dari" → tulis TERPISAH (di rumah = dari rumah)\n2. Kalau bisa diubah ke "me-" → tulis SERANGKAI (dibaca → membaca)\n\nContoh:\n- di atas meja (dari atas meja) ✓ → terpisah\n- dimakan (memakan) ✓ → serangkai',
      category: 'tip',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ],
  'ga-1': [
    {
      id: 'note2',
      lessonId: 'ga-1',
      title: 'Hukum Peluluhan KPST',
      content: 'K, P, S, T akan LULUH jika:\n1. Diberi awalan me- atau pe-\n2. Huruf KEDUA adalah VOKAL (a, i, u, e, o)\n\nContoh:\n- me + TULIS → menulis (T luluh, huruf ke-2 "u" vokal)\n- me + TRAKTIR → mentraktir (T tidak luluh, huruf ke-2 "r" konsonan)',
      category: 'summary',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ],
  'aw-3': [
    {
      id: 'note3',
      lessonId: 'aw-3',
      title: 'Format Kutipan APA',
      content: 'Kutipan Langsung:\n- < 40 kata: "dalam tanda petik" (Penulis, Tahun, hlm. X)\n- ≥ 40 kata: paragraf terpisah, menjorok, TANPA tanda petik\n\nParafrase:\nMenurut Penulis (Tahun), [isi dengan kata sendiri].\n\nDaftar Pustaka:\nPenulis. (Tahun). Judul buku. Penerbit.',
      category: 'summary',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
}

// ==========================================
// PRONUNCIATION GUIDE
// ==========================================

export interface PronunciationGuide {
  id: string
  lessonId: string
  word: string
  syllables: string[] // Broken down syllables
  stress: number // Index of stressed syllable (0-based)
  ipa?: string // International Phonetic Alphabet
  audio?: string
  tips?: string
}

export const pronunciationGuides: Record<string, PronunciationGuide[]> = {
  'lesson-1': [
    { id: 'pg1', lessonId: 'lesson-1', word: 'Selamat', syllables: ['Se', 'la', 'mat'], stress: 1, tips: 'Stress on "la"' },
    { id: 'pg2', lessonId: 'lesson-1', word: 'Terima kasih', syllables: ['Te', 'ri', 'ma', 'ka', 'sih'], stress: 2, tips: 'Stress on "ma"' },
    { id: 'pg3', lessonId: 'lesson-1', word: 'Perkenalkan', syllables: ['Per', 'ke', 'nal', 'kan'], stress: 2, tips: 'Stress on "nal"' }
  ],
  'lesson-2': [
    { id: 'pg4', lessonId: 'lesson-2', word: 'Sepuluh', syllables: ['Se', 'pu', 'luh'], stress: 1, tips: 'Stress on "pu"' },
    { id: 'pg5', lessonId: 'lesson-2', word: 'Delapan', syllables: ['De', 'la', 'pan'], stress: 1, tips: 'Stress on "la"' },
    { id: 'pg6', lessonId: 'lesson-2', word: 'Sembilan', syllables: ['Sem', 'bi', 'lan'], stress: 1, tips: 'Stress on "bi"' }
  ]
}

// ==========================================
// CULTURAL NOTES
// ==========================================

export interface CulturalNote {
  id: string
  lessonId: string
  title: string
  content: string
  category: 'etiquette' | 'tradition' | 'language' | 'social'
  region?: string // Specific region if applicable
}

export const culturalNotes: Record<string, CulturalNote[]> = {
  'lesson-1': [
    {
      id: 'cn1',
      lessonId: 'lesson-1',
      title: 'Sapaan Berdasarkan Usia dan Status',
      content: 'Di Indonesia, kesopanan sangat penting. Gunakan "Bapak/Pak" untuk pria dewasa dan "Ibu/Bu" untuk wanita dewasa. Untuk orang yang sedikit lebih tua, gunakan "Mas" (pria) atau "Mbak" (wanita). Menambahkan sapaan sebelum nama menunjukkan rasa hormat.',
      category: 'etiquette'
    },
    {
      id: 'cn2',
      lessonId: 'lesson-1',
      title: 'Berjabat Tangan di Indonesia',
      content: 'Saat berjabat tangan, pria Indonesia biasanya menyentuhkan tangan ke dada setelahnya sebagai tanda ketulusan. Beberapa Muslim mungkin tidak berjabat tangan dengan lawan jenis - jangan tersinggung, ini adalah praktik religius.',
      category: 'tradition'
    }
  ],
  'daily-1': [
    {
      id: 'cn3',
      lessonId: 'daily-1',
      title: 'Budaya Makan di Indonesia',
      content: 'Di restoran Indonesia, makanan biasanya disajikan bersamaan (bukan per course). Terkadang tangan kanan digunakan untuk makan (tanpa sendok). Jangan kaget jika pelayan tidak sering memeriksa meja - sebut "Permisi" untuk memanggil mereka.',
      category: 'etiquette'
    },
    {
      id: 'cn4',
      lessonId: 'daily-1',
      title: 'Tip di Indonesia',
      content: 'Tip tidak wajib di Indonesia. Di restoran biasa atau warung, tip tidak diharapkan. Di restoran mewah, 5-10% bisa diberikan jika layanan sangat baik. Di hotel, tip untuk porter sekitar Rp10.000-20.000 per tas.',
      category: 'etiquette'
    }
  ],
  'daily-2': [
    {
      id: 'cn5',
      lessonId: 'daily-2',
      title: 'Seni Tawar-Menawar',
      content: 'Tawar-menawar adalah bagian dari budaya di pasar tradisional dan toko non-harga tetap. Mulai dengan menawar 50% dari harga awal, tersenyum, dan bersikap ramah. Tidak ada yang tersinggung dengan proses ini - ini adalah bagian dari interaksi sosial!',
      category: 'social'
    }
  ],
  'biz-1': [
    {
      id: 'cn6',
      lessonId: 'biz-1',
      title: 'Hierarki di Tempat Kerja',
      content: 'Budaya kerja Indonesia cenderung hierarkis. Hormati senioritas dan jangan menyela atau tidak setuju secara langsung dengan atasan di depan umum. Gunakan bahasa yang lebih formal dengan atasan. Keputusan sering dibuat secara konsensus.',
      category: 'etiquette'
    },
    {
      id: 'cn7',
      lessonId: 'biz-1',
      title: 'Membangun Hubungan (Relationship)',
      content: 'Di Indonesia, hubungan personal sangat penting dalam bisnis. Jangan langsung ke bisnis - luangkan waktu untuk basa-basi dan membangun rapport. Undangan makan atau golf bisa menjadi bagian penting dari hubungan bisnis.',
      category: 'social'
    }
  ]
}

// Helper functions
export const getFlashcardsByLesson = (lessonId: string): Flashcard[] => {
  return flashcards[lessonId] || []
}

export const getWritingPromptsByLesson = (lessonId: string): WritingPrompt[] => {
  return writingPrompts[lessonId] || []
}

export const getDialogsByLesson = (lessonId: string): InteractiveDialog[] => {
  return interactiveDialogs[lessonId] || []
}

export const getPresetNotesByLesson = (lessonId: string): StudyNote[] => {
  return presetNotes[lessonId] || []
}

export const getPronunciationGuidesByLesson = (lessonId: string): PronunciationGuide[] => {
  return pronunciationGuides[lessonId] || []
}

export const getCulturalNotesByLesson = (lessonId: string): CulturalNote[] => {
  return culturalNotes[lessonId] || []
}
