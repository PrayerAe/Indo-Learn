// Data Kamus Bahasa Indonesia
// Berisi kata baku, tidak baku, definisi, dan contoh kalimat formal/santai

export interface DictionaryEntry {
  id: string
  word: string // Kata baku
  nonStandard?: string[] // Kata tidak baku (jika ada)
  category: 'kata_dasar' | 'kata_serapan' | 'kata_majemuk' | 'idiom' | 'slang'
  partOfSpeech: 'nomina' | 'verba' | 'adjektiva' | 'adverbia' | 'preposisi' | 'konjungsi' | 'pronomina' | 'interjeksi'
  definition: string
  pronunciation?: string
  etymology?: string // Asal kata
  synonyms?: string[]
  antonyms?: string[]
  examples: {
    formal: string
    informal: string
  }
  relatedWords?: string[]
  notes?: string // Catatan penggunaan
}

export const dictionaryData: DictionaryEntry[] = [
  // === KATA SERAPAN YANG SERING SALAH ===
  {
    id: 'dict-1',
    word: 'aktivitas',
    nonStandard: ['aktifitas'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Kegiatan; kesibukan; keaktifan',
    pronunciation: 'ak-ti-vi-tas',
    etymology: 'Dari bahasa Inggris "activity"',
    synonyms: ['kegiatan', 'kesibukan'],
    examples: {
      formal: 'Aktivitas pembelajaran di sekolah dimulai pukul 07.00.',
      informal: 'Aktivitas hari ini padat banget, capek deh.',
    },
    notes: 'Penulisan yang benar adalah "aktivitas" dengan huruf "v", bukan "aktifitas".',
  },
  {
    id: 'dict-2',
    word: 'analisis',
    nonStandard: ['analisa'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Penyelidikan terhadap suatu peristiwa untuk mengetahui keadaan yang sebenarnya',
    pronunciation: 'a-na-li-sis',
    etymology: 'Dari bahasa Yunani "analysis"',
    synonyms: ['pengkajian', 'penelaahan'],
    examples: {
      formal: 'Analisis data menunjukkan peningkatan signifikan.',
      informal: 'Coba deh analisis masalahnya dulu.',
    },
    notes: 'Bentuk baku adalah "analisis", bukan "analisa". Kata kerjanya adalah "menganalisis".',
  },
  {
    id: 'dict-3',
    word: 'apotek',
    nonStandard: ['apotik'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Toko tempat membuat dan menjual obat',
    pronunciation: 'a-po-tek',
    etymology: 'Dari bahasa Belanda "apotheek"',
    examples: {
      formal: 'Obat ini hanya tersedia di apotek dengan resep dokter.',
      informal: 'Beli obat di apotek depan, ya.',
    },
    notes: 'Penulisan yang benar adalah "apotek" dengan huruf "e", bukan "apotik".',
  },
  {
    id: 'dict-4',
    word: 'praktik',
    nonStandard: ['praktek'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Pelaksanaan secara nyata apa yang disebut dalam teori',
    pronunciation: 'prak-tik',
    etymology: 'Dari bahasa Inggris "practice"',
    synonyms: ['penerapan', 'pelaksanaan'],
    antonyms: ['teori'],
    examples: {
      formal: 'Praktik kerja lapangan dilaksanakan selama dua bulan.',
      informal: 'Dokternya lagi praktik nggak, ya?',
    },
    notes: 'Penulisan yang benar adalah "praktik" dengan huruf "i", bukan "praktek".',
  },
  {
    id: 'dict-5',
    word: 'risiko',
    nonStandard: ['resiko'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Akibat yang kurang menyenangkan dari suatu perbuatan atau tindakan',
    pronunciation: 'ri-si-ko',
    etymology: 'Dari bahasa Italia "risico"',
    synonyms: ['bahaya', 'ancaman'],
    examples: {
      formal: 'Investor harus memahami risiko sebelum berinvestasi.',
      informal: 'Risiko kerja di sini lumayan tinggi, sih.',
    },
    notes: 'Penulisan yang benar adalah "risiko" dengan huruf "i", bukan "resiko".',
  },
  {
    id: 'dict-6',
    word: 'teknik',
    nonStandard: ['tehnik'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Cara atau metode melakukan sesuatu',
    pronunciation: 'tek-nik',
    etymology: 'Dari bahasa Yunani "technikos"',
    synonyms: ['cara', 'metode'],
    examples: {
      formal: 'Teknik penulisan yang baik akan meningkatkan kualitas karya.',
      informal: 'Teknik mainnya bagus banget!',
    },
    notes: 'Penulisan yang benar adalah "teknik", bukan "tehnik".',
  },
  {
    id: 'dict-7',
    word: 'sistem',
    nonStandard: ['sistim'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Perangkat unsur yang secara teratur saling berkaitan sehingga membentuk suatu totalitas',
    pronunciation: 'sis-tem',
    etymology: 'Dari bahasa Yunani "systema"',
    examples: {
      formal: 'Sistem pendidikan nasional perlu direformasi.',
      informal: 'Sistem komputernya eror terus.',
    },
    notes: 'Penulisan yang benar adalah "sistem" dengan huruf "e", bukan "sistim".',
  },
  {
    id: 'dict-8',
    word: 'nasihat',
    nonStandard: ['nasehat'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Ajaran atau pelajaran baik; anjuran yang baik',
    pronunciation: 'na-si-hat',
    etymology: 'Dari bahasa Arab "nashihat"',
    synonyms: ['anjuran', 'saran', 'petunjuk'],
    examples: {
      formal: 'Nasihat dari orang tua sebaiknya didengarkan dengan baik.',
      informal: 'Mau kasih nasihat, tapi takut salah.',
    },
    notes: 'Penulisan yang benar adalah "nasihat" dengan huruf "i", bukan "nasehat".',
  },
  {
    id: 'dict-9',
    word: 'karier',
    nonStandard: ['karir'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Perkembangan dan kemajuan dalam kehidupan, pekerjaan, atau jabatan seseorang',
    pronunciation: 'ka-ri-er',
    etymology: 'Dari bahasa Belanda "carrière"',
    examples: {
      formal: 'Pengembangan karier karyawan menjadi prioritas perusahaan.',
      informal: 'Kariernya lagi naik daun sekarang.',
    },
    notes: 'Penulisan yang benar adalah "karier" dengan huruf "e", bukan "karir".',
  },
  {
    id: 'dict-10',
    word: 'kreativitas',
    nonStandard: ['kreatifitas'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Kemampuan untuk mencipta; daya cipta',
    pronunciation: 'kre-a-ti-vi-tas',
    etymology: 'Dari bahasa Inggris "creativity"',
    synonyms: ['daya cipta', 'kemampuan berkreasi'],
    examples: {
      formal: 'Kreativitas siswa perlu diasah melalui kegiatan ekstrakurikuler.',
      informal: 'Kreativitasnya keren banget, bikin kagum!',
    },
    notes: 'Penulisan yang benar adalah "kreativitas" dengan huruf "v", bukan "kreatifitas".',
  },

  // === KATA KERJA UMUM ===
  {
    id: 'dict-11',
    word: 'mengubah',
    nonStandard: ['merubah'],
    category: 'kata_dasar',
    partOfSpeech: 'verba',
    definition: 'Menjadikan lain dari semula; menukar bentuk',
    pronunciation: 'meng-u-bah',
    synonyms: ['mengganti', 'memodifikasi'],
    examples: {
      formal: 'Pemerintah berencana mengubah kebijakan fiskal.',
      informal: 'Aku mau mengubah gaya rambutku.',
    },
    notes: 'Kata dasar adalah "ubah", sehingga bentuk yang benar adalah "mengubah", bukan "merubah". "Rubah" adalah nama hewan.',
    relatedWords: ['perubahan', 'berubah', 'diubah'],
  },
  {
    id: 'dict-12',
    word: 'menerjemahkan',
    nonStandard: ['menterjemahkan'],
    category: 'kata_dasar',
    partOfSpeech: 'verba',
    definition: 'Menyalin atau memindahkan dari satu bahasa ke bahasa lain',
    pronunciation: 'me-ner-je-mah-kan',
    synonyms: ['mengalihbahasakan'],
    examples: {
      formal: 'Penerjemah tersumpah bertugas menerjemahkan dokumen resmi.',
      informal: 'Bisa tolong terjemahkan ini ke bahasa Inggris?',
    },
    notes: 'Huruf "t" pada kata dasar "terjemah" luluh menjadi "n" karena hukum peluluhan.',
    relatedWords: ['terjemahan', 'penerjemah'],
  },
  {
    id: 'dict-13',
    word: 'memengaruhi',
    nonStandard: ['mempengaruhi'],
    category: 'kata_dasar',
    partOfSpeech: 'verba',
    definition: 'Memberikan pengaruh kepada sesuatu atau seseorang',
    pronunciation: 'me-me-nga-ru-hi',
    synonyms: ['berdampak pada'],
    examples: {
      formal: 'Kebijakan moneter dapat memengaruhi inflasi.',
      informal: 'Jangan mau dipengaruhi omongan orang.',
    },
    notes: 'Kata dasar adalah "pengaruh", awalan me- + pengaruh = memengaruhi. Huruf "p" luluh.',
    relatedWords: ['pengaruh', 'berpengaruh', 'terpengaruh'],
  },

  // === KATA DEPAN DAN AWALAN ===
  {
    id: 'dict-14',
    word: 'di mana',
    nonStandard: ['dimana'],
    category: 'kata_dasar',
    partOfSpeech: 'pronomina',
    definition: 'Kata tanya untuk menanyakan tempat',
    pronunciation: 'di ma-na',
    examples: {
      formal: 'Di mana letak perpustakaan universitas?',
      informal: 'Di mana sih kamu sekarang?',
    },
    notes: '"Di mana" ditulis terpisah karena "di" adalah kata depan yang menunjukkan tempat.',
    relatedWords: ['ke mana', 'dari mana'],
  },
  {
    id: 'dict-15',
    word: 'ke mana',
    nonStandard: ['kemana'],
    category: 'kata_dasar',
    partOfSpeech: 'pronomina',
    definition: 'Kata tanya untuk menanyakan arah atau tujuan',
    pronunciation: 'ke ma-na',
    examples: {
      formal: 'Ke mana Anda akan pergi setelah ini?',
      informal: 'Mau ke mana nih weekend?',
    },
    notes: '"Ke mana" ditulis terpisah karena "ke" adalah kata depan yang menunjukkan arah.',
    relatedWords: ['di mana', 'dari mana'],
  },

  // === KATA UMUM SEHARI-HARI ===
  {
    id: 'dict-16',
    word: 'tidak',
    nonStandard: ['nggak', 'gak', 'enggak', 'tak'],
    category: 'kata_dasar',
    partOfSpeech: 'adverbia',
    definition: 'Kata untuk menyatakan pengingkaran, penolakan, atau penyangkalan',
    pronunciation: 'ti-dak',
    antonyms: ['ya', 'iya'],
    examples: {
      formal: 'Saya tidak setuju dengan keputusan tersebut.',
      informal: 'Nggak mau, ah. Capek.',
    },
    notes: 'Bentuk baku adalah "tidak". Bentuk "nggak", "gak", "enggak" hanya untuk percakapan informal.',
  },
  {
    id: 'dict-17',
    word: 'sudah',
    nonStandard: ['udah', 'dah'],
    category: 'kata_dasar',
    partOfSpeech: 'adverbia',
    definition: 'Telah berlangsung atau terjadi; selesai',
    pronunciation: 'su-dah',
    synonyms: ['telah'],
    antonyms: ['belum'],
    examples: {
      formal: 'Laporan sudah diserahkan kepada pimpinan.',
      informal: 'Udah makan belum?',
    },
    notes: 'Bentuk baku adalah "sudah". Bentuk "udah" hanya untuk percakapan informal.',
  },
  {
    id: 'dict-18',
    word: 'sangat',
    nonStandard: ['banget', 'amat'],
    category: 'kata_dasar',
    partOfSpeech: 'adverbia',
    definition: 'Menyatakan tingkat yang tinggi; amat',
    pronunciation: 'sa-ngat',
    synonyms: ['amat', 'terlalu'],
    examples: {
      formal: 'Kontribusi Anda sangat berarti bagi perusahaan.',
      informal: 'Makanannya enak banget!',
    },
    notes: '"Sangat" dan "amat" adalah bentuk baku. "Banget" hanya untuk percakapan informal.',
  },
  {
    id: 'dict-19',
    word: 'begitu',
    nonStandard: ['gitu'],
    category: 'kata_dasar',
    partOfSpeech: 'adverbia',
    definition: 'Demikian; seperti itu',
    pronunciation: 'be-gi-tu',
    synonyms: ['demikian'],
    examples: {
      formal: 'Begitu pula halnya dengan masalah pendidikan.',
      informal: 'Oh gitu ya, baru tau.',
    },
    notes: 'Bentuk baku adalah "begitu". "Gitu" hanya untuk percakapan informal.',
  },
  {
    id: 'dict-20',
    word: 'bagaimana',
    nonStandard: ['gimana'],
    category: 'kata_dasar',
    partOfSpeech: 'pronomina',
    definition: 'Kata tanya untuk menanyakan cara, keadaan, atau pendapat',
    pronunciation: 'ba-gai-ma-na',
    examples: {
      formal: 'Bagaimana pendapat Anda mengenai proposal ini?',
      informal: 'Gimana kabarnya?',
    },
    notes: 'Bentuk baku adalah "bagaimana". "Gimana" hanya untuk percakapan informal.',
  },

  // === KATA HUBUNG ===
  {
    id: 'dict-21',
    word: 'sehingga',
    nonStandard: ['hingga'],
    category: 'kata_dasar',
    partOfSpeech: 'konjungsi',
    definition: 'Kata penghubung untuk menyatakan akibat',
    pronunciation: 'se-hing-ga',
    synonyms: ['maka', 'akibatnya'],
    examples: {
      formal: 'Curah hujan tinggi sehingga terjadi banjir di beberapa wilayah.',
      informal: 'Telat bangun sehingga ketinggalan kereta.',
    },
    notes: '"Sehingga" digunakan untuk menunjukkan akibat. "Hingga" lebih tepat untuk menunjukkan batas.',
  },
  {
    id: 'dict-22',
    word: 'tetapi',
    nonStandard: ['tapi'],
    category: 'kata_dasar',
    partOfSpeech: 'konjungsi',
    definition: 'Kata penghubung untuk menyatakan pertentangan',
    pronunciation: 'te-ta-pi',
    synonyms: ['namun', 'akan tetapi'],
    examples: {
      formal: 'Proposal telah diajukan, tetapi belum mendapat persetujuan.',
      informal: 'Mau pergi, tapi hujan.',
    },
    notes: 'Bentuk baku adalah "tetapi". "Tapi" dapat digunakan dalam konteks semi-formal.',
  },

  // === KATA SIFAT ===
  {
    id: 'dict-23',
    word: 'efektif',
    nonStandard: ['efectif', 'efektip'],
    category: 'kata_serapan',
    partOfSpeech: 'adjektiva',
    definition: 'Ada efeknya; dapat membawa hasil; berhasil guna',
    pronunciation: 'e-fek-tif',
    etymology: 'Dari bahasa Inggris "effective"',
    synonyms: ['berhasil guna', 'manjur'],
    antonyms: ['tidak efektif'],
    examples: {
      formal: 'Metode pembelajaran ini terbukti efektif meningkatkan pemahaman siswa.',
      informal: 'Obatnya efektif banget, langsung sembuh.',
    },
    relatedWords: ['efektivitas', 'keefektifan'],
  },
  {
    id: 'dict-24',
    word: 'signifikan',
    nonStandard: ['significant'],
    category: 'kata_serapan',
    partOfSpeech: 'adjektiva',
    definition: 'Penting; berarti; memiliki pengaruh nyata',
    pronunciation: 'sig-ni-fi-kan',
    etymology: 'Dari bahasa Inggris "significant"',
    synonyms: ['berarti', 'penting'],
    examples: {
      formal: 'Terdapat perbedaan signifikan antara kedua kelompok.',
      informal: 'Perubahannya signifikan banget, keliatan beda.',
    },
    relatedWords: ['signifikansi'],
  },
  {
    id: 'dict-25',
    word: 'komprehensif',
    nonStandard: ['komprehensive'],
    category: 'kata_serapan',
    partOfSpeech: 'adjektiva',
    definition: 'Bersifat mampu menangkap dengan baik; luas dan lengkap',
    pronunciation: 'kom-pre-hen-sif',
    etymology: 'Dari bahasa Inggris "comprehensive"',
    synonyms: ['lengkap', 'menyeluruh'],
    examples: {
      formal: 'Diperlukan kajian komprehensif sebelum mengambil keputusan.',
      informal: 'Penjelasannya komprehensif banget, jadi paham.',
    },
  },

  // === IDIOM DAN UNGKAPAN ===
  {
    id: 'dict-26',
    word: 'banting tulang',
    category: 'idiom',
    partOfSpeech: 'verba',
    definition: 'Bekerja keras',
    examples: {
      formal: 'Petani harus banting tulang untuk memenuhi kebutuhan hidup.',
      informal: 'Ayah banting tulang buat biayain sekolah kita.',
    },
    synonyms: ['bekerja keras', 'membanting tulang'],
    notes: 'Idiom ini menggambarkan usaha keras yang dilakukan seseorang.',
  },
  {
    id: 'dict-27',
    word: 'buah bibir',
    category: 'idiom',
    partOfSpeech: 'nomina',
    definition: 'Bahan pembicaraan orang banyak',
    examples: {
      formal: 'Kasus korupsi itu menjadi buah bibir masyarakat.',
      informal: 'Gosip itu jadi buah bibir di kantor.',
    },
    synonyms: ['bahan pembicaraan', 'topik hangat'],
  },
  {
    id: 'dict-28',
    word: 'gulung tikar',
    category: 'idiom',
    partOfSpeech: 'verba',
    definition: 'Bangkrut; berhenti menjalankan usaha karena rugi',
    examples: {
      formal: 'Banyak usaha kecil gulung tikar akibat pandemi.',
      informal: 'Tokonya gulung tikar karena sepi pembeli.',
    },
    synonyms: ['bangkrut', 'tutup usaha'],
  },
  {
    id: 'dict-29',
    word: 'kambing hitam',
    category: 'idiom',
    partOfSpeech: 'nomina',
    definition: 'Orang yang dipersalahkan atas kesalahan orang lain',
    examples: {
      formal: 'Jangan jadikan dia kambing hitam atas kegagalan proyek ini.',
      informal: 'Gue dijadiin kambing hitam terus, padahal bukan salah gue.',
    },
    synonyms: ['tumbal', 'sasaran kesalahan'],
  },
  {
    id: 'dict-30',
    word: 'tangan kanan',
    category: 'idiom',
    partOfSpeech: 'nomina',
    definition: 'Orang kepercayaan; pembantu utama',
    examples: {
      formal: 'Ia adalah tangan kanan direktur dalam menjalankan perusahaan.',
      informal: 'Dia tangan kanannya bos, jadi punya pengaruh.',
    },
    synonyms: ['orang kepercayaan', 'asisten utama'],
  },

  // === KATA FORMAL DAN AKADEMIK ===
  {
    id: 'dict-31',
    word: 'hipotesis',
    nonStandard: ['hipotesa'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Anggapan dasar yang perlu dibuktikan kebenarannya',
    pronunciation: 'hi-po-te-sis',
    etymology: 'Dari bahasa Yunani "hypothesis"',
    examples: {
      formal: 'Hipotesis penelitian harus diuji melalui eksperimen.',
      informal: 'Hipotesisnya sih gitu, tapi belum pasti.',
    },
    relatedWords: ['berhipotesis', 'hipotetis'],
    notes: 'Bentuk baku adalah "hipotesis", bukan "hipotesa".',
  },
  {
    id: 'dict-32',
    word: 'diagnosis',
    nonStandard: ['diagnosa'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Penentuan jenis penyakit dengan meneliti gejala-gejalanya',
    pronunciation: 'di-ag-no-sis',
    etymology: 'Dari bahasa Yunani "diagnosis"',
    examples: {
      formal: 'Diagnosis dokter menunjukkan pasien menderita diabetes.',
      informal: 'Diagnosisnya apa, dok?',
    },
    relatedWords: ['mendiagnosis', 'diagnostik'],
    notes: 'Bentuk baku adalah "diagnosis", bukan "diagnosa".',
  },
  {
    id: 'dict-33',
    word: 'standardisasi',
    nonStandard: ['standarisasi'],
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Penyesuaian bentuk, ukuran, kualitas dengan standar',
    pronunciation: 'stan-dar-di-sa-si',
    etymology: 'Dari bahasa Inggris "standardization"',
    examples: {
      formal: 'Standardisasi produk diperlukan untuk menjamin kualitas.',
      informal: 'Perlu standardisasi biar seragam semua.',
    },
    relatedWords: ['standar', 'menstandardisasi'],
    notes: 'Bentuk baku adalah "standardisasi", bukan "standarisasi".',
  },

  // === KATA SLANG MODERN ===
  {
    id: 'dict-34',
    word: 'viral',
    category: 'slang',
    partOfSpeech: 'adjektiva',
    definition: 'Menyebar dengan cepat dan luas, terutama di media sosial',
    pronunciation: 'vi-ral',
    etymology: 'Dari bahasa Inggris "viral"',
    examples: {
      formal: 'Konten tersebut menjadi viral dan mendapat jutaan penayangan.',
      informal: 'Videonya viral banget di TikTok!',
    },
    notes: 'Kata ini sudah umum digunakan dalam bahasa Indonesia, terutama dalam konteks media sosial.',
  },
  {
    id: 'dict-35',
    word: 'trending',
    category: 'slang',
    partOfSpeech: 'adjektiva',
    definition: 'Sedang menjadi tren atau topik yang banyak dibicarakan',
    pronunciation: 'tren-ding',
    etymology: 'Dari bahasa Inggris "trending"',
    examples: {
      formal: 'Topik tersebut menjadi trending di berbagai platform media sosial.',
      informal: 'Hastag-nya trending nomor satu!',
    },
    notes: 'Alternatif baku: "sedang tren" atau "menjadi tren".',
  },

  // === KATA BARU/MODERN ===
  {
    id: 'dict-36',
    word: 'daring',
    category: 'kata_majemuk',
    partOfSpeech: 'adjektiva',
    definition: 'Dalam jaringan; terhubung melalui internet (online)',
    pronunciation: 'da-ring',
    etymology: 'Akronim dari "dalam jaringan"',
    antonyms: ['luring'],
    examples: {
      formal: 'Pembelajaran daring dilaksanakan selama masa pandemi.',
      informal: 'Kelasnya daring aja, nggak perlu dateng.',
    },
    notes: '"Daring" adalah padanan Indonesia untuk "online".',
  },
  {
    id: 'dict-37',
    word: 'luring',
    category: 'kata_majemuk',
    partOfSpeech: 'adjektiva',
    definition: 'Luar jaringan; tidak terhubung internet (offline)',
    pronunciation: 'lu-ring',
    etymology: 'Akronim dari "luar jaringan"',
    antonyms: ['daring'],
    examples: {
      formal: 'Kegiatan luring sudah mulai dilaksanakan kembali.',
      informal: 'Besok kelas luring, harus dateng ke kampus.',
    },
    notes: '"Luring" adalah padanan Indonesia untuk "offline".',
  },
  {
    id: 'dict-38',
    word: 'warganet',
    category: 'kata_majemuk',
    partOfSpeech: 'nomina',
    definition: 'Pengguna internet; netizen',
    pronunciation: 'war-ga-net',
    etymology: 'Gabungan kata "warga" dan "internet"',
    examples: {
      formal: 'Warganet memberikan respons positif terhadap kebijakan tersebut.',
      informal: 'Warganet pada heboh bahas berita itu.',
    },
    notes: '"Warganet" adalah padanan Indonesia untuk "netizen".',
  },
  {
    id: 'dict-39',
    word: 'gawai',
    category: 'kata_serapan',
    partOfSpeech: 'nomina',
    definition: 'Peranti elektronik atau mekanik dengan fungsi praktis; gadget',
    pronunciation: 'ga-wai',
    examples: {
      formal: 'Penggunaan gawai di kalangan anak-anak perlu diawasi.',
      informal: 'Gawai baru nih, keren kan?',
    },
    notes: '"Gawai" adalah padanan Indonesia untuk "gadget".',
  },
  {
    id: 'dict-40',
    word: 'unggah',
    category: 'kata_dasar',
    partOfSpeech: 'verba',
    definition: 'Memindahkan data atau berkas dari komputer lokal ke sistem lain; upload',
    pronunciation: 'ung-gah',
    antonyms: ['unduh'],
    examples: {
      formal: 'Peserta diminta mengunggah dokumen pendaftaran ke portal.',
      informal: 'Aku mau unggah foto dulu di Instagram.',
    },
    relatedWords: ['mengunggah', 'diunggah', 'pengunggahan'],
    notes: '"Unggah" adalah padanan Indonesia untuk "upload".',
  },
  {
    id: 'dict-41',
    word: 'unduh',
    category: 'kata_dasar',
    partOfSpeech: 'verba',
    definition: 'Mengambil data atau berkas dari sistem lain ke komputer lokal; download',
    pronunciation: 'un-duh',
    antonyms: ['unggah'],
    examples: {
      formal: 'Formulir dapat diunduh melalui situs web resmi.',
      informal: 'Unduh dulu aplikasinya, baru bisa login.',
    },
    relatedWords: ['mengunduh', 'diunduh', 'pengunduhan'],
    notes: '"Unduh" adalah padanan Indonesia untuk "download".',
  },

  // === KATA DENGAN PENGGUNAAN SERING SALAH ===
  {
    id: 'dict-42',
    word: 'antarkota',
    nonStandard: ['antar kota', 'antar-kota'],
    category: 'kata_majemuk',
    partOfSpeech: 'adjektiva',
    definition: 'Dari satu kota ke kota lain',
    pronunciation: 'an-tar-ko-ta',
    examples: {
      formal: 'Bus antarkota beroperasi mulai pukul 06.00.',
      informal: 'Naik bus antarkota aja, lebih murah.',
    },
    notes: 'Awalan "antar-" ditulis serangkai jika diikuti kata yang bukan nama diri.',
    relatedWords: ['antarprovinsi', 'antarnegara', 'antarpulau'],
  },
  {
    id: 'dict-43',
    word: 'pascasarjana',
    nonStandard: ['pasca sarjana', 'pasca-sarjana'],
    category: 'kata_majemuk',
    partOfSpeech: 'nomina',
    definition: 'Jenjang pendidikan setelah sarjana (S2, S3)',
    pronunciation: 'pas-ca-sar-ja-na',
    examples: {
      formal: 'Program pascasarjana menerima pendaftaran mahasiswa baru.',
      informal: 'Mau lanjut pascasarjana tahun depan.',
    },
    notes: 'Awalan "pasca-" ditulis serangkai.',
    relatedWords: ['pascapanen', 'pascabencana'],
  },
  {
    id: 'dict-44',
    word: 'nonaktif',
    nonStandard: ['non aktif', 'non-aktif'],
    category: 'kata_majemuk',
    partOfSpeech: 'adjektiva',
    definition: 'Tidak aktif; dalam keadaan tidak bekerja',
    pronunciation: 'non-ak-tif',
    antonyms: ['aktif'],
    examples: {
      formal: 'Pegawai tersebut di-nonaktif-kan sementara.',
      informal: 'Akunnya nonaktif, nggak bisa login.',
    },
    notes: 'Awalan "non-" ditulis serangkai.',
  },
]

// Helper functions
export const searchDictionary = (query: string): DictionaryEntry[] => {
  const lowerQuery = query.toLowerCase().trim()
  if (!lowerQuery) return []

  return dictionaryData.filter(entry => {
    // Search in main word
    if (entry.word.toLowerCase().includes(lowerQuery)) return true

    // Search in non-standard forms
    if (entry.nonStandard?.some(ns => ns.toLowerCase().includes(lowerQuery))) return true

    // Search in definition
    if (entry.definition.toLowerCase().includes(lowerQuery)) return true

    // Search in synonyms
    if (entry.synonyms?.some(s => s.toLowerCase().includes(lowerQuery))) return true

    return false
  })
}

export const getDictionaryEntry = (id: string): DictionaryEntry | undefined => {
  return dictionaryData.find(entry => entry.id === id)
}

export const getEntriesByCategory = (category: DictionaryEntry['category']): DictionaryEntry[] => {
  return dictionaryData.filter(entry => entry.category === category)
}

export const getEntriesWithNonStandard = (): DictionaryEntry[] => {
  return dictionaryData.filter(entry => entry.nonStandard && entry.nonStandard.length > 0)
}

export const getRandomEntries = (count: number): DictionaryEntry[] => {
  const shuffled = [...dictionaryData].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}
