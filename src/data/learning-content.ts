// Konten pembelajaran lengkap untuk semua kursus
// Sumber: PUEBI, Kemendikbud, dan berbagai referensi akademik

export interface LearningMaterial {
  id: string
  lessonId: string
  title: string
  content: ContentSection[]
}

export interface ContentSection {
  type: 'text' | 'heading' | 'list' | 'example' | 'table' | 'tip' | 'warning'
  content: string
  items?: string[]
  tableData?: { header: string[]; rows: string[][] }
}

// ==========================================
// KURSUS: EYD & PUEBI (eyd-mastery)
// ==========================================

export const eydMaterials: LearningMaterial[] = [
  // Lesson 1: Huruf Kapital dan Huruf Miring
  {
    id: 'eyd-mat-1',
    lessonId: 'eyd-1',
    title: 'Huruf Kapital dan Huruf Miring',
    content: [
      {
        type: 'heading',
        content: 'A. Penggunaan Huruf Kapital'
      },
      {
        type: 'text',
        content: 'Huruf kapital atau huruf besar memiliki aturan penggunaan yang jelas dalam PUEBI (Pedoman Umum Ejaan Bahasa Indonesia). Berikut adalah aturan-aturan penggunaan huruf kapital:'
      },
      {
        type: 'list',
        content: 'Huruf kapital digunakan untuk:',
        items: [
          'Huruf pertama pada awal kalimat',
          'Huruf pertama unsur nama orang, termasuk julukan',
          'Huruf pertama pada awal kalimat dalam petikan langsung',
          'Huruf pertama setiap kata nama agama, kitab suci, dan Tuhan',
          'Huruf pertama unsur nama gelar kehormatan, keturunan, keagamaan, atau akademik yang diikuti nama orang',
          'Huruf pertama unsur nama jabatan dan pangkat yang diikuti nama orang',
          'Huruf pertama nama geografi (nama kota, negara, sungai, gunung, dll)',
          'Kata ganti "Anda"'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penggunaan huruf kapital yang benar:\n• Apa kabar? (awal kalimat)\n• Presiden Joko Widodo menghadiri acara tersebut. (nama orang + jabatan)\n• Sungai Musi terletak di Sumatera Selatan. (nama geografi)\n• "Kapan kamu datang?" tanya Ibu. (petikan langsung)\n• Saya berharap Anda sehat selalu. (kata ganti Anda)'
      },
      {
        type: 'heading',
        content: 'B. Penggunaan Huruf Miring'
      },
      {
        type: 'text',
        content: 'Huruf miring (italic) adalah gaya penulisan huruf yang condong ke kanan. Penggunaannya diatur dalam PUEBI untuk tujuan tertentu.'
      },
      {
        type: 'list',
        content: 'Huruf miring digunakan untuk:',
        items: [
          'Menuliskan judul buku, nama majalah, atau nama surat kabar yang dikutip dalam tulisan',
          'Menegaskan atau mengkhususkan huruf, bagian kata, kata, atau kelompok kata dalam kalimat',
          'Menuliskan kata atau ungkapan dalam bahasa asing atau bahasa daerah',
          'Menuliskan nama ilmiah (Latin) tumbuhan dan hewan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penggunaan huruf miring:\n• Saya membaca novel Laskar Pelangi karya Andrea Hirata.\n• Kata demokrasi berasal dari bahasa Yunani.\n• Harimau Sumatera (Panthera tigris sumatrae) terancam punah.\n• Istilah deadline sering digunakan dalam dunia kerja.'
      },
      {
        type: 'warning',
        content: 'Perhatian: Huruf tebal (bold) TIDAK dipakai untuk menegaskan kata dalam kalimat. Untuk tujuan ini, gunakan huruf miring.'
      },
      {
        type: 'tip',
        content: 'Tips: Dalam penulisan tangan, huruf miring ditandai dengan garis bawah satu kali.'
      }
    ]
  },

  // Lesson 2: Tanda Baca
  {
    id: 'eyd-mat-2',
    lessonId: 'eyd-2',
    title: 'Tanda Baca: Titik, Koma, dan Titik Koma',
    content: [
      {
        type: 'heading',
        content: 'A. Tanda Titik (.)'
      },
      {
        type: 'list',
        content: 'Tanda titik digunakan untuk:',
        items: [
          'Mengakhiri kalimat pernyataan (bukan tanya atau seru)',
          'Di belakang angka atau huruf dalam suatu bagan, ikhtisar, atau daftar',
          'Memisahkan angka jam, menit, dan detik (contoh: 10.30.45)',
          'Di antara nama penulis, judul karangan, dan tempat terbit dalam daftar pustaka',
          'Memisahkan bilangan ribuan (contoh: 1.000.000)'
        ]
      },
      {
        type: 'warning',
        content: 'Tanda titik TIDAK dipakai:\n• Di belakang alamat pengirim dan tanggal surat\n• Di belakang nama dan alamat penerima surat\n• Pada akhir judul karangan, kepala ilustrasi, atau tabel\n• Di belakang angka atau huruf dalam suatu bagan jika merupakan yang terakhir'
      },
      {
        type: 'heading',
        content: 'B. Tanda Koma (,)'
      },
      {
        type: 'list',
        content: 'Tanda koma digunakan untuk:',
        items: [
          'Memisahkan unsur-unsur dalam suatu pemerincian atau pembilangan',
          'Memisahkan anak kalimat yang mendahului induk kalimat',
          'Memisahkan petikan langsung dari bagian lain dalam kalimat',
          'Memisahkan kata seru dan kata yang dipakai sebagai sapaan',
          'Di antara nama dan alamat, bagian-bagian alamat, tempat dan tanggal',
          'Memisahkan nama orang dari gelar akademik yang mengikutinya',
          'Di muka angka desimal (contoh: 12,5 kg)'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penggunaan tanda koma:\n• Saya membeli buku, pensil, dan penghapus. (pemerincian)\n• Karena hujan deras, pertandingan ditunda. (anak kalimat di depan)\n• "Saya setuju," kata Ahmad. (petikan langsung)\n• Wah, indah sekali pemandangan ini! (kata seru)\n• Jakarta, 20 Januari 2024 (tempat dan tanggal)'
      },
      {
        type: 'heading',
        content: 'C. Tanda Titik Koma (;)'
      },
      {
        type: 'list',
        content: 'Tanda titik koma digunakan untuk:',
        items: [
          'Memisahkan bagian-bagian kalimat yang sejenis dan setara',
          'Memisahkan kalimat yang setara dalam kalimat majemuk sebagai pengganti kata penghubung',
          'Mengakhiri pernyataan perincian dalam kalimat yang berupa frasa atau kelompok kata'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penggunaan titik koma:\n• Ayah membaca koran; Ibu memasak di dapur; Adik bermain di halaman.\n• Syarat pendaftaran:\n  a. fotokopi KTP;\n  b. pas foto 3x4;\n  c. ijazah terakhir.'
      }
    ]
  },

  // Lesson 3: Penulisan Kata Depan
  {
    id: 'eyd-mat-3',
    lessonId: 'eyd-3',
    title: 'Penulisan Kata Depan di, ke, dan dari',
    content: [
      {
        type: 'heading',
        content: 'A. Perbedaan "di" sebagai Kata Depan dan Awalan'
      },
      {
        type: 'text',
        content: 'Salah satu kesalahan paling umum dalam penulisan Bahasa Indonesia adalah membedakan "di" sebagai kata depan (preposisi) dan "di-" sebagai awalan (prefiks). Keduanya memiliki aturan penulisan yang berbeda.'
      },
      {
        type: 'heading',
        content: 'B. "Di" sebagai Kata Depan (DITULIS TERPISAH)'
      },
      {
        type: 'text',
        content: '"Di" sebagai kata depan digunakan untuk menunjukkan tempat, lokasi, atau posisi. Ciri-cirinya adalah kata setelah "di" merupakan kata benda (nomina) yang menyatakan tempat.'
      },
      {
        type: 'list',
        content: 'Ciri-ciri "di" sebagai kata depan:',
        items: [
          'Diikuti oleh kata benda yang menyatakan tempat/lokasi',
          'Bisa diganti dengan kata "dari" atau "ke"',
          'Tidak bisa diubah menjadi kata kerja aktif dengan awalan me-'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penulisan yang BENAR:\n• Buku itu ada di atas meja. (bukan "diatas")\n• Ibu berbelanja di pasar. (bukan "dipasar")\n• Mereka bermain di halaman. (bukan "dihalaman")\n• Di mana kamu tinggal? (bukan "dimana")\n• Ayah bekerja di kantor. (bukan "dikantor")'
      },
      {
        type: 'heading',
        content: 'C. "Di-" sebagai Awalan (DITULIS SERANGKAI)'
      },
      {
        type: 'text',
        content: '"Di-" sebagai awalan digunakan untuk membentuk kata kerja pasif. Ciri-cirinya adalah kata setelah "di-" merupakan kata kerja.'
      },
      {
        type: 'list',
        content: 'Ciri-ciri "di-" sebagai awalan:',
        items: [
          'Diikuti oleh kata kerja (verba)',
          'Membentuk kalimat pasif',
          'Bisa diubah menjadi kata kerja aktif dengan awalan me-'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penulisan yang BENAR:\n• Buku itu dibaca oleh adik. (bukan "di baca") → aktif: membaca\n• Nasi sudah dimasak ibu. (bukan "di masak") → aktif: memasak\n• Surat itu ditulis kemarin. (bukan "di tulis") → aktif: menulis\n• Pintu dikunci ayah. (bukan "di kunci") → aktif: mengunci'
      },
      {
        type: 'table',
        content: 'Perbandingan Penulisan',
        tableData: {
          header: ['Kata Depan (Terpisah)', 'Awalan (Serangkai)'],
          rows: [
            ['di rumah', 'dirumahkan'],
            ['di atas', 'diatasi'],
            ['di dalam', 'didalami'],
            ['di mana', 'dimainkan'],
            ['di sini', 'disimpan']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips Mudah: Jika bisa diganti dengan "dari" → tulis terpisah. Jika bisa diubah ke bentuk me- → tulis serangkai.'
      },
      {
        type: 'heading',
        content: 'D. Penulisan "ke" dan "dari"'
      },
      {
        type: 'text',
        content: 'Kata depan "ke" dan "dari" SELALU ditulis terpisah dari kata yang mengikutinya.'
      },
      {
        type: 'example',
        content: 'Contoh:\n• Ibu pergi ke pasar. (bukan "kepasar")\n• Mereka datang dari Jakarta. (bukan "dariJakarta")\n• Ke mana kamu akan pergi? (bukan "kemana")\n• Dari mana asal buah ini? (bukan "darimana")'
      }
    ]
  },

  // Lesson 4: Penulisan Kata Serapan
  {
    id: 'eyd-mat-4',
    lessonId: 'eyd-4',
    title: 'Penulisan Kata Serapan',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Kata Serapan'
      },
      {
        type: 'text',
        content: 'Kata serapan adalah kata yang berasal dari bahasa asing yang telah disesuaikan dengan kaidah Bahasa Indonesia. Proses penyerapan meliputi penyesuaian ejaan, lafal, dan makna.'
      },
      {
        type: 'heading',
        content: 'B. Pola Penyerapan Umum'
      },
      {
        type: 'table',
        content: 'Pola Perubahan Ejaan',
        tableData: {
          header: ['Bahasa Asing', 'Bahasa Indonesia', 'Contoh'],
          rows: [
            ['c (sebelum e, i, y)', 's', 'central → sentral'],
            ['c (di tempat lain)', 'k', 'construction → konstruksi'],
            ['cc (sebelum e, i)', 'ks', 'accent → aksen'],
            ['ch', 'k/kh', 'technique → teknik'],
            ['f', 'f', 'factor → faktor'],
            ['ph', 'f', 'phone → fon'],
            ['q', 'k', 'frequency → frekuensi'],
            ['x', 'ks', 'complex → kompleks'],
            ['y (vokal)', 'i', 'system → sistem'],
            ['ou', 'u', 'journal → jurnal'],
            ['-tion', '-si', 'action → aksi'],
            ['-ty', '-tas', 'quality → kualitas']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Kesalahan Umum Kata Serapan'
      },
      {
        type: 'table',
        content: 'Penulisan yang Benar vs Salah',
        tableData: {
          header: ['Salah', 'Benar', 'Asal Kata'],
          rows: [
            ['aktifitas', 'aktivitas', 'activity'],
            ['analisa', 'analisis', 'analysis'],
            ['apotik', 'apotek', 'apotheek (Belanda)'],
            ['atlit', 'atlet', 'athlete'],
            ['diagnosa', 'diagnosis', 'diagnosis'],
            ['hipotesa', 'hipotesis', 'hypothesis'],
            ['karir', 'karier', 'career'],
            ['kreatifitas', 'kreativitas', 'creativity'],
            ['nasehat', 'nasihat', 'nasihat (Arab)'],
            ['praktek', 'praktik', 'practice'],
            ['sistim', 'sistem', 'system'],
            ['tehnik', 'teknik', 'technique'],
            ['tehnologi', 'teknologi', 'technology'],
            ['resiko', 'risiko', 'risk'],
            ['propinsi', 'provinsi', 'province'],
            ['managemen', 'manajemen', 'management']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: Kata serapan dengan akhiran "-ity" dalam bahasa Inggris menjadi "-itas" dalam bahasa Indonesia (bukan "-ifitas"). Contoh: activity → aktivitas, creativity → kreativitas.'
      },
      {
        type: 'warning',
        content: 'Perhatian: Kata "merubah" SALAH. Yang benar adalah "mengubah" (me- + ubah). Kata "rubah" adalah nama hewan, bukan kata kerja.'
      }
    ]
  },

  // Lesson 5: Penulisan Singkatan dan Akronim
  {
    id: 'eyd-mat-5',
    lessonId: 'eyd-5',
    title: 'Penulisan Singkatan dan Akronim',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian'
      },
      {
        type: 'text',
        content: 'Singkatan adalah bentuk yang dipendekkan dari satu kata atau lebih. Akronim adalah singkatan yang berupa gabungan huruf awal yang dilafalkan sebagai kata.'
      },
      {
        type: 'heading',
        content: 'B. Aturan Penulisan Singkatan'
      },
      {
        type: 'list',
        content: 'Jenis-jenis singkatan:',
        items: [
          'Singkatan nama orang, gelar, sapaan, jabatan, atau pangkat diikuti tanda titik. Contoh: M. Yamin, S.H., Sdr., Kol.',
          'Singkatan yang terdiri atas huruf awal setiap kata nama lembaga pemerintah dan ketatanegaraan, lembaga pendidikan, badan, organisasi, serta nama dokumen resmi ditulis dengan huruf kapital tanpa tanda titik. Contoh: DPR, PBB, UI, UGM, KBBI',
          'Singkatan yang terdiri atas huruf awal setiap kata yang bukan nama diri ditulis dengan huruf kapital tanpa tanda titik. Contoh: PT (perseroan terbatas), CV, SD, SMP',
          'Singkatan yang terdiri atas tiga huruf atau lebih diikuti satu tanda titik. Contoh: hlm. (halaman), dll. (dan lain-lain), dsb. (dan sebagainya)'
        ]
      },
      {
        type: 'heading',
        content: 'C. Aturan Penulisan Akronim'
      },
      {
        type: 'list',
        content: 'Jenis-jenis akronim:',
        items: [
          'Akronim nama diri yang berupa gabungan huruf awal ditulis seluruhnya dengan huruf kapital. Contoh: LIPI, BUMN, PGRI',
          'Akronim nama diri yang berupa gabungan suku kata atau gabungan huruf dan suku kata ditulis dengan huruf awal kapital. Contoh: Bappenas, Kaltim, Jabar',
          'Akronim bukan nama diri yang berupa gabungan huruf, suku kata, atau gabungan huruf dan suku kata ditulis seluruhnya dengan huruf kecil. Contoh: pemilu, rudal, tilang'
        ]
      },
      {
        type: 'table',
        content: 'Contoh Singkatan dan Akronim',
        tableData: {
          header: ['Bentuk', 'Kepanjangan', 'Jenis'],
          rows: [
            ['DPR', 'Dewan Perwakilan Rakyat', 'Singkatan'],
            ['WHO', 'World Health Organization', 'Singkatan'],
            ['Kemendikbud', 'Kementerian Pendidikan dan Kebudayaan', 'Akronim'],
            ['tilang', 'bukti pelanggaran', 'Akronim'],
            ['radar', 'radio detecting and ranging', 'Akronim'],
            ['dll.', 'dan lain-lain', 'Singkatan'],
            ['Rp', 'rupiah', 'Singkatan'],
            ['No.', 'nomor', 'Singkatan']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: Singkatan yang lazim (seperti dll., dsb., dst.) ditulis dengan huruf kecil dan diakhiri titik. Singkatan nama lembaga ditulis KAPITAL tanpa titik.'
      }
    ]
  }
]

// ==========================================
// KURSUS: PENULISAN ILMIAH (academic-writing)
// ==========================================

export const academicWritingMaterials: LearningMaterial[] = [
  // Lesson 1: Struktur Karya Ilmiah
  {
    id: 'aw-mat-1',
    lessonId: 'aw-1',
    title: 'Struktur Karya Ilmiah',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Karya Ilmiah'
      },
      {
        type: 'text',
        content: 'Karya ilmiah adalah karya tulis yang ditulis dengan prinsip-prinsip ilmiah, berdasarkan data dan fakta yang dapat dipertanggungjawabkan. Karya ilmiah harus disusun secara sistematis, logis, dan objektif.'
      },
      {
        type: 'heading',
        content: 'B. Struktur Umum Karya Ilmiah'
      },
      {
        type: 'text',
        content: 'Secara garis besar, struktur karya ilmiah terdiri dari tiga bagian utama: Pendahuluan, Isi/Pembahasan, dan Penutup/Kesimpulan.'
      },
      {
        type: 'heading',
        content: '1. PENDAHULUAN (BAB I)'
      },
      {
        type: 'list',
        content: 'Bagian pendahuluan meliputi:',
        items: [
          'Latar Belakang Masalah - Menjelaskan mengapa penelitian ini penting dilakukan, apa masalah yang melatarbelakangi, dan kondisi yang mendorong penelitian',
          'Rumusan Masalah - Pertanyaan spesifik yang akan dijawab melalui penelitian, biasanya dalam bentuk kalimat tanya',
          'Tujuan Penelitian - Apa yang ingin dicapai dari penelitian, sesuai dengan rumusan masalah',
          'Manfaat Penelitian - Kegunaan hasil penelitian, baik secara teoritis maupun praktis',
          'Batasan Masalah - Membatasi ruang lingkup penelitian agar lebih fokus'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Rumusan Masalah:\n• Bagaimana pengaruh media sosial terhadap prestasi belajar siswa?\n• Apa faktor-faktor yang memengaruhi minat baca mahasiswa?\n• Seberapa efektif metode pembelajaran daring dalam meningkatkan pemahaman siswa?'
      },
      {
        type: 'heading',
        content: '2. KAJIAN PUSTAKA (BAB II)'
      },
      {
        type: 'list',
        content: 'Bagian kajian pustaka meliputi:',
        items: [
          'Landasan Teori - Teori-teori yang relevan dengan topik penelitian',
          'Penelitian Terdahulu - Hasil penelitian sebelumnya yang berkaitan',
          'Kerangka Berpikir - Alur logis pemikiran peneliti',
          'Hipotesis (jika ada) - Dugaan sementara terhadap hasil penelitian'
        ]
      },
      {
        type: 'heading',
        content: '3. METODOLOGI PENELITIAN (BAB III)'
      },
      {
        type: 'list',
        content: 'Bagian metodologi meliputi:',
        items: [
          'Jenis/Pendekatan Penelitian - Kualitatif, kuantitatif, atau campuran',
          'Populasi dan Sampel - Objek penelitian dan cara pengambilan sampel',
          'Variabel Penelitian - Variabel bebas, terikat, dan kontrol',
          'Teknik Pengumpulan Data - Observasi, wawancara, kuesioner, dokumentasi',
          'Instrumen Penelitian - Alat yang digunakan untuk mengumpulkan data',
          'Teknik Analisis Data - Cara mengolah dan menganalisis data yang diperoleh'
        ]
      },
      {
        type: 'heading',
        content: '4. HASIL DAN PEMBAHASAN (BAB IV)'
      },
      {
        type: 'list',
        content: 'Bagian hasil dan pembahasan meliputi:',
        items: [
          'Deskripsi Data - Penyajian data yang telah dikumpulkan',
          'Analisis Data - Hasil pengolahan data sesuai metode yang digunakan',
          'Pembahasan - Interpretasi hasil analisis dikaitkan dengan teori dan penelitian terdahulu',
          'Temuan Penelitian - Hal-hal baru yang ditemukan dari penelitian'
        ]
      },
      {
        type: 'heading',
        content: '5. PENUTUP (BAB V)'
      },
      {
        type: 'list',
        content: 'Bagian penutup meliputi:',
        items: [
          'Kesimpulan - Jawaban atas rumusan masalah berdasarkan hasil penelitian',
          'Saran - Rekomendasi untuk penelitian selanjutnya atau pihak terkait',
          'Implikasi (jika ada) - Dampak hasil penelitian terhadap bidang terkait'
        ]
      },
      {
        type: 'tip',
        content: 'Tips: Kesimpulan harus menjawab rumusan masalah secara langsung. Jumlah poin kesimpulan sebaiknya sesuai dengan jumlah rumusan masalah.'
      }
    ]
  },

  // Lesson 2: Menulis Abstrak
  {
    id: 'aw-mat-2',
    lessonId: 'aw-2',
    title: 'Menulis Abstrak yang Efektif',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Abstrak'
      },
      {
        type: 'text',
        content: 'Abstrak adalah ringkasan singkat dari keseluruhan isi karya ilmiah. Abstrak memungkinkan pembaca untuk memahami esensi penelitian tanpa harus membaca keseluruhan dokumen.'
      },
      {
        type: 'heading',
        content: 'B. Komponen Abstrak'
      },
      {
        type: 'list',
        content: 'Abstrak yang baik harus memuat:',
        items: [
          'Latar belakang/masalah penelitian (1-2 kalimat)',
          'Tujuan penelitian (1 kalimat)',
          'Metode yang digunakan (1-2 kalimat)',
          'Hasil utama penelitian (2-3 kalimat)',
          'Kesimpulan (1-2 kalimat)',
          'Kata kunci (3-5 kata)'
        ]
      },
      {
        type: 'heading',
        content: 'C. Karakteristik Abstrak yang Baik'
      },
      {
        type: 'list',
        content: 'Ciri-ciri abstrak yang baik:',
        items: [
          'Panjang 150-250 kata (sesuai ketentuan)',
          'Ditulis dalam satu paragraf',
          'Menggunakan kalimat yang jelas dan ringkas',
          'Tidak mengandung kutipan atau referensi',
          'Tidak mengandung singkatan yang tidak umum',
          'Dapat berdiri sendiri tanpa membaca naskah lengkap',
          'Ditulis setelah karya ilmiah selesai'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Abstrak:\n\nPenelitian ini bertujuan untuk menganalisis pengaruh penggunaan media sosial terhadap prestasi belajar siswa SMA di Kota Bandung. Penelitian menggunakan metode kuantitatif dengan pendekatan survei. Sampel penelitian berjumlah 200 siswa dari 5 sekolah yang dipilih secara acak. Data dikumpulkan melalui kuesioner dan dokumentasi nilai rapor. Hasil penelitian menunjukkan bahwa terdapat hubungan negatif yang signifikan antara intensitas penggunaan media sosial dengan prestasi belajar (r = -0,45, p < 0,05). Siswa yang menggunakan media sosial lebih dari 4 jam per hari cenderung memiliki nilai rata-rata lebih rendah dibandingkan siswa yang menggunakan kurang dari 2 jam per hari. Disimpulkan bahwa penggunaan media sosial yang berlebihan dapat menurunkan prestasi belajar siswa.\n\nKata kunci: media sosial, prestasi belajar, siswa SMA'
      },
      {
        type: 'warning',
        content: 'Kesalahan umum dalam menulis abstrak:\n• Terlalu panjang atau terlalu pendek\n• Menyertakan informasi yang tidak ada di naskah utama\n• Menggunakan kalimat yang berbelit-belit\n• Tidak menyertakan hasil penelitian'
      }
    ]
  },

  // Lesson 3: Kutipan dan Daftar Pustaka
  {
    id: 'aw-mat-3',
    lessonId: 'aw-3',
    title: 'Kutipan dan Daftar Pustaka',
    content: [
      {
        type: 'heading',
        content: 'A. Jenis-jenis Kutipan'
      },
      {
        type: 'text',
        content: 'Kutipan adalah pengambilan kalimat, ide, atau gagasan dari sumber lain untuk mendukung argumen dalam tulisan.'
      },
      {
        type: 'heading',
        content: '1. Kutipan Langsung'
      },
      {
        type: 'text',
        content: 'Kutipan langsung adalah pengambilan teks persis seperti aslinya tanpa perubahan.'
      },
      {
        type: 'list',
        content: 'Aturan kutipan langsung:',
        items: [
          'Kutipan pendek (kurang dari 40 kata): ditulis dalam teks, diapit tanda petik',
          'Kutipan panjang (40 kata atau lebih): ditulis terpisah, menjorok ke dalam, tanpa tanda petik',
          'Sertakan nama penulis, tahun, dan halaman'
        ]
      },
      {
        type: 'example',
        content: 'Contoh kutipan langsung pendek:\nMenurut Sudjana (2019, hlm. 45), "Evaluasi pembelajaran adalah proses sistematis untuk menentukan nilai sesuatu."\n\nAtau:\n"Evaluasi pembelajaran adalah proses sistematis untuk menentukan nilai sesuatu" (Sudjana, 2019, hlm. 45).'
      },
      {
        type: 'heading',
        content: '2. Kutipan Tidak Langsung (Parafrase)'
      },
      {
        type: 'text',
        content: 'Kutipan tidak langsung adalah pengambilan ide atau gagasan dengan menggunakan kata-kata sendiri.'
      },
      {
        type: 'example',
        content: 'Contoh parafrase:\nSudjana (2019) menjelaskan bahwa evaluasi pembelajaran merupakan suatu proses yang dilakukan secara terstruktur untuk menilai pencapaian tujuan pembelajaran.'
      },
      {
        type: 'heading',
        content: 'B. Format Daftar Pustaka (APA Style)'
      },
      {
        type: 'list',
        content: 'Format penulisan daftar pustaka:',
        items: [
          'Buku: Penulis. (Tahun). Judul buku (cetak miring). Penerbit.',
          'Jurnal: Penulis. (Tahun). Judul artikel. Nama Jurnal (cetak miring), volume(nomor), halaman.',
          'Website: Penulis. (Tahun). Judul artikel. Nama Website. URL',
          'Skripsi/Tesis: Penulis. (Tahun). Judul (cetak miring) [Skripsi/Tesis]. Universitas.'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Daftar Pustaka:\n\nBuku:\nNurgiyantoro, B. (2018). Teori pengkajian fiksi. Gadjah Mada University Press.\n\nJurnal:\nPrasetyo, A., & Rahayu, S. (2020). Pengaruh motivasi belajar terhadap prestasi siswa. Jurnal Pendidikan, 15(2), 45-58.\n\nWebsite:\nKemendikbud. (2024). Pedoman penulisan karya ilmiah. https://kemdikbud.go.id/pedoman'
      },
      {
        type: 'tip',
        content: 'Tips: Daftar pustaka disusun alfabetis berdasarkan nama belakang penulis pertama. Jika ada beberapa karya dari penulis yang sama, urutkan berdasarkan tahun terbit.'
      }
    ]
  },

  // Lesson 4: Kalimat Ilmiah
  {
    id: 'aw-mat-4',
    lessonId: 'aw-4',
    title: 'Kalimat Ilmiah yang Efektif',
    content: [
      {
        type: 'heading',
        content: 'A. Karakteristik Kalimat Ilmiah'
      },
      {
        type: 'list',
        content: 'Ciri-ciri kalimat ilmiah yang baik:',
        items: [
          'Jelas - Mudah dipahami, tidak ambigu',
          'Lugas - Langsung pada pokok permasalahan',
          'Objektif - Tidak mengandung opini pribadi yang tidak didukung data',
          'Formal - Menggunakan bahasa baku',
          'Efektif - Tidak bertele-tele, hemat kata'
        ]
      },
      {
        type: 'heading',
        content: 'B. Kata Ganti dalam Penulisan Ilmiah'
      },
      {
        type: 'table',
        content: 'Penggunaan Kata Ganti',
        tableData: {
          header: ['Hindari', 'Gunakan'],
          rows: [
            ['Saya/Aku', 'Penulis/Peneliti'],
            ['Kita', 'Pembaca atau hindari'],
            ['Kamu/Anda', 'Responden/Subjek penelitian'],
            ['Mereka', 'Sebutkan secara spesifik']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Kalimat Aktif vs Pasif'
      },
      {
        type: 'text',
        content: 'Dalam penulisan ilmiah, kalimat pasif sering digunakan untuk menjaga objektivitas dan menghindari subjek personal.'
      },
      {
        type: 'example',
        content: 'Contoh:\n\nKurang tepat: "Saya menganalisis data menggunakan SPSS."\nLebih baik: "Data dianalisis menggunakan SPSS." atau "Peneliti menganalisis data menggunakan SPSS."\n\nKurang tepat: "Kita dapat menyimpulkan bahwa..."\nLebih baik: "Dapat disimpulkan bahwa..." atau "Berdasarkan hasil analisis, disimpulkan bahwa..."'
      },
      {
        type: 'heading',
        content: 'D. Kesalahan Umum dalam Kalimat Ilmiah'
      },
      {
        type: 'list',
        content: 'Kesalahan yang harus dihindari:',
        items: [
          'Kalimat terlalu panjang dan berbelit-belit',
          'Menggunakan bahasa tidak baku (gimana, kayak, banget)',
          'Subjek atau predikat ganda yang membingungkan',
          'Tidak ada keselarasan antara subjek dan predikat',
          'Penggunaan kata-kata emosional atau hiperbola',
          'Generalisasi tanpa bukti'
        ]
      },
      {
        type: 'example',
        content: 'Contoh perbaikan:\n\nSalah: "Hasil penelitian ini sangat luar biasa bagus sekali dan menunjukkan bahwa metode yang dipakai peneliti benar-benar efektif banget."\n\nBenar: "Hasil penelitian menunjukkan bahwa metode yang digunakan efektif dalam meningkatkan hasil belajar siswa."'
      }
    ]
  },

  // Lesson 5: Menghindari Plagiarisme
  {
    id: 'aw-mat-5',
    lessonId: 'aw-5',
    title: 'Menghindari Plagiarisme',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Plagiarisme'
      },
      {
        type: 'text',
        content: 'Plagiarisme adalah tindakan mengambil karya, ide, atau tulisan orang lain dan menyajikannya sebagai karya sendiri tanpa memberikan kredit yang semestinya kepada sumber asli.'
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Plagiarisme'
      },
      {
        type: 'list',
        content: 'Bentuk-bentuk plagiarisme:',
        items: [
          'Copy-paste - Menyalin teks tanpa kutipan dan referensi',
          'Parafrase tanpa sumber - Mengubah kata-kata tapi tidak mencantumkan sumber',
          'Self-plagiarism - Menggunakan karya sendiri yang sudah dipublikasikan',
          'Mosaic plagiarism - Menggabungkan potongan dari berbagai sumber tanpa kredit',
          'Plagiarisme ide - Mengambil gagasan orang lain tanpa atribusi'
        ]
      },
      {
        type: 'heading',
        content: 'C. Teknik Parafrase yang Benar'
      },
      {
        type: 'list',
        content: 'Langkah-langkah parafrase:',
        items: [
          'Baca dan pahami teks asli dengan baik',
          'Tutup teks asli dan tulis ulang dengan kata-kata sendiri',
          'Ubah struktur kalimat',
          'Gunakan sinonim untuk kata-kata kunci',
          'Bandingkan dengan teks asli untuk memastikan berbeda',
          'Tetap cantumkan sumber'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Parafrase:\n\nTeks Asli:\n"Motivasi belajar adalah dorongan internal dan eksternal pada siswa yang sedang belajar untuk mengadakan perubahan tingkah laku." (Uno, 2016, hlm. 23)\n\nParafrase yang Benar:\nMenurut Uno (2016), motivasi belajar dapat diartikan sebagai kekuatan yang berasal dari dalam maupun luar diri siswa yang mendorong terjadinya perubahan perilaku dalam proses pembelajaran.\n\nParafrase yang Salah (terlalu mirip):\nMotivasi belajar merupakan dorongan dari dalam dan luar pada siswa yang belajar untuk melakukan perubahan tingkah laku.'
      },
      {
        type: 'heading',
        content: 'D. Tips Menghindari Plagiarisme'
      },
      {
        type: 'list',
        content: 'Cara menghindari plagiarisme:',
        items: [
          'Selalu catat sumber saat melakukan riset',
          'Gunakan tanda kutip untuk kutipan langsung',
          'Parafrase dengan benar dan tetap cantumkan sumber',
          'Gunakan software pendeteksi plagiarisme (Turnitin, dll)',
          'Kelola waktu dengan baik agar tidak terburu-buru',
          'Jika ragu, lebih baik mencantumkan sumber'
        ]
      },
      {
        type: 'warning',
        content: 'Sanksi plagiarisme di perguruan tinggi bisa sangat berat, mulai dari nilai nol, pencabutan gelar, hingga dikeluarkan dari institusi. Selalu junjung tinggi integritas akademik!'
      }
    ]
  }
]

// ==========================================
// KURSUS: TATA BAHASA LANJUTAN (grammar-advanced)
// ==========================================

export const grammarAdvancedMaterials: LearningMaterial[] = [
  // Lesson 1: Imbuhan Awalan (Prefiks)
  {
    id: 'ga-mat-1',
    lessonId: 'ga-1',
    title: 'Imbuhan Awalan (Prefiks)',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Prefiks'
      },
      {
        type: 'text',
        content: 'Prefiks (awalan) adalah imbuhan yang ditambahkan di awal kata dasar. Dalam bahasa Indonesia, prefiks utama adalah me-, ber-, di-, ter-, ke-, pe-, dan se-.'
      },
      {
        type: 'heading',
        content: 'B. Awalan me-'
      },
      {
        type: 'text',
        content: 'Awalan me- adalah prefiks yang paling produktif dalam bahasa Indonesia. Awalan ini memiliki beberapa variasi bentuk tergantung huruf awal kata dasar.'
      },
      {
        type: 'table',
        content: 'Variasi Awalan me-',
        tableData: {
          header: ['Bentuk', 'Huruf Awal Kata Dasar', 'Contoh'],
          rows: [
            ['me-', 'm, n, l, r, w, y, ng, ny', 'me + masak = memasak'],
            ['mem-', 'b, f, p*, v', 'mem + baca = membaca'],
            ['men-', 'd, c, j, t*, z, sy', 'men + cari = mencari'],
            ['meng-', 'g, h, k*, vokal (a,i,u,e,o)', 'meng + ambil = mengambil'],
            ['meny-', 's*', 'meny + sapu = menyapu'],
            ['menge-', 'kata satu suku kata', 'menge + cat = mengecat']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Hukum Peluluhan KPST'
      },
      {
        type: 'text',
        content: 'Huruf K, P, S, T akan LULUH (hilang) jika bertemu awalan me-/pe- DAN huruf kedua adalah VOKAL.'
      },
      {
        type: 'example',
        content: 'Contoh Peluluhan:\n• me- + tulis = menulis (t luluh, huruf kedua "u" adalah vokal)\n• me- + sapu = menyapu (s luluh, huruf kedua "a" adalah vokal)\n• me- + pukul = memukul (p luluh, huruf kedua "u" adalah vokal)\n• me- + kirim = mengirim (k luluh, huruf kedua "i" adalah vokal)'
      },
      {
        type: 'example',
        content: 'Contoh TIDAK Luluh (huruf kedua konsonan):\n• me- + traktir = mentraktir (t tidak luluh, huruf kedua "r" adalah konsonan)\n• me- + protes = memprotes (p tidak luluh, huruf kedua "r" adalah konsonan)\n• me- + kritik = mengkritik (k tidak luluh, huruf kedua "r" adalah konsonan)\n• me- + skor = menykor (s tidak luluh, huruf kedua "k" adalah konsonan)'
      },
      {
        type: 'heading',
        content: 'D. Awalan ber-'
      },
      {
        type: 'text',
        content: 'Awalan ber- membentuk kata kerja intransitif (tidak memerlukan objek).'
      },
      {
        type: 'list',
        content: 'Variasi awalan ber-:',
        items: [
          'ber- → kata dasar umumnya: berjalan, bermain, berbicara',
          'be- → kata dasar berawalan r: be + renang = berenang, be + rasa = berasa',
          'be- → suku pertama berakhir -er: be + kerja = bekerja, be + ternak = beternak',
          'bel- → hanya untuk kata "ajar": bel + ajar = belajar'
        ]
      },
      {
        type: 'heading',
        content: 'E. Awalan di-'
      },
      {
        type: 'text',
        content: 'Awalan di- membentuk kata kerja pasif. Merupakan kebalikan dari awalan me-.'
      },
      {
        type: 'example',
        content: 'Contoh:\n• Aktif: Ani membaca buku → Pasif: Buku dibaca (oleh) Ani\n• Aktif: Ibu memasak nasi → Pasif: Nasi dimasak (oleh) ibu\n• Aktif: Dia menulis surat → Pasif: Surat ditulis (oleh) dia'
      },
      {
        type: 'heading',
        content: 'F. Awalan ter-'
      },
      {
        type: 'list',
        content: 'Makna awalan ter-:',
        items: [
          'Menyatakan hasil perbuatan: tertulis, terbentuk',
          'Menyatakan tidak sengaja: terbawa, tertinggal, terjatuh',
          'Menyatakan paling (superlatif): terbaik, tertinggi, tercepat',
          'Menyatakan dapat di-: terbaca (dapat dibaca), termakan (dapat dimakan)',
          'Menyatakan keadaan: tertutup, terbuka, terkunci'
        ]
      },
      {
        type: 'tip',
        content: 'Tips: Awalan ter- juga mengalami peluluhan huruf "r" jika kata dasar memiliki suku kata pertama dengan -er. Contoh: ter + percaya = tepercaya (bukan terpercaya).'
      }
    ]
  },

  // Lesson 2: Imbuhan Akhiran (Sufiks)
  {
    id: 'ga-mat-2',
    lessonId: 'ga-2',
    title: 'Imbuhan Akhiran (Sufiks)',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Sufiks'
      },
      {
        type: 'text',
        content: 'Sufiks (akhiran) adalah imbuhan yang ditambahkan di akhir kata dasar. Sufiks utama dalam bahasa Indonesia adalah -kan, -i, -an, dan -nya.'
      },
      {
        type: 'heading',
        content: 'B. Akhiran -kan'
      },
      {
        type: 'list',
        content: 'Fungsi akhiran -kan:',
        items: [
          'Menyatakan kausatif (menyebabkan): me + jatuh + kan = menjatuhkan',
          'Menyatakan benefaktif (untuk orang lain): me + ambil + kan = mengambilkan',
          'Menyatakan instrumental (alat): me + gunting + kan = mengguntingkan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penggunaan -kan:\n• Ibu memasukkan baju ke dalam lemari. (kausatif)\n• Tolong ambilkan saya minum. (benefaktif)\n• Dia menebaskan parang ke rumput. (instrumental)'
      },
      {
        type: 'heading',
        content: 'C. Akhiran -i'
      },
      {
        type: 'list',
        content: 'Fungsi akhiran -i:',
        items: [
          'Menyatakan berulang-ulang: me + pukul + i = memukuli',
          'Menyatakan tempat: men + duduk + i = menduduki',
          'Menyatakan memberi/mengenai: me + warna + i = mewarnai'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penggunaan -i:\n• Anak itu memukuli meja dengan keras. (berulang)\n• Tentara menduduki wilayah musuh. (tempat)\n• Adik mewarnai gambar dengan crayon. (memberi warna)'
      },
      {
        type: 'heading',
        content: 'D. Perbedaan -kan dan -i'
      },
      {
        type: 'table',
        content: 'Perbandingan -kan dan -i',
        tableData: {
          header: ['-kan', '-i'],
          rows: [
            ['Objek bergerak (keluar)', 'Objek tetap (di tempat)'],
            ['memasukkan (baju ke lemari)', 'memasuki (ruangan)'],
            ['menuliskan (untuk orang lain)', 'menulisi (di buku)'],
            ['mendudukkan (anak di kursi)', 'menduduki (kursi)']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Akhiran -an'
      },
      {
        type: 'list',
        content: 'Fungsi akhiran -an:',
        items: [
          'Membentuk kata benda dari kata kerja: makan → makanan, tulis → tulisan',
          'Menyatakan hasil: bangun → bangunan, pikir → pikiran',
          'Menyatakan alat: timbang → timbangan, gantung → gantungan',
          'Menyatakan kumpulan: lauk → lauk-pauk → laukan, sayur → sayuran'
        ]
      },
      {
        type: 'heading',
        content: 'F. Akhiran -nya'
      },
      {
        type: 'list',
        content: 'Fungsi akhiran -nya:',
        items: [
          'Sebagai kata ganti milik: bukunya, rumahnya, temannya',
          'Sebagai penunjuk: Itulah orangnya. (orang yang dimaksud)',
          'Membentuk kata keterangan: sebenarnya, biasanya, agaknya'
        ]
      }
    ]
  },

  // Lesson 3: Imbuhan Gabungan (Konfiks)
  {
    id: 'ga-mat-3',
    lessonId: 'ga-3',
    title: 'Imbuhan Gabungan (Konfiks)',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Konfiks'
      },
      {
        type: 'text',
        content: 'Konfiks adalah gabungan awalan dan akhiran yang secara bersama-sama membentuk satu kesatuan makna. Konfiks tidak dapat dipisahkan; jika salah satu dihilangkan, kata menjadi tidak bermakna atau maknanya berubah.'
      },
      {
        type: 'heading',
        content: 'B. Konfiks ke-...-an'
      },
      {
        type: 'list',
        content: 'Fungsi ke-...-an:',
        items: [
          'Menyatakan hal/keadaan: baik → kebaikan, indah → keindahan',
          'Menyatakan tempat: raja → kerajaan, duta → kedutaan',
          'Menyatakan terlalu: dingin → kedinginan, panas → kepanasan',
          'Menyatakan kena/terkena: hujan → kehujanan, maling → kemalingan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh:\n• Kebaikan hatimu sangat kami hargai. (hal)\n• Kerajaan Majapahit sangat luas. (tempat)\n• Anak itu kedinginan karena tidak pakai jaket. (terlalu)\n• Kami kehujanan di jalan tadi. (terkena)'
      },
      {
        type: 'heading',
        content: 'C. Konfiks pe-...-an'
      },
      {
        type: 'list',
        content: 'Fungsi pe-...-an:',
        items: [
          'Menyatakan proses: didik → pendidikan, bangun → pembangunan',
          'Menyatakan tempat: makam → pemakaman, mukiman → permukiman',
          'Menyatakan hasil: dapat → pendapatan, lihat → penglihatan',
          'Menyatakan cara: atur → pengaturan, kelola → pengelolaan'
        ]
      },
      {
        type: 'tip',
        content: 'Tips: Konfiks pe-...-an mengikuti aturan peluluhan yang sama dengan awalan me-. Contoh: pe + tulis + an = penulisan (t luluh).'
      },
      {
        type: 'heading',
        content: 'D. Konfiks ber-...-an'
      },
      {
        type: 'list',
        content: 'Fungsi ber-...-an:',
        items: [
          'Menyatakan saling (resiprokal): salaman → bersalaman, pelukan → berpelukan',
          'Menyatakan banyak: jatuh → berjatuhan, guguran → berguguran',
          'Menyatakan berkelanjutan: tahun → bertahun-tahun, hari → berhari-hari'
        ]
      },
      {
        type: 'heading',
        content: 'E. Konfiks se-...-nya'
      },
      {
        type: 'list',
        content: 'Fungsi se-...-nya:',
        items: [
          'Menyatakan sebisa/semampu: bisa → sebisanya, mampu → semampunya',
          'Menyatakan seharusnya: benar → sebenarnya, wajar → sewajarnya',
          'Menyatakan se- + superlatif: baik → sebaik-baiknya, cepat → secepat-cepatnya'
        ]
      },
      {
        type: 'table',
        content: 'Ringkasan Konfiks',
        tableData: {
          header: ['Konfiks', 'Fungsi Utama', 'Contoh'],
          rows: [
            ['ke-...-an', 'hal, keadaan, tempat', 'keindahan, kerajaan'],
            ['pe-...-an', 'proses, tempat, hasil', 'pendidikan, pemakaman'],
            ['ber-...-an', 'saling, banyak', 'bersalaman, berjatuhan'],
            ['se-...-nya', 'sebisa, seharusnya', 'sebisanya, sebenarnya'],
            ['per-...-an', 'hal, perihal', 'perjalanan, perjuangan']
          ]
        }
      }
    ]
  },

  // Lesson 4: Kalimat Aktif dan Pasif
  {
    id: 'ga-mat-4',
    lessonId: 'ga-4',
    title: 'Kalimat Aktif dan Pasif',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian'
      },
      {
        type: 'text',
        content: 'Kalimat aktif adalah kalimat yang subjeknya melakukan pekerjaan (pelaku). Kalimat pasif adalah kalimat yang subjeknya dikenai pekerjaan (penderita).'
      },
      {
        type: 'heading',
        content: 'B. Ciri-ciri Kalimat Aktif'
      },
      {
        type: 'list',
        content: 'Ciri kalimat aktif:',
        items: [
          'Predikat berupa kata kerja berawalan me-, ber-',
          'Subjek sebagai pelaku tindakan',
          'Pola: S (pelaku) + P (me-/ber-) + O + K'
        ]
      },
      {
        type: 'heading',
        content: 'C. Ciri-ciri Kalimat Pasif'
      },
      {
        type: 'list',
        content: 'Ciri kalimat pasif:',
        items: [
          'Predikat berupa kata kerja berawalan di-, ter-, atau ke-...-an',
          'Subjek sebagai penderita tindakan',
          'Pola: S (penderita) + P (di-/ter-) + (oleh) + Pelaku'
        ]
      },
      {
        type: 'heading',
        content: 'D. Cara Mengubah Aktif ke Pasif'
      },
      {
        type: 'list',
        content: 'Langkah-langkah:',
        items: [
          'Pindahkan objek menjadi subjek',
          'Ubah awalan me- menjadi di-',
          'Pindahkan subjek asli menjadi pelengkap pelaku (dengan kata "oleh")',
          'Kata "oleh" dapat dihilangkan jika pelaku jelas'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Transformasi:\n\nAktif: Ani membaca buku itu.\n• Subjek: Ani (pelaku)\n• Predikat: membaca (me- + baca)\n• Objek: buku itu\n\nPasif: Buku itu dibaca (oleh) Ani.\n• Subjek: Buku itu (penderita)\n• Predikat: dibaca (di- + baca)\n• Pelaku: Ani'
      },
      {
        type: 'heading',
        content: 'E. Kalimat Pasif dengan Subjek Persona'
      },
      {
        type: 'text',
        content: 'Jika pelaku adalah persona pertama (saya, aku, kami, kita) atau persona kedua (kamu, Anda), awalan di- tidak digunakan.'
      },
      {
        type: 'example',
        content: 'Contoh:\n• Aktif: Saya membeli buku itu. → Pasif: Buku itu saya beli. (bukan "dibeli saya")\n• Aktif: Kami mengerjakan tugas. → Pasif: Tugas kami kerjakan. (bukan "dikerjakan kami")\n• Aktif: Kamu memakan roti itu. → Pasif: Roti itu kamu makan. (bukan "dimakan kamu")'
      },
      {
        type: 'table',
        content: 'Ringkasan Perubahan Awalan',
        tableData: {
          header: ['Aktif (me-)', 'Pasif (di-)'],
          rows: [
            ['membaca', 'dibaca'],
            ['menulis', 'ditulis'],
            ['mengambil', 'diambil'],
            ['memukul', 'dipukul'],
            ['menyapu', 'disapu']
          ]
        }
      }
    ]
  },

  // Lesson 5: Kalimat Majemuk
  {
    id: 'ga-mat-5',
    lessonId: 'ga-5',
    title: 'Kalimat Majemuk',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian'
      },
      {
        type: 'text',
        content: 'Kalimat majemuk adalah kalimat yang terdiri dari dua klausa atau lebih. Klausa adalah satuan gramatikal yang terdiri dari S-P (subjek-predikat).'
      },
      {
        type: 'heading',
        content: 'B. Kalimat Majemuk Setara'
      },
      {
        type: 'text',
        content: 'Kalimat majemuk setara terdiri dari dua klausa yang kedudukannya sama/sederajat. Kedua klausa dapat berdiri sendiri sebagai kalimat tunggal.'
      },
      {
        type: 'list',
        content: 'Jenis hubungan dalam kalimat majemuk setara:',
        items: [
          'Penambahan (dan, serta, lagi pula): Ayah membaca koran dan ibu memasak.',
          'Perlawanan (tetapi, namun, sedangkan): Dia rajin belajar, tetapi nilainya rendah.',
          'Pemilihan (atau): Kamu mau makan atau minum dulu?',
          'Urutan waktu (lalu, kemudian): Dia mandi lalu sarapan.'
        ]
      },
      {
        type: 'heading',
        content: 'C. Kalimat Majemuk Bertingkat'
      },
      {
        type: 'text',
        content: 'Kalimat majemuk bertingkat terdiri dari satu induk kalimat dan satu atau lebih anak kalimat. Anak kalimat tidak dapat berdiri sendiri tanpa induk kalimat.'
      },
      {
        type: 'list',
        content: 'Jenis anak kalimat berdasarkan hubungan:',
        items: [
          'Sebab (karena, sebab): Dia tidak masuk karena sakit.',
          'Syarat (jika, kalau, bila): Jika hujan, pertandingan ditunda.',
          'Tujuan (agar, supaya): Dia belajar keras agar lulus ujian.',
          'Waktu (ketika, saat, setelah, sebelum): Ketika hujan turun, kami berteduh.',
          'Konsesif (meskipun, walaupun): Meskipun lelah, dia tetap bekerja.',
          'Perbandingan (seperti, bagaikan): Dia berlari seperti kuda.'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Analisis:\n\n"Karena hujan deras, pertandingan ditunda."\n• Anak kalimat: Karena hujan deras (tidak dapat berdiri sendiri)\n• Induk kalimat: pertandingan ditunda (dapat berdiri sendiri)\n• Hubungan: sebab-akibat'
      },
      {
        type: 'heading',
        content: 'D. Kalimat Majemuk Campuran'
      },
      {
        type: 'text',
        content: 'Kalimat majemuk campuran adalah gabungan kalimat majemuk setara dan bertingkat dalam satu kalimat.'
      },
      {
        type: 'example',
        content: 'Contoh:\n"Ayah pergi ke kantor dan ibu memasak di dapur ketika kami berangkat sekolah."\n\n• Klausa 1: Ayah pergi ke kantor (induk)\n• Klausa 2: ibu memasak di dapur (setara dengan klausa 1)\n• Klausa 3: ketika kami berangkat sekolah (anak kalimat)'
      },
      {
        type: 'tip',
        content: 'Tips: Jika anak kalimat di depan, gunakan koma sebelum induk kalimat. Jika anak kalimat di belakang, koma tidak diperlukan.\n• Karena sakit, dia tidak masuk. (anak di depan, pakai koma)\n• Dia tidak masuk karena sakit. (anak di belakang, tanpa koma)'
      }
    ]
  },

  // Lesson 6: Gaya Bahasa dan Majas
  {
    id: 'ga-mat-6',
    lessonId: 'ga-6',
    title: 'Gaya Bahasa dan Majas',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Majas'
      },
      {
        type: 'text',
        content: 'Majas atau gaya bahasa adalah cara pengungkapan pikiran melalui bahasa secara khas yang menunjukkan jiwa dan kepribadian penulis. Majas sering digunakan dalam karya sastra untuk memperindah bahasa.'
      },
      {
        type: 'heading',
        content: 'B. Majas Perbandingan'
      },
      {
        type: 'list',
        content: 'Jenis majas perbandingan:',
        items: [
          'Simile - Perbandingan dengan kata "seperti, bagai, laksana". Contoh: Wajahnya cantik seperti bulan.',
          'Metafora - Perbandingan langsung tanpa kata pembanding. Contoh: Dia adalah bintang kelas kami.',
          'Personifikasi - Benda mati dianggap hidup. Contoh: Angin berbisik di telingaku.',
          'Hiperbola - Pernyataan berlebihan. Contoh: Suaranya menggelegar membelah langit.'
        ]
      },
      {
        type: 'heading',
        content: 'C. Majas Pertentangan'
      },
      {
        type: 'list',
        content: 'Jenis majas pertentangan:',
        items: [
          'Antitesis - Perpaduan kata-kata berlawanan. Contoh: Hidup dan mati ada di tangan Tuhan.',
          'Paradoks - Pernyataan yang tampak bertentangan tapi benar. Contoh: Dia merasa kesepian di tengah keramaian.',
          'Litotes - Merendahkan diri. Contoh: Terimalah pemberian yang tidak seberapa ini.',
          'Ironi - Sindiran halus. Contoh: Bagus sekali tulisanmu, tidak ada yang bisa membacanya.'
        ]
      },
      {
        type: 'heading',
        content: 'D. Majas Penegasan'
      },
      {
        type: 'list',
        content: 'Jenis majas penegasan:',
        items: [
          'Repetisi - Pengulangan kata. Contoh: Maju, maju, maju!',
          'Klimaks - Urutan dari rendah ke tinggi. Contoh: Satu, puluhan, ratusan, ribuan orang datang.',
          'Antiklimaks - Urutan dari tinggi ke rendah. Contoh: Ribuan, ratusan, puluhan, dan akhirnya satu.',
          'Retoris - Pertanyaan yang tidak perlu dijawab. Contoh: Siapa yang tidak ingin bahagia?'
        ]
      },
      {
        type: 'heading',
        content: 'E. Majas Sindiran'
      },
      {
        type: 'list',
        content: 'Jenis majas sindiran:',
        items: [
          'Sinisme - Sindiran yang lebih keras dari ironi. Contoh: Memang pintarlah kau, nilai nol semua.',
          'Sarkasme - Sindiran kasar dan menyakiti. Contoh: Otak udang memang tidak bisa diajak berpikir.',
          'Satire - Sindiran terhadap keadaan/kebiasaan umum. Contoh: Para pejabat yang terhormat sibuk mengurus perutnya sendiri.'
        ]
      },
      {
        type: 'table',
        content: 'Ringkasan Majas Umum',
        tableData: {
          header: ['Majas', 'Ciri Khas', 'Contoh'],
          rows: [
            ['Simile', 'seperti, bagai, laksana', 'Wajahnya bagai rembulan'],
            ['Metafora', 'perbandingan langsung', 'Dia bintang kelas'],
            ['Personifikasi', 'benda mati berperilaku manusia', 'Daun menari-nari'],
            ['Hiperbola', 'berlebihan', 'Air matanya membanjir'],
            ['Litotes', 'merendah', 'Rumah gubuk kami'],
            ['Ironi', 'sindiran halus', 'Rajin sekali, selalu terlambat']
          ]
        }
      }
    ]
  }
]

// ==========================================
// KURSUS: PENULISAN FORMAL (formal-writing)
// ==========================================

export const formalWritingMaterials: LearningMaterial[] = [
  // Lesson 1: Surat Resmi
  {
    id: 'fw-mat-1',
    lessonId: 'fw-1',
    title: 'Surat Resmi dan Dinas',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Surat Resmi'
      },
      {
        type: 'text',
        content: 'Surat resmi adalah surat yang digunakan untuk kepentingan resmi, baik perseorangan, instansi, maupun organisasi. Surat resmi harus menggunakan bahasa baku dan format yang standar.'
      },
      {
        type: 'heading',
        content: 'B. Bagian-bagian Surat Resmi'
      },
      {
        type: 'list',
        content: 'Struktur surat resmi:',
        items: [
          'Kepala Surat (Kop) - Logo, nama instansi, alamat, nomor telepon',
          'Tanggal Surat - Ditulis lengkap, tanpa titik di akhir',
          'Nomor Surat - Penomoran sesuai sistem instansi',
          'Lampiran - Jumlah dokumen yang dilampirkan',
          'Perihal/Hal - Pokok isi surat secara singkat',
          'Alamat Tujuan - Nama dan jabatan penerima',
          'Salam Pembuka - "Dengan hormat,"',
          'Isi Surat - Pembuka, isi, penutup',
          'Salam Penutup - "Hormat kami/saya,"',
          'Tanda Tangan dan Nama - Pengirim/penanggung jawab',
          'Tembusan (jika ada) - Pihak yang perlu mengetahui'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Format Surat Resmi:\n\n[KOP SURAT INSTANSI]\n\nBandung, 20 Januari 2024\n\nNomor    : 001/UND/I/2024\nLampiran : 1 (satu) lembar\nPerihal  : Undangan Rapat\n\nYth. Bapak/Ibu Kepala Bagian\ndi Tempat\n\nDengan hormat,\n\nSehubungan dengan akan dilaksanakannya rapat koordinasi...\n[Isi surat]\n\nDemikian undangan ini kami sampaikan. Atas perhatian dan kehadirannya, kami ucapkan terima kasih.\n\nHormat kami,\n[Tanda tangan]\nNama Lengkap\nJabatan'
      },
      {
        type: 'heading',
        content: 'C. Bahasa dalam Surat Resmi'
      },
      {
        type: 'list',
        content: 'Ciri bahasa surat resmi:',
        items: [
          'Menggunakan bahasa Indonesia baku',
          'Kalimat efektif, tidak bertele-tele',
          'Sopan dan santun',
          'Tidak menggunakan singkatan tidak resmi',
          'Hindari penggunaan kata-kata emosional'
        ]
      },
      {
        type: 'warning',
        content: 'Kesalahan umum:\n• Menulis "Kepada Yth." (cukup "Yth." saja)\n• Menggunakan titik setelah tanggal (tidak perlu titik)\n• Menulis "Demikian atas perhatiannya" (seharusnya "perhatian Bapak/Ibu")'
      }
    ]
  },

  // Lesson 2: Menulis Proposal
  {
    id: 'fw-mat-2',
    lessonId: 'fw-2',
    title: 'Menulis Proposal',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Proposal'
      },
      {
        type: 'text',
        content: 'Proposal adalah dokumen tertulis yang berisi rencana kegiatan atau usaha yang diajukan kepada pihak tertentu untuk mendapatkan persetujuan, dukungan, atau dana.'
      },
      {
        type: 'heading',
        content: 'B. Struktur Proposal Kegiatan'
      },
      {
        type: 'list',
        content: 'Sistematika proposal:',
        items: [
          'Judul/Nama Kegiatan',
          'Latar Belakang - Alasan kegiatan perlu dilaksanakan',
          'Tujuan - Apa yang ingin dicapai',
          'Sasaran - Siapa yang menjadi target',
          'Waktu dan Tempat Pelaksanaan',
          'Susunan Panitia/Pelaksana',
          'Rincian Kegiatan/Rundown Acara',
          'Anggaran Biaya (RAB)',
          'Penutup',
          'Lampiran (jika ada)'
        ]
      },
      {
        type: 'heading',
        content: 'C. Tips Menulis Proposal yang Baik'
      },
      {
        type: 'list',
        content: 'Tips:',
        items: [
          'Gunakan bahasa yang jelas dan persuasif',
          'Sertakan data dan fakta pendukung',
          'Buat rincian anggaran yang realistis dan transparan',
          'Jelaskan manfaat kegiatan bagi berbagai pihak',
          'Pastikan format rapi dan profesional',
          'Sertakan informasi kontak yang jelas'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Latar Belakang Proposal:\n\n"Dalam rangka memperingati Hari Pendidikan Nasional, Himpunan Mahasiswa Program Studi Bahasa Indonesia berencana mengadakan seminar dengan tema "Literasi Digital di Era Modern". Kegiatan ini dilatarbelakangi oleh rendahnya tingkat literasi digital di kalangan mahasiswa, yang berdasarkan survei internal mencapai angka 65%. Melalui seminar ini, diharapkan peserta dapat meningkatkan pemahaman dan keterampilan dalam menggunakan media digital secara bijak dan produktif."'
      }
    ]
  },

  // Lesson 3: Laporan Formal
  {
    id: 'fw-mat-3',
    lessonId: 'fw-3',
    title: 'Laporan Formal',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Laporan'
      },
      {
        type: 'text',
        content: 'Laporan adalah dokumen yang menyajikan informasi, data, atau hasil kegiatan secara sistematis kepada pihak yang berwenang atau berkepentingan.'
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Laporan'
      },
      {
        type: 'list',
        content: 'Jenis laporan:',
        items: [
          'Laporan Kegiatan - Hasil pelaksanaan suatu kegiatan',
          'Laporan Perjalanan - Hasil kunjungan kerja/studi banding',
          'Laporan Keuangan - Posisi keuangan organisasi',
          'Laporan Penelitian - Hasil penelitian ilmiah',
          'Laporan Pertanggungjawaban (LPJ) - Pertanggungjawaban tugas'
        ]
      },
      {
        type: 'heading',
        content: 'C. Struktur Laporan Kegiatan'
      },
      {
        type: 'list',
        content: 'Sistematika:',
        items: [
          'Halaman Judul',
          'Kata Pengantar',
          'Daftar Isi',
          'BAB I Pendahuluan (Latar Belakang, Tujuan, Sasaran)',
          'BAB II Pelaksanaan Kegiatan (Waktu, Tempat, Peserta, Rundown)',
          'BAB III Hasil dan Evaluasi',
          'BAB IV Penutup (Kesimpulan, Saran)',
          'Lampiran (Dokumentasi, Daftar Hadir, dll)'
        ]
      },
      {
        type: 'heading',
        content: 'D. Tips Menulis Laporan'
      },
      {
        type: 'list',
        content: 'Tips:',
        items: [
          'Tulis secara kronologis dan sistematis',
          'Sertakan data kuantitatif (jumlah peserta, anggaran, dll)',
          'Gunakan tabel dan grafik untuk memperjelas data',
          'Sertakan dokumentasi foto kegiatan',
          'Tulis evaluasi secara objektif, termasuk kendala',
          'Berikan rekomendasi untuk perbaikan'
        ]
      }
    ]
  },

  // Lesson 4: Email Profesional
  {
    id: 'fw-mat-4',
    lessonId: 'fw-4',
    title: 'Email Profesional',
    content: [
      {
        type: 'heading',
        content: 'A. Pentingnya Email Profesional'
      },
      {
        type: 'text',
        content: 'Email adalah alat komunikasi utama dalam dunia profesional dan akademik. Email yang baik mencerminkan profesionalisme dan kredibilitas pengirim.'
      },
      {
        type: 'heading',
        content: 'B. Struktur Email Profesional'
      },
      {
        type: 'list',
        content: 'Bagian-bagian email:',
        items: [
          'Subject/Perihal - Jelas dan spesifik, maksimal 10 kata',
          'Salam Pembuka - "Yth. Bapak/Ibu [Nama]" atau "Dengan hormat,"',
          'Paragraf Pembuka - Perkenalan diri dan tujuan email',
          'Isi Email - Penjelasan detail, gunakan poin jika perlu',
          'Paragraf Penutup - Harapan atau langkah selanjutnya',
          'Salam Penutup - "Hormat saya," atau "Terima kasih,"',
          'Tanda Tangan Email - Nama, jabatan, kontak'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Email Profesional:\n\nSubject: Permohonan Izin Penelitian di PT ABC\n\nYth. Bapak Ahmad Direktur HRD PT ABC,\n\nDengan hormat,\n\nPerkenalkan, saya Budi Santoso, mahasiswa Program Studi Manajemen Universitas XYZ, NIM 202012345. Melalui email ini, saya bermaksud mengajukan permohonan izin untuk melakukan penelitian skripsi di PT ABC.\n\nPenelitian yang akan saya lakukan berjudul "Pengaruh Motivasi Kerja terhadap Kinerja Karyawan". Adapun pengumpulan data akan dilakukan melalui penyebaran kuesioner kepada karyawan.\n\nSebagai bahan pertimbangan, saya lampirkan:\n1. Surat pengantar dari kampus\n2. Proposal penelitian\n\nBesar harapan saya agar Bapak berkenan memberikan izin. Saya dapat dihubungi melalui email ini atau nomor 081234567890.\n\nAtas perhatian Bapak, saya ucapkan terima kasih.\n\nHormat saya,\n\nBudi Santoso\nMahasiswa Manajemen UXYZ\n081234567890'
      },
      {
        type: 'heading',
        content: 'C. Etika Email Profesional'
      },
      {
        type: 'list',
        content: 'Yang harus diperhatikan:',
        items: [
          'Gunakan alamat email profesional (bukan "cewekmanis@...)"',
          'Tulis subject yang jelas dan informatif',
          'Jangan menggunakan huruf kapital semua (terkesan berteriak)',
          'Periksa ejaan dan tata bahasa sebelum mengirim',
          'Balas email dalam waktu 24-48 jam',
          'Gunakan CC dan BCC dengan tepat',
          'Jangan forward email tanpa izin',
          'Hindari emoji berlebihan dalam konteks formal'
        ]
      },
      {
        type: 'warning',
        content: 'Kesalahan umum:\n• Subject kosong atau tidak jelas\n• Tidak ada salam pembuka/penutup\n• Isi email terlalu panjang tanpa paragraf\n• Melampirkan file tanpa penjelasan\n• Mengirim email dengan emosi (sebaiknya baca ulang besok)'
      }
    ]
  }
]

// Export semua materi dari file ini
export const baseMaterials = [
  ...eydMaterials,
  ...academicWritingMaterials,
  ...grammarAdvancedMaterials,
  ...formalWritingMaterials
]

// Import materi tambahan dari file lain
import { beginnerMaterials } from './beginner-materials'
import { dailyConversationMaterials } from './daily-conversation-materials'
import { businessMaterials } from './business-materials'
import { childrenMaterials } from './children-materials'
import { presentationMaterials } from './presentation-materials'
import { criticalReadingMaterials } from './critical-reading-materials'


// Gabungkan semua materi
export const allLearningMaterials: LearningMaterial[] = [
  ...baseMaterials,
  ...beginnerMaterials,
  ...dailyConversationMaterials,
  ...businessMaterials,
  ...childrenMaterials,
  ...presentationMaterials,
  ...criticalReadingMaterials
]

// Helper function untuk mendapatkan materi berdasarkan lessonId
export const getMaterialByLessonId = (lessonId: string): LearningMaterial | undefined => {
  return allLearningMaterials.find(m => m.lessonId === lessonId)
}

// Re-export untuk kemudahan akses
export { beginnerMaterials } from './beginner-materials'
export { dailyConversationMaterials } from './daily-conversation-materials'
export { businessMaterials } from './business-materials'
export { childrenMaterials } from './children-materials'
export { presentationMaterials } from './presentation-materials'
export { criticalReadingMaterials } from './critical-reading-materials'
