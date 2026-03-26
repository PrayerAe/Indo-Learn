// Materi Pembelajaran untuk Kursus Percakapan Sehari-hari
// Konten untuk situasi umum dalam kehidupan sehari-hari di Indonesia

import type { LearningMaterial } from './learning-content'

export const dailyConversationMaterials: LearningMaterial[] = [
  // Lesson 1: Di Restoran
  {
    id: 'daily-mat-1',
    lessonId: 'daily-1',
    title: 'Di Restoran',
    content: [
      {
        type: 'heading',
        content: 'A. Masuk dan Mencari Tempat Duduk'
      },
      {
        type: 'text',
        content: 'Ketika masuk restoran di Indonesia, Anda akan disambut oleh pelayan. Berikut adalah percakapan umum saat masuk restoran.'
      },
      {
        type: 'example',
        content: 'Percakapan:\n\nPelayan: Selamat siang, selamat datang! Untuk berapa orang?\nTamu: Untuk dua orang.\nPelayan: Silakan, mau duduk di dalam atau di luar?\nTamu: Di dalam saja, yang dekat jendela kalau ada.\nPelayan: Baik, mari ikuti saya. Silakan duduk.'
      },
      {
        type: 'list',
        content: 'Frasa penting:',
        items: [
          'Untuk berapa orang? - For how many people?',
          'Meja untuk dua/tiga/empat - Table for two/three/four',
          'Di dalam atau di luar? - Inside or outside?',
          'Apakah ada meja kosong? - Is there an empty table?',
          'Saya sudah reservasi - I have a reservation',
          'Silakan duduk - Please sit down'
        ]
      },
      {
        type: 'heading',
        content: 'B. Membaca Menu dan Bertanya'
      },
      {
        type: 'text',
        content: 'Setelah duduk, pelayan akan memberikan menu. Jangan ragu untuk bertanya tentang menu yang tidak Anda pahami.'
      },
      {
        type: 'table',
        content: 'Frasa untuk Bertanya tentang Menu',
        tableData: {
          header: ['Pertanyaan', 'Arti'],
          rows: [
            ['Ini apa?', 'What is this?'],
            ['Makanan apa yang paling enak?', 'What food is the most delicious?'],
            ['Rekomendasi apa untuk hari ini?', 'Whats your recommendation today?'],
            ['Ini pakai daging apa?', 'What meat is this made of?'],
            ['Ada makanan vegetarian?', 'Do you have vegetarian food?'],
            ['Ini pedas tidak?', 'Is this spicy?'],
            ['Bisa tidak pedas?', 'Can it be not spicy?'],
            ['Porsinya besar atau kecil?', 'Is the portion big or small?']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Memesan Makanan'
      },
      {
        type: 'example',
        content: 'Percakapan Memesan:\n\nPelayan: Sudah siap pesan?\nTamu: Ya, saya mau pesan nasi goreng satu dan sate ayam satu.\nPelayan: Nasi gorengnya mau level pedas berapa? Ada tidak pedas, sedang, dan pedas.\nTamu: Sedang saja.\nPelayan: Untuk minumnya?\nTamu: Es teh manis dua.\nPelayan: Baik, nasi goreng pedas sedang satu, sate ayam satu, es teh manis dua. Ada tambahan lain?\nTamu: Tidak, itu saja dulu.\nPelayan: Baik, mohon ditunggu ya.'
      },
      {
        type: 'list',
        content: 'Cara memesan:',
        items: [
          'Saya mau pesan... - I want to order...',
          'Minta... satu/dua - Please give me... one/two',
          'Tolong... - Please...',
          'Boleh minta...? - May I have...?',
          'Saya ingin coba... - I would like to try...',
          'Yang ini satu - One of this'
        ]
      },
      {
        type: 'heading',
        content: 'D. Permintaan Khusus'
      },
      {
        type: 'table',
        content: 'Permintaan Khusus',
        tableData: {
          header: ['Permintaan', 'Bahasa Indonesia'],
          rows: [
            ['Without chili', 'Tanpa cabai/tidak pakai cabai'],
            ['Without onion', 'Tanpa bawang'],
            ['Extra spicy', 'Ekstra pedas'],
            ['Less salt', 'Kurang garam'],
            ['No MSG', 'Tanpa MSG/micin'],
            ['Separate plate', 'Piring terpisah'],
            ['To go/takeaway', 'Dibungkus/bawa pulang'],
            ['Eat here', 'Makan di sini']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Selama Makan'
      },
      {
        type: 'list',
        content: 'Frasa berguna selama makan:',
        items: [
          'Permisi, boleh minta...? - Excuse me, may I have...?',
          'Minta tambah nasi - Please add more rice',
          'Minta air putih - Please give me water',
          'Minta tisu - Please give me tissue',
          'Sendok/garpu/pisau - Spoon/fork/knife',
          'Sambalnya di mana? - Where is the chili sauce?',
          'Enak sekali! - Very delicious!'
        ]
      },
      {
        type: 'heading',
        content: 'F. Membayar'
      },
      {
        type: 'example',
        content: 'Percakapan Membayar:\n\nTamu: Permisi, minta bon.\nPelayan: Baik, ini bonnya. Totalnya seratus lima puluh ribu rupiah.\nTamu: Bisa bayar pakai kartu?\nPelayan: Bisa, Pak/Bu. Silakan.\nTamu: Ini kartunya.\nPelayan: Terima kasih. Ini struk dan kartunya. Terima kasih sudah datang!\nTamu: Sama-sama, makanannya enak!'
      },
      {
        type: 'table',
        content: 'Frasa untuk Membayar',
        tableData: {
          header: ['Frasa', 'Arti'],
          rows: [
            ['Minta bon/bill', 'Check please'],
            ['Berapa semuanya?', 'How much is the total?'],
            ['Bisa bayar tunai?', 'Can I pay cash?'],
            ['Bisa bayar pakai kartu?', 'Can I pay by card?'],
            ['Terima QRIS/GoPay?', 'Do you accept QRIS/GoPay?'],
            ['Pisah bayar', 'Split the bill'],
            ['Saya yang bayar', 'I will pay (for everyone)'],
            ['Kembaliannya', 'The change']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: Di Indonesia, tidak ada budaya tip yang wajib seperti di Amerika. Namun, di restoran mewah, tip 5-10% dianggap sopan. Di warung makan biasa, tip tidak diharapkan.'
      },
      {
        type: 'warning',
        content: 'Budaya: Di restoran Indonesia, pelayan tidak akan datang otomatis untuk memberikan bon. Anda harus meminta dengan mengatakan "Minta bon" atau mengangkat tangan untuk memanggil pelayan.'
      }
    ]
  },

  // Lesson 2: Berbelanja di Pasar
  {
    id: 'daily-mat-2',
    lessonId: 'daily-2',
    title: 'Berbelanja di Pasar',
    content: [
      {
        type: 'heading',
        content: 'A. Jenis-jenis Tempat Berbelanja'
      },
      {
        type: 'text',
        content: 'Di Indonesia, ada berbagai tempat berbelanja dengan karakteristik berbeda.'
      },
      {
        type: 'table',
        content: 'Tempat Berbelanja',
        tableData: {
          header: ['Tempat', 'Deskripsi'],
          rows: [
            ['Pasar tradisional', 'Pasar dengan penjual individu, bisa tawar-menawar'],
            ['Supermarket', 'Toko modern dengan harga tetap'],
            ['Minimarket', 'Toko kecil seperti Indomaret, Alfamart'],
            ['Mall', 'Pusat perbelanjaan besar'],
            ['Toko kelontong', 'Toko kecil di pemukiman'],
            ['Warung', 'Toko kecil, sering di depan rumah'],
            ['Pasar malam', 'Pasar yang buka malam hari']
          ]
        }
      },
      {
        type: 'heading',
        content: 'B. Memulai Percakapan dengan Penjual'
      },
      {
        type: 'example',
        content: 'Percakapan di Pasar:\n\nPembeli: Permisi, Bu. Ini buah apa?\nPenjual: Ini manggis, Mas. Manis-manis.\nPembeli: Berapa harganya?\nPenjual: Tiga puluh ribu sekilo.\nPembeli: Boleh lihat dulu?\nPenjual: Silakan pilih sendiri yang bagus.'
      },
      {
        type: 'list',
        content: 'Frasa pembuka:',
        items: [
          'Permisi, Bu/Pak - Excuse me, Madam/Sir',
          'Ada...? - Do you have...?',
          'Ini apa? - What is this?',
          'Berapa harganya? - How much is it?',
          'Boleh lihat? - May I see?',
          'Yang ini berapa? - How much is this one?'
        ]
      },
      {
        type: 'heading',
        content: 'C. Seni Tawar-Menawar'
      },
      {
        type: 'text',
        content: 'Tawar-menawar adalah bagian dari budaya berbelanja di pasar tradisional Indonesia. Ini dianggap normal dan diharapkan.'
      },
      {
        type: 'table',
        content: 'Frasa Tawar-Menawar',
        tableData: {
          header: ['Frasa', 'Situasi'],
          rows: [
            ['Bisa kurang?', 'Meminta diskon'],
            ['Kemahalan!', 'Bilang harganya terlalu mahal'],
            ['Berapa pas?', 'Minta harga final'],
            ['...saja ya?', 'Menawar dengan harga tertentu'],
            ['Kalau beli banyak?', 'Minta diskon untuk kuantitas'],
            ['Harga teman, ya', 'Minta harga spesial'],
            ['Boleh lihat yang lain?', 'Mau lihat pilihan lain'],
            ['Tidak jadi dulu', 'Tidak jadi beli']
          ]
        }
      },
      {
        type: 'example',
        content: 'Percakapan Tawar-Menawar:\n\nPembeli: Berapa kaos ini?\nPenjual: Seratus ribu.\nPembeli: Wah, kemahalan! Lima puluh ribu, ya?\nPenjual: Aduh, tidak bisa. Modal saya delapan puluh ribu. Tujuh puluh lima ribu deh.\nPembeli: Enam puluh ribu, ya? Saya beli dua.\nPenjual: Ya sudah, enam puluh ribu. Karena beli dua.\nPembeli: Oke, deal! Terima kasih, Bu.'
      },
      {
        type: 'tip',
        content: 'Tips Tawar-Menawar:\n1. Mulai dengan menawar 50% dari harga awal\n2. Tersenyum dan bersikap ramah\n3. Jangan takut untuk pergi jika harga tidak cocok\n4. Beli dalam jumlah banyak untuk dapat harga lebih murah\n5. Datang pagi atau sore untuk harga lebih baik'
      },
      {
        type: 'heading',
        content: 'D. Satuan dan Ukuran'
      },
      {
        type: 'table',
        content: 'Satuan Umum di Pasar',
        tableData: {
          header: ['Satuan', 'Penggunaan', 'Contoh'],
          rows: [
            ['kilo/kg', 'Berat', 'Daging satu kilo'],
            ['ons', '100 gram', 'Cabai dua ons'],
            ['gram', 'Berat kecil', 'Emas 5 gram'],
            ['ikat', 'Sayuran', 'Bayam satu ikat'],
            ['buah', 'Per item', 'Apel lima buah'],
            ['biji', 'Telur, buah kecil', 'Telur sepuluh biji'],
            ['liter', 'Cairan', 'Minyak satu liter'],
            ['lusin', '12 buah', 'Piring satu lusin'],
            ['pack/bungkus', 'Kemasan', 'Mie satu bungkus']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Memeriksa Kualitas'
      },
      {
        type: 'list',
        content: 'Frasa untuk memeriksa barang:',
        items: [
          'Ini masih segar? - Is this still fresh?',
          'Yang ini sudah matang? - Is this one ripe?',
          'Ada yang lebih bagus? - Is there a better one?',
          'Boleh tukar kalau rusak? - Can I exchange if broken?',
          'Ini baru atau bekas? - Is this new or used?',
          'Ada garansi? - Is there warranty?',
          'Boleh coba dulu? - Can I try first?'
        ]
      },
      {
        type: 'heading',
        content: 'F. Menyelesaikan Transaksi'
      },
      {
        type: 'example',
        content: 'Percakapan:\n\nPembeli: Jadi semuanya berapa?\nPenjual: Lima puluh tujuh ribu.\nPembeli: Ini uangnya seratus ribu.\nPenjual: Kembaliannya empat puluh tiga ribu. Ini barangnya.\nPembeli: Terima kasih, Bu.\nPenjual: Sama-sama. Lain kali datang lagi, ya!'
      },
      {
        type: 'warning',
        content: 'Perhatian: Di pasar tradisional, jarang tersedia pembayaran non-tunai. Selalu bawa uang tunai dengan pecahan kecil untuk memudahkan transaksi.'
      }
    ]
  },

  // Lesson 3: Bertanya Arah
  {
    id: 'daily-mat-3',
    lessonId: 'daily-3',
    title: 'Bertanya Arah',
    content: [
      {
        type: 'heading',
        content: 'A. Memulai Bertanya Arah'
      },
      {
        type: 'text',
        content: 'Ketika tersesat atau mencari lokasi, Anda perlu tahu cara bertanya arah dengan sopan dalam Bahasa Indonesia.'
      },
      {
        type: 'list',
        content: 'Frasa pembuka:',
        items: [
          'Permisi, boleh tanya? - Excuse me, may I ask?',
          'Maaf, saya mau tanya - Sorry, I want to ask',
          'Permisi, Pak/Bu - Excuse me, Sir/Madam',
          'Bisa bantu saya? - Can you help me?'
        ]
      },
      {
        type: 'heading',
        content: 'B. Cara Bertanya Lokasi'
      },
      {
        type: 'table',
        content: 'Pola Pertanyaan',
        tableData: {
          header: ['Pola', 'Contoh'],
          rows: [
            ['Di mana...?', 'Di mana stasiun kereta?'],
            ['...ada di mana?', 'Bank BCA ada di mana?'],
            ['Bagaimana cara ke...?', 'Bagaimana cara ke mall?'],
            ['Jalan ke... lewat mana?', 'Jalan ke rumah sakit lewat mana?'],
            ['Apakah ini jalan ke...?', 'Apakah ini jalan ke Monas?'],
            ['...jauh dari sini?', 'Apakah jauh dari sini?'],
            ['Berapa lama ke...?', 'Berapa lama ke bandara?']
          ]
        }
      },
      {
        type: 'example',
        content: 'Percakapan:\n\nTuris: Permisi, Pak. Boleh tanya?\nOrang lokal: Ya, silakan.\nTuris: Di mana stasiun kereta terdekat?\nOrang lokal: Stasiun ada di sana, lurus saja sekitar 500 meter.\nTuris: Apakah jauh dari sini?\nOrang lokal: Tidak, sekitar 10 menit jalan kaki.\nTuris: Terima kasih banyak, Pak.\nOrang lokal: Sama-sama.'
      },
      {
        type: 'heading',
        content: 'C. Kata Arah dan Posisi'
      },
      {
        type: 'table',
        content: 'Kosakata Arah',
        tableData: {
          header: ['Bahasa Indonesia', 'English', 'Contoh'],
          rows: [
            ['lurus', 'straight', 'Jalan lurus saja'],
            ['belok kiri', 'turn left', 'Belok kiri di perempatan'],
            ['belok kanan', 'turn right', 'Belok kanan di lampu merah'],
            ['kembali/putar balik', 'turn back', 'Putar balik, sudah lewat'],
            ['di depan', 'in front', 'Ada di depan toko'],
            ['di belakang', 'behind', 'Di belakang gedung itu'],
            ['di samping', 'beside', 'Di samping bank'],
            ['di seberang', 'across', 'Di seberang jalan'],
            ['di pojok', 'at the corner', 'Di pojok jalan'],
            ['dekat', 'near', 'Dekat dari sini'],
            ['jauh', 'far', 'Agak jauh dari sini']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Penunjuk Arah Tambahan'
      },
      {
        type: 'table',
        content: 'Landmark dan Penunjuk',
        tableData: {
          header: ['Penunjuk', 'Contoh Penggunaan'],
          rows: [
            ['lampu merah', 'Belok kanan di lampu merah kedua'],
            ['perempatan', 'Lurus sampai perempatan'],
            ['pertigaan', 'Di pertigaan, belok kiri'],
            ['bundaran', 'Ikuti bundaran, keluar di arah kedua'],
            ['jembatan', 'Setelah jembatan, belok kanan'],
            ['tanda/papan', 'Ikuti tanda ke arah Bandung'],
            ['toko/gedung', 'Di sebelah toko Indomaret'],
            ['gang/lorong', 'Masuk gang ketiga']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Memahami Petunjuk Arah'
      },
      {
        type: 'example',
        content: 'Contoh Petunjuk Arah:\n\n"Dari sini, jalan lurus sekitar 200 meter. Nanti ada perempatan dengan lampu merah. Di situ belok kiri. Lurus terus sampai ketemu bank BCA di sebelah kanan. Rumah sakitnya ada di seberang bank, di samping apotek."'
      },
      {
        type: 'list',
        content: 'Frasa berguna untuk memahami:',
        items: [
          'sekitar... meter/kilometer - about... meters/kilometers',
          'kurang lebih... menit - approximately... minutes',
          'sampai/hingga - until',
          'nanti ada... - there will be...',
          'setelah... - after...',
          'sebelum... - before...'
        ]
      },
      {
        type: 'heading',
        content: 'F. Menggunakan Transportasi'
      },
      {
        type: 'table',
        content: 'Bertanya tentang Transportasi',
        tableData: {
          header: ['Pertanyaan', 'Situasi'],
          rows: [
            ['Naik apa ke...?', 'Tanya transportasi yang tepat'],
            ['Busnya lewat sini?', 'Konfirmasi rute bus'],
            ['Turun di mana?', 'Tanya tempat turun'],
            ['Berapa ongkosnya?', 'Tanya biaya'],
            ['Ada taksi online?', 'Tanya ketersediaan ojol/taksi'],
            ['Bisa jalan kaki?', 'Tanya apakah bisa jalan kaki']
          ]
        }
      },
      {
        type: 'example',
        content: 'Percakapan dengan Supir:\n\nPenumpang: Pak, saya mau ke Blok M.\nSupir: Oke, lewat mana?\nPenumpang: Lewat jalan tercepat saja.\nSupir: Baik. Sekitar 20 menit kalau tidak macet.\nPenumpang: Tolong berhenti di depan mall, ya.\nSupir: Siap.'
      },
      {
        type: 'tip',
        content: 'Tips:\n1. Simpan alamat tujuan di HP untuk ditunjukkan\n2. Gunakan Google Maps untuk membantu navigasi\n3. Minta nomor telepon pengemudi untuk konfirmasi\n4. Di Jakarta, sebutkan landmark terdekat karena alamat sering membingungkan'
      },
      {
        type: 'heading',
        content: 'G. Jika Tersesat'
      },
      {
        type: 'list',
        content: 'Frasa saat tersesat:',
        items: [
          'Maaf, saya tersesat - Sorry, I am lost',
          'Saya tidak tahu di mana ini - I dont know where this is',
          'Bisa tolong tunjukkan di peta? - Can you show me on the map?',
          'Saya harus kembali? - Should I go back?',
          'Ini sudah benar? - Is this correct?'
        ]
      },
      {
        type: 'warning',
        content: 'Perhatian: Orang Indonesia sering memberikan arah meski tidak yakin. Sebaiknya tanyakan kepada beberapa orang untuk konfirmasi, terutama di daerah yang tidak familiar.'
      }
    ]
  }
]

const dailyConversationMaterialsExtra: LearningMaterial[] = [
  // Lesson 4: Di Apotek dan Kesehatan
  {
    id: 'daily-mat-4',
    lessonId: 'daily-4',
    title: 'Di Apotek dan Kesehatan',
    content: [
      { type: 'heading', content: 'A. Keluhan Kesehatan Umum' },
      { type: 'table', content: 'Keluhan dan Gejala', tableData: {
        header: ['Bahasa Inggris', 'Bahasa Indonesia', 'Contoh Kalimat'],
        rows: [
          ['Headache', 'sakit kepala', 'Saya sakit kepala sejak tadi pagi.'],
          ['Fever', 'demam', 'Suhu badanku 38 derajat, demam.'],
          ['Cough', 'batuk', 'Sudah tiga hari saya batuk.'],
          ['Cold / Runny nose', 'pilek', 'Saya pilek dan bersin-bersin.'],
          ['Stomachache', 'sakit perut', 'Perutku mual dan sakit.'],
          ['Nausea', 'mual', 'Saya merasa mual sejak tadi.'],
          ['Dizzy', 'pusing', 'Kepala saya pusing sekali.'],
          ['Sore throat', 'sakit tenggorokan', 'Tenggorokan saya sakit saat menelan.'],
          ['Tired/Weak', 'lemas / lelah', 'Badan saya terasa lemas.'],
          ['Allergic', 'alergi', 'Saya alergi debu.']
        ]
      }},
      { type: 'heading', content: 'B. Di Klinik atau Puskesmas' },
      { type: 'list', content: 'Frasa berguna saat ke dokter:', items: [
        '"Saya ingin daftar berobat." — I want to register for treatment.',
        '"Sudah berapa lama sakitnya?" — How long have you been sick?',
        '"Ada kartu BPJS?" — Do you have BPJS (national health insurance) card?',
        '"Dokter, saya mengeluh..." — Doctor, I am complaining about...',
        '"Apakah saya perlu tes darah?" — Do I need a blood test?',
        '"Obatnya diminum berapa kali sehari?" — How many times a day do I take the medicine?'
      ]},
      { type: 'heading', content: 'C. Di Apotek' },
      { type: 'table', content: 'Obat-obatan Umum', tableData: {
        header: ['Obat', 'Bahasa Indonesia', 'Kegunaan'],
        rows: [
          ['Painkiller', 'obat pereda nyeri (parasetamol)', 'Sakit kepala, demam'],
          ['Cough syrup', 'obat batuk sirup', 'Batuk'],
          ['Antacid', 'obat maag / antasida', 'Sakit perut, asam lambung'],
          ['Vitamins', 'vitamin', 'Menjaga daya tahan tubuh'],
          ['Eye drops', 'obat tetes mata', 'Mata merah/iritasi'],
          ['Antiseptic', 'antiseptik', 'Luka dan infeksi kecil'],
          ['Bandage', 'perban', 'Menutup luka']
        ]
      }},
      { type: 'example', content: 'Percakapan di apotek:\n\nAnda: Permisi, saya mau beli obat sakit kepala.\nApoteker: Paracetamol yang biasa, atau yang ada campuran kafein?\nAnda: Yang biasa saja. Berapa dosisnya?\nApoteker: Diminum 3 kali sehari, 1 tablet. Setelah makan ya.\nAnda: Ada yang harus saya hindari?\nApoteker: Jangan minum alkohol. Kalau sakit tidak membaik dalam 3 hari, ke dokter.' },
      { type: 'heading', content: 'D. Nomor Darurat Kesehatan' },
      { type: 'table', content: 'Nomor Penting', tableData: {
        header: ['Layanan', 'Nomor'],
        rows: [
          ['Ambulans', '118 atau 119'],
          ['Gawat Darurat Nasional', '112'],
          ['Polisi', '110'],
          ['Pemadam Kebakaran', '113'],
          ['BPJS Kesehatan', '1500400']
        ]
      }},
      { type: 'tip', content: 'Tips: BPJS Kesehatan adalah asuransi kesehatan nasional Indonesia. Banyak layanan berobat gratis atau sangat murah dengan kartu BPJS. Jika berada di Indonesia cukup lama, pertimbangkan untuk mendaftar BPJS.' }
    ]
  },

  // Lesson 5: Di Bank dan ATM
  {
    id: 'daily-mat-5',
    lessonId: 'daily-5',
    title: 'Di Bank dan Layanan Keuangan',
    content: [
      { type: 'heading', content: 'A. Bank Utama di Indonesia' },
      { type: 'list', content: 'Bank terbesar di Indonesia:', items: [
        'Bank BRI (Bank Rakyat Indonesia) — terbesar, fokus pertanian dan UMKM',
        'Bank BCA (Bank Central Asia) — bank swasta terbesar, populer untuk perbankan sehari-hari',
        'Bank Mandiri — bank BUMN terbesar',
        'Bank BNI (Bank Negara Indonesia) — bank pemerintah',
        'Bank CIMB Niaga, Bank Danamon, Bank Permata — bank swasta lainnya'
      ]},
      { type: 'heading', content: 'B. Layanan dan Transaksi Perbankan' },
      { type: 'table', content: 'Istilah Perbankan', tableData: {
        header: ['Istilah', 'Artinya', 'Contoh Penggunaan'],
        rows: [
          ['Tabungan', 'Savings account', '"Saya mau buka rekening tabungan."'],
          ['Deposito', 'Time deposit', '"Suku bunga deposito lebih tinggi."'],
          ['Transfer', 'Bank transfer', '"Saya mau transfer ke rekening lain."'],
          ['Setor tunai', 'Cash deposit', '"Mau setor tunai Rp 500.000."'],
          ['Tarik tunai', 'Cash withdrawal', '"Mau tarik tunai di ATM."'],
          ['Saldo', 'Balance', '"Berapa saldo saya?"'],
          ['Bunga', 'Interest', '"Berapa bunga tabungannya?"'],
          ['Rekening', 'Account', '"Nomor rekening saya...."'],
          ['Kartu debit', 'Debit card', '"Bayar pakai kartu debit.'],
          ['Kartu kredit', 'Credit card', '"Bisa pakai kartu kredit?']
        ]
      }},
      { type: 'heading', content: 'C. Di ATM' },
      { type: 'list', content: 'Langkah menggunakan ATM di Indonesia:', items: [
        '1. Masukkan kartu ATM',
        '2. Masukkan PIN (biasanya 6 digit)',
        '3. Pilih menu: Penarikan Tunai / Cek Saldo / Transfer',
        '4. Masukkan jumlah yang ingin ditarik',
        '5. Ambil uang dan struk',
        '6. Cabut kartu'
      ]},
      { type: 'example', content: 'Percakapan di bank:\n\nNasabah: Selamat pagi. Saya mau buka rekening tabungan baru.\nTeller: Baik, ada KTP dan NPWP?\nNasabah: Ada, ini.\nTeller: Setoran awal minimal Rp 500.000. Mau setor berapa?\nNasabah: Rp 1.000.000 saja.\nTeller: Rekening akan aktif 1-2 hari kerja. Kartu ATM dikirim ke alamat KTP.' },
      { type: 'heading', content: 'D. Dompet Digital (E-Wallet)' },
      { type: 'table', content: 'Dompet Digital Populer Indonesia', tableData: {
        header: ['Platform', 'Keunggulan', 'Cara Isi Saldo'],
        rows: [
          ['GoPay', 'Terintegrasi Gojek, banyak promo', 'Via ATM, bank, atau minimarket'],
          ['OVO', 'Bisa transfer ke semua bank', 'Via ATM atau bank'],
          ['DANA', 'Gratis biaya transfer', 'Via bank atau gerai'],
          ['ShopeePay', 'Banyak cashback di Shopee', 'Via bank'],
          ['LinkAja', 'Milik BUMN, bisa pakai di SPBU', 'Via bank']
        ]
      }},
      { type: 'tip', content: 'Tips keuangan di Indonesia: Hindari penukaran uang di tempat wisata karena kursnya tidak menguntungkan. Gunakan ATM bank besar untuk tarik tunai dengan kurs terbaik. Banyak toko dan restoran sekarang menerima pembayaran QR Code (QRIS).' }
    ]
  },

  // Lesson 6: Transportasi Umum dan Perjalanan
  {
    id: 'daily-mat-6',
    lessonId: 'daily-6',
    title: 'Naik Transportasi Umum',
    content: [
      { type: 'heading', content: 'A. Transportasi Umum di Kota Besar' },
      { type: 'table', content: 'Pilihan Transportasi di Jakarta', tableData: {
        header: ['Transportasi', 'Rute', 'Harga'],
        rows: [
          ['MRT Jakarta', 'Lebak Bulus – Bundaran HI dan cabang', 'Rp 3.000 – Rp 14.000'],
          ['LRT Jakarta', 'Kelapa Gading – Velodrome', 'Rp 5.000 flat'],
          ['TransJakarta', '13 koridor + feeder di Jakarta', 'Rp 3.500 flat'],
          ['KRL Commuter', 'Jabodetabek', 'Rp 3.000 – Rp 8.000'],
          ['Ojek Online', 'Semua tujuan', 'Tergantung jarak'],
          ['Taksi', 'Semua tujuan', 'Meter atau aplikasi']
        ]
      }},
      { type: 'heading', content: 'B. Membeli Tiket dan Kartu Perjalanan' },
      { type: 'list', content: 'Cara pembayaran transportasi umum:', items: [
        'Kartu e-money (Flazz BCA, Tapcash BNI, Brizzi BRI, e-Money Mandiri)',
        'Kartu Multi Trip (KMT) khusus KRL',
        'QRIS — scan QR code untuk bayar',
        'Tiket sekali jalan — beli di loket atau mesin',
        'Aplikasi — KAI Access untuk kereta jarak jauh'
      ]},
      { type: 'heading', content: 'C. Frasa di Stasiun dan Halte' },
      { type: 'table', content: 'Kosakata Stasiun dan Halte', tableData: {
        header: ['Kata/Frasa', 'Artinya'],
        rows: [
          ['Peron', 'Platform'],
          ['Jalur / rel', 'Track / rail'],
          ['Keberangkatan', 'Departure'],
          ['Kedatangan', 'Arrival'],
          ['Terlambat / delay', 'Late / delayed'],
          ['Tepat waktu', 'On time'],
          ['Penuh sesak', 'Packed / crowded'],
          ['Turun di...', 'Get off at...'],
          ['Transit di...', 'Transfer at...'],
          ['Sambungan', 'Connection / connecting transport']
        ]
      }},
      { type: 'example', content: 'Percakapan di stasiun:\n\nAnda: Permisi, kereta ke Bogor yang berikutnya jam berapa?\nPetugas: Kereta ke Bogor berangkat pukul 14.15 dari jalur 3.\nAnda: Sudah penuh belum?\nPetugas: Biasanya ramai jam segini. Lebih baik masuk lebih awal.\nAnda: Berapa tarifnya?\nPetugas: Pakai kartu e-money, Rp 5.000. Kalau beli tiket sekali jalan Rp 8.000.' },
      { type: 'tip', content: 'Tips naik transportasi umum di Indonesia:\n• Jam sibuk (rush hour) 07.00–09.00 dan 17.00–19.00 sangat padat\n• Di KRL dan MRT, ada gerbong khusus wanita — perhatikan tandanya\n• Top up (isi ulang) kartu e-money di Indomaret, Alfamart, atau ATM\n• Selalu jaga barang bawaan karena pencopetan bisa terjadi di tempat ramai' }
    ]
  },

  // Lesson 7: Di Hotel dan Penginapan
  {
    id: 'daily-mat-7',
    lessonId: 'daily-7',
    title: 'Di Hotel dan Penginapan',
    content: [
      { type: 'heading', content: 'A. Jenis Penginapan di Indonesia' },
      { type: 'table', content: 'Pilihan Akomodasi', tableData: {
        header: ['Jenis', 'Deskripsi', 'Kisaran Harga'],
        rows: [
          ['Hotel bintang 5', 'Mewah, lengkap, internasional', 'Rp 1 juta – Rp 5 juta/malam'],
          ['Hotel bintang 3', 'Standar nyaman, fasilitas memadai', 'Rp 300.000 – Rp 800.000/malam'],
          ['Hotel melati', 'Hotel kelas ekonomi lokal', 'Rp 100.000 – Rp 300.000/malam'],
          ['Penginapan / losmen', 'Sederhana, murah', 'Rp 50.000 – Rp 150.000/malam'],
          ['Guest house', 'Rumah yang disewakan', 'Variatif'],
          ['Hostel', 'Dormitori, cocok backpacker', 'Rp 50.000 – Rp 150.000/malam'],
          ['Villa', 'Privat, biasanya ada kolam renang', 'Rp 500.000+/malam'],
          ['Homestay', 'Tinggal bersama penduduk lokal', 'Variatif']
        ]
      }},
      { type: 'heading', content: 'B. Proses Check-in dan Check-out' },
      { type: 'list', content: 'Prosedur di hotel:', items: [
        'Check-in: biasanya mulai pukul 14.00',
        'Check-out: biasanya sebelum pukul 12.00 siang',
        'Early check-in / Late check-out: bisa diminta dengan biaya tambahan',
        'Deposit: beberapa hotel minta jaminan kartu kredit atau tunai',
        'Kartu identitas: wajib tunjukkan KTP atau paspor'
      ]},
      { type: 'heading', content: 'C. Fasilitas Hotel' },
      { type: 'list', content: 'Fasilitas yang bisa ditanyakan:', items: [
        'WiFi gratis — free WiFi',
        'Sarapan termasuk — breakfast included',
        'Kolam renang — swimming pool',
        'AC / pendingin ruangan — air conditioning',
        'TV kabel — cable TV',
        'Laundry — laundry service',
        'Antar-jemput bandara — airport transfer',
        'Brankas / safe deposit box',
        'Restoran dan room service'
      ]},
      { type: 'example', content: 'Percakapan di resepsi hotel:\n\nAnda: Selamat sore. Saya ada reservasi atas nama John Smith.\nResepsionis: Selamat sore, Pak. Boleh lihat paspornya?\nAnda: Ini.\nResepsionis: Terima kasih. Bapak pesan kamar Deluxe untuk 2 malam, mulai hari ini. Betul?\nAnda: Betul. Sarapan sudah termasuk?\nResepsionis: Ya, sarapan mulai pukul 06.30 – 10.00 di restoran lantai 2. Ini kartu kamarnya, kamar 315.' },
      { type: 'heading', content: 'D. Meminta Bantuan di Hotel' },
      { type: 'table', content: 'Permintaan Umum di Hotel', tableData: {
        header: ['Situasi', 'Frasa yang Digunakan'],
        rows: [
          ['Handuk habis', '"Permisi, bisa minta handuk tambahan?"'],
          ['AC rusak', '"AC di kamar saya tidak dingin, bisa diperbaiki?"'],
          ['Room service', '"Saya mau pesan makanan ke kamar."'],
          ['Bangun pagi', '"Tolong wake-up call jam 6 pagi."'],
          ['Kunci hilang', '"Kartu kunci saya tidak berfungsi."'],
          ['Bayar tagihan', '"Saya mau check-out. Tolong siapkan tagihannya."']
        ]
      }},
      { type: 'tip', content: 'Tips menginap di Indonesia:\n• Di daerah wisata seperti Bali, Lombok, Yogyakarta — pesan jauh hari terutama musim liburan\n• Tawar harga di hotel kelas menengah ke bawah, terutama jika menginap lebih dari 3 malam\n• Booking via Traveloka atau Tiket.com sering lebih murah dari walk-in\n• Bawa uang tunai karena tidak semua hotel terima kartu kredit' }
    ]
  },

  // Lesson 8: Di Kantor dan Lingkungan Kerja
  {
    id: 'daily-mat-8',
    lessonId: 'daily-8',
    title: 'Di Kantor dan Lingkungan Kerja',
    content: [
      { type: 'heading', content: 'A. Sapaan dan Komunikasi di Kantor' },
      { type: 'text', content: 'Lingkungan kerja di Indonesia memiliki hirarki yang jelas. Penting untuk menggunakan sapaan dan bahasa yang tepat kepada atasan, rekan, dan bawahan.' },
      { type: 'table', content: 'Sapaan di Tempat Kerja', tableData: {
        header: ['Konteks', 'Sapaan yang Tepat', 'Contoh'],
        rows: [
          ['Kepada atasan', '"Bapak/Ibu" + nama/jabatan', '"Selamat pagi, Pak Budi."'],
          ['Kepada rekan sebaya', '"Mas/Mbak" atau nama saja', '"Halo, Mas Doni."'],
          ['Kepada bawahan', 'Nama saja', '"Ria, tolong bantu saya."'],
          ['Di email formal', '"Kepada Yth. Bapak/Ibu..."', 'Salam pembuka email'],
          ['Rapat formal', '"Selamat pagi, hadirin sekalian."', 'Pembuka rapat']
        ]
      }},
      { type: 'heading', content: 'B. Rapat dan Presentasi' },
      { type: 'list', content: 'Frasa berguna dalam rapat:', items: [
        '"Rapat dimulai." — The meeting is starting.',
        '"Ada yang ingin ditambahkan?" — Is there anything to add?',
        '"Saya setuju dengan pendapat tersebut." — I agree with that opinion.',
        '"Saya kurang setuju karena..." — I disagree because...',
        '"Izin bertanya, Pak/Bu." — May I ask a question?',
        '"Mohon maaf, saya terlambat." — I\'m sorry, I\'m late.',
        '"Agenda hari ini ada tiga poin." — Today\'s agenda has three points.',
        '"Rapat ditutup. Terima kasih." — The meeting is closed. Thank you.'
      ]},
      { type: 'heading', content: 'C. Email dan Surat Resmi' },
      { type: 'example', content: 'Format email formal Bahasa Indonesia:\n\nKepada Yth.\nBapak/Ibu [Nama]\n[Jabatan]\n\nDengan hormat,\n\nSaya [nama], [jabatan] di [perusahaan], ingin menyampaikan...\n\n[isi email]\n\nDemikian email ini saya sampaikan. Atas perhatian Bapak/Ibu, saya ucapkan terima kasih.\n\nHormat saya,\n[Nama lengkap]\n[Nomor telepon]' },
      { type: 'heading', content: 'D. Izin dan Absensi' },
      { type: 'table', content: 'Jenis Izin di Tempat Kerja', tableData: {
        header: ['Jenis Izin', 'Bahasa Indonesia', 'Durasi Umum'],
        rows: [
          ['Sick leave', 'Cuti sakit / izin sakit', 'Sesuai surat dokter'],
          ['Annual leave', 'Cuti tahunan', '12 hari/tahun (min. UU)'],
          ['Maternity leave', 'Cuti melahirkan', '3 bulan'],
          ['Permission (half day)', 'Izin setengah hari', '4 jam'],
          ['Remote work', 'Work from home (WFH)', 'Tergantung kebijakan'],
          ['National holiday', 'Hari libur nasional', 'Sesuai kalender resmi']
        ]
      }},
      { type: 'example', content: 'Meminta izin kepada atasan:\n\n"Pak Budi, saya mau izin tidak masuk besok karena ada keperluan keluarga yang mendadak. Pekerjaan saya sudah saya selesaikan dan sudah saya delegasikan ke Mbak Rina. Terima kasih atas pengertiannya, Pak."' },
      { type: 'warning', content: 'Etika kerja di Indonesia:\n• Punctuality penting — datang terlambat tanpa izin dianggap tidak profesional\n• Hindari berdebat dengan atasan di depan umum\n• Titip salam kepada rekan yang lebih senior sebelum pulang\n• Berbusana sopan dan rapi adalah standar minimal di kantor formal' }
    ]
  }
]

dailyConversationMaterials.push(...dailyConversationMaterialsExtra)

export default dailyConversationMaterials
