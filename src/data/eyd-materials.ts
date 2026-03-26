// Materi Pembelajaran untuk Kursus EYD & PUEBI
// Konten lengkap tentang Ejaan Bahasa Indonesia yang Disempurnakan

import type { LearningMaterial } from './learning-content'

export const eydMaterials: LearningMaterial[] = [
  // Lesson 1: Huruf Kapital dan Huruf Miring
  {
    id: 'eyd-mat-1',
    lessonId: 'eyd-1',
    title: 'Huruf Kapital dan Huruf Miring',
    content: [
      {
        type: 'heading',
        content: 'A. Pengantar PUEBI'
      },
      {
        type: 'text',
        content: 'PUEBI (Pedoman Umum Ejaan Bahasa Indonesia) adalah pedoman resmi ejaan Bahasa Indonesia yang ditetapkan melalui Permendikbud Nomor 50 Tahun 2015. PUEBI menggantikan EYD (Ejaan Yang Disempurnakan) yang berlaku sejak 1972.'
      },
      {
        type: 'heading',
        content: 'B. Penggunaan Huruf Kapital'
      },
      {
        type: 'table',
        content: 'Aturan Huruf Kapital',
        tableData: {
          header: ['Aturan', 'Contoh Benar', 'Contoh Salah'],
          rows: [
            ['Awal kalimat', 'Hari ini cerah.', 'hari ini cerah.'],
            ['Nama orang', 'Budi Santoso', 'budi santoso'],
            ['Nama geografi', 'Pulau Jawa, Sungai Musi', 'pulau jawa, sungai musi'],
            ['Nama negara/bangsa', 'Indonesia, orang Indonesia', 'indonesia'],
            ['Nama lembaga', 'Kementerian Pendidikan', 'kementerian pendidikan'],
            ['Judul buku/karya', 'Laskar Pelangi', 'laskar pelangi'],
            ['Kata sapaan', 'Bapak, Ibu, Saudara', 'bapak, ibu (jika sapaan)'],
            ['Nama agama/kitab', 'Islam, Alquran', 'islam, alquran'],
            ['Nama hari/bulan', 'Senin, Januari', 'senin, januari'],
            ['Singkatan nama', 'DPR, BUMN', 'Dpr, Bumn']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Pengecualian Huruf Kapital'
      },
      {
        type: 'list',
        content: 'Huruf kapital TIDAK digunakan untuk:',
        items: [
          'Nama hari/bulan dalam penanggalan tradisional: bulan maulid, hari jadi',
          'Nama jabatan yang tidak diikuti nama orang: presiden, gubernur, direktur',
          'Nama geografi yang sudah menjadi nama jenis: garam inggris, pisang ambon',
          'Kata sapaan yang bukan untuk penghormatan: dia seorang bapak dari tiga anak',
          'Kata penunjuk hubungan kekerabatan: kakak saya, adik perempuan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Penerapan:\n\nBENAR:\n- "Presiden Joko Widodo mengunjungi Kalimantan."\n- "Pak Budi adalah presiden direktur perusahaan itu."\n- "Saya membeli garam inggris di apotek."\n- "Pulau Bali terkenal dengan keindahannya."\n\nSALAH:\n- "presiden Joko widodo mengunjungi kalimantan."\n- "Pak budi adalah Presiden Direktur perusahaan itu."\n- "Saya membeli Garam Inggris di Apotek."'
      },
      {
        type: 'heading',
        content: 'D. Penggunaan Huruf Miring'
      },
      {
        type: 'table',
        content: 'Aturan Huruf Miring',
        tableData: {
          header: ['Fungsi', 'Contoh'],
          rows: [
            ['Judul buku/majalah/koran', 'Novel Laskar Pelangi sangat inspiratif.'],
            ['Kata/ungkapan asing', 'Prinsip first come first served berlaku.'],
            ['Istilah ilmiah (nama Latin)', 'Oryza sativa adalah nama ilmiah padi.'],
            ['Kata yang ingin ditegaskan', 'Bukan kamu yang salah, tapi dia.'],
            ['Nama kapal/pesawat/kereta', 'Kapal Lawit berlayar ke Surabaya.']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Huruf Tebal'
      },
      {
        type: 'list',
        content: 'Penggunaan huruf tebal:',
        items: [
          'Judul bab atau bagian dalam tulisan',
          'Kata yang dijelaskan dalam kamus atau glosarium',
          'Penekanan pada kata/frasa penting dalam teks',
          'Nama form atau kolom dalam dokumen'
        ]
      },
      {
        type: 'tip',
        content: 'Tips Praktis:\n1. Jika tidak bisa mencetak miring (tulisan tangan/papan tulis), garis bawahi kata tersebut\n2. Dalam pengetikan, istilah asing yang sudah diserap tidak perlu dicetak miring: aktivitas, organisasi\n3. Gunakan huruf kapital untuk akronim yang diucapkan huruf per huruf: TVRI, LIPI'
      },
      {
        type: 'warning',
        content: 'Kesalahan Umum:\n- Mengkapitalkan semua kata dalam judul (salah: Cara Membuat Kue Yang Enak)\n- Benar: Cara Membuat Kue yang Enak (kata tugas tidak dikapitalkan)'
      }
    ]
  },

  // Lesson 2: Tanda Baca - Titik, Koma, dan Titik Koma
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
        type: 'table',
        content: 'Penggunaan Tanda Titik',
        tableData: {
          header: ['Fungsi', 'Contoh'],
          rows: [
            ['Akhir kalimat pernyataan', 'Saya pergi ke sekolah.'],
            ['Di belakang angka/huruf rincian', '1. Pendahuluan / A. Latar Belakang'],
            ['Singkatan gelar', 'Dr., M.Pd., S.H.'],
            ['Singkatan kata umum', 'dll., dsb., dkk., hlm.'],
            ['Pemisah jam dan menit', 'Pukul 10.30 WIB'],
            ['Di antara nama penulis', 'Sugiyono. 2019. Metode Penelitian.']
          ]
        }
      },
      {
        type: 'list',
        content: 'Tanda titik TIDAK digunakan:',
        items: [
          'Di belakang alamat pengirim/tanggal surat',
          'Di belakang judul/kepala karangan',
          'Setelah singkatan lambang kimia, satuan ukuran: H2O, kg, cm',
          'Akronim nama diri: BUMN, DPR, WHO',
          'Di akhir kalimat yang sudah ada tanda tanya/seru'
        ]
      },
      {
        type: 'heading',
        content: 'B. Tanda Koma (,)'
      },
      {
        type: 'table',
        content: 'Penggunaan Tanda Koma',
        tableData: {
          header: ['Fungsi', 'Contoh'],
          rows: [
            ['Pemisahan unsur dalam pemerincian', 'Beli buku, pensil, dan penggaris.'],
            ['Sebelum kata penghubung dalam kalimat majemuk setara', 'Dia menang, tetapi dia tidak sombong.'],
            ['Memisahkan anak kalimat di depan', 'Karena hujan, dia tidak datang.'],
            ['Di belakang kata seru/kata sapaan', 'Hai, apa kabar?'],
            ['Antara tempat dan tanggal', 'Jakarta, 20 Januari 2024'],
            ['Memisahkan nama dan gelar', 'Prof. Dr. Ahmad, M.Pd.'],
            ['Memisahkan angka ribuan', '1,500 / Rp1.500.000,00'],
            ['Mengapit keterangan tambahan', 'Pak Budi, guru saya, sangat baik.']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Penggunaan Koma:\n\n1. Pemerincian:\n"Saya suka makan nasi, sayur, dan lauk."\n(Perhatikan koma sebelum "dan" dalam pemerincian)\n\n2. Anak kalimat di depan:\n"Jika cuaca cerah, kita akan pergi piknik."\n(Anak kalimat di depan dipisahkan dengan koma)\n\n3. Anak kalimat di belakang:\n"Kita akan pergi piknik jika cuaca cerah."\n(TIDAK ada koma karena anak kalimat di belakang)\n\n4. Keterangan tambahan (aposisi):\n"Ahmad, mahasiswa semester 8, lulus dengan cumlaude."'
      },
      {
        type: 'heading',
        content: 'C. Tanda Titik Koma (;)'
      },
      {
        type: 'table',
        content: 'Penggunaan Titik Koma',
        tableData: {
          header: ['Fungsi', 'Contoh'],
          rows: [
            ['Memisahkan kalimat setara yang sudah ada koma', 'Budi, anak sulung, rajin; Ani, anak bungsu, cerdas.'],
            ['Memisahkan pemerincian kompleks', 'Peserta: Jakarta, 5 orang; Bandung, 3 orang; Surabaya, 4 orang.'],
            ['Pengganti kata penghubung', 'Dia tidak datang; dia sakit. (= karena)']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Tanda Titik Dua (:)'
      },
      {
        type: 'list',
        content: 'Penggunaan tanda titik dua:',
        items: [
          'Akhir pernyataan yang diikuti pemerincian: Peserta ujian membawa: pensil, penghapus, dan penggaris.',
          'Setelah kata "sebagai berikut" atau "berikut ini"',
          'Dalam teks drama untuk dialog: Budi: "Selamat pagi!"',
          'Di antara jilid dan halaman: Jurnal Linguistik 2:45–60',
          'Di antara bab dan ayat kitab suci: Surah Al-Baqarah: 255',
          'Pemisah jam, menit, detik: 10:30:45 (dalam penulisan digital)'
        ]
      },
      {
        type: 'warning',
        content: 'Kesalahan Umum:\n\n1. SALAH: "Peserta ujian membawa pensil, penghapus dan penggaris."\n   BENAR: "Peserta ujian membawa pensil, penghapus, dan penggaris."\n   (Koma sebelum "dan" wajib dalam pemerincian)\n\n2. SALAH: "Karena hujan dia tidak datang."\n   BENAR: "Karena hujan, dia tidak datang."\n   (Anak kalimat di depan dipisahkan koma)'
      },
      {
        type: 'tip',
        content: 'Tips Mengingat:\n- Titik = STOP penuh (akhir kalimat)\n- Koma = PAUSE sebentar (jeda)\n- Titik koma = setengah STOP (lebih kuat dari koma, lebih lemah dari titik)'
      }
    ]
  },

  // Lesson 3: Penulisan Kata Depan
  {
    id: 'eyd-mat-3',
    lessonId: 'eyd-3',
    title: 'Penulisan Kata Depan',
    content: [
      {
        type: 'heading',
        content: 'A. Membedakan "di" Kata Depan dan "di-" Awalan'
      },
      {
        type: 'text',
        content: 'Kesalahan paling umum dalam ejaan Bahasa Indonesia adalah pencampuran antara "di" sebagai kata depan (preposisi) dan "di-" sebagai awalan (prefiks). Keduanya memiliki fungsi yang berbeda.'
      },
      {
        type: 'table',
        content: 'Perbandingan di Kata Depan vs di- Awalan',
        tableData: {
          header: ['Aspek', 'di Kata Depan', 'di- Awalan'],
          rows: [
            ['Penulisan', 'Terpisah', 'Serangkai'],
            ['Fungsi', 'Menunjukkan tempat/arah', 'Membentuk kata kerja pasif'],
            ['Diikuti oleh', 'Kata benda (tempat)', 'Kata kerja'],
            ['Bisa diganti', '"dari" atau "ke"', '"me-" (bentuk aktif)'],
            ['Contoh', 'di rumah, di atas, di Jakarta', 'dibaca, ditulis, dimakan']
          ]
        }
      },
      {
        type: 'heading',
        content: 'B. Aturan "di" sebagai Kata Depan'
      },
      {
        type: 'list',
        content: 'Ciri-ciri di kata depan:',
        items: [
          'Diikuti kata yang menyatakan tempat: di rumah, di kantor, di sekolah',
          'Diikuti kata penunjuk arah: di atas, di bawah, di samping, di dalam',
          'Dapat diganti dengan "dari" atau "ke": di rumah = dari rumah, ke rumah',
          'Menunjukkan posisi/lokasi suatu benda atau kegiatan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh di Kata Depan (DITULIS TERPISAH):\n\n1. Tempat spesifik:\n   - Saya tinggal di Jakarta.\n   - Buku itu ada di meja.\n   - Dia bekerja di rumah sakit.\n\n2. Kata penunjuk arah:\n   - Kucing itu di atas atap.\n   - Tas ada di dalam lemari.\n   - Toko di sebelah kanan.\n   - Duduk di antara mereka.\n\n3. Tes dengan mengganti "dari":\n   - di rumah → dari rumah ✓ (benar terpisah)\n   - dibaca → dari baca ✗ (salah, harusnya serangkai)'
      },
      {
        type: 'heading',
        content: 'C. Aturan "di-" sebagai Awalan (Prefiks)'
      },
      {
        type: 'list',
        content: 'Ciri-ciri di- awalan:',
        items: [
          'Diikuti kata kerja: dibaca, ditulis, dimakan, diambil',
          'Membentuk kalimat pasif: Buku itu dibaca oleh Ani',
          'Dapat diubah menjadi bentuk aktif me-: dibaca → membaca',
          'Tidak bisa diganti dengan "dari" atau "ke"'
        ]
      },
      {
        type: 'example',
        content: 'Contoh di- Awalan (DITULIS SERANGKAI):\n\n1. Kata kerja pasif:\n   - Surat itu dibaca oleh ibu.\n   - Makanan sudah dimakan.\n   - Tugas sudah dikumpulkan.\n\n2. Tes dengan mengubah ke me-:\n   - dibaca → membaca ✓ (benar serangkai)\n   - ditulis → menulis ✓ (benar serangkai)\n   - di rumah → me-rumah ✗ (salah, harusnya terpisah)\n\n3. Kalimat aktif vs pasif:\n   - Aktif: Ani membaca buku.\n   - Pasif: Buku dibaca (oleh) Ani.'
      },
      {
        type: 'heading',
        content: 'D. Kata Depan Lainnya: ke dan dari'
      },
      {
        type: 'table',
        content: 'Aturan Penulisan ke dan dari',
        tableData: {
          header: ['Kata Depan', 'Penulisan', 'Contoh'],
          rows: [
            ['ke (menunjukkan arah)', 'Terpisah', 'pergi ke sekolah, ke atas, ke dalam'],
            ['ke- (awalan)', 'Serangkai', 'ketiga, kehendak, ketua'],
            ['dari', 'Terpisah', 'dari rumah, dari atas, dari Jakarta']
          ]
        }
      },
      {
        type: 'example',
        content: 'Perbandingan:\n\n1. ke Kata Depan vs ke- Awalan:\n   - "Dia pergi ke luar negeri." (ke = kata depan, terpisah)\n   - "Dia adalah orang keluar." ✗ SALAH\n   - "Dia ketua kelas." (ke- = awalan, serangkai)\n\n2. Penulisan yang benar:\n   - ke mana (kata depan) vs kemana ✗ SALAH\n   - di mana (kata depan) vs dimana ✗ SALAH\n   - ke sini (kata depan) vs kesini ✗ SALAH\n   - ke sana (kata depan) vs kesana ✗ SALAH'
      },
      {
        type: 'heading',
        content: 'E. Tabel Rangkuman'
      },
      {
        type: 'table',
        content: 'Penulisan Benar vs Salah',
        tableData: {
          header: ['Salah', 'Benar', 'Alasan'],
          rows: [
            ['dirumah', 'di rumah', 'Menunjukkan tempat'],
            ['di makan', 'dimakan', 'Kata kerja pasif'],
            ['diatas meja', 'di atas meja', 'Menunjukkan posisi'],
            ['di ambil', 'diambil', 'Kata kerja pasif'],
            ['kemana', 'ke mana', 'Kata depan + tanya'],
            ['dimana', 'di mana', 'Kata depan + tanya'],
            ['di antara', 'di antara', 'Benar (menunjukkan posisi)'],
            ['diantara', 'di antara', 'Harusnya terpisah']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Cara Mudah Mengingat:\n\n1. TES "DARI":\n   Jika bisa diganti "dari" → tulis TERPISAH\n   "di rumah" → "dari rumah" ✓ → tulis terpisah\n   "dibaca" → "dari baca" ✗ → tulis serangkai\n\n2. TES KATA KERJA:\n   Jika diikuti kata kerja → tulis SERANGKAI\n   "di" + makan = dimakan (makan = kata kerja)\n   "di" + rumah = di rumah (rumah = kata benda)'
      },
      {
        type: 'warning',
        content: 'Kesalahan yang SANGAT UMUM:\n\n❌ "Saya lagi dimana?" → ✓ "Saya lagi di mana?"\n❌ "Mau kemana?" → ✓ "Mau ke mana?"\n❌ "Makanan dimeja" → ✓ "Makanan di meja"\n❌ "Buku di baca" → ✓ "Buku dibaca"'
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
        content: 'Kata serapan adalah kata yang berasal dari bahasa asing yang telah disesuaikan ejaannya dengan kaidah Bahasa Indonesia. Penyesuaian ini meliputi perubahan huruf, bunyi, dan penulisan sesuai PUEBI.'
      },
      {
        type: 'heading',
        content: 'B. Pola Penyesuaian Ejaan'
      },
      {
        type: 'table',
        content: 'Pola Perubahan Huruf',
        tableData: {
          header: ['Asing', 'Indonesia', 'Contoh'],
          rows: [
            ['c (bunyi k)', 'k', 'cable → kabel, academic → akademik'],
            ['c (bunyi s)', 's', 'central → sentral, accent → aksen'],
            ['ch (bunyi c)', 'c', 'check → cek, chapter → bab'],
            ['ch (bunyi k)', 'k', 'character → karakter, chemistry → kimia'],
            ['ph', 'f', 'photo → foto, philosophy → filosofi'],
            ['qu', 'ku', 'quality → kualitas, quantity → kuantitas'],
            ['x', 'ks', 'taxi → taksi, maximum → maksimum'],
            ['y (vokal)', 'i', 'system → sistem, dynamic → dinamis'],
            ['oo', 'u', 'cartoon → kartun, proof → pruf'],
            ['ou', 'u', 'account → akun, journal → jurnal'],
            ['ae/ai', 'e', 'aesthetic → estetik'],
            ['tion', 'si', 'nation → nasional, action → aksi']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Kata Serapan yang Sering Salah'
      },
      {
        type: 'table',
        content: 'Kata Serapan Benar vs Salah',
        tableData: {
          header: ['Salah', 'Benar', 'Asal Kata'],
          rows: [
            ['analisa', 'analisis', 'analysis'],
            ['aktifitas', 'aktivitas', 'activity'],
            ['kreatifitas', 'kreativitas', 'creativity'],
            ['praktek', 'praktik', 'practice'],
            ['tehnik', 'teknik', 'technique'],
            ['resiko', 'risiko', 'risk'],
            ['sistim', 'sistem', 'system'],
            ['metoda', 'metode', 'method'],
            ['hirarki', 'hierarki', 'hierarchy'],
            ['jadual', 'jadwal', 'schedule'],
            ['atlit', 'atlet', 'athlete'],
            ['nasehat', 'nasihat', 'Arabic: nasihat'],
            ['ijin', 'izin', 'Arabic: idzin'],
            ['jaman', 'zaman', 'Arabic: zaman'],
            ['shalat', 'salat', 'Arabic: shalat'],
            ['fikir', 'pikir', 'Arabic: fikr'],
            ['hakekat', 'hakikat', 'Arabic: haqiqat'],
            ['azas', 'asas', 'Arabic: asas'],
            ['test', 'tes', 'test'],
            ['bis', 'bus', 'bus']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Akhiran Kata Serapan'
      },
      {
        type: 'table',
        content: 'Penyesuaian Akhiran',
        tableData: {
          header: ['Asing', 'Indonesia', 'Contoh'],
          rows: [
            ['-tion', '-si', 'education → edukasi, nation → nasi'],
            ['-sion', '-si', 'television → televisi, version → versi'],
            ['-ty', '-tas', 'quality → kualitas, university → universitas'],
            ['-ment', '-men', 'management → manajemen, document → dokumen'],
            ['-logy', '-logi', 'technology → teknologi, biology → biologi'],
            ['-ism', '-isme', 'capitalism → kapitalisme, realism → realisme'],
            ['-ist', '-is', 'artist → artis, specialist → spesialis'],
            ['-ive', '-if', 'effective → efektif, active → aktif'],
            ['-ic', '-ik/-is', 'classic → klasik, magic → magis'],
            ['-ical', '-is', 'practical → praktis, logical → logis'],
            ['-al', '-al', 'formal → formal, normal → normal'],
            ['-er/-or', '-er/-or/-ur', 'computer → komputer, doctor → dokter']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Kata Serapan yang Tetap'
      },
      {
        type: 'list',
        content: 'Beberapa kata serapan tidak mengalami perubahan:',
        items: [
          'Istilah ilmiah Latin: in vitro, et al., ad hoc, de facto',
          'Istilah musik: piano, tempo, solo, opera',
          'Istilah olahraga tertentu: golf, badminton (tetapi voli dari volley)',
          'Nama makanan/minuman khas: pizza, spaghetti, cappuccino',
          'Nama merek: Google, Microsoft, Apple (tidak diserap)'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Kalimat:\n\nSALAH:\n- "Analisa data menunjukkan aktifitas meningkat."\n- "Tehnik yang digunakan tidak praktek."\n- "Resiko yang ada harus diantisipasi."\n\nBENAR:\n- "Analisis data menunjukkan aktivitas meningkat."\n- "Teknik yang digunakan tidak praktis."\n- "Risiko yang ada harus diantisipasi."'
      },
      {
        type: 'tip',
        content: 'Tips Mengingat:\n1. Gunakan KBBI online (kbbi.kemdikbud.go.id) untuk mengecek ejaan baku\n2. Perhatikan pola: -ity → -itas, -tion → -si\n3. Huruf "c" dalam bahasa Indonesia biasanya menjadi "k" atau "s"\n4. Bahasa Indonesia tidak mengenal huruf "x", diganti "ks"'
      },
      {
        type: 'warning',
        content: 'Hati-hati dengan Kata Serapan Informal:\n\n❌ apotek → apotik (baku: apotek)\n❌ atlet → atlit (baku: atlet)\n❌ februari → pebruari (baku: februari)\n❌ khawatir → kuatir (baku: khawatir)\n❌ insaf → insyaf (baku: insaf)'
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
        content: 'A. Perbedaan Singkatan dan Akronim'
      },
      {
        type: 'table',
        content: 'Perbandingan',
        tableData: {
          header: ['Aspek', 'Singkatan', 'Akronim'],
          rows: [
            ['Definisi', 'Bentuk pendek dari kata/frasa', 'Singkatan yang dilafalkan sebagai kata'],
            ['Cara baca', 'Dieja per huruf', 'Dibaca seperti kata biasa'],
            ['Contoh', 'DPR (de-pe-er), WHO (we-ha-o)', 'BUMN (bum-n), NATO (na-to)']
          ]
        }
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Singkatan'
      },
      {
        type: 'table',
        content: 'Kategori Singkatan',
        tableData: {
          header: ['Jenis', 'Aturan', 'Contoh'],
          rows: [
            ['Nama orang', 'Kapital + titik', 'M. Yamin, W.R. Supratman'],
            ['Gelar akademik', 'Kapital + titik', 'Dr., S.H., M.Pd., Prof.'],
            ['Nama lembaga/organisasi', 'Kapital tanpa titik', 'DPR, WHO, PBB, ASEAN'],
            ['Kata umum (3+ huruf)', 'Huruf kecil + titik', 'dll., dsb., dkk., hlm., yth.'],
            ['Kata umum (1-2 huruf)', 'Huruf kecil + titik', 'a.n., u.p., s.d., d.a.'],
            ['Lambang/satuan', 'Tanpa titik', 'kg, cm, km, l (liter)']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Singkatan Nama Lembaga'
      },
      {
        type: 'list',
        content: 'Aturan penulisan:',
        items: [
          'Ditulis dengan huruf kapital semua',
          'Tidak menggunakan tanda titik',
          'Tidak menggunakan spasi',
          'Contoh: DPR, MPR, MA, MK, BPK, BPJS, BUMN, TVRI, RRI'
        ]
      },
      {
        type: 'heading',
        content: 'D. Singkatan Gelar dan Sapaan'
      },
      {
        type: 'table',
        content: 'Singkatan Gelar',
        tableData: {
          header: ['Gelar', 'Singkatan', 'Penulisan'],
          rows: [
            ['Doktor', 'Dr.', 'Dr. Ahmad Fauzi'],
            ['Profesor', 'Prof.', 'Prof. Dr. Siti Aminah'],
            ['Sarjana Hukum', 'S.H.', 'Ahmad, S.H.'],
            ['Magister Pendidikan', 'M.Pd.', 'Budi, M.Pd.'],
            ['Haji/Hajah', 'H./Hj.', 'H. Abdullah'],
            ['Tuan/Nyonya', 'Tn./Ny.', 'Tn. Direktur'],
            ['Yang Terhormat', 'Yth.', 'Yth. Bapak Direktur'],
            ['Atas Nama', 'a.n.', 'a.n. Kepala Sekolah'],
            ['Untuk Perhatian', 'u.p.', 'u.p. Bagian Keuangan']
          ]
        }
      },
      {
        type: 'heading',
        content: 'E. Akronim Nama Diri'
      },
      {
        type: 'table',
        content: 'Penulisan Akronim',
        tableData: {
          header: ['Akronim', 'Kepanjangan', 'Penulisan'],
          rows: [
            ['BUMN', 'Badan Usaha Milik Negara', 'Huruf kapital semua'],
            ['Pemilu', 'Pemilihan Umum', 'Kapital awal (sudah menjadi kata)'],
            ['Tilang', 'Bukti Pelanggaran', 'Huruf kecil (kata umum)'],
            ['Rapim', 'Rapat Pimpinan', 'Huruf kecil (kata umum)'],
            ['Bansos', 'Bantuan Sosial', 'Huruf kecil (kata umum)']
          ]
        }
      },
      {
        type: 'heading',
        content: 'F. Lambang dan Satuan'
      },
      {
        type: 'table',
        content: 'Lambang Satuan',
        tableData: {
          header: ['Satuan', 'Lambang', 'Catatan'],
          rows: [
            ['kilogram', 'kg', 'Huruf kecil, tanpa titik'],
            ['meter', 'm', 'Huruf kecil, tanpa titik'],
            ['sentimeter', 'cm', 'Huruf kecil, tanpa titik'],
            ['liter', 'l atau L', 'Boleh kecil atau kapital'],
            ['kilometer per jam', 'km/jam', 'Menggunakan garis miring'],
            ['rupiah', 'Rp', 'Tanpa titik, diikuti angka']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Penggunaan:\n\nSINGKATAN:\n- "Yth. Bapak Direktur PT Maju Bersama"\n- "Rapat diadakan di ruang A, lantai 3."\n- "Harga: Rp150.000,00 (termasuk PPN 11%)"\n\nAKRONIM:\n- "BUMN berkontribusi besar pada perekonomian."\n- "Peserta pemilu harus terdaftar di DPT."\n- "Polisi menilang pengendara yang melanggar."\n\nSATUAN:\n- "Jarak Jakarta-Bandung sekitar 150 km."\n- "Beli gula 2 kg dan minyak 1 l."'
      },
      {
        type: 'tip',
        content: 'Tips Penting:\n1. Saat pertama kali muncul, tulis kepanjangan diikuti singkatan dalam kurung\n   Contoh: "Badan Usaha Milik Negara (BUMN) berperan penting..."\n2. Selanjutnya cukup gunakan singkatan/akronim saja\n3. Untuk satuan, angka dan lambang TIDAK dipisah: 5kg ✗ → 5 kg ✓'
      },
      {
        type: 'warning',
        content: 'Kesalahan Umum:\n\n❌ D.P.R. → ✓ DPR (tanpa titik)\n❌ DLL → ✓ dll. (huruf kecil + titik)\n❌ Kg → ✓ kg (huruf kecil)\n❌ Rp. 100.000 → ✓ Rp100.000 (tanpa titik, tanpa spasi)\n❌ SH → ✓ S.H. (dengan titik untuk gelar)'
      }
    ]
  }
]

// Lessons 6-12 tambahan
const eydMaterialsExtra: LearningMaterial[] = [
  {
    id: 'eyd-mat-6',
    lessonId: 'eyd-6',
    title: 'Penulisan Kata Berimbuhan',
    content: [
      { type: 'heading', content: 'A. Jenis Imbuhan dalam Bahasa Indonesia' },
      { type: 'table', content: 'Jenis-jenis Imbuhan', tableData: {
        header: ['Jenis', 'Posisi', 'Contoh'],
        rows: [
          ['Awalan (prefiks)', 'Sebelum kata dasar', 'me-, di-, ke-, ter-, ber-, pe-, se-'],
          ['Akhiran (sufiks)', 'Setelah kata dasar', '-kan, -an, -i, -lah, -kah'],
          ['Sisipan (infiks)', 'Di dalam kata dasar', '-el-, -em-, -er-, -in-'],
          ['Konfiks', 'Awal dan akhir sekaligus', 'ke-an, pe-an, ber-an, me-kan']
        ]
      }},
      { type: 'heading', content: 'B. Penulisan Awalan me- dan Variasinya' },
      { type: 'text', content: 'Awalan me- mengalami perubahan bentuk tergantung huruf awal kata dasar. Penulisannya selalu SERANGKAI dengan kata dasar.' },
      { type: 'table', content: 'Variasi Awalan me-', tableData: {
        header: ['Awalan', 'Huruf Awal Kata Dasar', 'Contoh'],
        rows: [
          ['me-', 'l, m, n, r, w, y', 'melakukan, menulis, merawat'],
          ['mem-', 'b, p (luluh)', 'membaca, memukul (bukan mepukul)'],
          ['men-', 'd, c, j, z, t (luluh)', 'mendapat, mencari, menjual'],
          ['meng-', 'a, e, i, o, u, g, h, k (luluh)', 'mengambil, menghapus'],
          ['meny-', 's (luluh)', 'menyapu (dari sapu)'],
          ['me-', 'l, r, w', 'melukis, meraih, mewakili']
        ]
      }},
      { type: 'warning', content: 'Penting! Awalan me- SELALU ditulis serangkai:\n✓ menulis, membaca, mengambil\n✗ me nulis, mem baca, meng ambil\n\nKecualian: Kata serapan asing yang diimbuhkan tetap serangkai:\n✓ meng-upload → mengupload / meng-upload (keduanya diterima)' },
      { type: 'heading', content: 'C. Penulisan Akhiran -kan, -an, -i' },
      { type: 'table', content: 'Penggunaan Akhiran', tableData: {
        header: ['Akhiran', 'Fungsi', 'Contoh'],
        rows: [
          ['-kan', 'Membuat verba transitif (meminta tindakan)', 'tuliskan, bawakan, ambilkan'],
          ['-an', 'Membentuk nomina dari verba', 'tulisan, bacaan, makanan'],
          ['-i', 'Membuat verba + objek langsung atau menunjukkan arah', 'tulisi, masuki, tinggali']
        ]
      }},
      { type: 'heading', content: 'D. Konfiks ke-an dan pe-an' },
      { type: 'example', content: 'Konfiks ke-an:\n• ke + baik + an = kebaikan (virtue)\n• ke + besar + an = kebesaran (greatness)\n• ke + hadir + an = kehadiran (presence)\n\nKonfiks pe-an:\n• pe + tulis + an = penulisan (writing, process)\n• pe + didik + an = pendidikan (education)\n• pe + bangun + an = pembangunan (development)' },
      { type: 'heading', content: 'E. Kesalahan Umum Penulisan Imbuhan' },
      { type: 'table', content: 'Kesalahan vs Penulisan Benar', tableData: {
        header: ['Salah', 'Benar', 'Alasan'],
        rows: [
          ['mem-permasalahkan', 'mempermasalahkan', 'Serangkai, konfiks mem-per-kan'],
          ['di analisis', 'dianalisis', 'Awalan di- serangkai'],
          ['meng upload', 'mengupload', 'Serangkai'],
          ['ke ingin an', 'keinginan', 'Konfiks ke-an serangkai'],
          ['mem-PHK-kan', 'mem-PHK-kan', 'Pengecualian untuk singkatan dengan tanda hubung']
        ]
      }},
      { type: 'tip', content: 'Cara mudah mengingat: Semua imbuhan ditulis SERANGKAI dengan kata dasarnya, kecuali imbuhan yang dilekatkan pada singkatan (contoh: di-PHK, ber-KTP).' }
    ]
  },
  {
    id: 'eyd-mat-7',
    lessonId: 'eyd-7',
    title: 'Penulisan Kata Ulang',
    content: [
      { type: 'heading', content: 'A. Pengertian dan Cara Penulisan Kata Ulang' },
      { type: 'text', content: 'Kata ulang adalah kata yang dibentuk dengan mengulang kata dasar. Penulisan kata ulang menggunakan tanda hubung (-) di antara dua unsur ulangan.' },
      { type: 'table', content: 'Jenis Kata Ulang', tableData: {
        header: ['Jenis', 'Deskripsi', 'Contoh'],
        rows: [
          ['Murni / Seluruhnya', 'Pengulangan penuh kata dasar', 'buku-buku, anak-anak, berlari-lari'],
          ['Berubah Bunyi', 'Pengulangan dengan perubahan vokal/konsonan', 'sayur-mayur, lauk-pauk, ramah-tamah'],
          ['Berimbuhan', 'Pengulangan dengan imbuhan', 'berlari-lari, memukul-mukul, kemerah-merahan'],
          ['Sebagian', 'Hanya sebagian yang diulang', 'lelaki (dari laki), tetamu (dari tamu)']
        ]
      }},
      { type: 'heading', content: 'B. Kata Ulang Murni dan Maknanya' },
      { type: 'table', content: 'Makna Kata Ulang Murni', tableData: {
        header: ['Makna', 'Contoh'],
        rows: [
          ['Jamak/banyak', 'buku-buku, pohon-pohon, anak-anak'],
          ['Menyerupai', 'kuda-kudaan, mobil-mobilan, rumah-rumahan'],
          ['Santai/tidak sungguh', 'pagi-pagi, sore-sore, malam-malam'],
          ['Berulang/terus-menerus', 'berlari-lari, menangis-nangis, tertawa-tawa'],
          ['Intensitas', 'baik-baik, hati-hati, pelan-pelan']
        ]
      }},
      { type: 'heading', content: 'C. Kata Ulang Berubah Bunyi' },
      { type: 'list', content: 'Contoh kata ulang berubah bunyi:', items: [
        'sayur-mayur — berbagai jenis sayur',
        'lauk-pauk — berbagai jenis lauk',
        'ramah-tamah — sangat ramah',
        'compang-camping — compang-camping (acak-acakan)',
        'warna-warni — bermacam warna',
        'teka-teki — teka-teki (puzzle)',
        'mondar-mandir — bolak-balik tanpa tujuan'
      ]},
      { type: 'warning', content: 'Kesalahan umum penulisan kata ulang:\n❌ bukubuku → ✓ buku-buku (harus pakai tanda hubung)\n❌ anak2 → ✓ anak-anak (angka 2 tidak digunakan dalam penulisan formal)\n❌ berlari lari → ✓ berlari-lari (serangkai dengan tanda hubung)\n❌ sayurmayur → ✓ sayur-mayur (perlu tanda hubung)' },
      { type: 'heading', content: 'D. Kata Ulang dalam Konteks Kalimat' },
      { type: 'example', content: 'Contoh penggunaan kata ulang:\n\n• Anak-anak bermain di taman. (jamak)\n• Hati-hati di jalan! (intensitas/peringatan)\n• Dia punya banyak teman-teman yang baik. [SALAH — "teman-teman" sudah jamak, tidak perlu "banyak"]\n• Dia punya banyak teman. [BENAR]\n• Dia tertawa-tawa sendiri. (terus-menerus/tidak sungguh)\n• Warna-warni bunga di taman itu sangat indah. (bermacam)' },
      { type: 'tip', content: 'Dalam penulisan formal, hindari menulis kata ulang dengan angka "2" (misal: buku2). Penggunaan angka 2 hanya diterima dalam tulisan tidak resmi seperti pesan singkat atau catatan cepat.' }
    ]
  },
  {
    id: 'eyd-mat-8',
    lessonId: 'eyd-8',
    title: 'Penulisan Kata Majemuk',
    content: [
      { type: 'heading', content: 'A. Pengertian Kata Majemuk' },
      { type: 'text', content: 'Kata majemuk adalah gabungan dua kata atau lebih yang menghasilkan makna baru yang berbeda dari makna unsur-unsurnya jika berdiri sendiri.' },
      { type: 'example', content: 'Contoh perbedaan makna:\n• "meja" + "hijau" = meja hijau (pengadilan/sidang)\n  Bukan: meja yang berwarna hijau\n\n• "kambing" + "hitam" = kambing hitam (orang yang disalahkan)\n  Bukan: kambing yang berwarna hitam\n\n• "mata" + "kaki" = mata kaki (ankle)\n  Bukan: mata + kaki (dua benda terpisah)' },
      { type: 'heading', content: 'B. Kata Majemuk yang Ditulis Serangkai' },
      { type: 'list', content: 'Kata majemuk serangkai (sudah menyatu):', items: [
        'kacamata (kaca + mata) — eyeglasses',
        'saputangan (sapu + tangan) — handkerchief',
        'bumiputra (bumi + putra) — indigenous person',
        'olahraga (olah + raga) — sports/exercise',
        'halalbihalal — Lebaran gathering',
        'kilowatt, kilometer — satuan ukur',
        'manakala (mana + kala) — whenever'
      ]},
      { type: 'heading', content: 'C. Kata Majemuk yang Ditulis Terpisah' },
      { type: 'list', content: 'Kata majemuk terpisah (masih terasa dua kata):', items: [
        'rumah sakit — hospital',
        'kereta api — train',
        'meja tulis — writing desk',
        'panjang tangan — pickpocket (idiom)',
        'tangan kanan — right hand / trusted person',
        'kambing hitam — scapegoat',
        'meja hijau — court (hukum)',
        'kepala batu — stubborn person'
      ]},
      { type: 'heading', content: 'D. Kata Majemuk dengan Imbuhan' },
      { type: 'text', content: 'Jika kata majemuk mendapat imbuhan, imbuhan diberikan pada unsur pertama atau mencakup keseluruhan kata majemuk.' },
      { type: 'example', content: 'Kata majemuk + imbuhan:\n• me + rumah sakit = merumahsakitkan (to hospitalize)\n• ke + tangan kanan + an = ketangankananan (keketergantungan)\n• per + jual beli + kan = memperjualbelikan (to trade)\n• mem + per + surat kabar + kan = mempersuratkabarkkan (to publish in newspaper)' },
      { type: 'warning', content: 'Tes kata majemuk: Jika kata tidak dapat disisipkan kata lain di antara unsurnya tanpa mengubah makna, maka itu kata majemuk.\n• rumah sakit → bukan "rumah yang sakit" (bermakna berbeda)\n• buku tulis → bisa jadi "buku untuk menulis" — ini frasa, bukan kata majemuk' }
    ]
  },
  {
    id: 'eyd-mat-9',
    lessonId: 'eyd-9',
    title: 'Penulisan Angka dan Bilangan',
    content: [
      { type: 'heading', content: 'A. Penulisan Angka dengan Huruf vs Digit' },
      { type: 'table', content: 'Aturan Penulisan Angka', tableData: {
        header: ['Kondisi', 'Cara Penulisan', 'Contoh'],
        rows: [
          ['Awal kalimat', 'Wajib dengan huruf', '"Dua puluh siswa hadir."'],
          ['Bilangan 1-10 dalam teks', 'Dianjurkan dengan huruf', '"Ada tiga tahap."'],
          ['Bilangan > 10 dalam teks', 'Boleh digit', '"Terdapat 25 responden."'],
          ['Data statistik/teknis', 'Digit', '"Suhu mencapai 37,5°C."'],
          ['Nomor urut', 'Boleh digit', '"Siswa ke-17" atau "Siswa ketujuh belas"'],
          ['Uang', 'Digit', '"Rp5.000.000" (tanpa spasi setelah Rp)']
        ]
      }},
      { type: 'heading', content: 'B. Penulisan Tanggal dan Waktu' },
      { type: 'table', content: 'Format Tanggal dan Waktu', tableData: {
        header: ['Format', 'Contoh Benar', 'Contoh Salah'],
        rows: [
          ['Tanggal lengkap', '17 Agustus 1945', '17-08-1945 (dalam prosa)'],
          ['Tahun fiskal', 'Tahun 2024/2025', 'Tahun 2024-2025'],
          ['Pukul (formal)', 'pukul 07.30', 'jam 7:30'],
          ['Durasi', '2 jam 30 menit', '2,5 jam (dalam teks formal)'],
          ['Abad', 'abad ke-21', 'abad XXI (dalam teks biasa)']
        ]
      }},
      { type: 'heading', content: 'C. Penulisan Mata Uang' },
      { type: 'example', content: 'Penulisan rupiah yang benar (PUEBI):\n✓ Rp5.000 (tanpa spasi setelah Rp, titik pemisah ribuan)\n✓ Rp500.000,00 (dengan desimal untuk nilai tetap)\n✓ Rp1.250.000\n\n✗ Rp. 5.000 (bukan singkatan, tidak pakai titik)\n✗ Rp 5000 (tidak pakai spasi, perlu titik ribuan)\n✗ 5.000 Rp (simbol di belakang, bukan standar Indonesia)\n\nMata uang asing:\n✓ US$10 atau USD 10 atau $ 10\n✓ €50 atau EUR 50\n✓ ¥1.000 (yen)' },
      { type: 'heading', content: 'D. Angka Romawi' },
      { type: 'table', content: 'Penggunaan Angka Romawi', tableData: {
        header: ['Penggunaan', 'Contoh'],
        rows: [
          ['Bab dalam buku/skripsi', 'BAB I, BAB II, BAB III'],
          ['Nama raja/pemimpin', 'Sultan Hamengkubuwono X'],
          ['Abad', 'abad XIX, abad XX'],
          ['Konferensi/acara ke-n', 'Kongres ke-IV, Munas XVII'],
          ['Penomoran lampiran', 'Lampiran I, Lampiran II']
        ]
      }},
      { type: 'tip', content: 'Aturan titik dan koma dalam angka Indonesia:\n• Titik (.) = pemisah ribuan: 1.000.000\n• Koma (,) = tanda desimal: 3,14\nBerbeda dengan sistem Inggris yang menggunakan sebaliknya (1,000,000 dan 3.14)' }
    ]
  },
  {
    id: 'eyd-mat-10',
    lessonId: 'eyd-10',
    title: 'Penulisan Unsur Serapan',
    content: [
      { type: 'heading', content: 'A. Pengertian Unsur Serapan' },
      { type: 'text', content: 'Unsur serapan adalah kata yang diambil dari bahasa asing atau bahasa daerah dan diadaptasi ke dalam Bahasa Indonesia. Indonesia menyerap kata dari banyak bahasa: Inggris, Arab, Belanda, Portugis, Jawa, Sunda, dan lainnya.' },
      { type: 'heading', content: 'B. Penyesuaian Ejaan dari Bahasa Inggris' },
      { type: 'table', content: 'Perubahan Ejaan dari Inggris', tableData: {
        header: ['Pola Inggris', 'Pola Indonesia', 'Contoh'],
        rows: [
          ['-tion / -sion', '-si', 'nation→nasion? (tapi: education→edukasi, nation→ nation tidak diserap)'],
          ['-ity', '-itas', 'activity→aktivitas, quality→kualitas'],
          ['-ive', '-if', 'active→aktif, creative→kreatif'],
          ['-fy / -ify', '-fikasi', 'classify→klasifikasi, identify→identifikasi'],
          ['ph', 'f', 'phone→fon(etik), philosophy→filsafat'],
          ['th', 't', 'theory→teori, method→metode'],
          ['ch', 'k', 'technique→teknik, character→karakter'],
          ['oe', 'e', 'foetus→fetus (dalam medis)']
        ]
      }},
      { type: 'heading', content: 'C. Kata Serapan yang Sering Salah' },
      { type: 'table', content: 'Kata Serapan: Salah vs Benar', tableData: {
        header: ['Salah', 'Benar', 'Asal'],
        rows: [
          ['aktifitas', 'aktivitas', 'activity'],
          ['analisa', 'analisis', 'analysis'],
          ['tehnik', 'teknik', 'technique'],
          ['tehnologi', 'teknologi', 'technology'],
          ['apotik', 'apotek', 'apotheke (Belanda)'],
          ['nasehat', 'nasihat', 'Arab: naṣīḥah'],
          ['kwitansi', 'kuitansi', 'Belanda: kwitantie'],
          ['photo', 'foto', 'photo (Belanda/Inggris)'],
          ['bis', 'bus', 'bus'],
          ['sistim', 'sistem', 'system']
        ]
      }},
      { type: 'heading', content: 'D. Kata Serapan dari Bahasa Arab' },
      { type: 'list', content: 'Contoh kata serapan dari Arab yang sering dipakai:', items: [
        'ilmu (ʿilm) — knowledge/science',
        'masjid (masjid) — mosque',
        'waktu (waqt) — time',
        'kabar (khabar) — news',
        'hikmah (ḥikmah) — wisdom',
        'rezeki (rizq) — fortune/sustenance',
        'niat (niyyah) — intention',
        'masyarakat (mujtamaʿ) — society'
      ]},
      { type: 'tip', content: 'Cara mengecek ejaan baku: Gunakan KBBI Daring di kbbi.kemdikbud.go.id atau aplikasi KBBI resmi. Jika kata tidak ditemukan, itu bisa jadi bukan kata baku. Untuk kata ilmiah, gunakan Glosarium IPTEK dari Kemendikbud.' }
    ]
  },
  {
    id: 'eyd-mat-11',
    lessonId: 'eyd-11',
    title: 'Penulisan Singkatan dan Akronim',
    content: [
      { type: 'heading', content: 'A. Perbedaan Singkatan dan Akronim' },
      { type: 'table', content: 'Singkatan vs Akronim', tableData: {
        header: ['Jenis', 'Definisi', 'Contoh', 'Cara Baca'],
        rows: [
          ['Singkatan', 'Kependekan yang dibaca huruf per huruf', 'DPR, KPK, TNI', 'De-Pe-Er, Ka-Pe-Ka'],
          ['Akronim', 'Kependekan yang dibaca seperti kata biasa', 'BUMN, SIM, PDAM', 'Bu-em-en, Sim, Pi-dam'],
          ['Inisialisme', 'Huruf pertama nama (dibaca per huruf)', 'A.S. (Amerika Serikat)', 'A-Es']
        ]
      }},
      { type: 'heading', content: 'B. Aturan Penulisan Singkatan' },
      { type: 'list', content: 'Aturan penulisan singkatan:', items: [
        'Nama lembaga resmi: huruf kapital, tanpa titik — DPR, Kemendikbud, BRI',
        'Gelar akademik: huruf kapital, dengan titik — S.H., S.T., M.Pd., Ph.D.',
        'Sapaan singkat: huruf kapital, dengan titik — Sdr. (Saudara), Dr. (Dokter)',
        'Singkatan umum: huruf kecil, dengan titik — dll., dsb., dst., yth., tsb.',
        'Satuan ukuran: huruf kecil, tanpa titik — kg, cm, km, m²'
      ]},
      { type: 'heading', content: 'C. Daftar Singkatan Resmi yang Sering Digunakan' },
      { type: 'table', content: 'Singkatan Umum Bahasa Indonesia', tableData: {
        header: ['Singkatan', 'Kepanjangan', 'Arti'],
        rows: [
          ['dll.', 'dan lain-lain', 'etc., and so on'],
          ['dsb.', 'dan sebagainya', 'and so forth'],
          ['dst.', 'dan seterusnya', 'and so on (urutan)'],
          ['tsb.', 'tersebut', 'aforementioned'],
          ['yth.', 'yang terhormat', 'honorable (surat)'],
          ['a.n.', 'atas nama', 'on behalf of'],
          ['u.p.', 'untuk perhatian', 'for the attention of'],
          ['hal.', 'halaman', 'page'],
          ['No.', 'nomor', 'number']
        ]
      }},
      { type: 'heading', content: 'D. Akronim Populer di Indonesia' },
      { type: 'table', content: 'Akronim Terkenal', tableData: {
        header: ['Akronim', 'Kepanjangan', 'Bidang'],
        rows: [
          ['BUMN', 'Badan Usaha Milik Negara', 'Ekonomi'],
          ['SIM', 'Surat Izin Mengemudi', 'Administrasi'],
          ['STNK', 'Surat Tanda Nomor Kendaraan', 'Administrasi'],
          ['KTP', 'Kartu Tanda Penduduk', 'Administrasi'],
          ['NPWP', 'Nomor Pokok Wajib Pajak', 'Perpajakan'],
          ['BPJS', 'Badan Penyelenggara Jaminan Sosial', 'Kesehatan'],
          ['KPK', 'Komisi Pemberantasan Korupsi', 'Hukum'],
          ['PPDB', 'Penerimaan Peserta Didik Baru', 'Pendidikan']
        ]
      }},
      { type: 'warning', content: 'Kesalahan umum:\n❌ D.P.R. → ✓ DPR (tanpa titik untuk lembaga)\n❌ DLL → ✓ dll. (huruf kecil + titik)\n❌ Kg → ✓ kg (huruf kecil untuk satuan)\n❌ Rp. 100.000 → ✓ Rp100.000 (tanpa titik, tanpa spasi)\n❌ S.H → ✓ S.H. (perlu titik di akhir setiap huruf)' }
    ]
  },
  {
    id: 'eyd-mat-12',
    lessonId: 'eyd-12',
    title: 'Tanda Baca Lanjutan',
    content: [
      { type: 'heading', content: 'A. Tanda Hubung (-): Fungsi dan Penggunaan' },
      { type: 'list', content: 'Penggunaan tanda hubung (-):', items: [
        'Kata ulang: anak-anak, buku-buku, berlari-lari',
        'Menyambung unsur kata yang terpisah baris (pemenggalan): pe-nge-cor-an',
        'Merangkai angka dengan kata: ke-17, abad ke-21, tahun 1945-1950',
        'Merangkai singkatan dengan kata: ber-KTP, di-PHK, meng-update',
        'Merangkai kata dasar dengan imbuhan saat kata dasar dikapitalisasi: ke-Islaman, ke-Indonesia-an'
      ]},
      { type: 'heading', content: 'B. Tanda Pisah (—): Perbedaan dengan Tanda Hubung' },
      { type: 'text', content: 'Tanda pisah (em dash) lebih panjang dari tanda hubung dan digunakan untuk keperluan yang berbeda.' },
      { type: 'table', content: 'Tanda Hubung vs Tanda Pisah', tableData: {
        header: ['Aspek', 'Tanda Hubung (-)', 'Tanda Pisah (—)'],
        rows: [
          ['Panjang', 'Pendek', 'Lebih panjang'],
          ['Penggunaan utama', 'Menghubungkan kata/unsur', 'Mengapit keterangan tambahan'],
          ['Contoh', 'anak-anak, ke-21', 'Dia—seorang guru—sangat dihormati.'],
          ['Rentang', 'Tahun 1945-1949', 'Tidak digunakan untuk rentang']
        ]
      }},
      { type: 'example', content: 'Tanda pisah dalam kalimat:\n• Keputusan itu—meskipun kontroversial—tetap dilaksanakan.\n• Presiden pertama Indonesia—Ir. Soekarno—lahir pada 1901.\n• Tiga kota besar—Jakarta, Surabaya, dan Bandung—menjadi fokus penelitian.' },
      { type: 'heading', content: 'C. Tanda Elipsis (...): Penggunaan' },
      { type: 'list', content: 'Penggunaan tanda elipsis (tiga titik):', items: [
        'Menunjukkan bagian yang dihilangkan dari kutipan: "Indonesia adalah negara ... yang berdaulat."',
        'Menunjukkan kalimat yang tidak selesai: "Kalau saja saya tahu..."',
        'Menunjukkan jeda dalam dialog: "Saya... tidak tahu harus berkata apa."',
        'Di akhir kalimat tidak lengkap, tambahkan titik ke-4: "Begitu seterusnya...."'
      ]},
      { type: 'heading', content: 'D. Tanda Kurung () dan Kurung Siku []' },
      { type: 'table', content: 'Penggunaan Tanda Kurung', tableData: {
        header: ['Tanda', 'Penggunaan', 'Contoh'],
        rows: [
          ['()', 'Keterangan tambahan, singkatan', 'Badan Pengawas Obat dan Makanan (BPOM)'],
          ['()', 'Angka atau huruf rincian', '(1) pertama, (2) kedua, (a) hal ini'],
          ['[]', 'Keterangan dalam kutipan langsung', '"Dia [presiden] menyatakan hal itu."'],
          ['[]', 'Koreksi dalam teks sumber', '"Beliau [sic] berkata..." (menandai kesalahan asli)']
        ]
      }},
      { type: 'heading', content: 'E. Tanda Petik Tunggal dan Ganda' },
      { type: 'table', content: 'Penggunaan Tanda Petik', tableData: {
        header: ['Tanda Petik', 'Penggunaan', 'Contoh'],
        rows: [
          ['Tanda petik ganda ("")', 'Kutipan langsung, judul artikel/bab', '"Saya akan hadir," katanya.'],
          ['Tanda petik tunggal (\'\')', 'Terjemahan, makna kata', 'Kata \'maju\' bermakna \'progress\'.'],
          ['Tanda petik ganda', 'Kata/frasa yang diperlakukan khusus', 'Dia merasa "tidak nyaman" dengan situasi itu.']
        ]
      }},
      { type: 'heading', content: 'F. Garis Miring (/)' },
      { type: 'list', content: 'Penggunaan garis miring:', items: [
        'Pilihan: dan/atau, laki-laki/perempuan',
        'Tahun ajaran atau anggaran: 2024/2025',
        'Nomor surat: 123/SURAT/IV/2024',
        'Singkatan: w/ (with), km/jam (kilometer per jam)',
        'Pecahan: 1/2, 3/4'
      ]},
      { type: 'tip', content: 'Ringkasan tanda baca yang sering terlupakan:\n• Koma setelah konjungsi pembuka: "Oleh karena itu, ..."\n• Titik dua diikuti huruf kapital jika kalimat baru: "Peserta terdiri atas: 1. Siswa..."\n• Tanda seru hanya untuk seruan/perintah tegas, bukan kalimat biasa\n• Tanda tanya hanya di akhir kalimat tanya, bukan untuk keraguan di tengah kalimat' }
    ]
  }
]
eydMaterials.push(...eydMaterialsExtra)

// Vocabulary untuk EYD
export const eydVocabularies = {
  'eyd-1': [
    { id: 'eydv1', word: 'Huruf kapital', translation: 'Capital letter', pronunciation: 'hu-ruf ka-pi-tal', example: 'Huruf kapital digunakan di awal kalimat.', exampleTranslation: 'Capital letters are used at the beginning of sentences.' },
    { id: 'eydv2', word: 'Huruf miring', translation: 'Italic', pronunciation: 'hu-ruf mi-ring', example: 'Kata asing ditulis dengan huruf miring.', exampleTranslation: 'Foreign words are written in italics.' },
    { id: 'eydv3', word: 'Ejaan', translation: 'Spelling', pronunciation: 'e-ja-an', example: 'Perhatikan ejaan yang benar.', exampleTranslation: 'Pay attention to correct spelling.' }
  ],
  'eyd-2': [
    { id: 'eydv4', word: 'Tanda baca', translation: 'Punctuation mark', pronunciation: 'tan-da ba-ca', example: 'Tanda baca membantu memahami kalimat.', exampleTranslation: 'Punctuation marks help understand sentences.' },
    { id: 'eydv5', word: 'Koma', translation: 'Comma', pronunciation: 'ko-ma', example: 'Gunakan koma untuk memisahkan rincian.', exampleTranslation: 'Use commas to separate items.' },
    { id: 'eydv6', word: 'Titik', translation: 'Period/Full stop', pronunciation: 'ti-tik', example: 'Titik digunakan di akhir kalimat.', exampleTranslation: 'Periods are used at the end of sentences.' }
  ],
  'eyd-3': [
    { id: 'eydv7', word: 'Kata depan', translation: 'Preposition', pronunciation: 'ka-ta de-pan', example: 'Kata depan "di" ditulis terpisah.', exampleTranslation: 'The preposition "di" is written separately.' },
    { id: 'eydv8', word: 'Awalan', translation: 'Prefix', pronunciation: 'a-wal-an', example: 'Awalan "di-" ditulis serangkai.', exampleTranslation: 'The prefix "di-" is written as one word.' },
    { id: 'eydv9', word: 'Preposisi', translation: 'Preposition', pronunciation: 'pre-po-si-si', example: 'Preposisi menunjukkan hubungan tempat.', exampleTranslation: 'Prepositions show spatial relationships.' }
  ],
  'eyd-4': [
    { id: 'eydv10', word: 'Kata serapan', translation: 'Loanword', pronunciation: 'ka-ta se-rap-an', example: 'Aktivitas adalah kata serapan dari bahasa Inggris.', exampleTranslation: 'Aktivitas is a loanword from English.' },
    { id: 'eydv11', word: 'Baku', translation: 'Standard', pronunciation: 'ba-ku', example: 'Gunakan ejaan yang baku.', exampleTranslation: 'Use standard spelling.' }
  ],
  'eyd-5': [
    { id: 'eydv12', word: 'Singkatan', translation: 'Abbreviation', pronunciation: 'sing-kat-an', example: 'DPR adalah singkatan nama lembaga.', exampleTranslation: 'DPR is an abbreviation of an institution name.' },
    { id: 'eydv13', word: 'Akronim', translation: 'Acronym', pronunciation: 'ak-ro-nim', example: 'BUMN adalah akronim yang dibaca sebagai kata.', exampleTranslation: 'BUMN is an acronym read as a word.' },
    { id: 'eydv14', word: 'Lambang', translation: 'Symbol', pronunciation: 'lam-bang', example: 'Lambang satuan ditulis tanpa titik.', exampleTranslation: 'Unit symbols are written without periods.' }
  ]
}

export default eydMaterials
