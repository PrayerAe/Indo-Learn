// Materi Pembelajaran untuk Kursus Anak-anak
// Konten yang menyenangkan dan mudah dipahami untuk anak-anak

import type { LearningMaterial } from './learning-content'

export const childrenMaterials: LearningMaterial[] = [
  // Lesson 1: Huruf dan Abjad
  {
    id: 'child-mat-1',
    lessonId: 'child-1',
    title: 'Mengenal Huruf A-Z',
    content: [
      {
        type: 'heading',
        content: 'Mari Belajar Huruf!'
      },
      {
        type: 'text',
        content: 'Bahasa Indonesia menggunakan 26 huruf yang sama dengan bahasa Inggris. Mari kita belajar bersama!'
      },
      {
        type: 'table',
        content: 'Huruf dan Cara Membaca',
        tableData: {
          header: ['Huruf', 'Cara Baca', 'Contoh Kata'],
          rows: [
            ['A a', 'a', 'Apel, Api, Ayam'],
            ['B b', 'be', 'Bola, Bunga, Buku'],
            ['C c', 'ce', 'Ceri, Cicak, Cuci'],
            ['D d', 'de', 'Dadu, Daun, Domba'],
            ['E e', 'e', 'Elang, Ember, Es'],
            ['F f', 'ef', 'Foto, Flamingo'],
            ['G g', 'ge', 'Gajah, Gunung, Gitar'],
            ['H h', 'ha', 'Hari, Hujan, Harimau'],
            ['I i', 'i', 'Ikan, Ibu, Indah'],
            ['J j', 'je', 'Jambu, Jeruk, Jerapah'],
            ['K k', 'ka', 'Kucing, Kuda, Kelinci'],
            ['L l', 'el', 'Laba-laba, Lumba-lumba'],
            ['M m', 'em', 'Matahari, Mawar, Monyet']
          ]
        }
      },
      {
        type: 'table',
        content: 'Lanjutan Huruf',
        tableData: {
          header: ['Huruf', 'Cara Baca', 'Contoh Kata'],
          rows: [
            ['N n', 'en', 'Nanas, Nyamuk, Naga'],
            ['O o', 'o', 'Orang, Onta, Obat'],
            ['P p', 'pe', 'Pisang, Panda, Pensil'],
            ['Q q', 'ki', 'Quran (jarang dipakai)'],
            ['R r', 'er', 'Rumah, Roti, Raja'],
            ['S s', 'es', 'Sapi, Semut, Sayur'],
            ['T t', 'te', 'Tikus, Tomat, Tangan'],
            ['U u', 'u', 'Ular, Udang, Ubur-ubur'],
            ['V v', 'fe/ve', 'Vas, Voli'],
            ['W w', 'we', 'Wortel, Wajah, Warna'],
            ['X x', 'eks', 'Xilofon (jarang dipakai)'],
            ['Y y', 'ye', 'Yoyo, Yogurt'],
            ['Z z', 'zet', 'Zebra, Zaitun, Zero']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Ayo nyanyikan lagu ABC dalam Bahasa Indonesia:\nA-B-C-D-E-F-G\nH-I-J-K-L-M-N-O-P\nQ-R-S-T-U-V\nW-X-Y-Z\nSekarang aku bisa ABC!'
      },
      {
        type: 'example',
        content: 'Latihan: Coba sebutkan huruf dari namamu!\n\nContoh: BUDI = be-u-de-i'
      }
    ]
  },

  // Lesson 2: Angka 1-20
  {
    id: 'child-mat-2',
    lessonId: 'child-2',
    title: 'Belajar Berhitung 1-20',
    content: [
      {
        type: 'heading',
        content: 'Ayo Berhitung!'
      },
      {
        type: 'text',
        content: 'Berhitung dalam Bahasa Indonesia itu mudah dan menyenangkan. Mari belajar angka 1 sampai 20!'
      },
      {
        type: 'table',
        content: 'Angka 1-10',
        tableData: {
          header: ['Angka', 'Bahasa Indonesia', 'Cara Baca'],
          rows: [
            ['1', 'SATU', 'sa-tu'],
            ['2', 'DUA', 'du-a'],
            ['3', 'TIGA', 'ti-ga'],
            ['4', 'EMPAT', 'em-pat'],
            ['5', 'LIMA', 'li-ma'],
            ['6', 'ENAM', 'e-nam'],
            ['7', 'TUJUH', 'tu-juh'],
            ['8', 'DELAPAN', 'de-la-pan'],
            ['9', 'SEMBILAN', 'sem-bi-lan'],
            ['10', 'SEPULUH', 'se-pu-luh']
          ]
        }
      },
      {
        type: 'table',
        content: 'Angka 11-20',
        tableData: {
          header: ['Angka', 'Bahasa Indonesia', 'Pola'],
          rows: [
            ['11', 'SEBELAS', 'se + belas'],
            ['12', 'DUA BELAS', 'dua + belas'],
            ['13', 'TIGA BELAS', 'tiga + belas'],
            ['14', 'EMPAT BELAS', 'empat + belas'],
            ['15', 'LIMA BELAS', 'lima + belas'],
            ['16', 'ENAM BELAS', 'enam + belas'],
            ['17', 'TUJUH BELAS', 'tujuh + belas'],
            ['18', 'DELAPAN BELAS', 'delapan + belas'],
            ['19', 'SEMBILAN BELAS', 'sembilan + belas'],
            ['20', 'DUA PULUH', 'dua + puluh']
          ]
        }
      },
      {
        type: 'example',
        content: 'Lagu Berhitung:\n\nSatu-dua-tiga-empat-lima-enam-tujuh-delapan\nSatu-dua-tiga-empat-lima-enam-tujuh-delapan\nSiapa rajin ke sekolah?\nCari ilmu sampai dapat!\n\n(Dinyanyikan dengan nada "Satu-satu aku sayang ibu")'
      },
      {
        type: 'tip',
        content: 'Gunakan jarimu untuk berhitung!\n- Tangan kanan = 1-5\n- Tangan kiri = 6-10'
      }
    ]
  },

  // Lesson 3: Warna Pelangi
  {
    id: 'child-mat-3',
    lessonId: 'child-3',
    title: 'Warna-warna Pelangi',
    content: [
      {
        type: 'heading',
        content: 'Belajar Warna'
      },
      {
        type: 'text',
        content: 'Pelangi punya banyak warna yang indah! Mari belajar warna dalam Bahasa Indonesia.'
      },
      {
        type: 'table',
        content: 'Warna Dasar',
        tableData: {
          header: ['Warna', 'Bahasa Indonesia', 'Benda'],
          rows: [
            ['Red', 'MERAH', 'Apel, Tomat, Hati'],
            ['Orange', 'ORANYE/JINGGA', 'Jeruk, Wortel'],
            ['Yellow', 'KUNING', 'Pisang, Matahari'],
            ['Green', 'HIJAU', 'Daun, Rumput, Semangka'],
            ['Blue', 'BIRU', 'Langit, Laut, Air'],
            ['Purple', 'UNGU', 'Anggur, Terong'],
            ['Pink', 'MERAH MUDA', 'Bunga, Permen'],
            ['White', 'PUTIH', 'Awan, Susu, Nasi'],
            ['Black', 'HITAM', 'Malam, Semut'],
            ['Brown', 'COKELAT', 'Tanah, Pohon, Cokelat']
          ]
        }
      },
      {
        type: 'example',
        content: 'Lagu Warna Pelangi:\n\nPelangi-pelangi alangkah indahmu\nMerah, kuning, hijau di langit yang biru\nPelukismu agung siapa gerangan?\nPelangi-pelangi ciptaan Tuhan!'
      },
      {
        type: 'tip',
        content: 'Permainan Warna:\nCari benda di sekitarmu dan sebutkan warnanya!\n- Buku ini berwarna APA?\n- Baju ini warnanya APA?'
      }
    ]
  },

  // Lesson 4: Anggota Tubuh
  {
    id: 'child-mat-4',
    lessonId: 'child-4',
    title: 'Bagian Tubuhku',
    content: [
      {
        type: 'heading',
        content: 'Mengenal Anggota Tubuh'
      },
      {
        type: 'text',
        content: 'Tubuh kita punya banyak bagian. Ayo belajar namanya dalam Bahasa Indonesia!'
      },
      {
        type: 'table',
        content: 'Bagian Tubuh',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Fungsi'],
          rows: [
            ['Head', 'KEPALA', 'Untuk berpikir'],
            ['Hair', 'RAMBUT', 'Di atas kepala'],
            ['Eye', 'MATA', 'Untuk melihat'],
            ['Ear', 'TELINGA', 'Untuk mendengar'],
            ['Nose', 'HIDUNG', 'Untuk mencium'],
            ['Mouth', 'MULUT', 'Untuk makan dan berbicara'],
            ['Hand', 'TANGAN', 'Untuk memegang'],
            ['Foot', 'KAKI', 'Untuk berjalan'],
            ['Finger', 'JARI', 'Di tangan dan kaki'],
            ['Stomach', 'PERUT', 'Untuk mencerna makanan']
          ]
        }
      },
      {
        type: 'example',
        content: 'Lagu Dua Mata Saya:\n\nDua mata saya, hidung saya satu\nDua kaki saya pakai sepatu baru\nDua tangan saya yang kiri dan kanan\nSatu mulut saya tidak berhenti makan!'
      },
      {
        type: 'tip',
        content: 'Permainan "Tunjuk Bagian Tubuh":\n1. Dengarkan nama bagian tubuh\n2. Tunjuk bagian tubuh itu dengan cepat!\n\nContoh: "Kepala!" - Pegang kepalamu!\n"Kaki!" - Tunjuk kakimu!'
      }
    ]
  },

  // Lesson 5: Hewan-hewan
  {
    id: 'child-mat-5',
    lessonId: 'child-5',
    title: 'Hewan di Sekitar Kita',
    content: [
      {
        type: 'heading',
        content: 'Mengenal Hewan'
      },
      {
        type: 'text',
        content: 'Ada banyak hewan di sekitar kita. Mari belajar nama hewan dalam Bahasa Indonesia!'
      },
      {
        type: 'table',
        content: 'Hewan Peliharaan',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Suara'],
          rows: [
            ['Cat', 'KUCING', 'Meong!'],
            ['Dog', 'ANJING', 'Guk guk!'],
            ['Bird', 'BURUNG', 'Cuit cuit!'],
            ['Fish', 'IKAN', '(diam)'],
            ['Rabbit', 'KELINCI', '(diam)'],
            ['Hamster', 'HAMSTER', '(diam)']
          ]
        }
      },
      {
        type: 'table',
        content: 'Hewan di Kebun Binatang',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Ciri'],
          rows: [
            ['Elephant', 'GAJAH', 'Belalai panjang'],
            ['Lion', 'SINGA', 'Raja hutan'],
            ['Tiger', 'HARIMAU', 'Belang-belang'],
            ['Giraffe', 'JERAPAH', 'Leher panjang'],
            ['Monkey', 'MONYET', 'Suka pisang'],
            ['Zebra', 'ZEBRA', 'Hitam putih'],
            ['Crocodile', 'BUAYA', 'Gigi tajam'],
            ['Snake', 'ULAR', 'Tidak punya kaki']
          ]
        }
      },
      {
        type: 'example',
        content: 'Lagu Hewan:\n\nPotong bebek angsa, masak di kuali\nNona minta dansa, dansa empat kali\nSorong ke kiri, sorong ke kanan\nLa la la la la la la la la la!'
      },
      {
        type: 'tip',
        content: 'Permainan Tebak Hewan:\n- Aku punya empat kaki dan suka menggonggong. Aku hewan apa? (ANJING)\n- Aku hidup di air dan punya sirip. Aku hewan apa? (IKAN)'
      }
    ]
  },

  // Lesson 6: Buah-buahan
  {
    id: 'child-mat-6',
    lessonId: 'child-6',
    title: 'Buah-buahan Segar',
    content: [
      {
        type: 'heading',
        content: 'Mengenal Buah-buahan'
      },
      {
        type: 'text',
        content: 'Buah-buahan sangat sehat dan enak! Mari belajar nama buah dalam Bahasa Indonesia.'
      },
      {
        type: 'table',
        content: 'Buah-buahan',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Warna'],
          rows: [
            ['Apple', 'APEL', 'Merah/Hijau'],
            ['Banana', 'PISANG', 'Kuning'],
            ['Orange', 'JERUK', 'Oranye'],
            ['Mango', 'MANGGA', 'Kuning/Hijau'],
            ['Watermelon', 'SEMANGKA', 'Hijau & Merah'],
            ['Grape', 'ANGGUR', 'Ungu/Hijau'],
            ['Pineapple', 'NANAS', 'Kuning'],
            ['Papaya', 'PEPAYA', 'Oranye'],
            ['Strawberry', 'STROBERI', 'Merah'],
            ['Durian', 'DURIAN', 'Kuning (Raja Buah!)']
          ]
        }
      },
      {
        type: 'example',
        content: 'Kalimat Sederhana:\n- Saya suka PISANG.\n- APEL berwarna merah.\n- SEMANGKA rasanya manis.\n- Mama membeli JERUK.'
      },
      {
        type: 'tip',
        content: 'Durian adalah "Raja Buah" di Indonesia! Baunya sangat kuat, tapi rasanya sangat enak. Apakah kamu sudah pernah mencoba durian?'
      }
    ]
  },

  // Lesson 7: Keluargaku
  {
    id: 'child-mat-7',
    lessonId: 'child-7',
    title: 'Keluargaku Tercinta',
    content: [
      {
        type: 'heading',
        content: 'Anggota Keluarga'
      },
      {
        type: 'text',
        content: 'Keluarga adalah orang-orang yang kita sayangi. Mari belajar menyebut anggota keluarga!'
      },
      {
        type: 'table',
        content: 'Keluarga Inti',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Panggilan Sayang'],
          rows: [
            ['Father', 'AYAH', 'Papa, Bapak, Abi'],
            ['Mother', 'IBU', 'Mama, Bunda, Umi'],
            ['Older Brother', 'KAKAK LAKI-LAKI', 'Kak, Mas, Abang'],
            ['Older Sister', 'KAKAK PEREMPUAN', 'Kak, Mbak, Teteh'],
            ['Younger Sibling', 'ADIK', 'Dik'],
            ['Grandfather', 'KAKEK', 'Aki, Opa'],
            ['Grandmother', 'NENEK', 'Nini, Oma']
          ]
        }
      },
      {
        type: 'example',
        content: 'Lagu Satu-Satu:\n\nSatu-satu aku sayang Ibu\nDua-dua juga sayang Ayah\nTiga-tiga sayang adik kakak\nSatu dua tiga sayang semuanya!'
      },
      {
        type: 'tip',
        content: 'Coba ceritakan keluargamu:\n"Nama ayah saya..."\n"Nama ibu saya..."\n"Saya punya ... saudara."'
      }
    ]
  },

  // Lesson 8: Di Sekolah
  {
    id: 'child-mat-8',
    lessonId: 'child-8',
    title: 'Sekolahku',
    content: [
      {
        type: 'heading',
        content: 'Belajar di Sekolah'
      },
      {
        type: 'text',
        content: 'Sekolah adalah tempat yang menyenangkan untuk belajar dan bermain dengan teman!'
      },
      {
        type: 'table',
        content: 'Benda di Sekolah',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Fungsi'],
          rows: [
            ['Book', 'BUKU', 'Untuk membaca'],
            ['Pencil', 'PENSIL', 'Untuk menulis'],
            ['Pen', 'PULPEN', 'Untuk menulis'],
            ['Eraser', 'PENGHAPUS', 'Untuk menghapus'],
            ['Ruler', 'PENGGARIS', 'Untuk mengukur'],
            ['Bag', 'TAS', 'Untuk membawa buku'],
            ['Table', 'MEJA', 'Untuk menulis'],
            ['Chair', 'KURSI', 'Untuk duduk'],
            ['Blackboard', 'PAPAN TULIS', 'Guru menulis'],
            ['Chalk', 'KAPUR', 'Untuk menulis di papan']
          ]
        }
      },
      {
        type: 'list',
        content: 'Orang di Sekolah:',
        items: [
          'GURU - Teacher',
          'MURID - Student',
          'TEMAN - Friend',
          'KEPALA SEKOLAH - Principal',
          'PENJAGA SEKOLAH - School Guard'
        ]
      },
      {
        type: 'example',
        content: 'Kalimat di Sekolah:\n- "Selamat pagi, Bu Guru!"\n- "Boleh saya ke toilet?"\n- "Saya tidak mengerti."\n- "Tolong ulangi, Bu."\n- "Terima kasih, Bu Guru!"'
      }
    ]
  },

  // Lesson 9: Makanan Kesukaanku
  {
    id: 'child-mat-9',
    lessonId: 'child-9',
    title: 'Makanan Kesukaan',
    content: [
      {
        type: 'heading',
        content: 'Makanan Enak'
      },
      {
        type: 'text',
        content: 'Siapa yang suka makan? Mari belajar nama makanan dalam Bahasa Indonesia!'
      },
      {
        type: 'table',
        content: 'Makanan Umum',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Keterangan'],
          rows: [
            ['Rice', 'NASI', 'Makanan pokok'],
            ['Bread', 'ROTI', 'Untuk sarapan'],
            ['Egg', 'TELUR', 'Banyak protein'],
            ['Chicken', 'AYAM', 'Daging favorit'],
            ['Noodles', 'MIE', 'Bisa goreng/kuah'],
            ['Soup', 'SUP', 'Hangat dan enak'],
            ['Fried Rice', 'NASI GORENG', 'Favorit Indonesia!'],
            ['Meatball', 'BAKSO', 'Bulat dan enak'],
            ['Pizza', 'PIZZA', 'Ada keju!'],
            ['Ice Cream', 'ES KRIM', 'Dingin dan manis']
          ]
        }
      },
      {
        type: 'example',
        content: 'Percakapan:\n- "Kamu suka makan apa?"\n- "Saya suka makan NASI GORENG!"\n- "Enak ya! Saya suka BAKSO!"'
      },
      {
        type: 'tip',
        content: 'Kata Rasa:\n- ENAK = Delicious\n- MANIS = Sweet\n- ASIN = Salty\n- PEDAS = Spicy\n- ASAM = Sour'
      }
    ]
  },

  // Lesson 10: Transportasi
  {
    id: 'child-mat-10',
    lessonId: 'child-10',
    title: 'Kendaraan',
    content: [
      {
        type: 'heading',
        content: 'Alat Transportasi'
      },
      {
        type: 'text',
        content: 'Kendaraan membantu kita pergi ke mana saja. Mari belajar nama kendaraan!'
      },
      {
        type: 'table',
        content: 'Kendaraan Darat',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Suara'],
          rows: [
            ['Car', 'MOBIL', 'Tin tin!'],
            ['Motorcycle', 'MOTOR', 'Brum brum!'],
            ['Bicycle', 'SEPEDA', 'Kring kring!'],
            ['Bus', 'BUS', 'Tin tin!'],
            ['Train', 'KERETA API', 'Choo choo!'],
            ['Truck', 'TRUK', 'Tin tin!']
          ]
        }
      },
      {
        type: 'table',
        content: 'Kendaraan Laut dan Udara',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Tempat'],
          rows: [
            ['Airplane', 'PESAWAT', 'Di udara'],
            ['Helicopter', 'HELIKOPTER', 'Di udara'],
            ['Ship', 'KAPAL', 'Di laut'],
            ['Boat', 'PERAHU', 'Di sungai/laut'],
            ['Rocket', 'ROKET', 'Ke luar angkasa!']
          ]
        }
      },
      {
        type: 'example',
        content: 'Lagu Naik Kereta Api:\n\nNaik kereta api, tut tut tut\nSiapa hendak turut, ke Bandung-Surabaya\nBolehlah naik, dengan percuma\nAsal kamu tidak nakal, sepanjang jalan!'
      }
    ]
  },

  // Lesson 11: Cuaca
  {
    id: 'child-mat-11',
    lessonId: 'child-11',
    title: 'Cuaca Hari Ini',
    content: [
      {
        type: 'heading',
        content: 'Belajar tentang Cuaca'
      },
      {
        type: 'text',
        content: 'Cuaca bisa berubah setiap hari. Mari belajar kata-kata tentang cuaca!'
      },
      {
        type: 'table',
        content: 'Jenis Cuaca',
        tableData: {
          header: ['English', 'Bahasa Indonesia', 'Emoji'],
          rows: [
            ['Sunny', 'CERAH/PANAS', 'Matahari'],
            ['Rainy', 'HUJAN', 'Awan + Hujan'],
            ['Cloudy', 'BERAWAN', 'Awan'],
            ['Windy', 'BERANGIN', 'Angin'],
            ['Stormy', 'BADAI', 'Petir'],
            ['Cold', 'DINGIN', 'Salju'],
            ['Hot', 'PANAS', 'Matahari terik']
          ]
        }
      },
      {
        type: 'example',
        content: 'Kalimat tentang Cuaca:\n- "Hari ini CERAH!"\n- "Hari ini HUJAN, bawa payung!"\n- "Cuaca hari ini PANAS sekali!"\n- "Udara di sini DINGIN."'
      },
      {
        type: 'tip',
        content: 'Indonesia adalah negara tropis, jadi cuacanya biasanya PANAS dan LEMBAP. Ada dua musim: MUSIM HUJAN dan MUSIM KEMARAU.'
      }
    ]
  },

  // Lesson 12: Aktivitas Harian
  {
    id: 'child-mat-12',
    lessonId: 'child-12',
    title: 'Kegiatanku Setiap Hari',
    content: [
      {
        type: 'heading',
        content: 'Aktivitas Sehari-hari'
      },
      {
        type: 'text',
        content: 'Setiap hari kita melakukan banyak kegiatan. Mari belajar kata-kata untuk aktivitas harian!'
      },
      {
        type: 'table',
        content: 'Kegiatan Pagi',
        tableData: {
          header: ['English', 'Bahasa Indonesia'],
          rows: [
            ['Wake up', 'BANGUN TIDUR'],
            ['Brush teeth', 'SIKAT GIGI'],
            ['Take a bath', 'MANDI'],
            ['Get dressed', 'BERPAKAIAN'],
            ['Eat breakfast', 'SARAPAN'],
            ['Go to school', 'PERGI KE SEKOLAH']
          ]
        }
      },
      {
        type: 'table',
        content: 'Kegiatan Siang dan Malam',
        tableData: {
          header: ['English', 'Bahasa Indonesia'],
          rows: [
            ['Study', 'BELAJAR'],
            ['Play', 'BERMAIN'],
            ['Eat lunch', 'MAKAN SIANG'],
            ['Eat dinner', 'MAKAN MALAM'],
            ['Watch TV', 'MENONTON TV'],
            ['Read book', 'MEMBACA BUKU'],
            ['Sleep', 'TIDUR']
          ]
        }
      },
      {
        type: 'example',
        content: 'Cerita Hariku:\n\nPagi hari, saya BANGUN TIDUR jam 6.\nSaya MANDI dan SIKAT GIGI.\nSaya SARAPAN nasi goreng.\nKemudian saya PERGI KE SEKOLAH.\n\nSore hari, saya BERMAIN dengan teman.\nMalam hari, saya MAKAN MALAM.\nSebelum tidur, saya MEMBACA BUKU.\nJam 9, saya TIDUR. Selamat malam!'
      },
      {
        type: 'tip',
        content: 'Coba ceritakan kegiatanmu hari ini!\nGunakan: "Saya..." + kata kerja'
      }
    ]
  }
]

// Vocabulary untuk Children
export const childrenVocabularies = {
  'child-1': [
    { id: 'cv1', word: 'Apel', translation: 'Apple', pronunciation: 'a-pel', example: 'Apel berwarna merah.', exampleTranslation: 'The apple is red.' },
    { id: 'cv2', word: 'Buku', translation: 'Book', pronunciation: 'bu-ku', example: 'Saya membaca buku.', exampleTranslation: 'I read a book.' },
    { id: 'cv3', word: 'Kucing', translation: 'Cat', pronunciation: 'ku-cing', example: 'Kucing itu lucu.', exampleTranslation: 'The cat is cute.' }
  ],
  'child-2': [
    { id: 'cv4', word: 'Satu', translation: 'One', pronunciation: 'sa-tu', example: 'Satu apel.', exampleTranslation: 'One apple.' },
    { id: 'cv5', word: 'Dua', translation: 'Two', pronunciation: 'du-a', example: 'Dua buku.', exampleTranslation: 'Two books.' },
    { id: 'cv6', word: 'Tiga', translation: 'Three', pronunciation: 'ti-ga', example: 'Tiga kucing.', exampleTranslation: 'Three cats.' }
  ],
  'child-3': [
    { id: 'cv7', word: 'Merah', translation: 'Red', pronunciation: 'me-rah', example: 'Apel berwarna merah.', exampleTranslation: 'The apple is red.' },
    { id: 'cv8', word: 'Biru', translation: 'Blue', pronunciation: 'bi-ru', example: 'Langit berwarna biru.', exampleTranslation: 'The sky is blue.' },
    { id: 'cv9', word: 'Kuning', translation: 'Yellow', pronunciation: 'ku-ning', example: 'Pisang berwarna kuning.', exampleTranslation: 'The banana is yellow.' }
  ]
}

// Quiz untuk Children
export const childrenQuizQuestions = {
  'child-1': [
    { id: 'cq1', type: 'multiple_choice' as const, question: 'Huruf pertama dari kata "Apel" adalah...', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A', explanation: 'APEL dimulai dengan huruf A.', points: 10 },
    { id: 'cq2', type: 'multiple_choice' as const, question: 'Kata yang dimulai dengan huruf K adalah...', options: ['Buku', 'Kucing', 'Apel', 'Ikan'], correctAnswer: 'Kucing', explanation: 'KUCING dimulai dengan huruf K.', points: 10 }
  ],
  'child-2': [
    { id: 'cq3', type: 'multiple_choice' as const, question: 'Lima dalam Bahasa Indonesia adalah angka...', options: ['3', '4', '5', '6'], correctAnswer: '5', explanation: 'LIMA = 5', points: 10 },
    { id: 'cq4', type: 'fill_blank' as const, question: 'Satu, dua, ____, empat, lima.', correctAnswer: 'tiga', explanation: 'Urutan angka: 1, 2, 3, 4, 5', points: 15 }
  ],
  'child-3': [
    { id: 'cq5', type: 'multiple_choice' as const, question: 'Warna langit adalah...', options: ['Merah', 'Kuning', 'Biru', 'Hijau'], correctAnswer: 'Biru', explanation: 'Langit berwarna BIRU.', points: 10 },
    { id: 'cq6', type: 'multiple_choice' as const, question: 'Pisang berwarna...', options: ['Merah', 'Kuning', 'Biru', 'Ungu'], correctAnswer: 'Kuning', explanation: 'Pisang berwarna KUNING.', points: 10 }
  ]
}

export default childrenMaterials
