// Materi Pembelajaran untuk Kursus Pemula (Beginner)
// Konten lengkap untuk pelajar asing yang baru memulai Bahasa Indonesia

import type { LearningMaterial } from './learning-content'

export const beginnerMaterials: LearningMaterial[] = [
  // Lesson 1: Salam dan Perkenalan
  {
    id: 'beg-mat-1',
    lessonId: 'lesson-1',
    title: 'Salam dan Perkenalan',
    content: [
      {
        type: 'heading',
        content: 'A. Salam dalam Bahasa Indonesia'
      },
      {
        type: 'text',
        content: 'Dalam budaya Indonesia, menyapa orang lain dengan salam adalah tanda kesopanan dan keramahan. Salam berbeda-beda tergantung waktu dalam sehari.'
      },
      {
        type: 'table',
        content: 'Salam Berdasarkan Waktu',
        tableData: {
          header: ['Waktu', 'Salam', 'Pengucapan'],
          rows: [
            ['Pagi (06.00-11.00)', 'Selamat pagi', 'se-la-mat pa-gi'],
            ['Siang (11.00-15.00)', 'Selamat siang', 'se-la-mat si-ang'],
            ['Sore (15.00-18.00)', 'Selamat sore', 'se-la-mat so-re'],
            ['Malam (18.00+)', 'Selamat malam', 'se-la-mat ma-lam']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: "Selamat pagi" juga bisa disingkat menjadi "Pagi!" dalam situasi informal dengan teman.'
      },
      {
        type: 'heading',
        content: 'B. Salam Umum'
      },
      {
        type: 'list',
        content: 'Salam yang bisa digunakan kapan saja:',
        items: [
          'Halo - Salam santai untuk siapa saja',
          'Hai - Salam informal untuk teman',
          'Assalamualaikum - Salam Islam, dijawab "Waalaikumsalam"',
          'Salam sejahtera - Salam netral untuk semua agama'
        ]
      },
      {
        type: 'heading',
        content: 'C. Menanyakan Kabar'
      },
      {
        type: 'text',
        content: 'Setelah menyapa, biasanya kita menanyakan kabar lawan bicara.'
      },
      {
        type: 'table',
        content: 'Menanyakan dan Menjawab Kabar',
        tableData: {
          header: ['Pertanyaan', 'Jawaban'],
          rows: [
            ['Apa kabar?', 'Baik, terima kasih.'],
            ['Bagaimana kabarmu?', 'Kabar baik. Kamu?'],
            ['Sehat?', 'Sehat, Alhamdulillah.'],
            ['Apa kabar keluarga?', 'Baik-baik saja, terima kasih.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Memperkenalkan Diri'
      },
      {
        type: 'text',
        content: 'Saat bertemu orang baru, kita perlu memperkenalkan diri. Berikut pola perkenalan dalam Bahasa Indonesia.'
      },
      {
        type: 'example',
        content: 'Contoh Perkenalan:\n\n"Halo, perkenalkan, nama saya Budi.\nSaya berasal dari Jakarta.\nSaya seorang mahasiswa.\nSenang berkenalan dengan Anda."'
      },
      {
        type: 'list',
        content: 'Frasa penting dalam perkenalan:',
        items: [
          'Nama saya... / Saya... - My name is...',
          'Saya berasal dari... - I am from...',
          'Saya tinggal di... - I live in...',
          'Saya bekerja sebagai... - I work as...',
          'Senang berkenalan - Nice to meet you',
          'Salam kenal - Nice to meet you (informal)'
        ]
      },
      {
        type: 'heading',
        content: 'E. Kata Sapaan (Addressing People)'
      },
      {
        type: 'text',
        content: 'Dalam bahasa Indonesia, kita menggunakan kata sapaan untuk menunjukkan rasa hormat.'
      },
      {
        type: 'table',
        content: 'Kata Sapaan Umum',
        tableData: {
          header: ['Sapaan', 'Digunakan untuk', 'Contoh'],
          rows: [
            ['Bapak/Pak', 'Pria dewasa/lebih tua', 'Selamat pagi, Pak.'],
            ['Ibu/Bu', 'Wanita dewasa/lebih tua', 'Terima kasih, Bu.'],
            ['Mas', 'Pria muda (Jawa)', 'Mas, boleh tanya?'],
            ['Mbak', 'Wanita muda (Jawa)', 'Mbak, ini berapa?'],
            ['Kakak/Kak', 'Orang yang lebih tua sedikit', 'Kak, tolong bantu.'],
            ['Adik/Dik', 'Orang yang lebih muda', 'Dik, namamu siapa?']
          ]
        }
      },
      {
        type: 'warning',
        content: 'Perhatian: Dalam situasi formal, selalu gunakan "Bapak" atau "Ibu" diikuti nama atau jabatan. Contoh: "Bapak Direktur" atau "Ibu Guru".'
      },
      {
        type: 'heading',
        content: 'F. Mengucapkan Selamat Tinggal'
      },
      {
        type: 'list',
        content: 'Cara mengucapkan selamat tinggal:',
        items: [
          'Selamat tinggal - Goodbye (formal, untuk yang ditinggalkan)',
          'Selamat jalan - Goodbye (formal, untuk yang pergi)',
          'Sampai jumpa - See you',
          'Sampai jumpa lagi - See you again',
          'Sampai nanti - See you later',
          'Dadah / Dah - Bye (informal)'
        ]
      },
      {
        type: 'example',
        content: 'Percakapan Lengkap:\n\nA: Selamat pagi! Apa kabar?\nB: Pagi! Kabar baik, terima kasih. Anda siapa?\nA: Perkenalkan, nama saya Anna. Saya dari Amerika.\nB: Oh, senang berkenalan, Anna. Saya Dewi.\nA: Senang berkenalan juga, Dewi. Sampai jumpa!\nB: Sampai jumpa lagi!'
      }
    ]
  },

  // Lesson 2: Angka dan Bilangan
  {
    id: 'beg-mat-2',
    lessonId: 'lesson-2',
    title: 'Angka dan Bilangan',
    content: [
      {
        type: 'heading',
        content: 'A. Angka 0-10'
      },
      {
        type: 'text',
        content: 'Angka dasar dalam Bahasa Indonesia sangat penting untuk berbagai situasi seperti berbelanja, menyebutkan waktu, dan memberikan nomor telepon.'
      },
      {
        type: 'table',
        content: 'Angka 0-10',
        tableData: {
          header: ['Angka', 'Bahasa Indonesia', 'Pengucapan'],
          rows: [
            ['0', 'nol/kosong', 'nol / ko-song'],
            ['1', 'satu', 'sa-tu'],
            ['2', 'dua', 'du-a'],
            ['3', 'tiga', 'ti-ga'],
            ['4', 'empat', 'em-pat'],
            ['5', 'lima', 'li-ma'],
            ['6', 'enam', 'e-nam'],
            ['7', 'tujuh', 'tu-juh'],
            ['8', 'delapan', 'de-la-pan'],
            ['9', 'sembilan', 'sem-bi-lan'],
            ['10', 'sepuluh', 'se-pu-luh']
          ]
        }
      },
      {
        type: 'heading',
        content: 'B. Angka 11-19'
      },
      {
        type: 'text',
        content: 'Angka 11-19 dibentuk dengan pola: angka satuan + "belas".'
      },
      {
        type: 'table',
        content: 'Angka 11-19',
        tableData: {
          header: ['Angka', 'Bahasa Indonesia', 'Pola'],
          rows: [
            ['11', 'sebelas', 'se + belas (pengecualian)'],
            ['12', 'dua belas', 'dua + belas'],
            ['13', 'tiga belas', 'tiga + belas'],
            ['14', 'empat belas', 'empat + belas'],
            ['15', 'lima belas', 'lima + belas'],
            ['16', 'enam belas', 'enam + belas'],
            ['17', 'tujuh belas', 'tujuh + belas'],
            ['18', 'delapan belas', 'delapan + belas'],
            ['19', 'sembilan belas', 'sembilan + belas']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: Angka 11 adalah pengecualian - "sebelas" bukan "satu belas".'
      },
      {
        type: 'heading',
        content: 'C. Angka Puluhan (20-90)'
      },
      {
        type: 'text',
        content: 'Angka puluhan dibentuk dengan pola: angka + "puluh".'
      },
      {
        type: 'table',
        content: 'Angka Puluhan',
        tableData: {
          header: ['Angka', 'Bahasa Indonesia'],
          rows: [
            ['20', 'dua puluh'],
            ['30', 'tiga puluh'],
            ['40', 'empat puluh'],
            ['50', 'lima puluh'],
            ['60', 'enam puluh'],
            ['70', 'tujuh puluh'],
            ['80', 'delapan puluh'],
            ['90', 'sembilan puluh']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh angka gabungan:\n• 21 = dua puluh satu\n• 35 = tiga puluh lima\n• 47 = empat puluh tujuh\n• 68 = enam puluh delapan\n• 99 = sembilan puluh sembilan'
      },
      {
        type: 'heading',
        content: 'D. Angka Besar'
      },
      {
        type: 'table',
        content: 'Angka Ratusan dan Ribuan',
        tableData: {
          header: ['Angka', 'Bahasa Indonesia', 'Catatan'],
          rows: [
            ['100', 'seratus', 'se + ratus'],
            ['200', 'dua ratus', 'angka + ratus'],
            ['1.000', 'seribu', 'se + ribu'],
            ['2.000', 'dua ribu', 'angka + ribu'],
            ['10.000', 'sepuluh ribu', ''],
            ['100.000', 'seratus ribu', ''],
            ['1.000.000', 'satu juta', 'million'],
            ['1.000.000.000', 'satu miliar', 'billion']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh angka kompleks:\n• 125 = seratus dua puluh lima\n• 1.500 = seribu lima ratus\n• 25.000 = dua puluh lima ribu\n• 3.750.000 = tiga juta tujuh ratus lima puluh ribu'
      },
      {
        type: 'heading',
        content: 'E. Bilangan Bertingkat (Ordinal Numbers)'
      },
      {
        type: 'text',
        content: 'Bilangan bertingkat dibentuk dengan menambahkan "ke-" di depan angka.'
      },
      {
        type: 'table',
        content: 'Bilangan Bertingkat',
        tableData: {
          header: ['Ordinal', 'Bahasa Indonesia'],
          rows: [
            ['1st', 'pertama / kesatu'],
            ['2nd', 'kedua'],
            ['3rd', 'ketiga'],
            ['4th', 'keempat'],
            ['5th', 'kelima'],
            ['10th', 'kesepuluh'],
            ['100th', 'keseratus']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: "Pertama" lebih sering digunakan daripada "kesatu" untuk menyatakan urutan pertama.'
      },
      {
        type: 'heading',
        content: 'F. Penggunaan Angka Sehari-hari'
      },
      {
        type: 'list',
        content: 'Situasi penggunaan angka:',
        items: [
          'Harga: "Ini berapa?" - "Lima puluh ribu rupiah."',
          'Waktu: "Jam berapa sekarang?" - "Jam tiga sore."',
          'Umur: "Berapa umurmu?" - "Dua puluh lima tahun."',
          'Telepon: "Nomor teleponmu berapa?" - "Nol delapan satu dua..."',
          'Tanggal: "Tanggal berapa hari ini?" - "Tanggal lima belas."'
        ]
      },
      {
        type: 'warning',
        content: 'Perhatian: Dalam bahasa Indonesia, titik (.) digunakan sebagai pemisah ribuan, dan koma (,) untuk desimal. Contoh: 1.000,50 (seribu koma lima puluh).'
      }
    ]
  },

  // Lesson 3: Warna dan Bentuk
  {
    id: 'beg-mat-3',
    lessonId: 'lesson-3',
    title: 'Warna dan Bentuk',
    content: [
      {
        type: 'heading',
        content: 'A. Warna Dasar'
      },
      {
        type: 'text',
        content: 'Warna dalam Bahasa Indonesia relatif mudah dipelajari. Berikut adalah warna-warna dasar yang sering digunakan.'
      },
      {
        type: 'table',
        content: 'Warna Dasar',
        tableData: {
          header: ['Warna', 'Bahasa Indonesia', 'Pengucapan'],
          rows: [
            ['Red', 'merah', 'me-rah'],
            ['Blue', 'biru', 'bi-ru'],
            ['Yellow', 'kuning', 'ku-ning'],
            ['Green', 'hijau', 'hi-jau'],
            ['Orange', 'oranye/jingga', 'o-ra-nye / jing-ga'],
            ['Purple', 'ungu', 'u-ngu'],
            ['Pink', 'merah muda', 'me-rah mu-da'],
            ['Brown', 'cokelat', 'co-ke-lat'],
            ['Black', 'hitam', 'hi-tam'],
            ['White', 'putih', 'pu-tih'],
            ['Gray', 'abu-abu', 'a-bu a-bu'],
            ['Gold', 'emas', 'e-mas'],
            ['Silver', 'perak', 'pe-rak']
          ]
        }
      },
      {
        type: 'heading',
        content: 'B. Variasi Warna'
      },
      {
        type: 'text',
        content: 'Untuk mendeskripsikan variasi warna, kita bisa menambahkan kata sifat.'
      },
      {
        type: 'list',
        content: 'Kata tambahan untuk warna:',
        items: [
          'Muda - Light (warna lebih terang): hijau muda, biru muda',
          'Tua - Dark (warna lebih gelap): hijau tua, biru tua',
          'Terang - Bright: merah terang',
          'Gelap - Dark: merah gelap',
          'Pucat - Pale: kuning pucat'
        ]
      },
      {
        type: 'example',
        content: 'Contoh penggunaan:\n• Langit berwarna biru muda.\n• Daun itu hijau tua.\n• Dia memakai baju merah terang.\n• Warna dinding ini putih pucat.'
      },
      {
        type: 'heading',
        content: 'C. Pola Kalimat dengan Warna'
      },
      {
        type: 'text',
        content: 'Ada dua cara untuk menyatakan warna suatu benda:'
      },
      {
        type: 'example',
        content: 'Pola 1: Benda + warna\n• baju merah = red shirt\n• mobil putih = white car\n• bunga kuning = yellow flower\n\nPola 2: Benda + berwarna + warna\n• Baju itu berwarna merah. = That shirt is red.\n• Mobilnya berwarna putih. = His/her car is white.'
      },
      {
        type: 'heading',
        content: 'D. Bentuk-bentuk Dasar'
      },
      {
        type: 'table',
        content: 'Nama Bentuk',
        tableData: {
          header: ['Bentuk', 'Bahasa Indonesia', 'Pengucapan'],
          rows: [
            ['Circle', 'lingkaran/bulat', 'ling-ka-ran / bu-lat'],
            ['Square', 'persegi/kotak', 'per-se-gi / ko-tak'],
            ['Rectangle', 'persegi panjang', 'per-se-gi pan-jang'],
            ['Triangle', 'segitiga', 'se-gi-ti-ga'],
            ['Oval', 'oval/lonjong', 'o-val / lon-jong'],
            ['Star', 'bintang', 'bin-tang'],
            ['Heart', 'hati', 'ha-ti'],
            ['Diamond', 'belah ketupat', 'be-lah ke-tu-pat'],
            ['Pentagon', 'segilima', 'se-gi-li-ma'],
            ['Hexagon', 'segienam', 'se-gi-e-nam']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Kata Sifat untuk Bentuk'
      },
      {
        type: 'list',
        content: 'Kata sifat yang berhubungan dengan bentuk:',
        items: [
          'Bulat - Round: Bola itu bulat.',
          'Kotak - Square/Boxy: Kardus itu kotak.',
          'Panjang - Long: Meja itu panjang.',
          'Pendek - Short: Pensil ini pendek.',
          'Lebar - Wide: Jalan ini lebar.',
          'Sempit - Narrow: Lorong itu sempit.',
          'Besar - Big: Rumah itu besar.',
          'Kecil - Small: Kucing itu kecil.',
          'Tebal - Thick: Buku ini tebal.',
          'Tipis - Thin: Kertas ini tipis.'
        ]
      },
      {
        type: 'example',
        content: 'Contoh kalimat:\n• Matahari berbentuk bulat dan berwarna kuning.\n• Bendera Indonesia berwarna merah dan putih, berbentuk persegi panjang.\n• Rumah itu besar dan berwarna putih.\n• Ada bintang kuning di langit.'
      },
      {
        type: 'heading',
        content: 'F. Warna dalam Budaya Indonesia'
      },
      {
        type: 'list',
        content: 'Makna warna dalam budaya:',
        items: [
          'Merah-Putih - Warna bendera Indonesia, simbol keberanian dan kesucian',
          'Kuning - Warna kerajaan, kemewahan, sering dipakai di upacara adat',
          'Hijau - Warna Islam, juga simbol kesuburan dan alam',
          'Putih - Kesucian, sering dipakai saat ibadah',
          'Hitam - Warna berkabung di beberapa daerah'
        ]
      },
      {
        type: 'tip',
        content: 'Tips: Dalam budaya Jawa, ada pantangan memakai warna hijau saat ke pantai selatan karena dipercaya sebagai warna Nyi Roro Kidul (Ratu Laut Selatan).'
      }
    ]
  },

  // Lesson 4: Keluarga
  {
    id: 'beg-mat-4',
    lessonId: 'lesson-4',
    title: 'Keluarga',
    content: [
      {
        type: 'heading',
        content: 'A. Anggota Keluarga Inti'
      },
      {
        type: 'text',
        content: 'Keluarga sangat penting dalam budaya Indonesia. Mari pelajari nama-nama anggota keluarga dalam Bahasa Indonesia.'
      },
      {
        type: 'table',
        content: 'Keluarga Inti',
        tableData: {
          header: ['Bahasa Inggris', 'Bahasa Indonesia', 'Panggilan Akrab'],
          rows: [
            ['Father', 'ayah', 'papa, bapak, abah'],
            ['Mother', 'ibu', 'mama, bunda, emak'],
            ['Older brother', 'kakak laki-laki', 'kakak, mas, abang, aa'],
            ['Older sister', 'kakak perempuan', 'kakak, mbak, teteh'],
            ['Younger sibling', 'adik', 'adik, dik'],
            ['Son', 'anak laki-laki', 'putra'],
            ['Daughter', 'anak perempuan', 'putri'],
            ['Husband', 'suami', 'mas, pak'],
            ['Wife', 'istri', 'bu, mak']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: Di Indonesia, "kakak" dan "adik" tidak dibedakan berdasarkan jenis kelamin, melainkan berdasarkan urutan kelahiran.'
      },
      {
        type: 'heading',
        content: 'B. Keluarga Besar (Extended Family)'
      },
      {
        type: 'table',
        content: 'Keluarga dari Pihak Orangtua',
        tableData: {
          header: ['Bahasa Inggris', 'Bahasa Indonesia', 'Catatan'],
          rows: [
            ['Grandfather', 'kakek', 'dari ayah atau ibu'],
            ['Grandmother', 'nenek', 'dari ayah atau ibu'],
            ['Uncle (fathers side)', 'paman/om', 'saudara laki-laki ayah'],
            ['Aunt (fathers side)', 'bibi/tante', 'saudara perempuan ayah'],
            ['Uncle (mothers side)', 'paman/om', 'saudara laki-laki ibu'],
            ['Aunt (mothers side)', 'bibi/tante', 'saudara perempuan ibu'],
            ['Cousin', 'sepupu', 'anak paman/bibi'],
            ['Nephew', 'keponakan laki-laki', 'anak kakak/adik'],
            ['Niece', 'keponakan perempuan', 'anak kakak/adik']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Keluarga dari Pernikahan'
      },
      {
        type: 'table',
        content: 'Keluarga Mertua',
        tableData: {
          header: ['Bahasa Inggris', 'Bahasa Indonesia'],
          rows: [
            ['Father-in-law', 'mertua laki-laki / ayah mertua'],
            ['Mother-in-law', 'mertua perempuan / ibu mertua'],
            ['Son-in-law', 'menantu laki-laki'],
            ['Daughter-in-law', 'menantu perempuan'],
            ['Brother-in-law', 'ipar laki-laki'],
            ['Sister-in-law', 'ipar perempuan'],
            ['Sibling-in-law (spouse of sibling)', 'besan']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Mendeskripsikan Keluarga'
      },
      {
        type: 'example',
        content: 'Contoh memperkenalkan keluarga:\n\n"Perkenalkan, ini keluarga saya.\nIni ayah saya, namanya Pak Budi.\nIni ibu saya, namanya Bu Siti.\nSaya punya satu kakak laki-laki dan satu adik perempuan.\nKakak saya bernama Andi, dan adik saya bernama Dewi.\nKami tinggal bersama nenek dan kakek di Jakarta."'
      },
      {
        type: 'heading',
        content: 'E. Pola Kalimat tentang Keluarga'
      },
      {
        type: 'list',
        content: 'Pola kalimat yang berguna:',
        items: [
          'Saya punya... - I have...',
          'Keluarga saya terdiri dari... - My family consists of...',
          'Dia anak pertama/kedua/ketiga - He/she is the first/second/third child',
          'Saya anak tunggal - I am an only child',
          '...lebih tua dari saya - ...is older than me',
          '...lebih muda dari saya - ...is younger than me'
        ]
      },
      {
        type: 'example',
        content: 'Contoh percakapan:\n\nA: Berapa saudara kamu?\nB: Saya punya tiga saudara. Dua kakak dan satu adik.\nA: Kamu anak keberapa?\nB: Saya anak ketiga dari empat bersaudara.\nA: Orangtuamu bekerja di mana?\nB: Ayah saya bekerja di bank. Ibu saya ibu rumah tangga.'
      },
      {
        type: 'heading',
        content: 'F. Keluarga dalam Budaya Indonesia'
      },
      {
        type: 'text',
        content: 'Dalam budaya Indonesia, keluarga besar sering tinggal bersama atau berdekatan. Anak-anak sering memanggil orang yang lebih tua dengan sebutan keluarga meskipun bukan keluarga sebenarnya.'
      },
      {
        type: 'list',
        content: 'Kebiasaan unik:',
        items: [
          'Memanggil orang asing lebih tua dengan "Pak/Bu" atau "Mas/Mbak"',
          'Memanggil teman orangtua dengan "Om/Tante"',
          'Lebaran adalah waktu berkumpul keluarga besar',
          'Silaturahmi - tradisi mengunjungi keluarga dan kerabat',
          'Anak biasanya tinggal dengan orangtua sampai menikah'
        ]
      },
      {
        type: 'warning',
        content: 'Budaya: Di Indonesia, menanyakan tentang keluarga adalah topik yang wajar dan menunjukkan ketertarikan. Berbeda dengan beberapa budaya Barat yang menganggapnya privat.'
      }
    ]
  },

  // Lesson 5: Makanan dan Minuman
  {
    id: 'beg-mat-5',
    lessonId: 'lesson-5',
    title: 'Makanan dan Minuman',
    content: [
      {
        type: 'heading',
        content: 'A. Makanan Pokok Indonesia'
      },
      {
        type: 'text',
        content: 'Indonesia memiliki beragam makanan yang lezat. Nasi adalah makanan pokok utama bagi kebanyakan orang Indonesia.'
      },
      {
        type: 'table',
        content: 'Makanan Pokok',
        tableData: {
          header: ['Makanan', 'Bahasa Indonesia', 'Deskripsi'],
          rows: [
            ['Rice', 'nasi', 'Makanan pokok utama'],
            ['Noodles', 'mie/mi', 'Bisa goreng atau kuah'],
            ['Bread', 'roti', 'Biasanya untuk sarapan'],
            ['Porridge', 'bubur', 'Nasi yang dimasak lembut'],
            ['Vegetables', 'sayur', 'Berbagai jenis sayuran'],
            ['Meat', 'daging', 'Sapi, ayam, kambing'],
            ['Fish', 'ikan', 'Sangat populer di Indonesia'],
            ['Egg', 'telur', 'Bisa digoreng, direbus']
          ]
        }
      },
      {
        type: 'heading',
        content: 'B. Makanan Indonesia Populer'
      },
      {
        type: 'table',
        content: 'Makanan Khas Indonesia',
        tableData: {
          header: ['Nama Makanan', 'Deskripsi'],
          rows: [
            ['Nasi goreng', 'Nasi yang digoreng dengan bumbu'],
            ['Mie goreng', 'Mie yang digoreng dengan sayuran'],
            ['Sate/Satai', 'Daging tusuk yang dibakar'],
            ['Rendang', 'Daging sapi dengan santan dan rempah'],
            ['Gado-gado', 'Sayuran dengan saus kacang'],
            ['Soto', 'Sup dengan kuah kuning'],
            ['Bakso', 'Bola daging dalam kuah'],
            ['Nasi padang', 'Nasi dengan berbagai lauk Padang'],
            ['Rawon', 'Sup daging dengan bumbu hitam'],
            ['Pempek', 'Makanan dari ikan khas Palembang']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Rasa Makanan'
      },
      {
        type: 'table',
        content: 'Kata Sifat untuk Rasa',
        tableData: {
          header: ['Rasa', 'Bahasa Indonesia', 'Contoh'],
          rows: [
            ['Sweet', 'manis', 'Kue ini manis.'],
            ['Salty', 'asin', 'Sup ini terlalu asin.'],
            ['Spicy', 'pedas', 'Sambal ini sangat pedas!'],
            ['Sour', 'asam', 'Jeruk ini asam.'],
            ['Bitter', 'pahit', 'Kopi tanpa gula pahit.'],
            ['Savory', 'gurih', 'Kerupuk ini gurih.'],
            ['Delicious', 'enak/lezat', 'Makanan ini enak sekali!'],
            ['Bland', 'hambar', 'Kurang garam, jadi hambar.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Minuman Indonesia'
      },
      {
        type: 'table',
        content: 'Minuman Populer',
        tableData: {
          header: ['Minuman', 'Bahasa Indonesia', 'Catatan'],
          rows: [
            ['Water', 'air', 'Air putih/air mineral'],
            ['Tea', 'teh', 'Teh manis sangat populer'],
            ['Coffee', 'kopi', 'Indonesia penghasil kopi'],
            ['Juice', 'jus', 'Jus buah segar'],
            ['Milk', 'susu', 'Susu sapi atau kedelai'],
            ['Coconut water', 'air kelapa', 'Menyegarkan saat panas'],
            ['Es teh', 'es teh manis', 'Teh manis dingin'],
            ['Es jeruk', 'es jeruk', 'Jus jeruk dengan es'],
            ['Es cendol', 'es cendol', 'Minuman dengan santan'],
            ['Bajigur', 'bajigur', 'Minuman hangat dari Sunda']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Memesan Makanan'
      },
      {
        type: 'list',
        content: 'Frasa berguna di restoran:',
        items: [
          'Saya mau pesan... - I want to order...',
          'Minta... - Please give me...',
          'Ini berapa? - How much is this?',
          'Pedas atau tidak? - Spicy or not?',
          'Tidak pedas, ya. - Not spicy, please.',
          'Pakai nasi? - With rice?',
          'Minum apa? - What would you like to drink?',
          'Minta bon/bill. - Check, please.',
          'Enak sekali! - Very delicious!'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Percakapan di Restoran:\n\nPelayan: Selamat siang! Mau pesan apa?\nPelanggan: Saya mau pesan nasi goreng satu dan es teh manis.\nPelayan: Nasi gorengnya pedas atau tidak?\nPelanggan: Tidak terlalu pedas, ya.\nPelayan: Baik, ada lagi?\nPelanggan: Tidak, itu saja. Berapa semuanya?\nPelayan: Lima puluh ribu rupiah.\nPelanggan: Ini uangnya. Terima kasih.\nPelayan: Terima kasih kembali. Selamat makan!'
      },
      {
        type: 'heading',
        content: 'F. Waktu Makan di Indonesia'
      },
      {
        type: 'table',
        content: 'Waktu Makan',
        tableData: {
          header: ['Waktu Makan', 'Bahasa Indonesia', 'Waktu'],
          rows: [
            ['Breakfast', 'sarapan', '06.00-09.00'],
            ['Lunch', 'makan siang', '12.00-14.00'],
            ['Dinner', 'makan malam', '18.00-20.00'],
            ['Snack', 'cemilan/jajan', 'Kapan saja']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips: Di Indonesia, nasi adalah bagian penting dari setiap waktu makan. Ada ungkapan "Belum makan kalau belum makan nasi" - artinya bukan makan sesungguhnya kalau belum ada nasi.'
      },
      {
        type: 'warning',
        content: 'Budaya: Makanan Indonesia sering pedas. Jika Anda tidak suka pedas, selalu bilang "tidak pedas" atau "tidak pakai sambal" saat memesan.'
      }
    ]
  }
]

// Lessons 6-10 tambahan
const beginnerMaterialsExtra: LearningMaterial[] = [
  // Lesson 6: Waktu dan Hari
  {
    id: 'beg-mat-6',
    lessonId: 'lesson-6',
    title: 'Waktu dan Hari',
    content: [
      { type: 'heading', content: 'A. Jam dan Cara Membaca Waktu' },
      { type: 'text', content: 'Dalam Bahasa Indonesia, cara menyebutkan jam sangat mudah. Kita cukup menyebutkan "jam" diikuti angka.' },
      { type: 'table', content: 'Cara Menyebut Waktu', tableData: {
        header: ['Waktu', 'Bahasa Indonesia', 'Catatan'],
        rows: [
          ['1:00', 'jam satu', 'tepat'],
          ['2:15', 'jam dua lebih lima belas menit', 'atau "jam dua seperempat"'],
          ['3:30', 'jam tiga setengah', 'setengah = 30 menit'],
          ['4:45', 'jam empat kurang seperempat', 'kurang 15 menit'],
          ['12:00', 'jam dua belas siang / tengah hari', ''],
          ['00:00', 'tengah malam / jam dua belas malam', '']
        ]
      }},
      { type: 'tip', content: 'Tips: "Setengah tiga" berarti 02:30, bukan 03:30! Artinya "setengah menuju jam tiga".' },
      { type: 'heading', content: 'B. Nama Hari dalam Seminggu' },
      { type: 'table', content: 'Hari dalam Seminggu', tableData: {
        header: ['Bahasa Inggris', 'Bahasa Indonesia', 'Singkatan'],
        rows: [
          ['Monday', 'Senin', 'Sen'],
          ['Tuesday', 'Selasa', 'Sel'],
          ['Wednesday', 'Rabu', 'Rab'],
          ['Thursday', 'Kamis', 'Kam'],
          ['Friday', 'Jumat', 'Jum'],
          ['Saturday', 'Sabtu', 'Sab'],
          ['Sunday', 'Minggu', 'Min']
        ]
      }},
      { type: 'heading', content: 'C. Nama Bulan' },
      { type: 'table', content: 'Nama Bulan', tableData: {
        header: ['No', 'Bahasa Inggris', 'Bahasa Indonesia'],
        rows: [
          ['1', 'January', 'Januari'],
          ['2', 'February', 'Februari'],
          ['3', 'March', 'Maret'],
          ['4', 'April', 'April'],
          ['5', 'May', 'Mei'],
          ['6', 'June', 'Juni'],
          ['7', 'July', 'Juli'],
          ['8', 'August', 'Agustus'],
          ['9', 'September', 'September'],
          ['10', 'October', 'Oktober'],
          ['11', 'November', 'November'],
          ['12', 'December', 'Desember']
        ]
      }},
      { type: 'heading', content: 'D. Musim di Indonesia' },
      { type: 'text', content: 'Indonesia adalah negara tropis yang terletak di khatulistiwa. Indonesia hanya memiliki dua musim, berbeda dengan negara empat musim.' },
      { type: 'table', content: 'Dua Musim Indonesia', tableData: {
        header: ['Musim', 'Bahasa Inggris', 'Bulan (Perkiraan)', 'Ciri-ciri'],
        rows: [
          ['Musim Hujan', 'Rainy Season', 'Oktober – April', 'Sering hujan, udara lembap, banjir'],
          ['Musim Kemarau', 'Dry Season', 'Mei – September', 'Jarang hujan, udara panas dan kering']
        ]
      }},
      { type: 'heading', content: 'E. Menanyakan dan Menyebutkan Tanggal' },
      { type: 'list', content: 'Pola kalimat tentang tanggal:', items: [
        '"Hari ini tanggal berapa?" — What is today\'s date?',
        '"Hari ini tanggal 17 Agustus 2024." — Today is August 17, 2024.',
        '"Sekarang bulan apa?" — What month is it now?',
        '"Sekarang bulan Juli." — It is now July.',
        '"Tahun berapa sekarang?" — What year is it now?'
      ]},
      { type: 'heading', content: 'F. Kosakata Waktu Sehari-hari' },
      { type: 'table', content: 'Kata Keterangan Waktu', tableData: {
        header: ['Kata', 'Artinya', 'Contoh Kalimat'],
        rows: [
          ['kemarin', 'yesterday', 'Kemarin saya ke dokter.'],
          ['hari ini', 'today', 'Hari ini cuacanya cerah.'],
          ['besok', 'tomorrow', 'Besok ada ujian.'],
          ['lusa', 'day after tomorrow', 'Lusa saya berangkat.'],
          ['minggu lalu', 'last week', 'Minggu lalu kami liburan.'],
          ['bulan depan', 'next month', 'Bulan depan ada lebaran.'],
          ['tahun lalu', 'last year', 'Tahun lalu saya ke Bali.']
        ]
      }},
      { type: 'example', content: 'Percakapan tentang waktu:\n\nA: Sekarang jam berapa?\nB: Jam sembilan pagi.\nA: Hari ini hari apa?\nB: Hari Senin, tanggal 5 Agustus.\nA: Ah, besok hari Selasa ya? Ada rapat jam berapa?\nB: Jam setengah sepuluh pagi.' }
    ]
  },

  // Lesson 7: Benda-benda di Rumah
  {
    id: 'beg-mat-7',
    lessonId: 'lesson-7',
    title: 'Benda-benda di Rumah',
    content: [
      { type: 'heading', content: 'A. Ruangan di Rumah' },
      { type: 'text', content: 'Rumah pada umumnya memiliki beberapa ruangan. Mari kita pelajari nama-nama ruangan dalam Bahasa Indonesia.' },
      { type: 'table', content: 'Nama Ruangan', tableData: {
        header: ['Bahasa Inggris', 'Bahasa Indonesia', 'Fungsi'],
        rows: [
          ['Living room', 'ruang tamu', 'Menerima tamu'],
          ['Bedroom', 'kamar tidur', 'Tempat tidur dan istirahat'],
          ['Kitchen', 'dapur', 'Memasak makanan'],
          ['Bathroom', 'kamar mandi', 'Mandi dan buang air'],
          ['Dining room', 'ruang makan', 'Makan bersama keluarga'],
          ['Family room', 'ruang keluarga', 'Bersantai bersama'],
          ['Garage', 'garasi', 'Parkir kendaraan'],
          ['Yard/Garden', 'halaman/taman', 'Area luar rumah'],
          ['Balcony', 'balkon', 'Area terbuka di lantai atas']
        ]
      }},
      { type: 'heading', content: 'B. Perabot dan Furnitur' },
      { type: 'table', content: 'Furnitur Umum', tableData: {
        header: ['Bahasa Inggris', 'Bahasa Indonesia', 'Lokasi'],
        rows: [
          ['Bed', 'tempat tidur / kasur', 'Kamar tidur'],
          ['Table', 'meja', 'Ruang makan, ruang kerja'],
          ['Chair', 'kursi', 'Di mana saja'],
          ['Sofa', 'sofa / kursi panjang', 'Ruang tamu/keluarga'],
          ['Wardrobe', 'lemari pakaian', 'Kamar tidur'],
          ['Bookshelf', 'rak buku', 'Ruang kerja/belajar'],
          ['Refrigerator', 'kulkas', 'Dapur'],
          ['Stove', 'kompor', 'Dapur'],
          ['Washing machine', 'mesin cuci', 'Kamar mandi/laundry']
        ]
      }},
      { type: 'heading', content: 'C. Peralatan Elektronik' },
      { type: 'list', content: 'Elektronik di rumah:', items: [
        'televisi (TV) — television',
        'kipas angin — electric fan',
        'AC (air conditioner) — air conditioner',
        'lampu — lamp/light',
        'kulkas — refrigerator',
        'setrika — iron (for clothes)',
        'mesin cuci — washing machine',
        'rice cooker — penanak nasi / magic com'
      ]},
      { type: 'heading', content: 'D. Pola Kalimat: "Ada ... di ..."' },
      { type: 'text', content: 'Untuk menyatakan letak benda, gunakan pola: Ada + benda + di + tempat.' },
      { type: 'example', content: 'Contoh kalimat:\n• Ada meja di ruang makan. — There is a table in the dining room.\n• Ada kulkas di dapur. — There is a refrigerator in the kitchen.\n• Ada dua kursi di ruang tamu. — There are two chairs in the living room.\n• Tidak ada TV di kamar tidur. — There is no TV in the bedroom.' },
      { type: 'heading', content: 'E. Mendeskripsikan Rumah' },
      { type: 'list', content: 'Kata sifat untuk rumah:', items: [
        'besar — big/large',
        'kecil — small',
        'bersih — clean',
        'kotor — dirty',
        'rapi — neat/tidy',
        'nyaman — comfortable',
        'modern — modern',
        'luas — spacious',
        'sempit — cramped'
      ]},
      { type: 'example', content: 'Mendeskripsikan rumah:\n\n"Rumah saya tidak terlalu besar, tapi nyaman. Ada tiga kamar tidur, satu dapur, dua kamar mandi, dan satu ruang tamu yang luas. Di depan rumah ada halaman kecil dengan beberapa tanaman."' },
      { type: 'tip', content: 'Tips budaya: Di Indonesia, banyak rumah memiliki "ruang tamu" khusus di depan yang terpisah dari ruang keluarga. Ruang tamu untuk tamu formal, sementara ruang keluarga untuk santai bersama keluarga.' }
    ]
  },

  // Lesson 8: Pekerjaan dan Profesi
  {
    id: 'beg-mat-8',
    lessonId: 'lesson-8',
    title: 'Pekerjaan dan Profesi',
    content: [
      { type: 'heading', content: 'A. Profesi Umum' },
      { type: 'table', content: 'Nama Profesi', tableData: {
        header: ['Bahasa Inggris', 'Bahasa Indonesia', 'Tempat Kerja'],
        rows: [
          ['Doctor', 'dokter', 'rumah sakit / klinik'],
          ['Nurse', 'perawat', 'rumah sakit'],
          ['Teacher', 'guru', 'sekolah'],
          ['Lecturer', 'dosen', 'universitas'],
          ['Police officer', 'polisi', 'kantor polisi'],
          ['Soldier', 'tentara / TNI', 'markas militer'],
          ['Engineer', 'insinyur / teknisi', 'perusahaan'],
          ['Accountant', 'akuntan', 'kantor'],
          ['Lawyer', 'pengacara', 'kantor hukum'],
          ['Driver', 'sopir / pengemudi', 'jalanan'],
          ['Chef', 'koki / juru masak', 'restoran / hotel'],
          ['Farmer', 'petani', 'sawah / ladang'],
          ['Trader', 'pedagang', 'pasar / toko'],
          ['Artist', 'seniman / artis', 'studio'],
          ['Journalist', 'wartawan / jurnalis', 'media massa']
        ]
      }},
      { type: 'heading', content: 'B. Menanyakan Pekerjaan' },
      { type: 'table', content: 'Cara Menanyakan Pekerjaan', tableData: {
        header: ['Pertanyaan', 'Jawaban Contoh'],
        rows: [
          ['Anda bekerja sebagai apa?', 'Saya bekerja sebagai dokter.'],
          ['Di mana Anda bekerja?', 'Saya bekerja di rumah sakit.'],
          ['Anda kerja di mana?', 'Di perusahaan swasta.'],
          ['Pekerjaan Anda apa?', 'Saya seorang guru.'],
          ['Sudah berapa lama bekerja di sini?', 'Sudah lima tahun.']
        ]
      }},
      { type: 'heading', content: 'C. Kata Kerja Terkait Pekerjaan' },
      { type: 'list', content: 'Kata kerja yang sering digunakan:', items: [
        'bekerja — to work',
        'mengajar — to teach',
        'merawat — to care for / to nurse',
        'memimpin — to lead',
        'mengelola — to manage',
        'merancang — to design',
        'memperbaiki — to repair / to fix',
        'berjualan — to sell',
        'memasak — to cook',
        'mengemudi — to drive'
      ]},
      { type: 'heading', content: 'D. Jam Kerja dan Aktivitas di Kantor' },
      { type: 'table', content: 'Jam Kerja Umum di Indonesia', tableData: {
        header: ['Jenis', 'Jam Kerja', 'Catatan'],
        rows: [
          ['Pegawai negeri (PNS)', '07.30 – 16.00', 'Senin–Jumat'],
          ['Karyawan swasta', '08.00 – 17.00', 'Senin–Jumat'],
          ['Shift pagi', '06.00 – 14.00', 'Rotasi'],
          ['Shift malam', '22.00 – 06.00', 'Rotasi'],
          ['Paruh waktu / part-time', 'Fleksibel', 'Bervariasi']
        ]
      }},
      { type: 'heading', content: 'E. Pola Kalimat tentang Pekerjaan' },
      { type: 'example', content: 'Pola kalimat:\n\n• Saya + bekerja sebagai + profesi\n  → "Saya bekerja sebagai arsitek."\n\n• Saya + adalah + seorang + profesi\n  → "Saya adalah seorang guru."\n\n• Profesi + bekerja + di + tempat\n  → "Dokter bekerja di rumah sakit."\n\n• Saya + bekerja + di + nama perusahaan\n  → "Saya bekerja di PT Maju Bersama."' },
      { type: 'example', content: 'Percakapan:\n\nA: Anda bekerja di mana, Pak?\nB: Saya bekerja di Rumah Sakit Umum Daerah.\nA: Sebagai apa?\nB: Saya dokter spesialis anak. Ibu sendiri bekerja di mana?\nA: Saya guru di SMP Negeri 5. Sudah 10 tahun mengajar.' },
      { type: 'warning', content: 'Budaya kerja: Di Indonesia, jabatan dan posisi kerja sangat penting dalam struktur sosial. Menyapa dengan sebutan jabatan (Pak Direktur, Bu Manajer) adalah tanda hormat.' }
    ]
  },

  // Lesson 9: Cuaca dan Iklim
  {
    id: 'beg-mat-9',
    lessonId: 'lesson-9',
    title: 'Cuaca dan Iklim',
    content: [
      { type: 'heading', content: 'A. Kondisi Cuaca' },
      { type: 'table', content: 'Kata-kata Cuaca', tableData: {
        header: ['Bahasa Inggris', 'Bahasa Indonesia', 'Contoh Kalimat'],
        rows: [
          ['Sunny', 'cerah / panas', 'Hari ini cerah sekali.'],
          ['Cloudy', 'berawan', 'Langit berawan pagi ini.'],
          ['Rainy', 'hujan', 'Di luar sedang hujan.'],
          ['Windy', 'berangin', 'Cuaca berangin hari ini.'],
          ['Hot', 'panas', 'Udara sangat panas siang ini.'],
          ['Cool/Cold', 'sejuk / dingin', 'Malam hari cukup dingin.'],
          ['Humid', 'lembap', 'Udara lembap setelah hujan.'],
          ['Foggy', 'berkabut', 'Pegunungan sering berkabut.'],
          ['Storm', 'badai', 'Ada badai di pesisir.'],
          ['Flood', 'banjir', 'Banjir terjadi setelah hujan deras.']
        ]
      }},
      { type: 'heading', content: 'B. Iklim Indonesia' },
      { type: 'text', content: 'Indonesia beriklim tropis karena terletak di garis khatulistiwa. Suhu rata-rata di Indonesia berkisar antara 25–35°C sepanjang tahun. Intensitas cahaya matahari tinggi dan kelembapan udara cukup tinggi.' },
      { type: 'list', content: 'Ciri khas iklim tropis Indonesia:', items: [
        'Suhu relatif panas sepanjang tahun (25–35°C)',
        'Curah hujan tinggi, terutama musim hujan',
        'Kelembapan udara tinggi (70–90%)',
        'Tidak ada musim dingin atau salju (kecuali di puncak gunung)',
        'Sinar matahari berlimpah sepanjang tahun',
        'Hutan tropis yang lebat dan keanekaragaman hayati tinggi'
      ]},
      { type: 'heading', content: 'C. Musim Hujan vs Musim Kemarau' },
      { type: 'table', content: 'Perbandingan Dua Musim', tableData: {
        header: ['Aspek', 'Musim Hujan', 'Musim Kemarau'],
        rows: [
          ['Bulan', 'Oktober – April', 'Mei – September'],
          ['Curah hujan', 'Tinggi (sering hujan)', 'Rendah (jarang hujan)'],
          ['Suhu', '26–30°C', '28–35°C'],
          ['Kelembapan', 'Sangat tinggi', 'Lebih rendah'],
          ['Risiko bencana', 'Banjir, longsor', 'Kekeringan, kebakaran hutan'],
          ['Dampak pertanian', 'Baik untuk padi', 'Masa panen']
        ]
      }},
      { type: 'heading', content: 'D. Menanyakan dan Berbicara tentang Cuaca' },
      { type: 'list', content: 'Frasa berguna tentang cuaca:', items: [
        '"Bagaimana cuaca hari ini?" — How is the weather today?',
        '"Cuacanya panas sekali!" — The weather is very hot!',
        '"Sepertinya mau hujan." — It looks like it\'s going to rain.',
        '"Bawa payung, hujan di luar." — Bring an umbrella, it\'s raining outside.',
        '"Musim hujan sudah mulai." — The rainy season has started.',
        '"Suhu hari ini berapa derajat?" — What is the temperature today?'
      ]},
      { type: 'heading', content: 'E. Bencana Alam di Indonesia' },
      { type: 'text', content: 'Indonesia berada di "Cincin Api Pasifik" sehingga sering mengalami bencana alam.' },
      { type: 'list', content: 'Jenis bencana alam di Indonesia:', items: [
        'gempa bumi — earthquake',
        'gunung meletus — volcanic eruption',
        'tsunami — tsunami',
        'banjir — flood',
        'tanah longsor — landslide',
        'angin topan — typhoon / hurricane',
        'kekeringan — drought'
      ]},
      { type: 'example', content: 'Percakapan tentang cuaca:\n\nA: Wah, panas banget ya hari ini?\nB: Iya, kata berita cuacanya 34 derajat. Musim kemarau sudah mulai.\nA: Pantas saja. Berapa lama musim kemarau biasanya?\nB: Sekitar empat sampai lima bulan. Baru Oktober atau November mulai hujan lagi.\nA: Oh begitu. Saya harus terbiasa dengan panas ini.' },
      { type: 'tip', content: 'Tips praktis: Di Indonesia, selalu bawa payung kecil di tas karena hujan bisa datang tiba-tiba meski musim kemarau. Di daerah pegunungan (Bandung, Malang, Puncak), suhu bisa turun drastis di malam hari.' }
    ]
  },

  // Lesson 10: Transportasi dan Perjalanan
  {
    id: 'beg-mat-10',
    lessonId: 'lesson-10',
    title: 'Transportasi dan Perjalanan',
    content: [
      { type: 'heading', content: 'A. Jenis-jenis Transportasi Umum' },
      { type: 'table', content: 'Transportasi Umum di Indonesia', tableData: {
        header: ['Transportasi', 'Bahasa Indonesia', 'Keterangan'],
        rows: [
          ['Bus', 'bus / bis', 'Antar kota dan dalam kota'],
          ['Train', 'kereta api / KRL', 'Jabodetabek dan antar kota Jawa'],
          ['Motorcycle taxi', 'ojek', 'Transportasi motor populer'],
          ['Three-wheeled taxi', 'becak', 'Tradisional, masih ada di beberapa kota'],
          ['Pedicab', 'bajaj', 'Di Jakarta dan sekitarnya'],
          ['City bus', 'angkot / angkutan kota', 'Rute tetap dalam kota'],
          ['Plane', 'pesawat / pesawat terbang', 'Antar pulau dan internasional'],
          ['Ferry', 'kapal feri', 'Antar pulau'],
          ['MRT/LRT', 'MRT / LRT', 'Metro di kota besar'],
          ['Transjakarta', 'busway / TransJakarta', 'BRT di Jakarta']
        ]
      }},
      { type: 'heading', content: 'B. Transportasi Online di Indonesia' },
      { type: 'text', content: 'Indonesia adalah salah satu pasar transportasi online terbesar di dunia. Dua perusahaan besar mendominasi.' },
      { type: 'table', content: 'Platform Transportasi Online', tableData: {
        header: ['Platform', 'Layanan', 'Cara Pesan'],
        rows: [
          ['Gojek', 'GoRide (ojek), GoCar (mobil), GoFood, dll', 'Aplikasi di smartphone'],
          ['Grab', 'GrabBike, GrabCar, GrabFood, dll', 'Aplikasi di smartphone'],
          ['InDrive', 'Mobil dengan negosiasi harga', 'Aplikasi'],
          ['Maxim', 'Ojek dan mobil', 'Aplikasi']
        ]
      }},
      { type: 'heading', content: 'C. Membeli Tiket dan Naik Transportasi' },
      { type: 'list', content: 'Frasa berguna saat bepergian:', items: [
        '"Saya mau ke stasiun / bandara." — I want to go to the station / airport.',
        '"Berapa ongkosnya?" — How much is the fare?',
        '"Tiket ke Bandung berapa?" — How much is a ticket to Bandung?',
        '"Ada kereta jam berapa?" — What time is the train?',
        '"Berapa lama perjalanannya?" — How long is the trip?',
        '"Pesan tiket dua orang." — Book two tickets.',
        '"Turun di mana?" — Where do I get off?',
        '"Sudah sampai belum?" — Are we there yet?'
      ]},
      { type: 'heading', content: 'D. Petunjuk Arah' },
      { type: 'table', content: 'Kata Petunjuk Arah', tableData: {
        header: ['Perintah', 'Artinya'],
        rows: [
          ['Belok kiri', 'Turn left'],
          ['Belok kanan', 'Turn right'],
          ['Jalan lurus / terus', 'Go straight'],
          ['Putar balik', 'Make a U-turn'],
          ['Di sebelah kiri', 'On the left side'],
          ['Di sebelah kanan', 'On the right side'],
          ['Di depan', 'In front'],
          ['Di belakang', 'Behind'],
          ['Perempatan', 'Intersection / crossroads'],
          ['Pertigaan', 'T-junction'],
          ['Lampu merah', 'Traffic light']
        ]
      }},
      { type: 'heading', content: 'E. Percakapan di Transportasi' },
      { type: 'example', content: 'Memesan ojek online:\n\nAnda: [Buka aplikasi Gojek]\n        Tujuan: Stasiun Gambir\n        Harga: Rp 25.000\nDriver: Halo, saya sudah di depan ya.\nAnda: Oke, saya keluar sekarang.\nDriver: Tujuannya Stasiun Gambir?\nAnda: Iya, betul. Tolong lewat jalan tol kalau bisa.\nDriver: Siap, sekitar 20 menit perjalanan.' },
      { type: 'example', content: 'Di stasiun kereta:\n\nAnda: Permisi, tiket ke Yogyakarta ada yang tersisa?\nPetugas: Ada. Mau kelas apa? Eksekutif, bisnis, atau ekonomi?\nAnda: Bisnis saja. Berangkat jam berapa?\nPetugas: Ada jam 08.00 dan jam 14.00.\nAnda: Jam 08.00. Dua tiket dewasa.\nPetugas: Total Rp 320.000. Mau bayar tunai atau kartu?' },
      { type: 'tip', content: 'Tips perjalanan di Indonesia:\n• Pesan tiket kereta jauh-jauh hari lewat aplikasi KAI Access\n• Untuk penerbangan domestik, beli di Traveloka atau Tiket.com untuk harga lebih murah\n• Di Jakarta, gunakan MRT atau TransJakarta untuk menghindari macet\n• Selalu nego harga dengan becak atau transportasi non-meter sebelum naik' }
    ]
  }
]

// Gabung semua materials
beginnerMaterials.push(...beginnerMaterialsExtra)

export default beginnerMaterials
