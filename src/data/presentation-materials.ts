// Materi Pembelajaran untuk Kursus Presentasi dan Public Speaking
// Konten untuk berbicara di depan umum dalam Bahasa Indonesia

import type { LearningMaterial } from './learning-content'

export const presentationMaterials: LearningMaterial[] = [
  // Lesson 1: Dasar Public Speaking
  {
    id: 'pres-mat-1',
    lessonId: 'pres-1',
    title: 'Dasar-dasar Public Speaking',
    content: [
      {
        type: 'heading',
        content: 'A. Pengertian Public Speaking'
      },
      {
        type: 'text',
        content: 'Public speaking adalah kemampuan berbicara di depan umum untuk menyampaikan informasi, mempengaruhi, atau menghibur audiens. Dalam konteks Indonesia, public speaking sering digunakan dalam presentasi akademik, rapat kerja, dan acara formal.'
      },
      {
        type: 'heading',
        content: 'B. Komponen Public Speaking yang Efektif'
      },
      {
        type: 'list',
        content: 'Tiga komponen utama:',
        items: [
          'Konten (Apa) - Isi pesan yang ingin disampaikan',
          'Penyampaian (Bagaimana) - Cara menyampaikan pesan',
          'Audiens (Kepada Siapa) - Karakteristik pendengar'
        ]
      },
      {
        type: 'heading',
        content: 'C. Mengatasi Demam Panggung'
      },
      {
        type: 'list',
        content: 'Tips mengatasi gugup:',
        items: [
          'Latihan berulang kali sebelum tampil',
          'Tarik napas dalam-dalam sebelum mulai',
          'Visualisasikan keberhasilan',
          'Fokus pada pesan, bukan pada diri sendiri',
          'Pandang audiens sebagai teman, bukan penilai',
          'Datang lebih awal untuk beradaptasi dengan ruangan'
        ]
      },
      {
        type: 'heading',
        content: 'D. Bahasa Tubuh yang Tepat'
      },
      {
        type: 'table',
        content: 'Bahasa Tubuh Positif vs Negatif',
        tableData: {
          header: ['Positif', 'Negatif'],
          rows: [
            ['Kontak mata dengan audiens', 'Menunduk atau melihat ke langit-langit'],
            ['Berdiri tegak dan percaya diri', 'Bungkuk atau bersandar'],
            ['Gerakan tangan yang mendukung', 'Tangan di saku atau menyilang'],
            ['Ekspresi wajah sesuai isi', 'Wajah datar atau tegang'],
            ['Bergerak dengan tujuan', 'Mondar-mandir gelisah']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: Dalam budaya Indonesia, senyum adalah kunci. Mulailah dengan senyum hangat untuk membangun koneksi dengan audiens.'
      }
    ]
  },

  // Lesson 2: Struktur Presentasi
  {
    id: 'pres-mat-2',
    lessonId: 'pres-2',
    title: 'Menyusun Struktur Presentasi',
    content: [
      {
        type: 'heading',
        content: 'A. Kerangka Presentasi'
      },
      {
        type: 'text',
        content: 'Presentasi yang baik memiliki struktur yang jelas: pembukaan, isi, dan penutup. Setiap bagian memiliki fungsi spesifik.'
      },
      {
        type: 'heading',
        content: 'B. Pembukaan yang Menarik'
      },
      {
        type: 'list',
        content: 'Teknik pembukaan:',
        items: [
          'Pertanyaan retoris - "Pernahkah Bapak-Ibu bertanya-tanya mengapa...?"',
          'Fakta mengejutkan - "Tahukah Anda bahwa 70% dari...?"',
          'Cerita singkat - "Suatu hari, saya mengalami..."',
          'Kutipan - "Seperti kata Bung Karno, \'....\'"',
          'Humor ringan - (gunakan dengan hati-hati dalam konteks formal)'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Pembukaan:\n\n"Selamat pagi, Bapak-Ibu yang saya hormati.\n\nPernahkah Anda merasa waktu 24 jam dalam sehari tidak cukup? Berdasarkan survei terbaru, 85% pekerja Indonesia merasa kewalahan dengan beban kerja mereka.\n\nHari ini, saya akan membagikan tiga strategi manajemen waktu yang telah membantu ribuan profesional meningkatkan produktivitas mereka hingga 40%."'
      },
      {
        type: 'heading',
        content: 'C. Isi Presentasi'
      },
      {
        type: 'list',
        content: 'Prinsip menyusun isi:',
        items: [
          'Batasi 3-5 poin utama (rule of three)',
          'Urutkan secara logis (kronologis, masalah-solusi, sebab-akibat)',
          'Gunakan transisi yang jelas antar bagian',
          'Dukung dengan data, contoh, atau cerita',
          'Sesuaikan dengan waktu yang tersedia'
        ]
      },
      {
        type: 'heading',
        content: 'D. Penutup yang Berkesan'
      },
      {
        type: 'list',
        content: 'Teknik penutup:',
        items: [
          'Rangkum poin utama',
          'Call to action - ajakan bertindak',
          'Kembali ke pembukaan (circle back)',
          'Kutipan inspiratif',
          'Pertanyaan untuk direnungkan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Penutup:\n\n"Sebagai kesimpulan, tiga strategi yang telah kita bahas adalah: prioritas, delegasi, dan fokus.\n\nSaya mengajak Bapak-Ibu untuk mulai menerapkan satu saja dari strategi ini minggu depan. Seperti pepatah mengatakan, \'Perjalanan seribu mil dimulai dari satu langkah.\'\n\nTerima kasih atas perhatiannya. Apakah ada pertanyaan?"'
      }
    ]
  },

  // Lesson 3: Teknik Vokal
  {
    id: 'pres-mat-3',
    lessonId: 'pres-3',
    title: 'Teknik Vokal dan Intonasi',
    content: [
      {
        type: 'heading',
        content: 'A. Elemen Vokal dalam Berbicara'
      },
      {
        type: 'list',
        content: 'Komponen vokal:',
        items: [
          'Volume - keras atau lembutnya suara',
          'Tempo - cepat atau lambatnya berbicara',
          'Intonasi - naik turunnya nada suara',
          'Artikulasi - kejelasan pengucapan',
          'Jeda - berhenti sejenak untuk efek'
        ]
      },
      {
        type: 'heading',
        content: 'B. Mengatur Volume'
      },
      {
        type: 'table',
        content: 'Panduan Volume',
        tableData: {
          header: ['Situasi', 'Volume', 'Tujuan'],
          rows: [
            ['Menekankan poin penting', 'Lebih keras', 'Menarik perhatian'],
            ['Menyampaikan rahasia/cerita', 'Lebih pelan', 'Membuat audiens fokus'],
            ['Isi utama', 'Normal/sedang', 'Kenyamanan mendengar'],
            ['Ruangan besar', 'Proyeksi lebih', 'Jangkauan audiens'],
            ['Ruangan kecil', 'Moderat', 'Tidak mengintimidasi']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Menggunakan Jeda (Pause)'
      },
      {
        type: 'text',
        content: 'Jeda adalah salah satu alat paling powerful dalam public speaking. Jeda memberikan waktu bagi audiens untuk mencerna informasi dan menciptakan antisipasi.'
      },
      {
        type: 'list',
        content: 'Kapan menggunakan jeda:',
        items: [
          'Sebelum poin penting - membangun antisipasi',
          'Setelah poin penting - memberikan waktu mencerna',
          'Saat transisi antar bagian',
          'Menggantikan kata-kata pengisi (eh, um, anu)',
          'Setelah pertanyaan retoris'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Penggunaan Jeda:\n\n"Kita sering menganggap waktu tidak cukup. [JEDA] Tapi sebenarnya... [JEDA] ...masalahnya bukan pada waktu. [JEDA] Masalahnya adalah prioritas."\n\n[JEDA] menandakan berhenti 1-2 detik.'
      },
      {
        type: 'heading',
        content: 'D. Artikulasi yang Jelas'
      },
      {
        type: 'list',
        content: 'Tips artikulasi:',
        items: [
          'Buka mulut cukup lebar saat berbicara',
          'Ucapkan setiap suku kata dengan jelas',
          'Latihan tongue twister untuk kelenturan lidah',
          'Hindari berbicara terlalu cepat',
          'Rekam dan dengarkan kembali untuk evaluasi'
        ]
      },
      {
        type: 'tip',
        content: 'Latihan Artikulasi:\n"Kuku kaki kakak kakakku kayak kuku kaki kakek kakekku"\n"Satu ribu sapi sedang berdiri"\n"Toko-toko di kota-kota"'
      }
    ]
  },

  // Lesson 4: Visual Aid dan Slide
  {
    id: 'pres-mat-4',
    lessonId: 'pres-4',
    title: 'Menggunakan Visual Aid',
    content: [
      {
        type: 'heading',
        content: 'A. Prinsip Desain Slide'
      },
      {
        type: 'list',
        content: 'Panduan slide yang efektif:',
        items: [
          'Satu slide, satu pesan utama',
          'Maksimal 6 baris teks per slide',
          'Gunakan font yang mudah dibaca (minimal 24pt)',
          'Kontras warna yang cukup',
          'Gambar berkualitas tinggi dan relevan',
          'Hindari animasi berlebihan'
        ]
      },
      {
        type: 'heading',
        content: 'B. Jenis Visual Aid'
      },
      {
        type: 'table',
        content: 'Tipe Visual dan Penggunaan',
        tableData: {
          header: ['Tipe', 'Kegunaan', 'Contoh'],
          rows: [
            ['Grafik batang', 'Perbandingan', 'Penjualan per kuartal'],
            ['Grafik garis', 'Tren waktu', 'Pertumbuhan pengguna'],
            ['Pie chart', 'Proporsi', 'Distribusi market share'],
            ['Diagram', 'Proses/alur', 'Flowchart prosedur'],
            ['Foto', 'Ilustrasi nyata', 'Dokumentasi kegiatan'],
            ['Infografis', 'Rangkuman visual', 'Statistik menarik']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Kesalahan Umum dalam Slide'
      },
      {
        type: 'list',
        content: 'Hindari kesalahan ini:',
        items: [
          'Membaca slide kata per kata',
          'Terlalu banyak teks (wall of text)',
          'Warna tidak kontras',
          'Font terlalu kecil atau dekoratif',
          'Gambar beresolusi rendah',
          'Terlalu banyak animasi',
          'Tidak konsisten antar slide'
        ]
      },
      {
        type: 'tip',
        content: 'Tips: Slide adalah pendukung, bukan pengganti presenter. Audiens harus fokus pada Anda, bukan membaca slide.'
      }
    ]
  },

  // Lesson 5: Menangani Tanya Jawab
  {
    id: 'pres-mat-5',
    lessonId: 'pres-5',
    title: 'Sesi Tanya Jawab',
    content: [
      {
        type: 'heading',
        content: 'A. Membuka Sesi Tanya Jawab'
      },
      {
        type: 'example',
        content: 'Contoh Pembukaan Q&A:\n\n"Terima kasih atas perhatiannya. Sekarang saya membuka sesi tanya jawab. Silakan bagi Bapak-Ibu yang ingin bertanya atau memberikan masukan."\n\n"Sebelum kita akhiri, ada waktu sekitar 10 menit untuk diskusi. Silakan angkat tangan jika ada pertanyaan."'
      },
      {
        type: 'heading',
        content: 'B. Teknik Menjawab Pertanyaan'
      },
      {
        type: 'list',
        content: 'Langkah menjawab:',
        items: [
          'Dengarkan pertanyaan sampai selesai',
          'Ulangi atau parafrase pertanyaan',
          'Berterima kasih atas pertanyaan',
          'Jawab dengan singkat dan jelas',
          'Konfirmasi apakah jawaban sudah memadai',
          'Tawarkan diskusi lebih lanjut jika perlu'
        ]
      },
      {
        type: 'heading',
        content: 'C. Menangani Pertanyaan Sulit'
      },
      {
        type: 'table',
        content: 'Strategi untuk Pertanyaan Sulit',
        tableData: {
          header: ['Situasi', 'Respons'],
          rows: [
            ['Tidak tahu jawaban', '"Pertanyaan bagus. Saya perlu mengecek data lebih lanjut dan akan saya informasikan."'],
            ['Pertanyaan menyerang', '"Terima kasih atas perspektifnya. Mari kita lihat dari sudut pandang berbeda..."'],
            ['Pertanyaan di luar topik', '"Pertanyaan menarik, tapi mungkin bisa kita bahas terpisah setelah sesi ini."'],
            ['Pertanyaan panjang', '"Jika saya tangkap inti pertanyaannya adalah... Apakah benar?"'],
            ['Tidak ada pertanyaan', '"Baik, kalau begitu izinkan saya mengajukan pertanyaan untuk diskusi..."']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Respons Profesional:\n\nPenanya: "Menurut saya, data yang Anda sajikan tidak akurat karena..."\n\nPresenter: "Terima kasih atas masukannya, Pak. Saya menghargai perspektif tersebut. Data yang saya sajikan bersumber dari [sumber]. Namun, saya terbuka untuk mendiskusikan metodologi pengumpulan data jika ada concern spesifik."'
      },
      {
        type: 'tip',
        content: 'Tips: Jangan pernah membuat penanya merasa bodoh. Apresiasi setiap pertanyaan karena itu menunjukkan keterlibatan audiens.'
      }
    ]
  },

  // Lesson 6: Presentasi Akademik
  {
    id: 'pres-mat-6',
    lessonId: 'pres-6',
    title: 'Presentasi Akademik',
    content: [
      {
        type: 'heading',
        content: 'A. Karakteristik Presentasi Akademik'
      },
      {
        type: 'list',
        content: 'Ciri presentasi akademik:',
        items: [
          'Berbasis data dan penelitian',
          'Bahasa formal dan ilmiah',
          'Struktur yang sistematis',
          'Kutipan sumber yang jelas',
          'Argumentasi logis',
          'Kesimpulan yang didukung bukti'
        ]
      },
      {
        type: 'heading',
        content: 'B. Struktur Presentasi Skripsi/Tesis'
      },
      {
        type: 'list',
        content: 'Urutan presentasi:',
        items: [
          'Judul dan identitas peneliti',
          'Latar belakang dan rumusan masalah',
          'Tujuan dan manfaat penelitian',
          'Kajian pustaka (ringkas)',
          'Metodologi penelitian',
          'Hasil dan pembahasan',
          'Kesimpulan dan saran',
          'Penutup dan tanya jawab'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Pembukaan Presentasi Akademik:\n\n"Yang terhormat Bapak/Ibu Dewan Penguji,\n\nPerkenalkan, nama saya Andi Wijaya, NIM 201812345, mahasiswa Program Studi Manajemen.\n\nPada kesempatan ini, saya akan mempresentasikan skripsi saya yang berjudul \'Pengaruh Motivasi Kerja terhadap Kinerja Karyawan pada PT ABC\'.\n\nPenelitian ini dilatarbelakangi oleh..."'
      },
      {
        type: 'heading',
        content: 'C. Tips Menghadapi Sidang'
      },
      {
        type: 'list',
        content: 'Persiapan sidang:',
        items: [
          'Kuasai isi skripsi/tesis dengan baik',
          'Antisipasi pertanyaan yang mungkin muncul',
          'Siapkan slide yang ringkas dan jelas',
          'Latihan presentasi berkali-kali',
          'Datang lebih awal untuk persiapan teknis',
          'Bawa copy skripsi sebagai referensi',
          'Tetap tenang dan percaya diri'
        ]
      },
      {
        type: 'warning',
        content: 'Penting: Dalam sidang akademik, kejujuran sangat dihargai. Jika tidak tahu jawaban, katakan dengan jujur bahwa Anda perlu mengkaji lebih lanjut, daripada memberikan jawaban yang tidak benar.'
      }
    ]
  }
]

// Vocabulary untuk Presentation Skills
export const presentationVocabularies = {
  'pres-1': [
    { id: 'pv1', word: 'Audiens', translation: 'Audience', pronunciation: 'au-di-ens', example: 'Audiens sangat antusias.', exampleTranslation: 'The audience is very enthusiastic.' },
    { id: 'pv2', word: 'Pembicara', translation: 'Speaker', pronunciation: 'pem-bi-ca-ra', example: 'Pembicara menyampaikan materi dengan baik.', exampleTranslation: 'The speaker delivered the material well.' },
    { id: 'pv3', word: 'Gugup', translation: 'Nervous', pronunciation: 'gu-gup', example: 'Saya merasa gugup sebelum presentasi.', exampleTranslation: 'I feel nervous before the presentation.' }
  ],
  'pres-2': [
    { id: 'pv4', word: 'Kesimpulan', translation: 'Conclusion', pronunciation: 'ke-sim-pu-lan', example: 'Kesimpulan presentasi sangat jelas.', exampleTranslation: 'The presentation conclusion is very clear.' },
    { id: 'pv5', word: 'Rangkuman', translation: 'Summary', pronunciation: 'rang-ku-man', example: 'Ini adalah rangkuman dari pembahasan kita.', exampleTranslation: 'This is a summary of our discussion.' }
  ]
}

// Quiz untuk Presentation Skills
export const presentationQuizQuestions = {
  'pres-1': [
    { id: 'pq1', type: 'multiple_choice' as const, question: 'Tiga komponen utama public speaking adalah konten, penyampaian, dan...', options: ['Waktu', 'Audiens', 'Tempat', 'Alat'], correctAnswer: 'Audiens', explanation: 'Konten (apa), penyampaian (bagaimana), dan audiens (kepada siapa) adalah tiga komponen utama.', points: 15 },
    { id: 'pq2', type: 'multiple_choice' as const, question: 'Bahasa tubuh positif dalam presentasi adalah...', options: ['Menyilangkan tangan', 'Kontak mata dengan audiens', 'Menunduk', 'Tangan di saku'], correctAnswer: 'Kontak mata dengan audiens', explanation: 'Kontak mata menunjukkan kepercayaan diri dan keterlibatan dengan audiens.', points: 10 }
  ],
  'pres-2': [
    { id: 'pq3', type: 'multiple_choice' as const, question: 'Berapa jumlah poin utama yang ideal dalam presentasi?', options: ['1-2', '3-5', '7-10', '10-15'], correctAnswer: '3-5', explanation: 'Rule of three: 3-5 poin utama memudahkan audiens mengingat pesan.', points: 15 }
  ]
}

export default presentationMaterials
