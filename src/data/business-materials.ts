// Materi Pembelajaran untuk Kursus Bahasa Indonesia Bisnis
// Konten untuk profesional dan lingkungan kerja

import type { LearningMaterial } from './learning-content'

export const businessMaterials: LearningMaterial[] = [
  // Lesson 1: Bahasa Formal di Kantor
  {
    id: 'biz-mat-1',
    lessonId: 'biz-1',
    title: 'Bahasa Formal di Kantor',
    content: [
      {
        type: 'heading',
        content: 'A. Sapaan Formal di Lingkungan Kerja'
      },
      {
        type: 'text',
        content: 'Dalam lingkungan bisnis Indonesia, penggunaan bahasa yang sopan dan formal sangat penting untuk menjaga profesionalisme dan menunjukkan rasa hormat.'
      },
      {
        type: 'table',
        content: 'Sapaan Berdasarkan Jabatan',
        tableData: {
          header: ['Jabatan', 'Sapaan Formal', 'Contoh'],
          rows: [
            ['Direktur', 'Bapak/Ibu Direktur', 'Selamat pagi, Bapak Direktur.'],
            ['Manager', 'Bapak/Ibu Manager', 'Ibu Manager, boleh saya bertanya?'],
            ['Supervisor', 'Pak/Bu + Nama', 'Pak Andi, ini laporan mingguan.'],
            ['Rekan Kerja', 'Mas/Mbak atau Pak/Bu', 'Mbak Rina, rapat jam berapa?'],
            ['Klien', 'Bapak/Ibu + Nama', 'Bapak Wijaya, terima kasih atas waktunya.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'B. Frasa Formal vs Informal'
      },
      {
        type: 'table',
        content: 'Perbandingan Bahasa',
        tableData: {
          header: ['Informal', 'Formal', 'Situasi'],
          rows: [
            ['Gimana?', 'Bagaimana?', 'Menanyakan kabar/kondisi'],
            ['Nggak/Gak', 'Tidak', 'Menyatakan penolakan'],
            ['Udah', 'Sudah', 'Menyatakan selesai'],
            ['Emang', 'Memang', 'Menyatakan fakta'],
            ['Banget', 'Sangat/Sekali', 'Menyatakan intensitas'],
            ['Aja', 'Saja', 'Menyatakan pembatasan'],
            ['Kayak', 'Seperti', 'Perbandingan'],
            ['Bisa nggak?', 'Apakah bisa?', 'Bertanya kemampuan']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Percakapan Formal:\n\nKaryawan: Selamat pagi, Ibu Direktur. Apakah saya bisa menemui Ibu sebentar?\nDirektur: Selamat pagi. Ya, silakan masuk. Ada apa?\nKaryawan: Saya ingin menyampaikan laporan perkembangan proyek.\nDirektur: Baik, silakan dijelaskan.\nKaryawan: Terima kasih, Bu. Proyek sudah mencapai 80% sesuai jadwal.'
      },
      {
        type: 'heading',
        content: 'C. Meminta dengan Sopan'
      },
      {
        type: 'list',
        content: 'Pola kalimat permintaan sopan:',
        items: [
          'Bolehkah saya... - May I...',
          'Apakah memungkinkan... - Is it possible to...',
          'Mohon... - Please... (very formal)',
          'Bisa tolong... - Could you please...',
          'Saya ingin meminta... - I would like to request...',
          'Apakah Bapak/Ibu berkenan... - Would you be willing to...'
        ]
      },
      {
        type: 'heading',
        content: 'D. Menyatakan Pendapat Secara Profesional'
      },
      {
        type: 'table',
        content: 'Frasa untuk Menyatakan Pendapat',
        tableData: {
          header: ['Frasa', 'Tingkat Keformalan'],
          rows: [
            ['Menurut saya...', 'Netral'],
            ['Menurut hemat saya...', 'Sangat formal'],
            ['Berdasarkan pengalaman saya...', 'Formal'],
            ['Saya berpendapat bahwa...', 'Formal'],
            ['Izinkan saya menyampaikan...', 'Sangat formal'],
            ['Kalau boleh saya sampaikan...', 'Formal sopan']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: Dalam rapat formal, gunakan "Mohon izin menyampaikan pendapat" sebelum berbicara. Ini menunjukkan kesopanan dan profesionalisme.'
      }
    ]
  },

  // Lesson 2: Rapat dan Presentasi
  {
    id: 'biz-mat-2',
    lessonId: 'biz-2',
    title: 'Rapat dan Presentasi',
    content: [
      {
        type: 'heading',
        content: 'A. Membuka Rapat'
      },
      {
        type: 'example',
        content: 'Contoh Pembukaan Rapat:\n\n"Selamat pagi, Bapak dan Ibu sekalian.\nTerima kasih atas kehadirannya pada rapat hari ini.\nRapat kali ini akan membahas strategi pemasaran kuartal kedua.\nMohon perhatian dan partisipasinya."'
      },
      {
        type: 'list',
        content: 'Frasa pembuka rapat:',
        items: [
          'Selamat pagi/siang/sore, Bapak-Ibu sekalian',
          'Terima kasih atas kehadirannya',
          'Rapat kali ini akan membahas...',
          'Agenda rapat hari ini adalah...',
          'Mari kita mulai rapat'
        ]
      },
      {
        type: 'heading',
        content: 'B. Memimpin Diskusi'
      },
      {
        type: 'table',
        content: 'Frasa untuk Memimpin Diskusi',
        tableData: {
          header: ['Situasi', 'Frasa'],
          rows: [
            ['Meminta pendapat', 'Bagaimana pendapat Bapak/Ibu tentang...?'],
            ['Mengalihkan topik', 'Mari kita lanjut ke poin berikutnya...'],
            ['Merangkum', 'Jadi, kesimpulannya adalah...'],
            ['Memotong', 'Maaf, boleh saya tambahkan...'],
            ['Mengklarifikasi', 'Maksud Bapak/Ibu adalah...?'],
            ['Menyetujui', 'Saya setuju dengan pendapat tersebut'],
            ['Menolak sopan', 'Mohon maaf, saya kurang sependapat karena...']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Struktur Presentasi'
      },
      {
        type: 'list',
        content: 'Urutan presentasi profesional:',
        items: [
          'Pembukaan: Salam, perkenalan diri, tujuan presentasi',
          'Overview: Gambaran umum apa yang akan dibahas',
          'Isi: Poin-poin utama dengan data pendukung',
          'Kesimpulan: Rangkuman poin penting',
          'Rekomendasi: Saran atau tindakan selanjutnya',
          'Penutup: Terima kasih dan sesi tanya jawab'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Struktur Presentasi:\n\n1. "Selamat pagi. Perkenalkan, saya Budi dari Divisi Marketing."\n2. "Hari ini saya akan mempresentasikan hasil analisis pasar Q1."\n3. "Presentasi ini terbagi menjadi tiga bagian: data penjualan, analisis kompetitor, dan rekomendasi."\n4. [Isi presentasi]\n5. "Berdasarkan data tersebut, kami merekomendasikan..."\n6. "Demikian presentasi saya. Apakah ada pertanyaan?"'
      },
      {
        type: 'heading',
        content: 'D. Menutup Rapat'
      },
      {
        type: 'list',
        content: 'Frasa penutup rapat:',
        items: [
          'Demikian rapat hari ini.',
          'Terima kasih atas partisipasi Bapak-Ibu.',
          'Kesimpulan rapat hari ini adalah...',
          'Tindak lanjut akan dikoordinasikan oleh...',
          'Notulen akan dikirimkan melalui email.',
          'Rapat selanjutnya dijadwalkan pada...'
        ]
      },
      {
        type: 'warning',
        content: 'Etiket: Dalam rapat formal Indonesia, biasanya orang dengan jabatan tertinggi yang membuka dan menutup rapat. Jangan memotong pembicaraan atasan.'
      }
    ]
  },

  // Lesson 3: Negosiasi dan Dealing
  {
    id: 'biz-mat-3',
    lessonId: 'biz-3',
    title: 'Negosiasi dan Dealing',
    content: [
      {
        type: 'heading',
        content: 'A. Membuka Negosiasi'
      },
      {
        type: 'text',
        content: 'Negosiasi bisnis di Indonesia sering didahului dengan basa-basi dan membangun hubungan. Langsung ke bisnis dianggap kurang sopan.'
      },
      {
        type: 'example',
        content: 'Pembukaan Negosiasi:\n\n"Terima kasih sudah meluangkan waktu untuk bertemu, Pak Wijaya.\nBagaimana kabar Bapak? Perjalanan ke sini lancar?\n[Basa-basi beberapa menit]\nBaik, langsung saja ke pokok pembahasan.\nKami ingin membahas kerja sama antara perusahaan kita."'
      },
      {
        type: 'heading',
        content: 'B. Menyampaikan Penawaran'
      },
      {
        type: 'table',
        content: 'Frasa Penawaran',
        tableData: {
          header: ['Frasa', 'Konteks'],
          rows: [
            ['Kami ingin menawarkan...', 'Memulai penawaran'],
            ['Harga yang kami tawarkan adalah...', 'Menyebutkan harga'],
            ['Dengan ketentuan...', 'Menyebutkan syarat'],
            ['Keuntungan dari penawaran ini...', 'Menjelaskan benefit'],
            ['Penawaran ini berlaku hingga...', 'Batas waktu'],
            ['Kami bersedia memberikan diskon...', 'Memberikan insentif']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Merespons Penawaran'
      },
      {
        type: 'list',
        content: 'Frasa untuk merespons:',
        items: [
          'Penawaran menarik, namun... - The offer is interesting, but...',
          'Apakah bisa dipertimbangkan untuk... - Could you consider...',
          'Kami perlu waktu untuk mendiskusikan... - We need time to discuss...',
          'Bisa kita bahas lebih detail tentang...? - Can we discuss more about...?',
          'Ada fleksibilitas dalam hal...? - Is there flexibility in...'
        ]
      },
      {
        type: 'heading',
        content: 'D. Tawar-Menawar Profesional'
      },
      {
        type: 'example',
        content: 'Dialog Negosiasi:\n\nPenjual: Harga yang kami tawarkan adalah 500 juta rupiah per unit.\nPembeli: Terima kasih atas penawarannya. Apakah ada kemungkinan diskon untuk pembelian dalam jumlah besar?\nPenjual: Tentu, untuk pembelian minimal 10 unit, kami bisa memberikan diskon 10%.\nPembeli: Bagaimana jika 50 unit? Apakah ada penawaran khusus?\nPenjual: Untuk kuantitas tersebut, kami bisa memberikan diskon 15% dan gratis pengiriman.\nPembeli: Menarik. Kami perlu mendiskusikan dengan tim dulu. Kapan batas waktu penawaran ini?'
      },
      {
        type: 'heading',
        content: 'E. Mencapai Kesepakatan'
      },
      {
        type: 'list',
        content: 'Frasa kesepakatan:',
        items: [
          'Baik, kita sepakat dengan... - OK, we agree on...',
          'Deal! - Deal!',
          'Mari kita finalisasi... - Lets finalize...',
          'Kontrak akan disiapkan oleh... - The contract will be prepared by...',
          'Kapan bisa kita tandatangani? - When can we sign?'
        ]
      },
      {
        type: 'tip',
        content: 'Tips: Dalam budaya bisnis Indonesia, membangun hubungan (relationship) sama pentingnya dengan hasil bisnis. Jangan terburu-buru dan berikan waktu untuk basa-basi.'
      }
    ]
  },

  // Lesson 4: Email Bisnis
  {
    id: 'biz-mat-4',
    lessonId: 'biz-4',
    title: 'Korespondensi Bisnis',
    content: [
      {
        type: 'heading',
        content: 'A. Format Email Bisnis'
      },
      {
        type: 'list',
        content: 'Struktur email bisnis:',
        items: [
          'Subject: Jelas dan spesifik',
          'Salam pembuka: "Yth. Bapak/Ibu [Nama]" atau "Dengan hormat,"',
          'Pembuka: Perkenalan dan tujuan email',
          'Isi: Penjelasan detail',
          'Penutup: Harapan dan kontak',
          'Salam penutup: "Hormat saya," atau "Terima kasih,"',
          'Tanda tangan: Nama, jabatan, perusahaan, kontak'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Email Bisnis:\n\nSubject: Konfirmasi Pesanan #12345\n\nYth. Bapak Ahmad,\n\nDengan hormat,\n\nMerujuk pada pembicaraan kita via telepon kemarin, bersama ini kami konfirmasi pesanan Bapak sebagai berikut:\n\n- Produk: Laptop ABC Model X\n- Jumlah: 25 unit\n- Harga: Rp15.000.000/unit\n- Total: Rp375.000.000\n- Pengiriman: 14 hari kerja\n\nMohon konfirmasi apakah detail di atas sudah sesuai. Invoice akan kami kirimkan setelah konfirmasi diterima.\n\nTerima kasih atas kepercayaan Bapak.\n\nHormat kami,\n\nBudi Santoso\nSales Manager\nPT ABC Indonesia\nTelp: 021-1234567'
      },
      {
        type: 'heading',
        content: 'B. Jenis Email Bisnis'
      },
      {
        type: 'table',
        content: 'Tipe Email dan Contoh Subject',
        tableData: {
          header: ['Jenis Email', 'Contoh Subject'],
          rows: [
            ['Permintaan', 'Permintaan Penawaran Harga Produk XYZ'],
            ['Penawaran', 'Penawaran Kerja Sama - PT ABC'],
            ['Konfirmasi', 'Konfirmasi Meeting 15 Januari 2024'],
            ['Follow-up', 'Follow-up: Proposal Kerja Sama'],
            ['Komplain', 'Keluhan Mengenai Layanan - Tiket #123'],
            ['Terima kasih', 'Terima Kasih atas Kerja Sama']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Frasa Penting dalam Email'
      },
      {
        type: 'list',
        content: 'Pembuka email:',
        items: [
          'Merujuk pada... - Referring to...',
          'Sehubungan dengan... - In connection with...',
          'Bersama ini kami sampaikan... - Hereby we convey...',
          'Melalui email ini... - Through this email...'
        ]
      },
      {
        type: 'list',
        content: 'Penutup email:',
        items: [
          'Demikian kami sampaikan. - Thus we convey.',
          'Atas perhatiannya, kami ucapkan terima kasih. - Thank you for your attention.',
          'Mohon konfirmasi. - Please confirm.',
          'Kami tunggu kabar baiknya. - We await your positive response.'
        ]
      },
      {
        type: 'warning',
        content: 'Etika Email:\n- Balas dalam 24-48 jam kerja\n- Jangan gunakan huruf kapital semua\n- Gunakan CC dengan bijak\n- Selalu proof-read sebelum mengirim'
      }
    ]
  },

  // Lesson 5: Telepon dan Video Call
  {
    id: 'biz-mat-5',
    lessonId: 'biz-5',
    title: 'Komunikasi Telepon dan Video Call',
    content: [
      {
        type: 'heading',
        content: 'A. Menjawab Telepon'
      },
      {
        type: 'example',
        content: 'Contoh Menjawab Telepon Kantor:\n\n"Selamat pagi, PT ABC dengan Rina, ada yang bisa saya bantu?"\n"Halo, dengan Divisi Marketing, saya Budi. Ada yang bisa saya bantu?"\n"Good morning, thank you for calling PT ABC. How may I assist you?"'
      },
      {
        type: 'heading',
        content: 'B. Frasa Telepon Penting'
      },
      {
        type: 'table',
        content: 'Frasa Telepon Bisnis',
        tableData: {
          header: ['Situasi', 'Frasa'],
          rows: [
            ['Minta disambungkan', 'Bisa tolong disambungkan ke Bapak/Ibu...?'],
            ['Orang tidak ada', 'Maaf, beliau sedang tidak ada di tempat.'],
            ['Minta nomor', 'Boleh saya minta nomor yang bisa dihubungi?'],
            ['Meninggalkan pesan', 'Boleh saya meninggalkan pesan?'],
            ['Konfirmasi', 'Bisa diulang sekali lagi?'],
            ['Mengakhiri', 'Terima kasih, selamat siang.'],
            ['Sinyal buruk', 'Maaf, suaranya putus-putus.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Video Call Profesional'
      },
      {
        type: 'list',
        content: 'Etiket video call:',
        items: [
          'Pastikan koneksi internet stabil',
          'Gunakan background yang profesional',
          'Matikan mikrofon saat tidak berbicara',
          'Pandang kamera saat berbicara',
          'Hindari makan atau aktivitas lain',
          'Siapkan dokumen yang diperlukan',
          'Log in 5 menit lebih awal'
        ]
      },
      {
        type: 'example',
        content: 'Pembukaan Video Call:\n\n"Selamat pagi semuanya. Apakah sudah bisa mendengar dan melihat saya dengan jelas?"\n"Baik, mari kita mulai. Terima kasih sudah bergabung."\n"Sebelum mulai, boleh saya pastikan semua peserta sudah hadir?"'
      }
    ]
  },

  // Lesson 6: Laporan dan Dokumentasi
  {
    id: 'biz-mat-6',
    lessonId: 'biz-6',
    title: 'Laporan dan Dokumentasi Bisnis',
    content: [
      {
        type: 'heading',
        content: 'A. Jenis Laporan Bisnis'
      },
      {
        type: 'list',
        content: 'Tipe laporan umum:',
        items: [
          'Laporan Harian/Mingguan/Bulanan - Progress report',
          'Laporan Keuangan - Financial report',
          'Laporan Penjualan - Sales report',
          'Laporan Proyek - Project report',
          'Laporan Evaluasi - Evaluation report',
          'Notulen Rapat - Meeting minutes'
        ]
      },
      {
        type: 'heading',
        content: 'B. Struktur Laporan'
      },
      {
        type: 'list',
        content: 'Format standar:',
        items: [
          'Judul Laporan',
          'Periode Laporan',
          'Ringkasan Eksekutif',
          'Isi/Data',
          'Analisis',
          'Kesimpulan',
          'Rekomendasi',
          'Lampiran'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Ringkasan Eksekutif:\n\nLaporan Penjualan Q3 2024\n\nRingkasan Eksekutif:\nPada kuartal ketiga 2024, divisi penjualan mencapai target sebesar 115% dengan total pendapatan Rp2,5 miliar. Pertumbuhan ini didorong oleh:\n1. Peluncuran produk baru (kontribusi 40%)\n2. Ekspansi ke pasar Jawa Timur (kontribusi 35%)\n3. Program loyalitas pelanggan (kontribusi 25%)\n\nRekomendasi untuk Q4: Fokus pada retensi pelanggan dan persiapan kampanye akhir tahun.'
      },
      {
        type: 'heading',
        content: 'C. Bahasa dalam Laporan'
      },
      {
        type: 'table',
        content: 'Kata Kerja untuk Laporan',
        tableData: {
          header: ['Kata Kerja', 'Penggunaan'],
          rows: [
            ['meningkat', 'Penjualan meningkat 20%'],
            ['menurun', 'Biaya operasional menurun'],
            ['mencapai', 'Target tercapai 100%'],
            ['menunjukkan', 'Data menunjukkan tren positif'],
            ['mengalami', 'Perusahaan mengalami pertumbuhan'],
            ['berhasil', 'Tim berhasil menyelesaikan proyek']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips Menulis Laporan:\n1. Gunakan data dan fakta, bukan opini\n2. Sertakan grafik dan tabel untuk visualisasi\n3. Tulis ringkasan eksekutif terakhir\n4. Review sebelum submit'
      }
    ]
  }
]

// Vocabulary untuk Business Indonesian
export const businessVocabularies = {
  'biz-1': [
    {
      id: 'bv1',
      word: 'Rapat',
      translation: 'Meeting',
      pronunciation: 'ra-pat',
      example: 'Rapat akan dimulai jam 9 pagi.',
      exampleTranslation: 'The meeting will start at 9 AM.'
    },
    {
      id: 'bv2',
      word: 'Direktur',
      translation: 'Director',
      pronunciation: 'di-rek-tur',
      example: 'Direktur menyetujui proposal tersebut.',
      exampleTranslation: 'The director approved the proposal.'
    },
    {
      id: 'bv3',
      word: 'Kantor',
      translation: 'Office',
      pronunciation: 'kan-tor',
      example: 'Saya bekerja di kantor pusat.',
      exampleTranslation: 'I work at the head office.'
    },
    {
      id: 'bv4',
      word: 'Karyawan',
      translation: 'Employee',
      pronunciation: 'kar-ya-wan',
      example: 'Perusahaan ini memiliki 500 karyawan.',
      exampleTranslation: 'This company has 500 employees.'
    },
    {
      id: 'bv5',
      word: 'Profesional',
      translation: 'Professional',
      pronunciation: 'pro-fe-sio-nal',
      example: 'Bersikaplah profesional di tempat kerja.',
      exampleTranslation: 'Be professional at work.'
    }
  ],
  'biz-2': [
    {
      id: 'bv6',
      word: 'Presentasi',
      translation: 'Presentation',
      pronunciation: 'pre-sen-ta-si',
      example: 'Presentasi akan berlangsung 30 menit.',
      exampleTranslation: 'The presentation will last 30 minutes.'
    },
    {
      id: 'bv7',
      word: 'Agenda',
      translation: 'Agenda',
      pronunciation: 'a-gen-da',
      example: 'Apa agenda rapat hari ini?',
      exampleTranslation: 'What is the agenda for today\'s meeting?'
    },
    {
      id: 'bv8',
      word: 'Notulen',
      translation: 'Minutes (meeting)',
      pronunciation: 'no-tu-len',
      example: 'Tolong catat notulen rapat.',
      exampleTranslation: 'Please take the meeting minutes.'
    }
  ],
  'biz-3': [
    {
      id: 'bv9',
      word: 'Negosiasi',
      translation: 'Negotiation',
      pronunciation: 'ne-go-si-a-si',
      example: 'Negosiasi berjalan dengan baik.',
      exampleTranslation: 'The negotiation went well.'
    },
    {
      id: 'bv10',
      word: 'Kontrak',
      translation: 'Contract',
      pronunciation: 'kon-trak',
      example: 'Kontrak akan ditandatangani besok.',
      exampleTranslation: 'The contract will be signed tomorrow.'
    },
    {
      id: 'bv11',
      word: 'Kesepakatan',
      translation: 'Agreement',
      pronunciation: 'ke-se-pa-kat-an',
      example: 'Kita sudah mencapai kesepakatan.',
      exampleTranslation: 'We have reached an agreement.'
    }
  ]
}

// Quiz Questions untuk Business Indonesian
export const businessQuizQuestions = {
  'biz-1': [
    {
      id: 'bq1',
      type: 'multiple_choice' as const,
      question: 'Sapaan yang tepat untuk direktur perusahaan adalah...',
      options: ['Mas Direktur', 'Bapak/Ibu Direktur', 'Kamu Direktur', 'Bos'],
      correctAnswer: 'Bapak/Ibu Direktur',
      explanation: 'Dalam konteks formal bisnis, gunakan "Bapak/Ibu" diikuti jabatan.',
      points: 10
    },
    {
      id: 'bq2',
      type: 'multiple_choice' as const,
      question: 'Bentuk formal dari "gimana" adalah...',
      options: ['Bagaimana', 'Gimana saja', 'Kayak mana', 'Gemana'],
      correctAnswer: 'Bagaimana',
      explanation: '"Bagaimana" adalah bentuk baku dari "gimana" untuk situasi formal.',
      points: 10
    },
    {
      id: 'bq3',
      type: 'fill_blank' as const,
      question: 'Untuk menyatakan pendapat dengan sopan, gunakan frasa "Menurut ____ saya".',
      correctAnswer: 'hemat',
      explanation: '"Menurut hemat saya" adalah frasa formal untuk menyatakan pendapat.',
      points: 15
    }
  ],
  'biz-2': [
    {
      id: 'bq4',
      type: 'multiple_choice' as const,
      question: 'Frasa yang tepat untuk membuka rapat adalah...',
      options: ['Hai semuanya', 'Selamat pagi, Bapak-Ibu sekalian', 'Oke, mulai ya', 'Yo, rapat dimulai'],
      correctAnswer: 'Selamat pagi, Bapak-Ibu sekalian',
      explanation: 'Pembukaan rapat harus formal dan menyapa semua peserta.',
      points: 10
    },
    {
      id: 'bq5',
      type: 'multiple_choice' as const,
      question: 'Dalam rapat formal, siapa yang biasanya membuka dan menutup rapat?',
      options: ['Siapa saja boleh', 'Orang dengan jabatan tertinggi', 'Orang yang datang duluan', 'Sekretaris'],
      correctAnswer: 'Orang dengan jabatan tertinggi',
      explanation: 'Dalam budaya bisnis Indonesia, pemimpin rapat biasanya orang dengan jabatan tertinggi.',
      points: 15
    }
  ],
  'biz-3': [
    {
      id: 'bq6',
      type: 'multiple_choice' as const,
      question: 'Dalam negosiasi bisnis di Indonesia, apa yang sebaiknya dilakukan sebelum membahas bisnis?',
      options: ['Langsung ke pokok bahasan', 'Basa-basi dan membangun hubungan', 'Menyebutkan harga', 'Menunjukkan kontrak'],
      correctAnswer: 'Basa-basi dan membangun hubungan',
      explanation: 'Budaya bisnis Indonesia menekankan pentingnya membangun hubungan sebelum membahas bisnis.',
      points: 15
    }
  ]
}

export default businessMaterials
