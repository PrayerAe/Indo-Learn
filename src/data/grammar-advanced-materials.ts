// Materi Pembelajaran untuk Kursus Tata Bahasa Lanjutan
// Konten lengkap tentang struktur bahasa Indonesia tingkat lanjut

import type { LearningMaterial } from './learning-content'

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
        content: 'Prefiks atau awalan adalah imbuhan yang ditambahkan di awal kata dasar untuk membentuk kata baru dengan makna yang berbeda. Bahasa Indonesia memiliki beberapa prefiks utama: me-, ber-, di-, ter-, ke-, pe-, dan se-.'
      },
      {
        type: 'heading',
        content: 'B. Awalan me- (meN-)'
      },
      {
        type: 'text',
        content: 'Awalan me- adalah prefiks pembentuk kata kerja aktif transitif. Huruf "N" pada meN- berubah sesuai dengan huruf awal kata dasar (proses morfofonemik).'
      },
      {
        type: 'table',
        content: 'Perubahan Awalan me-',
        tableData: {
          header: ['Huruf Awal', 'Bentuk me-', 'Contoh', 'Keterangan'],
          rows: [
            ['l, m, n, r, w, y', 'me-', 'melirik, memakan, menari', 'Tetap me-'],
            ['b, f, p, v', 'mem-', 'membaca, memfikir, memukul', 'P luluh'],
            ['c, d, j, z', 'men-', 'mencari, menduga, menjual', 'Tetap men-'],
            ['g, h, k, kh', 'meng-', 'menggali, menghitung, mengkritik', 'K luluh (kecuali kata pinjaman)'],
            ['a, i, u, e, o', 'meng-', 'mengambil, mengisi, mengubah', 'Ditambah ng'],
            ['s', 'meny-', 'menyapu, menyusun', 'S luluh'],
            ['t', 'men-', 'menulis, menutup', 'T luluh']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Peluluhan Huruf:\n\n1. Huruf P luluh:\n   - me- + pukul = memukul (bukan mempukul)\n   - me- + pakai = memakai (bukan mempakai)\n\n2. Huruf T luluh:\n   - me- + tulis = menulis (bukan mentulis)\n   - me- + tanya = menanya (bukan mentanya)\n\n3. Huruf K luluh:\n   - me- + kunci = mengunci (bukan mengkunci)\n   - me- + kirim = mengirim (bukan mengkirim)\n   PENGECUALIAN: me- + kritik = mengkritik (kata serapan)\n\n4. Huruf S luluh:\n   - me- + sapu = menyapu (bukan mensapu)\n   - me- + siram = menyiram (bukan mensiram)'
      },
      {
        type: 'heading',
        content: 'C. Awalan ber-'
      },
      {
        type: 'table',
        content: 'Variasi Awalan ber-',
        tableData: {
          header: ['Bentuk', 'Kondisi', 'Contoh'],
          rows: [
            ['ber-', 'Umumnya', 'berjalan, berbicara, berdiri'],
            ['be-', 'Sebelum r atau kata bersuku satu', 'bekerja, belajar'],
            ['bel-', 'Hanya untuk "ajar"', 'belajar']
          ]
        }
      },
      {
        type: 'list',
        content: 'Makna awalan ber-:',
        items: [
          'Memiliki: berduit (memiliki uang), beranak (memiliki anak)',
          'Memakai: berbaju (memakai baju), bersepatu (memakai sepatu)',
          'Melakukan: berjalan (melakukan jalan), bekerja (melakukan kerja)',
          'Menghasilkan: bertelur (menghasilkan telur), berbuah (menghasilkan buah)',
          'Dalam keadaan: berdiam (dalam keadaan diam), bersedih (dalam keadaan sedih)'
        ]
      },
      {
        type: 'heading',
        content: 'D. Awalan di-'
      },
      {
        type: 'text',
        content: 'Awalan di- adalah prefiks pembentuk kata kerja pasif. Awalan di- merupakan pasangan dari awalan me- dalam kalimat aktif.'
      },
      {
        type: 'table',
        content: 'Perbandingan me- dan di-',
        tableData: {
          header: ['Aktif (me-)', 'Pasif (di-)', 'Kalimat'],
          rows: [
            ['membaca', 'dibaca', 'Ani membaca buku. / Buku dibaca Ani.'],
            ['menulis', 'ditulis', 'Dia menulis surat. / Surat ditulis dia.'],
            ['memakan', 'dimakan', 'Kucing memakan ikan. / Ikan dimakan kucing.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Awalan ter-'
      },
      {
        type: 'list',
        content: 'Makna awalan ter-:',
        items: [
          'Paling (superlatif): terbesar, tercantik, tertinggi',
          'Tidak sengaja: terjatuh, tertidur, terbawa',
          'Dapat di-: termakan (dapat dimakan), terbaca (dapat dibaca)',
          'Sudah di-: terbuka (sudah dibuka), tertulis (sudah ditulis)',
          'Dalam keadaan: terbaring, tergeletak, terpaku'
        ]
      },
      {
        type: 'heading',
        content: 'F. Awalan ke-'
      },
      {
        type: 'list',
        content: 'Makna awalan ke-:',
        items: [
          'Urutan (ordinal): kesatu, kedua, ketiga, keempat',
          'Kumpulan: kedua-duanya, ketiganya',
          'Catatan: ke- jarang berdiri sendiri, biasanya menjadi konfiks ke-...-an'
        ]
      },
      {
        type: 'heading',
        content: 'G. Awalan pe- (peN-)'
      },
      {
        type: 'text',
        content: 'Awalan pe- mengikuti pola perubahan yang sama dengan me-. Digunakan untuk membentuk kata benda yang berarti pelaku, alat, atau hal.'
      },
      {
        type: 'table',
        content: 'Contoh Awalan pe-',
        tableData: {
          header: ['Kata Dasar', 'Bentuk pe-', 'Makna'],
          rows: [
            ['tulis', 'penulis', 'Orang yang menulis'],
            ['baca', 'pembaca', 'Orang yang membaca'],
            ['tani', 'petani', 'Orang yang bertani'],
            ['sapu', 'penyapu', 'Orang/alat untuk menyapu'],
            ['ukur', 'pengukur', 'Alat untuk mengukur']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips Mengingat Peluluhan:\n\nHuruf yang LULUH: P, T, K, S\nCara ingat: "PeTaK uSaha"\n\nP → mem- (pukul → memukul)\nT → men- (tulis → menulis)\nK → meng- (kirim → mengirim)\nS → meny- (sapu → menyapu)'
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
        content: 'Sufiks atau akhiran adalah imbuhan yang ditambahkan di akhir kata dasar. Bahasa Indonesia memiliki beberapa sufiks utama: -kan, -i, -an, dan -nya.'
      },
      {
        type: 'heading',
        content: 'B. Akhiran -kan'
      },
      {
        type: 'table',
        content: 'Makna Akhiran -kan',
        tableData: {
          header: ['Makna', 'Contoh', 'Kalimat'],
          rows: [
            ['Benefaktif (untuk orang lain)', 'ambilkan', 'Tolong ambilkan buku itu untuk saya.'],
            ['Kausatif (menyebabkan)', 'jatuhkan', 'Dia menjatuhkan gelas itu.'],
            ['Instrumental (dengan alat)', 'pukukan', 'Dia memukulkan tongkat ke meja.'],
            ['Lokatif (ke tempat)', 'masukkan', 'Masukkan baju ke dalam lemari.']
          ]
        }
      },
      {
        type: 'example',
        content: 'Perbedaan Makna -kan:\n\n1. Benefaktif (untuk orang lain):\n   - "Ibu membelikan adik baju baru."\n   (Ibu membeli baju untuk adik)\n\n2. Kausatif (menyebabkan):\n   - "Berita itu mengejutkan semua orang."\n   (Berita itu menyebabkan orang terkejut)\n\n3. Instrumental (dengan alat):\n   - "Dia memukulkan tongkat ke lantai."\n   (Dia menggunakan tongkat untuk memukul lantai)'
      },
      {
        type: 'heading',
        content: 'C. Akhiran -i'
      },
      {
        type: 'table',
        content: 'Makna Akhiran -i',
        tableData: {
          header: ['Makna', 'Contoh', 'Kalimat'],
          rows: [
            ['Tempat/sasaran', 'duduki', 'Dia menduduki kursi itu.'],
            ['Berulang-ulang', 'pukuli', 'Jangan memukuli adikmu.'],
            ['Memberikan', 'kirimi', 'Ibu mengirimi saya uang.'],
            ['Membuat jadi', 'bersihkan', 'Dia membersihkan kamar.']
          ]
        }
      },
      {
        type: 'example',
        content: 'Perbedaan -kan vs -i:\n\n1. memasukkan vs memasuki:\n   - "Dia memasukkan buku ke tas." (objek bergerak)\n   - "Dia memasuki ruangan." (subjek bergerak ke tempat)\n\n2. mendatangkan vs mendatangi:\n   - "Perusahaan mendatangkan ahli dari luar negeri." (objek didatangkan)\n   - "Dia mendatangi rumah temannya." (subjek pergi ke tempat)\n\n3. mengirimi vs mengirimkan:\n   - "Ibu mengirimi saya surat." (ada penerima)\n   - "Ibu mengirimkan surat kepada saya." (ada yang dikirim)'
      },
      {
        type: 'heading',
        content: 'D. Akhiran -an'
      },
      {
        type: 'table',
        content: 'Makna Akhiran -an',
        tableData: {
          header: ['Makna', 'Contoh', 'Asal Kata'],
          rows: [
            ['Hasil perbuatan', 'tulisan, bacaan, makanan', 'tulis, baca, makan'],
            ['Alat', 'ayunan, timbangan, ukuran', 'ayun, timbang, ukur'],
            ['Tempat', 'kubangan, lautan, daratan', 'kubang, laut, darat'],
            ['Hal/keadaan', 'kemajuan, keadilan', 'maju, adil'],
            ['Kumpulan', 'sayuran, buah-buahan', 'sayur, buah'],
            ['Tiruan', 'rumah-rumahan, mobil-mobilan', 'rumah, mobil']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Akhiran -nya'
      },
      {
        type: 'table',
        content: 'Fungsi Akhiran -nya',
        tableData: {
          header: ['Fungsi', 'Contoh', 'Penjelasan'],
          rows: [
            ['Kata ganti milik', 'bukunya', 'buku dia/itu'],
            ['Kata ganti pelaku', 'datangnya', 'kedatangan dia/itu'],
            ['Penegas', 'sebenarnya, rupanya', 'penekanan makna'],
            ['Pembentuk kata benda', 'besarnya, lamanya', 'membendakan kata sifat']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Penggunaan -nya:\n\n1. Kata ganti milik:\n   - "Buku itu milik Ani. Bukunya berwarna merah."\n   (nya = Ani/buku itu)\n\n2. Penegas:\n   - "Sebenarnya saya tidak setuju."\n   - "Rupanya dia sudah pergi."\n\n3. Pembentuk kata benda:\n   - "Besarnya rumah itu mengejutkan."\n   (besarnya = ukuran besar)'
      },
      {
        type: 'heading',
        content: 'F. Akhiran Serapan'
      },
      {
        type: 'table',
        content: 'Akhiran dari Bahasa Asing',
        tableData: {
          header: ['Akhiran', 'Asal', 'Contoh'],
          rows: [
            ['-wan/-wati', 'Sanskerta', 'karyawan, karyawati, wartawan'],
            ['-man', 'Sanskerta', 'seniman, budiman'],
            ['-is/-isme', 'Yunani/Latin', 'artis, jurnalis, kapitalisme'],
            ['-isasi', 'Latin', 'modernisasi, globalisasi'],
            ['-tas', 'Latin', 'universitas, kualitas']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips Membedakan -kan dan -i:\n\n-kan: Objek bergerak keluar/ke tempat lain\n-i: Subjek bergerak ke objek/tempat\n\nContoh:\n- "Masukkan kunci ke dalam tas." (kunci masuk ke tas)\n- "Dia memasuki rumah." (dia masuk ke rumah)'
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
        content: 'Konfiks adalah imbuhan gabungan yang terdiri dari awalan dan akhiran yang ditambahkan secara bersamaan pada kata dasar. Konfiks tidak bisa dipisahkan, karena maknanya baru lengkap jika keduanya ada.'
      },
      {
        type: 'heading',
        content: 'B. Konfiks ke-...-an'
      },
      {
        type: 'table',
        content: 'Makna Konfiks ke-...-an',
        tableData: {
          header: ['Makna', 'Contoh', 'Penjelasan'],
          rows: [
            ['Hal/keadaan', 'kebaikan, keindahan', 'hal yang baik, hal yang indah'],
            ['Terlalu', 'kesiangan, kebesaran', 'terlalu siang, terlalu besar'],
            ['Terkena/kena', 'kehujanan, kepanasan', 'terkena hujan, terkena panas'],
            ['Tempat', 'kerajaan, kedutaan', 'tempat raja, tempat duta'],
            ['Proses', 'kedatangan, keberangkatan', 'proses datang, proses berangkat'],
            ['Wilayah', 'kecamatan, kelurahan', 'wilayah camat, wilayah lurah']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Perbedaan Makna ke-...-an:\n\n1. Hal/keadaan:\n   - kebaikan (hal baik): "Kebaikan hatinya sangat terpuji."\n   - keadilan (hal adil): "Kita memperjuangkan keadilan."\n\n2. Terlalu:\n   - kebesaran (terlalu besar): "Baju ini kebesaran untuk saya."\n   - kekecilan (terlalu kecil): "Sepatu ini kekecilan."\n\n3. Terkena:\n   - kehujanan (terkena hujan): "Dia kehujanan di jalan."\n   - kepanasan (terkena panas): "Anak itu kepanasan di luar."\n   - kedinginan (terkena dingin): "Kakek kedinginan di malam hari."'
      },
      {
        type: 'heading',
        content: 'C. Konfiks pe-...-an (peN-...-an)'
      },
      {
        type: 'table',
        content: 'Makna Konfiks pe-...-an',
        tableData: {
          header: ['Makna', 'Contoh', 'Penjelasan'],
          rows: [
            ['Proses/perbuatan', 'pendidikan, pembangunan', 'proses mendidik, proses membangun'],
            ['Hasil perbuatan', 'penulisan, penelitian', 'hasil menulis, hasil meneliti'],
            ['Tempat', 'pengadilan, pemukiman', 'tempat mengadili, tempat bermukim'],
            ['Cara/hal', 'pengajaran, pengobatan', 'cara mengajar, cara mengobati']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Konfiks pe-...-an:\n\n1. Proses:\n   - pendidikan: "Pendidikan di Indonesia terus berkembang."\n   - pembangunan: "Pembangunan infrastruktur diprioritaskan."\n\n2. Tempat:\n   - pengadilan: "Sidang dilaksanakan di pengadilan negeri."\n   - pemukiman: "Pemukiman baru dibangun di pinggiran kota."\n\n3. Cara:\n   - pengajaran: "Metode pengajaran guru itu sangat efektif."\n   - pengobatan: "Pengobatan tradisional masih banyak digunakan."'
      },
      {
        type: 'heading',
        content: 'D. Konfiks ber-...-an'
      },
      {
        type: 'table',
        content: 'Makna Konfiks ber-...-an',
        tableData: {
          header: ['Makna', 'Contoh', 'Penjelasan'],
          rows: [
            ['Saling (resiprokal)', 'bersalaman, bertatapan', 'saling bersalam, saling menatap'],
            ['Banyak/terus-menerus', 'berjatuhan, bermunculan', 'jatuh terus-menerus, muncul banyak'],
            ['Dalam keadaan', 'berserakan, berhamburan', 'dalam keadaan serak, dalam keadaan hambur']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Konfiks ber-...-an:\n\n1. Saling:\n   - bersalaman: "Mereka bersalaman setelah berdamai."\n   - berpelukan: "Ibu dan anak itu berpelukan."\n   - bertatapan: "Mata mereka bertatapan."\n\n2. Banyak/terus-menerus:\n   - berjatuhan: "Daun-daun berjatuhan di musim gugur."\n   - bermunculan: "Toko online bermunculan."\n\n3. Dalam keadaan:\n   - berserakan: "Mainan berserakan di lantai."\n   - bertebaran: "Sampah bertebaran di jalan."'
      },
      {
        type: 'heading',
        content: 'E. Konfiks per-...-an'
      },
      {
        type: 'table',
        content: 'Makna Konfiks per-...-an',
        tableData: {
          header: ['Makna', 'Contoh', 'Penjelasan'],
          rows: [
            ['Hal yang berhubungan', 'pertanian, perbankan', 'hal tentang tani, hal tentang bank'],
            ['Tempat', 'perkebunan, perikanan', 'tempat berkebun, tempat ikan'],
            ['Perihal', 'persoalan, perkara', 'perihal soal, perihal kara/perkara']
          ]
        }
      },
      {
        type: 'heading',
        content: 'F. Konfiks se-...-nya'
      },
      {
        type: 'table',
        content: 'Makna Konfiks se-...-nya',
        tableData: {
          header: ['Makna', 'Contoh', 'Penjelasan'],
          rows: [
            ['Sangat/paling', 'sebaik-baiknya, setinggi-tingginya', 'sangat baik, sangat tinggi'],
            ['Semampunya', 'semampunya, sekuatnya', 'sesuai kemampuan, sesuai kekuatan'],
            ['Sesungguhnya', 'sebenarnya, sesungguhnya', 'yang sebenar, yang sesungguh']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Konfiks se-...-nya:\n\n1. Sangat/paling:\n   - "Kerjakan sebaik-baiknya." (sekuat mungkin baik)\n   - "Lompat setinggi-tingginya." (sekuat mungkin tinggi)\n\n2. Semampunya:\n   - "Dia bekerja semampunya." (sesuai kemampuannya)\n   - "Bayar saja secukupnya." (sesuai kebutuhan)'
      },
      {
        type: 'tip',
        content: 'Cara Mengidentifikasi Konfiks:\n\n1. Coba hilangkan awalan saja → apakah bermakna?\n   ke-besar-an → besar-an ✗ (tidak bermakna)\n   Berarti ke-...-an adalah konfiks\n\n2. Coba hilangkan akhiran saja → apakah bermakna?\n   ke-besar-an → ke-besar ✗ (tidak bermakna)\n   Berarti ke-...-an adalah konfiks\n\nJika keduanya tidak bermakna, maka itu adalah KONFIKS (imbuhan gabungan yang tidak bisa dipisah).'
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
        content: 'A. Pengertian Kalimat Aktif'
      },
      {
        type: 'text',
        content: 'Kalimat aktif adalah kalimat yang subjeknya melakukan pekerjaan atau tindakan. Predikat kalimat aktif biasanya menggunakan awalan me- atau ber-.'
      },
      {
        type: 'table',
        content: 'Ciri-ciri Kalimat Aktif',
        tableData: {
          header: ['Ciri', 'Penjelasan', 'Contoh'],
          rows: [
            ['Predikat berawalan me-', 'Kata kerja transitif aktif', 'Ani membaca buku.'],
            ['Predikat berawalan ber-', 'Kata kerja intransitif', 'Anak itu berlari.'],
            ['Subjek pelaku', 'Subjek melakukan tindakan', 'Ibu memasak nasi.'],
            ['Pola S-P-O', 'Subjek-Predikat-Objek', 'Guru menjelaskan materi.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'B. Pengertian Kalimat Pasif'
      },
      {
        type: 'text',
        content: 'Kalimat pasif adalah kalimat yang subjeknya dikenai pekerjaan atau tindakan. Predikat kalimat pasif biasanya menggunakan awalan di- atau ter-.'
      },
      {
        type: 'table',
        content: 'Ciri-ciri Kalimat Pasif',
        tableData: {
          header: ['Ciri', 'Penjelasan', 'Contoh'],
          rows: [
            ['Predikat berawalan di-', 'Kata kerja pasif', 'Buku dibaca Ani.'],
            ['Predikat berawalan ter-', 'Tidak sengaja/dapat di-', 'Pintu terbuka.'],
            ['Subjek penderita', 'Subjek dikenai tindakan', 'Nasi dimasak ibu.'],
            ['Pola O-P-S atau O-S-P', 'Objek menjadi subjek', 'Materi dijelaskan guru.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Mengubah Kalimat Aktif ke Pasif'
      },
      {
        type: 'list',
        content: 'Langkah-langkah transformasi:',
        items: [
          '1. Tukar posisi subjek dan objek',
          '2. Ubah awalan me- menjadi di-',
          '3. Tambahkan kata "oleh" sebelum pelaku (opsional)',
          '4. Jika pelaku persona (saya, kamu, dia, dll), gunakan pola khusus'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Transformasi:\n\n1. Pelaku Persona Ketiga (nama/kata ganti):\n   AKTIF: Ani membaca buku itu.\n   PASIF: Buku itu dibaca (oleh) Ani.\n\n2. Pelaku Persona Pertama/Kedua:\n   AKTIF: Saya membaca buku itu.\n   PASIF: Buku itu saya baca. (BUKAN: dibaca saya)\n   \n   AKTIF: Kamu menulis surat itu.\n   PASIF: Surat itu kamu tulis. (BUKAN: ditulis kamu)\n\n3. Dengan Kata "oleh":\n   AKTIF: Para siswa membersihkan kelas.\n   PASIF: Kelas dibersihkan oleh para siswa.'
      },
      {
        type: 'heading',
        content: 'D. Kalimat Pasif dengan Persona'
      },
      {
        type: 'table',
        content: 'Pola Kalimat Pasif Persona',
        tableData: {
          header: ['Persona', 'Pola Pasif', 'Contoh'],
          rows: [
            ['Saya/aku', 'O + saya/aku + P (tanpa di-)', 'Buku itu saya baca.'],
            ['Kamu/kau/engkau', 'O + kamu + P (tanpa di-)', 'Surat itu kamu tulis.'],
            ['Kami/kita', 'O + kami/kita + P (tanpa di-)', 'Tugas itu kami kerjakan.'],
            ['Dia/ia/mereka', 'O + di-P + (oleh) S', 'Buku itu dibaca dia.'],
            ['Nama orang', 'O + di-P + (oleh) S', 'Buku itu dibaca Ani.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Kapan Menggunakan Kalimat Pasif?'
      },
      {
        type: 'list',
        content: 'Situasi penggunaan kalimat pasif:',
        items: [
          'Ketika pelaku tidak diketahui: "Rumah itu dibakar kemarin."',
          'Ketika pelaku tidak penting: "Gedung ini dibangun pada tahun 1980."',
          'Untuk menekankan objek/hasil: "Proposal sudah disetujui."',
          'Dalam penulisan ilmiah: "Data dianalisis menggunakan SPSS."',
          'Untuk variasi gaya bahasa dalam paragraf'
        ]
      },
      {
        type: 'heading',
        content: 'F. Kalimat Pasif dengan ter-'
      },
      {
        type: 'table',
        content: 'Pasif dengan ter-',
        tableData: {
          header: ['Makna', 'Contoh', 'Penjelasan'],
          rows: [
            ['Tidak sengaja', 'Gelas itu terjatuh.', 'Jatuh tanpa sengaja'],
            ['Dapat di-', 'Tulisan itu terbaca.', 'Dapat dibaca'],
            ['Sudah/hasil', 'Pintu sudah terbuka.', 'Sudah dalam keadaan terbuka'],
            ['Paling', 'Dia tercantik di kelas.', 'Paling cantik']
          ]
        }
      },
      {
        type: 'warning',
        content: 'Kesalahan Umum:\n\n❌ "Buku itu dibaca oleh saya."\n✓ "Buku itu saya baca."\n\n❌ "Surat itu ditulis oleh kamu."\n✓ "Surat itu kamu tulis."\n\n❌ "Kue itu di makan adik."\n✓ "Kue itu dimakan adik." (serangkai)'
      },
      {
        type: 'tip',
        content: 'Tips:\n1. Kalimat aktif lebih langsung dan kuat\n2. Kalimat pasif lebih formal dan objektif\n3. Dalam penulisan, variasikan keduanya untuk menghindari monoton\n4. Untuk penekanan pada hasil/objek, gunakan pasif\n5. Untuk penekanan pada pelaku, gunakan aktif'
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
        content: 'A. Pengertian Kalimat Majemuk'
      },
      {
        type: 'text',
        content: 'Kalimat majemuk adalah kalimat yang terdiri dari dua klausa atau lebih yang digabungkan dengan kata penghubung. Berbeda dengan kalimat tunggal yang hanya memiliki satu pola S-P.'
      },
      {
        type: 'heading',
        content: 'B. Jenis Kalimat Majemuk'
      },
      {
        type: 'table',
        content: 'Tipe Kalimat Majemuk',
        tableData: {
          header: ['Jenis', 'Hubungan Klausa', 'Kata Penghubung'],
          rows: [
            ['Majemuk Setara', 'Sejajar/sederajat', 'dan, tetapi, atau, lalu, kemudian'],
            ['Majemuk Bertingkat', 'Induk-anak kalimat', 'karena, jika, ketika, agar, meskipun'],
            ['Majemuk Campuran', 'Kombinasi setara & bertingkat', 'Kombinasi keduanya']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Kalimat Majemuk Setara'
      },
      {
        type: 'table',
        content: 'Hubungan dalam Kalimat Majemuk Setara',
        tableData: {
          header: ['Hubungan', 'Kata Penghubung', 'Contoh'],
          rows: [
            ['Penjumlahan', 'dan, serta, lagipula', 'Ayah bekerja dan ibu memasak.'],
            ['Pertentangan', 'tetapi, namun, sedangkan', 'Dia kaya, tetapi tidak bahagia.'],
            ['Pilihan', 'atau', 'Kamu mau teh atau kopi?'],
            ['Urutan', 'lalu, kemudian, lantas', 'Dia mandi lalu sarapan.'],
            ['Penguatan', 'bahkan, malah, malahan', 'Dia tidak minta maaf, bahkan menyalahkan saya.']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Kalimat Majemuk Setara:\n\n1. Penjumlahan (dan):\n   "Adik belajar dan kakak membaca."\n   (Kedua kegiatan dilakukan bersamaan)\n\n2. Pertentangan (tetapi):\n   "Dia rajin belajar, tetapi nilainya rendah."\n   (Ada kontras antara dua hal)\n\n3. Pilihan (atau):\n   "Kita bisa naik bus atau taksi."\n   (Harus memilih salah satu)\n\n4. Urutan (lalu):\n   "Dia bangun pagi, lalu mandi, kemudian sarapan."\n   (Berurutan secara waktu)'
      },
      {
        type: 'heading',
        content: 'D. Kalimat Majemuk Bertingkat'
      },
      {
        type: 'table',
        content: 'Hubungan dalam Kalimat Majemuk Bertingkat',
        tableData: {
          header: ['Hubungan', 'Kata Penghubung', 'Contoh'],
          rows: [
            ['Sebab', 'karena, sebab, oleh karena', 'Dia tidak masuk karena sakit.'],
            ['Akibat', 'sehingga, maka, akibatnya', 'Hujan deras sehingga jalan banjir.'],
            ['Syarat', 'jika, kalau, apabila, bila', 'Jika hujan, kita tidak jadi pergi.'],
            ['Tujuan', 'agar, supaya, untuk', 'Dia belajar keras agar lulus.'],
            ['Waktu', 'ketika, saat, sebelum, sesudah', 'Ketika saya datang, dia pergi.'],
            ['Konsesif', 'meskipun, walaupun, biarpun', 'Meskipun lelah, dia tetap bekerja.'],
            ['Perbandingan', 'seperti, bagaikan, daripada', 'Dia lebih pintar daripada kakaknya.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Struktur Induk dan Anak Kalimat'
      },
      {
        type: 'list',
        content: 'Ciri-ciri induk kalimat:',
        items: [
          'Dapat berdiri sendiri sebagai kalimat lengkap',
          'Tidak diawali kata penghubung subordinatif',
          'Merupakan inti informasi dalam kalimat'
        ]
      },
      {
        type: 'list',
        content: 'Ciri-ciri anak kalimat:',
        items: [
          'Tidak dapat berdiri sendiri',
          'Diawali kata penghubung subordinatif (karena, jika, ketika, dll.)',
          'Memberikan keterangan pada induk kalimat'
        ]
      },
      {
        type: 'example',
        content: 'Mengidentifikasi Induk dan Anak Kalimat:\n\n1. "Karena hujan deras, pertandingan ditunda."\n   - Anak: "Karena hujan deras" (tidak bisa berdiri sendiri)\n   - Induk: "pertandingan ditunda" (bisa berdiri sendiri)\n\n2. "Dia belajar keras agar lulus ujian."\n   - Induk: "Dia belajar keras"\n   - Anak: "agar lulus ujian"\n\n3. "Jika besok cerah, kita akan piknik."\n   - Anak: "Jika besok cerah"\n   - Induk: "kita akan piknik"'
      },
      {
        type: 'heading',
        content: 'F. Penggunaan Tanda Baca'
      },
      {
        type: 'table',
        content: 'Aturan Tanda Koma',
        tableData: {
          header: ['Posisi Anak Kalimat', 'Tanda Koma', 'Contoh'],
          rows: [
            ['Di depan induk', 'Perlu koma', 'Karena hujan, dia tidak datang.'],
            ['Di belakang induk', 'Tidak perlu koma', 'Dia tidak datang karena hujan.']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips Membuat Kalimat Majemuk:\n\n1. Pastikan kedua klausa lengkap (ada S dan P)\n2. Pilih kata penghubung yang tepat sesuai hubungan makna\n3. Jangan gunakan dua kata penghubung bersamaan:\n   ❌ "Walaupun hujan tetapi dia tetap datang."\n   ✓ "Walaupun hujan, dia tetap datang."\n   ✓ "Hujan, tetapi dia tetap datang."'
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
        content: 'Majas atau gaya bahasa adalah cara mengungkapkan pikiran melalui bahasa secara khas yang memperlihatkan jiwa dan kepribadian penulis. Majas membuat bahasa lebih indah, ekspresif, dan berkesan.'
      },
      {
        type: 'heading',
        content: 'B. Majas Perbandingan'
      },
      {
        type: 'table',
        content: 'Jenis Majas Perbandingan',
        tableData: {
          header: ['Majas', 'Pengertian', 'Contoh'],
          rows: [
            ['Simile', 'Perbandingan dengan kata seperti, bagai, laksana', 'Wajahnya cantik seperti bulan.'],
            ['Metafora', 'Perbandingan langsung tanpa kata pembanding', 'Dia adalah matahari hidupku.'],
            ['Personifikasi', 'Benda mati diberi sifat manusia', 'Angin berbisik di telingaku.'],
            ['Alegori', 'Cerita kiasan yang bermakna lain', 'Cerita kancil dan buaya.'],
            ['Metonimia', 'Menyebut ciri untuk keseluruhan', 'Dia minum aqua. (air mineral)'],
            ['Sinekdoke', 'Sebagian untuk keseluruhan/sebaliknya', 'Setiap kepala membayar 50 ribu.']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Majas Perbandingan:\n\n1. SIMILE (ada kata pembanding):\n   - "Suaranya merdu bagaikan kicau burung."\n   - "Dia berlari cepat seperti kijang."\n   - "Hidupnya bersih laksana embun pagi."\n\n2. METAFORA (tanpa kata pembanding):\n   - "Dia adalah bintang di kelasku." (bukan bintang sungguhan)\n   - "Guru adalah pahlawan tanpa tanda jasa."\n   - "Buku adalah jendela dunia."\n\n3. PERSONIFIKASI (benda hidup seperti manusia):\n   - "Daun-daun menari ditiup angin."\n   - "Matahari tersenyum di pagi hari."\n   - "Waktu terus berlari tanpa menunggu."'
      },
      {
        type: 'heading',
        content: 'C. Majas Pertentangan'
      },
      {
        type: 'table',
        content: 'Jenis Majas Pertentangan',
        tableData: {
          header: ['Majas', 'Pengertian', 'Contoh'],
          rows: [
            ['Hiperbola', 'Pernyataan berlebihan', 'Air matanya membanjir.'],
            ['Litotes', 'Merendahkan diri/kenyataan', 'Terimalah pemberian yang tidak seberapa ini.'],
            ['Ironi', 'Sindiran halus, kebalikan', 'Bagus sekali nilaimu! (padahal jelek)'],
            ['Sinisme', 'Sindiran kasar', 'Memang otakmu pintar sekali, ya!'],
            ['Sarkasme', 'Sindiran sangat kasar/menyakiti', 'Dasar bodoh!'],
            ['Paradoks', 'Pertentangan yang mengandung kebenaran', 'Dia tersenyum dalam kesedihan.'],
            ['Antitesis', 'Mempertentangkan dua hal', 'Kaya-miskin, tua-muda, semua sama.'],
            ['Oksimoron', 'Pertentangan dalam satu frasa', 'Kemewahan yang sederhana']
          ]
        }
      },
      {
        type: 'example',
        content: 'Perbedaan Ironi, Sinisme, Sarkasme:\n\n1. IRONI (halus, kebalikan makna):\n   "Rajin sekali kamu, baru datang jam 12!" (sindiran halus)\n\n2. SINISME (lebih kasar):\n   "Memang kamu paling pintar, sampai tidak lulus!" (menyindir keras)\n\n3. SARKASME (sangat kasar):\n   "Dasar pemalas! Makan gaji buta!" (menyakiti langsung)'
      },
      {
        type: 'heading',
        content: 'D. Majas Penegasan'
      },
      {
        type: 'table',
        content: 'Jenis Majas Penegasan',
        tableData: {
          header: ['Majas', 'Pengertian', 'Contoh'],
          rows: [
            ['Repetisi', 'Pengulangan kata', 'Maju, maju, maju terus!'],
            ['Anafora', 'Pengulangan di awal kalimat', 'Aku ingin... Aku ingin... Aku ingin...'],
            ['Epifora', 'Pengulangan di akhir kalimat', 'Dia datang sendiri, pergi sendiri.'],
            ['Paralelisme', 'Kesejajaran struktur', 'Bukan hanya pintar, tetapi juga rajin.'],
            ['Retoris', 'Pertanyaan yang tak perlu dijawab', 'Siapa yang tak kenal Soekarno?'],
            ['Klimaks', 'Urutan meningkat', 'Satu, sepuluh, seratus, seribu!'],
            ['Antiklimaks', 'Urutan menurun', 'Seribu, seratus, sepuluh, satu!'],
            ['Pleonasme', 'Kata mubazir untuk penegasan', 'Saya melihat dengan mata kepala sendiri.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Majas Sindiran'
      },
      {
        type: 'table',
        content: 'Jenis Majas Sindiran',
        tableData: {
          header: ['Majas', 'Pengertian', 'Contoh'],
          rows: [
            ['Satire', 'Kritik sosial melalui humor', 'Kartun politik di koran'],
            ['Innuendo', 'Sindiran tidak langsung', 'Ada orang yang suka mengambil milik orang lain.'],
            ['Alusio', 'Referensi pada cerita terkenal', 'Dia seperti Romeo yang setia.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'F. Penggunaan Majas dalam Tulisan'
      },
      {
        type: 'list',
        content: 'Tips penggunaan majas:',
        items: [
          'Gunakan untuk menghidupkan tulisan sastra (puisi, cerpen, novel)',
          'Hindari penggunaan berlebihan yang membuat bingung',
          'Pilih majas yang tepat sesuai konteks dan pembaca',
          'Dalam tulisan formal/ilmiah, batasi penggunaan majas',
          'Majas hiperbola efektif untuk iklan dan persuasi',
          'Majas personifikasi cocok untuk deskripsi alam'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Penggunaan dalam Paragraf:\n\nTanpa majas:\n"Pagi itu udara dingin. Embun membasahi dedaunan. Matahari mulai terbit."\n\nDengan majas:\n"Pagi itu udara menggigit tulang (hiperbola). Embun bercucuran membasahi dedaunan yang menari pelan (personifikasi). Matahari tersenyum malu-malu dari balik awan (personifikasi), bagaikan pengantin yang baru keluar dari pelaminan (simile)."'
      },
      {
        type: 'tip',
        content: 'Cara Mengidentifikasi Majas:\n\n1. Ada kata "seperti/bagai/laksana"? → Simile\n2. Perbandingan tanpa kata pembanding? → Metafora\n3. Benda mati punya sifat manusia? → Personifikasi\n4. Pernyataan berlebihan? → Hiperbola\n5. Pernyataan merendah? → Litotes\n6. Sindiran kebalikan? → Ironi'
      }
    ]
  }
]

// Vocabulary untuk Grammar Advanced
// Lessons 7-15 tambahan
const grammarAdvancedMaterialsExtra: LearningMaterial[] = [
  {
    id: 'ga-mat-7',
    lessonId: 'ga-7',
    title: 'Kalimat Aktif dan Pasif',
    content: [
      { type: 'heading', content: 'A. Pengertian Kalimat Aktif dan Pasif' },
      { type: 'text', content: 'Kalimat aktif adalah kalimat di mana subjek melakukan tindakan (verba berawalan me-). Kalimat pasif adalah kalimat di mana subjek menerima tindakan (verba berawalan di-, ter-, atau ke-an).' },
      { type: 'table', content: 'Perbandingan Aktif dan Pasif', tableData: {
        header: ['Kalimat Aktif', 'Kalimat Pasif'],
        rows: [
          ['Saya menulis surat itu.', 'Surat itu ditulis (oleh) saya.'],
          ['Polisi menangkap pencuri itu.', 'Pencuri itu ditangkap oleh polisi.'],
          ['Guru mengajar matematika.', 'Matematika diajarkan oleh guru.'],
          ['Budi memperbaiki motor.', 'Motor diperbaiki oleh Budi.']
        ]
      }},
      { type: 'heading', content: 'B. Pola Kalimat Aktif dengan Prefiks me-' },
      { type: 'example', content: 'Pola kalimat aktif:\nSubjek + me-[kata kerja] + Objek\n\n• Ibu memasak nasi goreng.\n• Dia membaca buku itu.\n• Kami mengerjakan tugas bersama.\n• Pemerintah membangun jalan tol baru.' },
      { type: 'heading', content: 'C. Pola Kalimat Pasif' },
      { type: 'table', content: 'Tiga Jenis Kalimat Pasif', tableData: {
        header: ['Jenis', 'Pola', 'Contoh'],
        rows: [
          ['Pasif di-', 'Objek + di-[kata kerja] + (oleh + pelaku)', 'Buku itu dibaca oleh Rani.'],
          ['Pasif ter-', 'Objek + ter-[kata kerja]', 'Pintu itu terbuka. (tidak disengaja)'],
          ['Pasif ke-an', 'Subjek + ke-[kata kerja]-an + oleh', 'Dia kecopetan di bus.']
        ]
      }},
      { type: 'heading', content: 'D. Kalimat Pasif Persona (Subjek Orang)' },
      { type: 'text', content: 'Jika pelaku adalah kata ganti orang, awalan di- digantikan oleh bentuk persona.' },
      { type: 'example', content: 'Pasif persona:\n• Saya baca → Surat itu saya baca. (bukan: dibaca saya)\n• Kamu/kau tulis → Laporan itu kamu tulis.\n• Mereka ambil → Barang itu mereka ambil.\n\nCatatan:\n• Awalan me- pada kata kerja hilang\n• Urutan: Objek + Pelaku (tanpa "oleh") + Kata Kerja' },
      { type: 'heading', content: 'E. Kapan Menggunakan Kalimat Pasif' },
      { type: 'list', content: 'Situasi penggunaan pasif:', items: [
        'Pelaku tidak diketahui atau tidak penting: "Jembatan itu telah dibangun."',
        'Dalam tulisan akademik untuk objektivitas: "Data dikumpulkan dari 200 responden."',
        'Saat objek lebih penting dari pelaku: "Penghargaan Nobel diberikan kepada ilmuwan itu."',
        'Bahasa formal Indonesia cenderung lebih banyak menggunakan pasif'
      ]},
      { type: 'example', content: 'Latihan transformasi:\n\nAktif → Pasif:\n1. Dokter memeriksa pasien itu.\n   → Pasien itu diperiksa oleh dokter.\n\n2. Saya mengerjakan soal nomor 5.\n   → Soal nomor 5 saya kerjakan.\n\n3. Angin menumbangkan pohon itu.\n   → Pohon itu ditumbangkan oleh angin.\n   → Pohon itu tertumbang. (tidak disengaja)' }
    ]
  },
  {
    id: 'ga-mat-8',
    lessonId: 'ga-8',
    title: 'Kalimat Majemuk',
    content: [
      { type: 'heading', content: 'A. Kalimat Tunggal vs Majemuk' },
      { type: 'table', content: 'Jenis Kalimat Berdasarkan Jumlah Klausa', tableData: {
        header: ['Jenis', 'Ciri', 'Contoh'],
        rows: [
          ['Tunggal', 'Satu predikat', 'Andi belajar.'],
          ['Majemuk Setara', 'Dua+ klausa setara dihubungkan konjungsi', 'Andi belajar dan Budi bermain.'],
          ['Majemuk Bertingkat', 'Satu klausa utama + klausa bawahan', 'Andi belajar karena ada ujian besok.'],
          ['Majemuk Campuran', 'Gabungan setara dan bertingkat', 'Andi belajar dan Budi bermain meskipun hujan.']
        ]
      }},
      { type: 'heading', content: 'B. Kalimat Majemuk Setara' },
      { type: 'table', content: 'Konjungsi untuk Kalimat Majemuk Setara', tableData: {
        header: ['Konjungsi', 'Fungsi', 'Contoh'],
        rows: [
          ['dan', 'Penambahan', 'Dia rajin belajar dan selalu mengerjakan PR.'],
          ['atau', 'Pilihan', 'Kamu mau teh atau kopi?'],
          ['tetapi / tapi', 'Pertentangan', 'Dia pintar tetapi malas.'],
          ['melainkan', 'Pertentangan kuat', 'Bukan dia yang salah, melainkan saya.'],
          ['sedangkan', 'Pertentangan/perbandingan', 'Dia suka musik sedangkan saya suka olahraga.'],
          ['bahkan', 'Penekanan', 'Dia tidak hanya pandai, bahkan menjadi juara.'],
          ['lalu / kemudian', 'Urutan waktu', 'Dia mandi lalu sarapan.']
        ]
      }},
      { type: 'heading', content: 'C. Kalimat Majemuk Bertingkat' },
      { type: 'table', content: 'Konjungsi untuk Kalimat Majemuk Bertingkat', tableData: {
        header: ['Jenis', 'Konjungsi', 'Contoh'],
        rows: [
          ['Sebab', 'karena, sebab', 'Dia sakit karena kehujanan.'],
          ['Akibat', 'sehingga, akibatnya', 'Dia rajin sehingga mendapat nilai bagus.'],
          ['Tujuan', 'agar, supaya, untuk', 'Dia belajar keras agar lulus.'],
          ['Syarat', 'jika, kalau, apabila', 'Jika hujan, acara ditunda.'],
          ['Konsesif', 'meskipun, walaupun', 'Meskipun lelah, dia tetap bekerja.'],
          ['Waktu', 'ketika, saat, setelah', 'Ketika saya datang, dia sudah pergi.']
        ]
      }},
      { type: 'warning', content: 'Kesalahan umum dalam kalimat majemuk:\n❌ "Karena dia sakit, maka dia tidak masuk." (dobel konjungsi)\n✓ "Karena dia sakit, dia tidak masuk."\n✓ "Dia tidak masuk karena sakit."\n\n❌ "Meskipun hujan, tetapi kami tetap pergi." (dobel konjungsi)\n✓ "Meskipun hujan, kami tetap pergi."' }
    ]
  },
  {
    id: 'ga-mat-9',
    lessonId: 'ga-9',
    title: 'Konjungsi dan Kata Hubung',
    content: [
      { type: 'heading', content: 'A. Konjungsi Temporal (Waktu)' },
      { type: 'table', content: 'Konjungsi Temporal', tableData: {
        header: ['Konjungsi', 'Posisi', 'Contoh'],
        rows: [
          ['ketika / saat', 'Sebelum klausa bawahan', '"Ketika saya datang, dia sedang tidur."'],
          ['setelah / sesudah', 'Sebelum klausa bawahan', '"Setelah makan, cuci tangan."'],
          ['sebelum', 'Sebelum klausa bawahan', '"Sebelum berangkat, pamitlah dulu."'],
          ['selama', 'Sebelum klausa bawahan', '"Selama saya di sini, aman."'],
          ['sejak', 'Sebelum klausa bawahan', '"Sejak kemarin, dia belum makan."'],
          ['hingga / sampai', 'Sebelum klausa bawahan', '"Dia menunggu hingga larut malam."']
        ]
      }},
      { type: 'heading', content: 'B. Konjungsi Kausal (Sebab-Akibat)' },
      { type: 'table', content: 'Konjungsi Kausal', tableData: {
        header: ['Konjungsi', 'Letak', 'Contoh'],
        rows: [
          ['karena', 'Di tengah/awal kalimat', '"Dia gagal karena tidak belajar."'],
          ['sebab', 'Di awal/tengah', '"Sebab itu, saya tidak hadir."'],
          ['sehingga', 'Di tengah kalimat', '"Hujan deras sehingga banjir."'],
          ['akibatnya', 'Di awal kalimat (kalimat baru)', '"Dia tidak belajar. Akibatnya, dia tidak lulus."'],
          ['oleh karena itu', 'Di awal kalimat baru', '"Oleh karena itu, perlu penanganan segera."'],
          ['dengan demikian', 'Di awal kalimat baru', '"Dengan demikian, masalah terselesaikan."']
        ]
      }},
      { type: 'heading', content: 'C. Konjungsi Konsesif dan Kondisional' },
      { type: 'example', content: 'Konjungsi konsesif (walau/meski):\n• Meskipun sakit, dia tetap masuk kerja.\n• Walaupun tidak kaya, dia selalu dermawan.\n• Biarpun lelah, kami terus berjalan.\n• Kendati sudah tua, semangatnya masih muda.\n\nKonjungsi kondisional (syarat):\n• Jika kamu rajin, kamu akan sukses.\n• Kalau ada waktu, kunjungi kami.\n• Apabila hujan, acara diundur.\n• Andaikan saya punya waktu, saya akan membantu.\n• Seandainya semua orang jujur, dunia lebih baik.' },
      { type: 'warning', content: 'Kesalahan penggunaan konjungsi yang umum:\n\n1. "Karena" tidak bisa berdiri sendiri sebagai kalimat:\n❌ "Saya tidak hadir. Karena sakit."\n✓ "Saya tidak hadir karena sakit."\n\n2. "Sehingga" tidak dipakai di awal kalimat:\n❌ "Sehingga dia lulus."\n✓ "Dia belajar keras sehingga lulus."\n\n3. Jangan dobel konjungsi:\n❌ "Karena hujan, maka saya tidak keluar."\n✓ "Karena hujan, saya tidak keluar."' }
    ]
  },
  {
    id: 'ga-mat-10',
    lessonId: 'ga-10',
    title: 'Modalitas dan Kata Kerja Modal',
    content: [
      { type: 'heading', content: 'A. Pengertian Modalitas' },
      { type: 'text', content: 'Modalitas adalah kategori gramatikal yang mengungkapkan sikap pembicara terhadap proposisi dalam kalimat: kemungkinan, keharusan, keinginan, atau kemampuan.' },
      { type: 'heading', content: 'B. Modalitas Kemungkinan' },
      { type: 'table', content: 'Kata Modal Kemungkinan', tableData: {
        header: ['Kata Modal', 'Tingkat Kepastian', 'Contoh'],
        rows: [
          ['pasti', 'Sangat yakin (100%)', '"Dia pasti datang."'],
          ['tentu', 'Yakin', '"Tentu saja saya setuju."'],
          ['mungkin', 'Tidak yakin (50%)', '"Mungkin dia terlambat."'],
          ['barangkali', 'Tidak yakin (perkiraan)', '"Barangkali hujan sore ini."'],
          ['kiranya', 'Harapan tidak pasti', '"Kiranya dia mau membantu."'],
          ['agaknya', 'Perkiraan dari tanda-tanda', '"Agaknya dia sedang sedih."']
        ]
      }},
      { type: 'heading', content: 'C. Modalitas Keharusan' },
      { type: 'table', content: 'Kata Modal Keharusan', tableData: {
        header: ['Kata Modal', 'Tingkat Keharusan', 'Contoh'],
        rows: [
          ['harus', 'Wajib (kuat)', '"Kamu harus memakai helm."'],
          ['wajib', 'Wajib (formal/hukum)', '"Wajib lapor dalam 1x24 jam."'],
          ['mesti', 'Wajib (lebih umum)', '"Kamu mesti hadir besok."'],
          ['perlu', 'Perlu/diperlukan', '"Kita perlu berbicara."'],
          ['seharusnya', 'Keharusan moral/normatif', '"Seharusnya dia minta maaf."'],
          ['hendaknya', 'Saran kuat/normatif (formal)', '"Hendaknya kita jaga kebersihan."']
        ]
      }},
      { type: 'heading', content: 'D. Modalitas Kemampuan dan Keinginan' },
      { type: 'example', content: 'Kemampuan:\n• bisa — "Saya bisa berbahasa Jepang."\n• dapat — "Masalah ini dapat diselesaikan."\n• mampu — "Dia mampu menyelesaikan tugas sulit itu."\n• sanggup — "Apakah kamu sanggup lari 10 km?"\n\nKeinginan:\n• mau — "Saya mau belajar masak."\n• ingin — "Saya ingin menjadi dokter."\n• hendak — "Dia hendak pergi ke luar negeri."\n• berharap — "Kami berharap cuaca cerah besok."' },
      { type: 'tip', content: 'Perbedaan "bisa" vs "dapat":\n• "Bisa" lebih umum dan informal: "Saya bisa membantu."\n• "Dapat" lebih formal dan sering untuk izin/kemungkinan: "Dokumen ini dapat diunduh."\n• Keduanya sering digunakan secara bergantian dalam bahasa sehari-hari.' }
    ]
  },
  {
    id: 'ga-mat-11',
    lessonId: 'ga-11',
    title: 'Aspek Waktu dalam Bahasa Indonesia',
    content: [
      { type: 'heading', content: 'A. Bahasa Indonesia Tidak Memiliki Konjugasi Waktu' },
      { type: 'text', content: 'Berbeda dengan Bahasa Inggris, Bahasa Indonesia TIDAK mengubah bentuk kata kerja untuk menunjukkan waktu. Kata kerja "makan" tetap "makan" untuk kemarin, sekarang, atau besok. Waktu ditunjukkan oleh kata keterangan waktu.' },
      { type: 'example', content: 'Perbandingan:\nInggris: I eat (present), I ate (past), I will eat (future)\nIndonesia: Saya makan (semua waktu — konteks dari keterangan waktu)\n\n• Kemarin saya makan nasi goreng. (lampau)\n• Sekarang saya sedang makan. (sedang berlangsung)\n• Besok saya makan di restoran itu. (akan datang)' },
      { type: 'heading', content: 'B. Penanda Waktu Lampau' },
      { type: 'table', content: 'Keterangan Waktu Lampau', tableData: {
        header: ['Kata', 'Contoh Penggunaan'],
        rows: [
          ['sudah / telah', '"Saya sudah makan." — I have already eaten.'],
          ['pernah', '"Saya pernah ke Bali." — I have been to Bali (at some point).'],
          ['tadi', '"Dia tadi menelepon." — He called a while ago.'],
          ['kemarin', '"Kemarin kami rapat." — We had a meeting yesterday.'],
          ['baru saja', '"Dia baru saja tiba." — He just arrived.'],
          ['dulu / dahulu', '"Dulu saya tinggal di sini." — I used to live here.']
        ]
      }},
      { type: 'heading', content: 'C. Penanda Waktu Sedang Berlangsung' },
      { type: 'table', content: 'Keterangan Waktu Sekarang', tableData: {
        header: ['Kata', 'Contoh Penggunaan'],
        rows: [
          ['sedang', '"Saya sedang belajar." — I am studying.'],
          ['tengah', '"Dia tengah berbicara." — He is talking (formal).'],
          ['lagi', '"Dia lagi tidur." — He is sleeping (informal).'],
          ['masih', '"Dia masih di kantor." — He is still at the office.'],
          ['sekarang', '"Sekarang saya di Bandung." — I am in Bandung now.']
        ]
      }},
      { type: 'heading', content: 'D. Penanda Waktu Akan Datang' },
      { type: 'list', content: 'Keterangan waktu akan datang:', items: [
        '"akan" — "Saya akan pergi besok." (I will go tomorrow.)',
        '"mau" — "Saya mau ke pasar." (I am going to the market.)',
        '"hendak" — "Dia hendak berangkat." (He is about to leave.) [formal]',
        '"segera" — "Dia segera datang." (He will come soon.)',
        '"besok" — "Besok ada ujian." (There is an exam tomorrow.)',
        '"nanti" — "Nanti kita diskusi." (We\'ll discuss later.)',
        '"lusa" — "Lusa kami berangkat." (We leave the day after tomorrow.)'
      ]},
      { type: 'tip', content: 'Perbedaan "sudah" vs "telah":\n• "Sudah" — lebih umum, informal dan formal: "Saya sudah makan."\n• "Telah" — lebih formal, sering dalam tulisan resmi: "Beliau telah menandatangani surat itu."\n• Dalam laporan/berita: selalu gunakan "telah"' }
    ]
  },
  {
    id: 'ga-mat-12',
    lessonId: 'ga-12',
    title: 'Kalimat Tanya dan Jawaban',
    content: [
      { type: 'heading', content: 'A. Kata Tanya dalam Bahasa Indonesia' },
      { type: 'table', content: 'Kata Tanya', tableData: {
        header: ['Kata Tanya', 'Bahasa Inggris', 'Contoh Penggunaan'],
        rows: [
          ['apa', 'what', '"Apa yang kamu makan?"'],
          ['siapa', 'who', '"Siapa nama kamu?"'],
          ['di mana', 'where (location)', '"Di mana kamu tinggal?"'],
          ['ke mana', 'where (to)', '"Ke mana kamu pergi?"'],
          ['dari mana', 'where (from)', '"Dari mana kamu berasal?"'],
          ['kapan', 'when', '"Kapan kamu datang?"'],
          ['mengapa / kenapa', 'why', '"Mengapa kamu terlambat?"'],
          ['bagaimana', 'how', '"Bagaimana kabarmu?"'],
          ['berapa', 'how many/much', '"Berapa harganya?"'],
          ['yang mana', 'which', '"Yang mana tasmu?"']
        ]
      }},
      { type: 'heading', content: 'B. Kalimat Tanya dengan Partikel -kah' },
      { type: 'text', content: 'Partikel -kah digunakan dalam kalimat tanya formal untuk menegaskan pertanyaan. Dalam percakapan sehari-hari, -kah jarang digunakan.' },
      { type: 'example', content: 'Penggunaan partikel -kah:\n• "Apakah kamu sudah makan?" (formal)\n  vs "Kamu sudah makan?" (informal)\n\n• "Benarkah berita itu?" (formal)\n  vs "Bener enggak berita itu?" (informal)\n\n• "Dapatkah Anda membantu saya?" (sangat formal)\n  vs "Bisa bantu saya?" (informal)' },
      { type: 'heading', content: 'C. Kalimat Tanya Tag' },
      { type: 'table', content: 'Tag Question dalam Bahasa Indonesia', tableData: {
        header: ['Tag', 'Penggunaan', 'Contoh'],
        rows: [
          ['bukan?', 'Meminta konfirmasi', '"Kamu guru, bukan?"'],
          ['kan?', 'Informal, meminta persetujuan', '"Enak kan makanannya?"'],
          ['ya?', 'Meminta konfirmasi ringan', '"Besok kita jadi pergi, ya?"'],
          ['tidak?', 'Meminta konfirmasi negatif', '"Dia tidak hadir, tidak?"'],
          ['iya?', 'Informal, meragukan', '"Kamu serius, iya?"']
        ]
      }},
      { type: 'heading', content: 'D. Kalimat Tanya Tidak Langsung' },
      { type: 'example', content: 'Pertanyaan langsung vs tidak langsung:\n\nLangsung: "Di mana kamu tinggal?"\nTidak langsung: "Saya ingin tahu di mana kamu tinggal."\n\nLangsung: "Berapa harganya?"\nTidak langsung: "Boleh saya tanya berapa harganya?"\n\nLangsung: "Kapan kamu datang?"\nTidak langsung: "Bisakah kamu memberitahu saya kapan kamu datang?"' },
      { type: 'tip', content: 'Perbedaan "mengapa" dan "kenapa":\n• "Mengapa" — formal, digunakan dalam tulisan dan situasi resmi\n• "Kenapa" — informal, digunakan dalam percakapan sehari-hari\nKedua kata memiliki makna yang sama: why' }
    ]
  },
  {
    id: 'ga-mat-13',
    lessonId: 'ga-13',
    title: 'Frasa Nominal dan Frasa Verbal',
    content: [
      { type: 'heading', content: 'A. Pengertian Frasa' },
      { type: 'text', content: 'Frasa adalah gabungan dua kata atau lebih yang tidak membentuk predikat lengkap dan tidak bermakna baru yang berbeda dari unsur-unsurnya. Frasa berbeda dari klausa karena tidak memiliki subjek-predikat lengkap.' },
      { type: 'heading', content: 'B. Frasa Nominal' },
      { type: 'text', content: 'Frasa nominal berpusat pada kata benda (nomina). Dalam Bahasa Indonesia, penjelas (modifier) diletakkan SETELAH kata kepala, berbeda dari Bahasa Inggris.' },
      { type: 'table', content: 'Urutan Frasa Nominal', tableData: {
        header: ['Kepala (Nomina)', 'Penjelas', 'Frasa Indonesia', 'Terjemahan'],
        rows: [
          ['buku', 'merah, baru', 'buku merah baru', 'new red book'],
          ['rumah', 'besar, putih, itu', 'rumah besar putih itu', 'that big white house'],
          ['mahasiswa', 'dari Bandung', 'mahasiswa dari Bandung', 'student from Bandung'],
          ['perempuan', 'cantik, berbaju biru', 'perempuan cantik berbaju biru', 'pretty woman in blue dress']
        ]
      }},
      { type: 'heading', content: 'C. Frasa Verbal' },
      { type: 'text', content: 'Frasa verbal berpusat pada kata kerja (verba). Frasa verbal bisa diperluas dengan aspek, modalitas, dan pelengkap.' },
      { type: 'example', content: 'Contoh frasa verbal:\n• "sedang menulis" (aspek + verba)\n• "tidak mau makan" (negasi + modal + verba)\n• "akan segera berangkat" (modal + aspek + verba)\n• "telah selesai membaca" (aspek + adjektif + verba)\n• "mampu menyelesaikan masalah" (modal + verba + objek)' },
      { type: 'heading', content: 'D. Frasa Preposisional' },
      { type: 'table', content: 'Preposisi Umum dan Penggunaannya', tableData: {
        header: ['Preposisi', 'Fungsi', 'Contoh'],
        rows: [
          ['di', 'Lokasi statis', '"di rumah, di Jakarta, di meja"'],
          ['ke', 'Arah/tujuan', '"ke kantor, ke luar negeri"'],
          ['dari', 'Asal/sumber', '"dari Bandung, dari teman"'],
          ['dengan', 'Cara/alat/bersama', '"dengan mobil, dengan teman"'],
          ['untuk', 'Tujuan/kegunaan', '"untuk belajar, untuk kamu"'],
          ['oleh', 'Pelaku dalam pasif', '"oleh dokter, oleh angin"'],
          ['tentang', 'Topik', '"tentang pendidikan"'],
          ['terhadap', 'Objek sikap', '"terhadap masalah ini"']
        ]
      }},
      { type: 'tip', content: 'Perbedaan "di" (preposisi) vs "di-" (awalan):\n• "di" (preposisi, ditulis terpisah): "di rumah", "di kantor"\n• "di-" (awalan pasif, ditulis serangkai): "dibeli", "ditulis", "dimakan"' }
    ]
  },
  {
    id: 'ga-mat-14',
    lessonId: 'ga-14',
    title: 'Kalimat Elipsis dan Reduplikasi',
    content: [
      { type: 'heading', content: 'A. Kalimat Elipsis' },
      { type: 'text', content: 'Elipsis adalah penghilangan unsur kalimat yang sudah dipahami dari konteks. Elipsis membuat percakapan lebih efisien dan alami.' },
      { type: 'example', content: 'Contoh elipsis dalam percakapan:\n\nA: "Kamu sudah makan?"\nB: "Sudah." (elipsis dari: "Saya sudah makan.")\n\nA: "Siapa yang datang?"\nB: "Andi." (elipsis dari: "Yang datang adalah Andi.")\n\nA: "Mau ke mana?"\nB: "Ke kampus." (elipsis dari: "Saya mau ke kampus.")\n\nA: "Suka kopi atau teh?"\nB: "Teh saja." (elipsis dari: "Saya suka teh saja.")' },
      { type: 'heading', content: 'B. Reduplikasi: Pengulangan Kata' },
      { type: 'text', content: 'Reduplikasi adalah proses morfologis mengulang kata dasar, sebagian atau seluruhnya, untuk membentuk kata baru atau mengubah makna.' },
      { type: 'table', content: 'Jenis Reduplikasi dan Maknanya', tableData: {
        header: ['Jenis', 'Makna', 'Contoh'],
        rows: [
          ['Reduplikasi penuh', 'Jamak tak tentu', 'buku-buku, orang-orang, hari-hari'],
          ['Reduplikasi penuh', 'Menyerupai', 'kuda-kudaan, rumah-rumahan'],
          ['Reduplikasi penuh', 'Santai/tidak sungguh', 'tidur-tiduran, duduk-duduk'],
          ['Reduplikasi berimbuhan', 'Berulang-ulang', 'berlari-lari, menangis-nangis'],
          ['Reduplikasi perubahan bunyi', 'Bermacam-macam', 'sayur-mayur, gerak-gerik'],
          ['Reduplikasi sebagian (arkais)', 'Sudah menyatu', 'lelaki, tetamu, sesama']
        ]
      }},
      { type: 'heading', content: 'C. Fungsi Reduplikasi dalam Konteks' },
      { type: 'example', content: 'Contoh penggunaan reduplikasi:\n\nJamak: "Para siswa-siswa" SALAH (dobel jamak)\n       "Para siswa" atau "siswa-siswa" BENAR\n\nMenyerupai: "Dia main mobil-mobilan seharian."\n\nTidak sungguh-sungguh: "Dia tidur-tiduran di sofa."\n(artinya: tiduran tapi tidak benar-benar tidur)\n\nBerulang: "Anak itu menangis-nangis terus."\n(artinya: menangis berkali-kali/terus-menerus)\n\nIntensitas: "Cepat-cepat dia berlari." (sangat cepat)' },
      { type: 'warning', content: 'Kesalahan reduplikasi yang sering terjadi:\n❌ "Para pelajar-pelajar" → ✓ "Para pelajar" atau "pelajar-pelajar"\n❌ "Banyak orang-orang" → ✓ "Banyak orang" atau "orang-orang"\n❌ "Semua siswa-siswa" → ✓ "Semua siswa" atau "para siswa"\n\nCatatan: "Para" dan "reduplikasi" tidak bisa dipakai bersamaan untuk menyatakan jamak.' }
    ]
  },
  {
    id: 'ga-mat-15',
    lessonId: 'ga-15',
    title: 'Ragam Bahasa Indonesia',
    content: [
      { type: 'heading', content: 'A. Spektrum Ragam Bahasa Indonesia' },
      { type: 'text', content: 'Bahasa Indonesia memiliki berbagai ragam yang digunakan dalam konteks berbeda. Menguasai berbagai ragam bahasa adalah tanda kemahiran berbahasa yang tinggi.' },
      { type: 'table', content: 'Spektrum Ragam Bahasa', tableData: {
        header: ['Ragam', 'Konteks', 'Contoh'],
        rows: [
          ['Bahasa resmi/formal', 'Dokumen hukum, pidato kenegaraan', '"Dengan hormat, bersama ini saya sampaikan..."'],
          ['Bahasa baku', 'Tulisan akademik, media', '"Penelitian ini bertujuan untuk..."'],
          ['Bahasa formal sehari-hari', 'Rapat, presentasi', '"Baik, mari kita mulai rapat hari ini."'],
          ['Bahasa semi-formal', 'Percakapan profesional santai', '"Oke, jadi kita sepakat ya?"'],
          ['Bahasa informal', 'Percakapan sehari-hari', '"Gimana kabarnya? Udah lama nggak ketemu."'],
          ['Bahasa gaul/slang', 'Media sosial, teman dekat', '"Gue lagi nggak mood nongkrong."']
        ]
      }},
      { type: 'heading', content: 'B. Ciri Bahasa Formal vs Informal' },
      { type: 'table', content: 'Perbandingan Formal vs Informal', tableData: {
        header: ['Aspek', 'Formal', 'Informal'],
        rows: [
          ['Kata ganti orang 1', 'saya, kami', 'gue, gw, aku'],
          ['Kata ganti orang 2', 'Anda, Bapak/Ibu', 'kamu, lo, lu'],
          ['Negasi', 'tidak, bukan', 'nggak, gak, enggak'],
          ['Kata tanya', 'mengapa, bagaimana', 'kenapa, gimana'],
          ['Kata keterangan', 'sangat, sekali', 'banget, bgt'],
          ['Sudah', 'sudah, telah', 'udah, udh'],
          ['Ekspresi setuju', '"Saya setuju."', '"Setuju deh!" / "Oke banget!"']
        ]
      }},
      { type: 'heading', content: 'C. Pengaruh Bahasa Daerah' },
      { type: 'text', content: 'Bahasa daerah (terutama Jawa dan Betawi) sangat mempengaruhi Bahasa Indonesia sehari-hari, khususnya di kota-kota besar.' },
      { type: 'list', content: 'Kata serapan dari bahasa daerah yang umum digunakan:', items: [
        'Dari Jawa: njir, jan, mantap, monggo (silakan), sampun (sudah)',
        'Dari Betawi: ente/elo (kamu), nyang (yang), kagak (tidak)',
        'Dari Sunda: atuh (partikel penegas), mah (partikel topik)',
        'Dari Minang: bundo (ibu), padusi (perempuan)'
      ]},
      { type: 'heading', content: 'D. Register: Pilihan Bahasa Sesuai Situasi' },
      { type: 'example', content: 'Contoh satu situasi dalam berbagai register:\n\nSituasi: Meminta seseorang untuk diam\n\n1. Sangat formal: "Mohon kiranya ketenangan ruangan ini dapat terjaga."\n2. Formal: "Harap tenang, acara akan segera dimulai."\n3. Semi-formal: "Tolong tenang dulu ya, kita mau mulai."\n4. Informal: "Eh, diem dulu dong!"\n5. Gaul: "Woy, berisik banget sih!"' },
      { type: 'tip', content: 'Code-switching yang sehat:\n• Orang Indonesia sering berganti-ganti antara bahasa formal dan informal, bahkan dalam satu percakapan\n• Ini disebut code-switching dan merupakan kemampuan linguistik yang canggih\n• Kunci: Kenali situasi dan gunakan ragam yang tepat\n• Kesalahan paling umum orang asing: terlalu formal dalam percakapan santai, atau terlalu informal dalam situasi resmi' }
    ]
  }
]
grammarAdvancedMaterials.push(...grammarAdvancedMaterialsExtra)

export const grammarAdvancedVocabularies = {
  'ga-1': [
    { id: 'gav1', word: 'Prefiks', translation: 'Prefix', pronunciation: 'pre-fiks', example: 'Prefiks me- membentuk kata kerja aktif.', exampleTranslation: 'The prefix me- forms active verbs.' },
    { id: 'gav2', word: 'Awalan', translation: 'Prefix', pronunciation: 'a-wal-an', example: 'Awalan di- untuk kata kerja pasif.', exampleTranslation: 'The prefix di- for passive verbs.' },
    { id: 'gav3', word: 'Peluluhan', translation: 'Assimilation', pronunciation: 'pe-lu-luh-an', example: 'Peluluhan huruf p terjadi pada awalan me-.', exampleTranslation: 'The letter p undergoes assimilation with prefix me-.' }
  ],
  'ga-2': [
    { id: 'gav4', word: 'Sufiks', translation: 'Suffix', pronunciation: 'su-fiks', example: 'Sufiks -kan membentuk kata kerja transitif.', exampleTranslation: 'The suffix -kan forms transitive verbs.' },
    { id: 'gav5', word: 'Akhiran', translation: 'Suffix', pronunciation: 'akh-ir-an', example: 'Akhiran -an membentuk kata benda.', exampleTranslation: 'The suffix -an forms nouns.' }
  ],
  'ga-3': [
    { id: 'gav6', word: 'Konfiks', translation: 'Circumfix', pronunciation: 'kon-fiks', example: 'Konfiks ke-...-an tidak bisa dipisah.', exampleTranslation: 'The circumfix ke-...-an cannot be separated.' },
    { id: 'gav7', word: 'Imbuhan', translation: 'Affix', pronunciation: 'im-buh-an', example: 'Imbuhan mengubah makna kata dasar.', exampleTranslation: 'Affixes change the meaning of base words.' }
  ],
  'ga-4': [
    { id: 'gav8', word: 'Kalimat aktif', translation: 'Active sentence', pronunciation: 'ka-li-mat ak-tif', example: 'Kalimat aktif subjeknya melakukan tindakan.', exampleTranslation: 'In active sentences, the subject performs the action.' },
    { id: 'gav9', word: 'Kalimat pasif', translation: 'Passive sentence', pronunciation: 'ka-li-mat pa-sif', example: 'Kalimat pasif subjeknya dikenai tindakan.', exampleTranslation: 'In passive sentences, the subject receives the action.' }
  ],
  'ga-5': [
    { id: 'gav10', word: 'Kalimat majemuk', translation: 'Compound/Complex sentence', pronunciation: 'ka-li-mat ma-je-muk', example: 'Kalimat majemuk memiliki lebih dari satu klausa.', exampleTranslation: 'Compound sentences have more than one clause.' },
    { id: 'gav11', word: 'Konjungsi', translation: 'Conjunction', pronunciation: 'kon-jung-si', example: 'Konjungsi menghubungkan klausa.', exampleTranslation: 'Conjunctions connect clauses.' }
  ],
  'ga-6': [
    { id: 'gav12', word: 'Majas', translation: 'Figure of speech', pronunciation: 'ma-jas', example: 'Majas mempercantik bahasa.', exampleTranslation: 'Figures of speech beautify language.' },
    { id: 'gav13', word: 'Simile', translation: 'Simile', pronunciation: 'si-mi-le', example: 'Simile menggunakan kata seperti atau bagai.', exampleTranslation: 'Similes use words like "like" or "as".' },
    { id: 'gav14', word: 'Metafora', translation: 'Metaphor', pronunciation: 'me-ta-fo-ra', example: 'Metafora adalah perbandingan langsung.', exampleTranslation: 'Metaphor is a direct comparison.' }
  ]
}

export default grammarAdvancedMaterials
