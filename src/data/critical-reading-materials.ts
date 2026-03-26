// Materi Pembelajaran untuk Kursus Membaca Kritis
// Konten untuk menganalisis dan memahami teks akademik

import type { LearningMaterial } from './learning-content'

export const criticalReadingMaterials: LearningMaterial[] = [
  // Lesson 1: Pengantar Membaca Kritis
  {
    id: 'cr-mat-1',
    lessonId: 'cr-1',
    title: 'Pengantar Membaca Kritis',
    content: [
      {
        type: 'heading',
        content: 'A. Apa itu Membaca Kritis?'
      },
      {
        type: 'text',
        content: 'Membaca kritis adalah proses aktif menganalisis, mengevaluasi, dan menginterpretasi teks secara mendalam. Berbeda dengan membaca biasa yang hanya mencari informasi, membaca kritis melibatkan pertanyaan, evaluasi argumen, dan refleksi.'
      },
      {
        type: 'heading',
        content: 'B. Perbedaan Membaca Pasif dan Aktif'
      },
      {
        type: 'table',
        content: 'Perbandingan',
        tableData: {
          header: ['Membaca Pasif', 'Membaca Kritis (Aktif)'],
          rows: [
            ['Menerima informasi begitu saja', 'Mengevaluasi dan mempertanyakan'],
            ['Fokus pada fakta saja', 'Mencari makna dan implikasi'],
            ['Tidak ada interaksi dengan teks', 'Dialog aktif dengan teks'],
            ['Membaca sekali selesai', 'Membaca ulang dan merenungkan'],
            ['Tidak membuat catatan', 'Membuat anotasi dan catatan']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Keterampilan Membaca Kritis'
      },
      {
        type: 'list',
        content: 'Kemampuan yang diperlukan:',
        items: [
          'Mengidentifikasi ide pokok dan pendukung',
          'Mengenali argumen dan bukti',
          'Mengevaluasi kredibilitas sumber',
          'Membedakan fakta dan opini',
          'Mengidentifikasi bias dan asumsi',
          'Membuat inferensi dan kesimpulan',
          'Menghubungkan dengan pengetahuan sebelumnya',
          'Mensintesis informasi dari berbagai sumber'
        ]
      },
      {
        type: 'heading',
        content: 'D. Pertanyaan Kritis saat Membaca'
      },
      {
        type: 'list',
        content: 'Pertanyaan yang harus diajukan:',
        items: [
          'Apa tujuan penulis menulis teks ini?',
          'Siapa target pembaca teks ini?',
          'Apa argumen utama penulis?',
          'Bukti apa yang mendukung argumen?',
          'Apakah bukti tersebut valid dan relevan?',
          'Adakah perspektif yang tidak dibahas?',
          'Bagaimana hubungannya dengan sumber lain?'
        ]
      },
      {
        type: 'tip',
        content: 'Tips: Selalu baca dengan pensil di tangan. Buat tanda, garis bawah poin penting, dan tulis pertanyaan di margin.'
      }
    ]
  },

  // Lesson 2: Mengidentifikasi Ide Pokok
  {
    id: 'cr-mat-2',
    lessonId: 'cr-2',
    title: 'Menemukan Ide Pokok',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Ide Pokok'
      },
      {
        type: 'text',
        content: 'Ide pokok (main idea) adalah gagasan utama yang ingin disampaikan penulis dalam sebuah teks. Ide pokok biasanya didukung oleh ide-ide penjelas atau pendukung.'
      },
      {
        type: 'heading',
        content: 'B. Letak Ide Pokok dalam Paragraf'
      },
      {
        type: 'table',
        content: 'Posisi Ide Pokok',
        tableData: {
          header: ['Posisi', 'Keterangan', 'Nama'],
          rows: [
            ['Awal paragraf', 'Kalimat pertama adalah ide pokok', 'Deduktif'],
            ['Akhir paragraf', 'Kalimat terakhir adalah ide pokok', 'Induktif'],
            ['Awal dan akhir', 'Diulang di awal dan akhir', 'Campuran'],
            ['Tengah paragraf', 'Terselip di tengah kalimat penjelas', 'Ineratif'],
            ['Tersembunyi', 'Tidak tertulis eksplisit, harus disimpulkan', 'Implisit']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Teknik Menemukan Ide Pokok'
      },
      {
        type: 'list',
        content: 'Langkah-langkah:',
        items: [
          'Baca keseluruhan paragraf terlebih dahulu',
          'Identifikasi kata-kata yang berulang atau ditekankan',
          'Cari kalimat yang bersifat umum/general',
          'Periksa apakah kalimat lain menjelaskan/mendukung kalimat tersebut',
          'Jika tidak ada kalimat yang cocok, simpulkan sendiri'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Analisis:\n\n"Polusi udara di kota-kota besar Indonesia semakin mengkhawatirkan. [1] Data BMKG menunjukkan tingkat polusi Jakarta meningkat 20% dalam 5 tahun terakhir. [2] Surabaya dan Bandung juga mengalami peningkatan serupa. [3] Dampaknya, penyakit pernapasan meningkat drastis. [4]"\n\nIde Pokok: Kalimat [1] - "Polusi udara di kota-kota besar Indonesia semakin mengkhawatirkan."\nKalimat [2], [3], [4] adalah penjelas yang mendukung ide pokok.'
      },
      {
        type: 'heading',
        content: 'D. Ide Pokok vs Judul'
      },
      {
        type: 'text',
        content: 'Judul seringkali bukan ide pokok. Judul adalah label atau penanda teks, sedangkan ide pokok adalah gagasan utama yang dikembangkan dalam teks. Judul bisa membantu mengidentifikasi topik, tetapi ide pokok memberikan pernyataan lengkap tentang topik tersebut.'
      }
    ]
  },

  // Lesson 3: Membedakan Fakta dan Opini
  {
    id: 'cr-mat-3',
    lessonId: 'cr-3',
    title: 'Fakta vs Opini',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Fakta'
      },
      {
        type: 'text',
        content: 'Fakta adalah pernyataan yang dapat dibuktikan kebenarannya melalui pengamatan, pengukuran, atau sumber terpercaya. Fakta bersifat objektif dan tidak berubah karena pendapat orang.'
      },
      {
        type: 'heading',
        content: 'B. Pengertian Opini'
      },
      {
        type: 'text',
        content: 'Opini adalah pendapat, pandangan, atau penilaian seseorang terhadap sesuatu. Opini bersifat subjektif dan bisa berbeda antar individu.'
      },
      {
        type: 'table',
        content: 'Perbandingan Fakta dan Opini',
        tableData: {
          header: ['Fakta', 'Opini'],
          rows: [
            ['Dapat dibuktikan', 'Berdasarkan pendapat'],
            ['Objektif', 'Subjektif'],
            ['Universal (tidak berubah)', 'Relatif (bisa berbeda)'],
            ['Ada data/bukti', 'Berdasarkan nilai/keyakinan'],
            ['Menggunakan angka/tanggal', 'Menggunakan kata sifat evaluatif']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Penanda Linguistik'
      },
      {
        type: 'list',
        content: 'Kata penanda opini:',
        items: [
          'Menurut saya/pendapat saya...',
          'Saya rasa/pikir...',
          'Mungkin, sepertinya, tampaknya...',
          'Seharusnya, sebaiknya...',
          'Kata sifat evaluatif: bagus, buruk, indah, jelek',
          'Perbandingan subjektif: lebih baik, terbaik, terburuk'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Identifikasi:\n\n[FAKTA] Indonesia memiliki lebih dari 17.000 pulau.\n[OPINI] Indonesia adalah negara terindah di dunia.\n[FAKTA] Jakarta adalah ibu kota Indonesia.\n[OPINI] Menurut saya, Jakarta terlalu padat.\n[FAKTA] Suhu rata-rata Jakarta adalah 28°C.\n[OPINI] Cuaca Jakarta sangat tidak nyaman.'
      },
      {
        type: 'warning',
        content: 'Perhatian: Opini yang diklaim sebagai fakta disebut "opini tersamar" dan sering digunakan untuk mempengaruhi pembaca. Waspadalah terhadap frasa seperti "Jelas bahwa..." atau "Semua orang tahu..." yang sebenarnya menyembunyikan opini.'
      }
    ]
  },

  // Lesson 4: Mengevaluasi Argumen
  {
    id: 'cr-mat-4',
    lessonId: 'cr-4',
    title: 'Analisis Argumen',
    content: [
      {
        type: 'heading',
        content: 'A. Struktur Argumen'
      },
      {
        type: 'text',
        content: 'Argumen terdiri dari klaim (pernyataan yang ingin dibuktikan) dan bukti/alasan (pendukung klaim). Argumen yang baik memiliki hubungan logis antara klaim dan bukti.'
      },
      {
        type: 'list',
        content: 'Komponen argumen:',
        items: [
          'Klaim/Tesis - Pernyataan utama yang ingin dibuktikan',
          'Premis/Bukti - Data atau alasan yang mendukung klaim',
          'Asumsi - Kepercayaan yang menghubungkan bukti dengan klaim',
          'Kesimpulan - Hasil akhir dari argumen'
        ]
      },
      {
        type: 'heading',
        content: 'B. Jenis Bukti'
      },
      {
        type: 'table',
        content: 'Tipe Bukti',
        tableData: {
          header: ['Jenis', 'Keterangan', 'Kekuatan'],
          rows: [
            ['Data statistik', 'Angka dari penelitian', 'Kuat jika valid'],
            ['Contoh spesifik', 'Kasus nyata', 'Sedang'],
            ['Testimoni ahli', 'Pendapat pakar', 'Tergantung kredibilitas'],
            ['Analogi', 'Perbandingan dengan kasus serupa', 'Lemah'],
            ['Anekdot', 'Cerita personal', 'Lemah untuk generalisasi']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Kesalahan Logika (Fallacy)'
      },
      {
        type: 'list',
        content: 'Kesalahan umum dalam argumen:',
        items: [
          'Ad Hominem - Menyerang pribadi, bukan argumen',
          'Strawman - Mendistorsi argumen lawan',
          'Generalisasi tergesa - Kesimpulan dari sampel kecil',
          'False Dichotomy - Menyederhanakan menjadi dua pilihan',
          'Appeal to Authority - Mengklaim benar karena dikatakan ahli',
          'Slippery Slope - Melebih-lebihkan konsekuensi',
          'Circular Reasoning - Alasan sama dengan kesimpulan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Analisis Argumen:\n\nKlaim: "Larangan plastik sekali pakai harus diberlakukan di seluruh Indonesia."\n\nBukti 1: Data menunjukkan Indonesia penghasil sampah plastik terbesar kedua di dunia. [Statistik - kuat]\n\nBukti 2: Banyak negara maju sudah melarang plastik sekali pakai. [Contoh - sedang]\n\nBukti 3: Plastik membutuhkan 450 tahun untuk terurai. [Fakta ilmiah - kuat]\n\nEvaluasi: Argumen cukup kuat dengan kombinasi bukti statistik dan fakta ilmiah.'
      }
    ]
  },

  // Lesson 5: Mengidentifikasi Bias
  {
    id: 'cr-mat-5',
    lessonId: 'cr-5',
    title: 'Mengenali Bias dalam Teks',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Bias'
      },
      {
        type: 'text',
        content: 'Bias adalah kecenderungan atau prasangka yang mempengaruhi cara penyajian informasi. Bias bisa disengaja atau tidak, dan setiap penulis memiliki perspektif tertentu yang mempengaruhi tulisannya.'
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Bias'
      },
      {
        type: 'table',
        content: 'Tipe Bias',
        tableData: {
          header: ['Jenis Bias', 'Keterangan', 'Contoh'],
          rows: [
            ['Bias politik', 'Mendukung ideologi tertentu', 'Media partisan'],
            ['Bias konfirmasi', 'Memilih info yang sesuai keyakinan', 'Penelitian selektif'],
            ['Bias gender', 'Stereotip berdasarkan gender', 'Generalisasi profesi'],
            ['Bias budaya', 'Menilai dari sudut budaya sendiri', 'Etnosentrisme'],
            ['Bias sumber', 'Mengutip sumber yang sepihak', 'Hanya mengutip pendukung']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Tanda-tanda Bias'
      },
      {
        type: 'list',
        content: 'Indikator teks bias:',
        items: [
          'Pilihan kata yang emotif atau bermuatan',
          'Hanya menyajikan satu sisi perspektif',
          'Mengabaikan bukti yang bertentangan',
          'Generalisasi berlebihan',
          'Penggunaan stereotip',
          'Sumber yang tidak seimbang',
          'Nada yang sangat emosional'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Identifikasi Bias:\n\nNetral: "Kebijakan baru memiliki pendukung dan penentang."\nBias: "Kebijakan kontroversial ini dikritik keras oleh para ahli."\n\nNetral: "Penelitian menunjukkan hasil beragam."\nBias: "Penelitian membuktikan kebenaran teori ini."\n\nPerhatikan kata "dikritik keras" dan "membuktikan" yang menunjukkan sikap penulis.'
      },
      {
        type: 'tip',
        content: 'Tips: Baca dari berbagai sumber dengan perspektif berbeda untuk mendapatkan gambaran yang lebih seimbang tentang suatu isu.'
      }
    ]
  },

  // Lesson 6: Membaca Jurnal Ilmiah
  {
    id: 'cr-mat-6',
    lessonId: 'cr-6',
    title: 'Membaca Jurnal Ilmiah',
    content: [
      {
        type: 'heading',
        content: 'A. Struktur Jurnal Ilmiah'
      },
      {
        type: 'list',
        content: 'Komponen jurnal (IMRaD):',
        items: [
          'Introduction - Latar belakang dan tujuan penelitian',
          'Methods - Cara pengumpulan dan analisis data',
          'Results - Temuan penelitian',
          'Discussion - Interpretasi dan implikasi hasil',
          'Abstract - Ringkasan keseluruhan (di awal)',
          'References - Daftar sumber yang dikutip'
        ]
      },
      {
        type: 'heading',
        content: 'B. Strategi Membaca Jurnal'
      },
      {
        type: 'list',
        content: 'Urutan membaca yang efektif:',
        items: [
          '1. Baca judul dan abstrak untuk overview',
          '2. Lihat kesimpulan untuk temuan utama',
          '3. Baca pendahuluan untuk konteks',
          '4. Periksa metodologi jika relevan',
          '5. Baca hasil dan pembahasan secara detail',
          '6. Catat referensi yang menarik untuk dibaca'
        ]
      },
      {
        type: 'heading',
        content: 'C. Mengevaluasi Kualitas Jurnal'
      },
      {
        type: 'table',
        content: 'Kriteria Evaluasi',
        tableData: {
          header: ['Aspek', 'Pertanyaan Evaluasi'],
          rows: [
            ['Kredibilitas', 'Apakah jurnal peer-reviewed?'],
            ['Penulis', 'Apa afiliasi dan track record penulis?'],
            ['Metodologi', 'Apakah metode valid dan reliabel?'],
            ['Sampel', 'Apakah sampel cukup dan representatif?'],
            ['Hasil', 'Apakah hasil konsisten dengan metode?'],
            ['Sitasi', 'Berapa kali artikel ini dikutip?']
          ]
        }
      },
      {
        type: 'warning',
        content: 'Perhatian: Tidak semua jurnal memiliki kualitas sama. Prioritaskan jurnal terindeks (Scopus, WoS) dan hindari jurnal predator yang tidak melalui peer review ketat.'
      }
    ]
  },

  // Lesson 7: Sintesis Informasi
  {
    id: 'cr-mat-7',
    lessonId: 'cr-7',
    title: 'Mensintesis Informasi',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Sintesis'
      },
      {
        type: 'text',
        content: 'Sintesis adalah proses menggabungkan informasi dari berbagai sumber untuk menghasilkan pemahaman baru yang lebih komprehensif. Berbeda dengan merangkum yang hanya menyingkat satu sumber.'
      },
      {
        type: 'heading',
        content: 'B. Langkah-langkah Sintesis'
      },
      {
        type: 'list',
        content: 'Proses sintesis:',
        items: [
          '1. Kumpulkan sumber-sumber relevan',
          '2. Baca dan pahami setiap sumber',
          '3. Identifikasi tema atau pola umum',
          '4. Bandingkan persamaan dan perbedaan',
          '5. Evaluasi kekuatan setiap argumen',
          '6. Integrasikan menjadi narasi kohesif',
          '7. Kembangkan kesimpulan atau insight baru'
        ]
      },
      {
        type: 'heading',
        content: 'C. Teknik Organisasi Sintesis'
      },
      {
        type: 'table',
        content: 'Pola Organisasi',
        tableData: {
          header: ['Pola', 'Keterangan', 'Cocok untuk'],
          rows: [
            ['Tematis', 'Dikelompokkan berdasarkan tema', 'Topik kompleks'],
            ['Kronologis', 'Diurutkan berdasarkan waktu', 'Perkembangan historis'],
            ['Perbandingan', 'Membandingkan perspektif', 'Isu kontroversial'],
            ['Sebab-akibat', 'Menghubungkan kausalitas', 'Analisis masalah'],
            ['Problem-solusi', 'Masalah dan penyelesaian', 'Rekomendasi kebijakan']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Sintesis vs Ringkasan:\n\nRingkasan (per sumber):\n"Menurut A (2020), X adalah Y. Menurut B (2021), X adalah Z."\n\nSintesis (integrasi):\n"Penelitian terkini menunjukkan kesepakatan bahwa X berpengaruh terhadap Y (A, 2020; B, 2021). Namun, terdapat perbedaan pandangan mengenai mekanismenya: A menekankan faktor internal, sedangkan B menyoroti faktor eksternal."'
      }
    ]
  },

  // Lesson 8: Menulis Tinjauan Kritis
  {
    id: 'cr-mat-8',
    lessonId: 'cr-8',
    title: 'Menulis Tinjauan Kritis',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Tinjauan Kritis'
      },
      {
        type: 'text',
        content: 'Tinjauan kritis (critical review) adalah tulisan yang menganalisis dan mengevaluasi suatu karya secara objektif. Tinjauan tidak hanya merangkum, tetapi juga memberikan penilaian terhadap kekuatan dan kelemahan karya.'
      },
      {
        type: 'heading',
        content: 'B. Struktur Tinjauan Kritis'
      },
      {
        type: 'list',
        content: 'Komponen tinjauan:',
        items: [
          'Pendahuluan - Informasi bibliografis dan tesis penulis',
          'Ringkasan - Gambaran isi karya secara singkat',
          'Analisis - Pembahasan kekuatan dan kelemahan',
          'Evaluasi - Penilaian keseluruhan',
          'Kesimpulan - Rekomendasi dan refleksi'
        ]
      },
      {
        type: 'heading',
        content: 'C. Kriteria Evaluasi'
      },
      {
        type: 'list',
        content: 'Aspek yang dievaluasi:',
        items: [
          'Kejelasan argumen dan organisasi',
          'Kualitas dan relevansi bukti',
          'Orisinalitas kontribusi',
          'Kesesuaian dengan bidang ilmu',
          'Gaya penulisan dan keterbacaan',
          'Keseimbangan perspektif',
          'Implikasi dan signifikansi'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Paragraf Tinjauan Kritis:\n\n"Buku ini memberikan kontribusi signifikan dalam memahami dinamika politik lokal Indonesia. Kekuatan utamanya terletak pada kedalaman studi kasus yang disajikan, dengan data wawancara yang kaya dari 50 informan. Namun, fokus yang terbatas pada Jawa mengurangi generalisabilitas temuan ke konteks Indonesia Timur. Selain itu, perspektif gender dalam analisis masih kurang diperhatikan, padahal perempuan memainkan peran penting dalam politik lokal. Terlepas dari keterbatasan tersebut, buku ini tetap menjadi bacaan wajib bagi peneliti yang tertarik pada desentralisasi di Indonesia."'
      },
      {
        type: 'tip',
        content: 'Tips: Tinjauan kritis yang baik bersikap seimbang - tidak hanya mengkritik, tetapi juga mengakui kelebihan karya. Hindari kritik yang bersifat personal.'
      }
    ]
  }
]

// Vocabulary untuk Critical Reading
export const criticalReadingVocabularies = {
  'cr-1': [
    { id: 'crv1', word: 'Analisis', translation: 'Analysis', pronunciation: 'a-na-li-sis', example: 'Analisis data menunjukkan hasil positif.', exampleTranslation: 'The data analysis shows positive results.' },
    { id: 'crv2', word: 'Evaluasi', translation: 'Evaluation', pronunciation: 'e-va-lu-a-si', example: 'Evaluasi kritis sangat penting.', exampleTranslation: 'Critical evaluation is very important.' },
    { id: 'crv3', word: 'Inferensi', translation: 'Inference', pronunciation: 'in-fe-ren-si', example: 'Pembaca membuat inferensi dari teks.', exampleTranslation: 'Readers make inferences from the text.' }
  ],
  'cr-3': [
    { id: 'crv4', word: 'Fakta', translation: 'Fact', pronunciation: 'fak-ta', example: 'Ini adalah fakta yang dapat dibuktikan.', exampleTranslation: 'This is a verifiable fact.' },
    { id: 'crv5', word: 'Opini', translation: 'Opinion', pronunciation: 'o-pi-ni', example: 'Itu hanya opini pribadi.', exampleTranslation: 'That is just a personal opinion.' }
  ]
}

// Quiz untuk Critical Reading
export const criticalReadingQuizQuestions = {
  'cr-1': [
    { id: 'crq1', type: 'multiple_choice' as const, question: 'Membaca kritis berbeda dari membaca biasa karena...', options: ['Lebih cepat', 'Lebih lambat', 'Melibatkan evaluasi dan pertanyaan', 'Hanya fokus pada fakta'], correctAnswer: 'Melibatkan evaluasi dan pertanyaan', explanation: 'Membaca kritis adalah proses aktif yang melibatkan analisis, evaluasi, dan pertanyaan terhadap teks.', points: 15 }
  ],
  'cr-3': [
    { id: 'crq2', type: 'multiple_choice' as const, question: '"Indonesia adalah negara terindah di dunia" adalah contoh...', options: ['Fakta', 'Opini', 'Data', 'Statistik'], correctAnswer: 'Opini', explanation: '"Terindah" adalah penilaian subjektif yang tidak dapat dibuktikan secara objektif.', points: 15 },
    { id: 'crq3', type: 'multiple_choice' as const, question: 'Kata penanda opini adalah...', options: ['Berdasarkan data', 'Menurut saya', 'Jumlahnya adalah', 'Terletak di'], correctAnswer: 'Menurut saya', explanation: '"Menurut saya" menunjukkan bahwa pernyataan tersebut adalah pendapat pribadi.', points: 10 }
  ]
}

export default criticalReadingMaterials
