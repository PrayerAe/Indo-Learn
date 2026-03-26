// Materi Pembelajaran untuk Kursus Penulisan Ilmiah (Academic Writing)
// Konten lengkap untuk penulisan karya ilmiah, skripsi, dan jurnal

import type { LearningMaterial } from './learning-content'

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
        content: 'Karya ilmiah adalah tulisan yang disusun secara sistematis berdasarkan metode ilmiah untuk menyajikan hasil penelitian, pemikiran, atau kajian terhadap suatu permasalahan. Karya ilmiah harus objektif, logis, dan dapat dipertanggungjawabkan kebenarannya.'
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Karya Ilmiah'
      },
      {
        type: 'table',
        content: 'Jenis Karya Ilmiah',
        tableData: {
          header: ['Jenis', 'Keterangan', 'Contoh'],
          rows: [
            ['Makalah', 'Tulisan untuk disajikan dalam forum akademik', 'Makalah seminar, tugas kuliah'],
            ['Skripsi', 'Karya ilmiah untuk gelar sarjana (S1)', 'Tugas akhir mahasiswa S1'],
            ['Tesis', 'Karya ilmiah untuk gelar magister (S2)', 'Tugas akhir mahasiswa S2'],
            ['Disertasi', 'Karya ilmiah untuk gelar doktor (S3)', 'Tugas akhir mahasiswa S3'],
            ['Jurnal', 'Artikel ilmiah yang dipublikasikan', 'Jurnal nasional/internasional'],
            ['Laporan Penelitian', 'Dokumen hasil penelitian', 'Laporan hibah penelitian']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Struktur Umum Karya Ilmiah'
      },
      {
        type: 'list',
        content: 'Bagian-bagian karya ilmiah:',
        items: [
          'Bagian Awal: Halaman judul, abstrak, kata pengantar, daftar isi, daftar tabel, daftar gambar',
          'BAB I Pendahuluan: Latar belakang, rumusan masalah, tujuan, manfaat, batasan masalah',
          'BAB II Tinjauan Pustaka: Landasan teori, penelitian terdahulu, kerangka berpikir, hipotesis',
          'BAB III Metodologi: Jenis penelitian, populasi/sampel, instrumen, teknik analisis',
          'BAB IV Hasil dan Pembahasan: Deskripsi data, analisis data, pembahasan hasil',
          'BAB V Penutup: Kesimpulan dan saran',
          'Bagian Akhir: Daftar pustaka, lampiran'
        ]
      },
      {
        type: 'heading',
        content: 'D. Pendahuluan (BAB I)'
      },
      {
        type: 'table',
        content: 'Komponen Pendahuluan',
        tableData: {
          header: ['Komponen', 'Isi', 'Tips'],
          rows: [
            ['Latar Belakang', 'Alasan mengapa topik perlu diteliti', 'Mulai dari umum ke khusus (deduktif)'],
            ['Rumusan Masalah', 'Pertanyaan yang akan dijawab', 'Gunakan kalimat tanya yang jelas'],
            ['Tujuan Penelitian', 'Apa yang ingin dicapai', 'Sesuaikan dengan rumusan masalah'],
            ['Manfaat Penelitian', 'Kegunaan hasil penelitian', 'Bagi teoretis dan praktis'],
            ['Batasan Masalah', 'Lingkup yang diteliti', 'Batasi agar fokus']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Rumusan Masalah yang Baik:\n\n1. Bagaimana pengaruh motivasi belajar terhadap prestasi akademik mahasiswa?\n2. Apakah terdapat hubungan antara gaya kepemimpinan dengan kepuasan kerja karyawan?\n3. Seberapa besar efektivitas metode pembelajaran daring terhadap hasil belajar siswa?\n\nCatatan: Rumusan masalah harus spesifik, dapat diukur, dan dapat dijawab melalui penelitian.'
      },
      {
        type: 'heading',
        content: 'E. Ciri-ciri Bahasa Ilmiah'
      },
      {
        type: 'list',
        content: 'Karakteristik bahasa ilmiah:',
        items: [
          'Baku - Menggunakan ejaan dan tata bahasa baku Indonesia',
          'Lugas - Langsung pada pokok pikiran, tidak berbelit',
          'Jelas - Mudah dipahami, tidak ambigu',
          'Objektif - Tidak mengandung opini tanpa data, netral',
          'Logis - Argumentasi dapat diterima akal sehat',
          'Efektif - Tidak bertele-tele, setiap kata bermakna',
          'Koheren - Antar kalimat dan paragraf saling berkaitan'
        ]
      },
      {
        type: 'tip',
        content: 'Tips Menulis Pendahuluan:\n1. Gunakan teknik "funnel" (corong) - mulai dari hal umum ke spesifik\n2. Dukung latar belakang dengan data dan referensi terbaru\n3. Pastikan rumusan masalah dapat dijawab dengan metodologi yang Anda pilih\n4. Tujuan penelitian harus selaras dengan rumusan masalah'
      },
      {
        type: 'warning',
        content: 'Kesalahan Umum:\n- Latar belakang terlalu panjang tanpa fokus\n- Rumusan masalah terlalu umum atau terlalu sempit\n- Tujuan tidak sesuai dengan rumusan masalah\n- Menggunakan bahasa yang tidak baku'
      }
    ]
  },

  // Lesson 2: Menulis Abstrak yang Efektif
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
        content: 'Abstrak adalah ringkasan singkat dari keseluruhan karya ilmiah yang mencakup tujuan, metode, hasil, dan kesimpulan penelitian. Abstrak membantu pembaca memahami isi karya tanpa harus membaca keseluruhan dokumen.'
      },
      {
        type: 'heading',
        content: 'B. Fungsi Abstrak'
      },
      {
        type: 'list',
        content: 'Kegunaan abstrak:',
        items: [
          'Memberikan gambaran umum isi karya ilmiah',
          'Membantu pembaca memutuskan apakah perlu membaca keseluruhan',
          'Memudahkan pengindeksan dan pencarian literatur',
          'Digunakan dalam basis data akademik (Google Scholar, Scopus, dll.)',
          'Menjadi representasi karya dalam konferensi/seminar'
        ]
      },
      {
        type: 'heading',
        content: 'C. Jenis-jenis Abstrak'
      },
      {
        type: 'table',
        content: 'Tipe Abstrak',
        tableData: {
          header: ['Jenis', 'Karakteristik', 'Penggunaan'],
          rows: [
            ['Informatif', 'Lengkap: tujuan, metode, hasil, kesimpulan', 'Jurnal, skripsi, tesis'],
            ['Deskriptif', 'Hanya menjelaskan isi, tanpa hasil', 'Proposal, buku'],
            ['Terstruktur', 'Dengan sub-judul (Background, Methods, Results, dll)', 'Jurnal kesehatan/kedokteran'],
            ['Tidak Terstruktur', 'Dalam bentuk paragraf mengalir', 'Jurnal sosial humaniora']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Struktur Abstrak Informatif (IMRaD)'
      },
      {
        type: 'list',
        content: 'Komponen abstrak:',
        items: [
          'Introduction/Background (1-2 kalimat): Latar belakang dan tujuan penelitian',
          'Methods (1-2 kalimat): Metode/pendekatan yang digunakan',
          'Results (2-3 kalimat): Temuan utama penelitian',
          'Discussion/Conclusion (1-2 kalimat): Kesimpulan dan implikasi'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Abstrak yang Baik:\n\n"Penelitian ini bertujuan untuk menganalisis pengaruh motivasi kerja terhadap kinerja karyawan PT ABC. [TUJUAN] Penelitian menggunakan metode kuantitatif dengan sampel 100 karyawan yang dipilih secara random sampling. Data dikumpulkan melalui kuesioner dan dianalisis menggunakan regresi linear. [METODE] Hasil penelitian menunjukkan bahwa motivasi kerja berpengaruh positif dan signifikan terhadap kinerja karyawan dengan koefisien determinasi (R2) sebesar 0,65. Motivasi intrinsik memiliki pengaruh lebih besar dibandingkan motivasi ekstrinsik. [HASIL] Disimpulkan bahwa peningkatan motivasi kerja, khususnya motivasi intrinsik, dapat meningkatkan kinerja karyawan secara signifikan. [KESIMPULAN]\n\nKata Kunci: motivasi kerja, kinerja karyawan, motivasi intrinsik, regresi linear"'
      },
      {
        type: 'heading',
        content: 'E. Pedoman Menulis Abstrak'
      },
      {
        type: 'table',
        content: 'Do and Don\'t',
        tableData: {
          header: ['Yang Harus Dilakukan', 'Yang Harus Dihindari'],
          rows: [
            ['Tulis setelah karya selesai', 'Menulis sebelum penelitian selesai'],
            ['Gunakan kalimat aktif dan langsung', 'Kalimat pasif berlebihan'],
            ['Sertakan temuan kuantitatif (jika ada)', 'Hanya menyebut "ada pengaruh" tanpa angka'],
            ['Gunakan kata kunci yang relevan', 'Kata kunci yang terlalu umum'],
            ['Batasi 150-250 kata', 'Terlalu panjang atau terlalu pendek'],
            ['Berdiri sendiri tanpa referensi', 'Mengutip sumber dalam abstrak']
          ]
        }
      },
      {
        type: 'heading',
        content: 'F. Kata Kunci (Keywords)'
      },
      {
        type: 'list',
        content: 'Panduan memilih kata kunci:',
        items: [
          'Pilih 3-5 kata/frasa yang mewakili isi penelitian',
          'Gunakan istilah yang umum dicari dalam database',
          'Hindari kata yang terlalu umum (misalnya: penelitian, analisis)',
          'Sertakan variabel utama penelitian',
          'Pertimbangkan sinonim atau istilah terkait'
        ]
      },
      {
        type: 'tip',
        content: 'Tips Menulis Abstrak:\n1. Tulis abstrak paling akhir setelah karya ilmiah selesai\n2. Baca ulang keseluruhan karya sebelum menulis abstrak\n3. Gunakan formula: 1 kalimat latar belakang + 1 kalimat metode + 2 kalimat hasil + 1 kalimat kesimpulan\n4. Minta orang lain membaca untuk memastikan kejelasan'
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
        content: 'A. Pentingnya Kutipan dalam Karya Ilmiah'
      },
      {
        type: 'text',
        content: 'Kutipan adalah pengambilan ide, pendapat, atau data dari sumber lain yang digunakan untuk mendukung argumen dalam karya ilmiah. Mengutip dengan benar menunjukkan integritas akademik dan menghindari plagiarisme.'
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Kutipan'
      },
      {
        type: 'table',
        content: 'Tipe Kutipan',
        tableData: {
          header: ['Jenis', 'Karakteristik', 'Kapan Digunakan'],
          rows: [
            ['Kutipan Langsung', 'Mengambil kata-kata persis dari sumber', 'Definisi, pernyataan penting'],
            ['Kutipan Tidak Langsung (Parafrase)', 'Menulis ulang dengan kata sendiri', 'Menjelaskan konsep/teori'],
            ['Kutipan Ringkasan', 'Merangkum poin-poin utama', 'Menggabungkan beberapa sumber']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Format Kutipan Langsung'
      },
      {
        type: 'list',
        content: 'Aturan kutipan langsung:',
        items: [
          'Kutipan pendek (<40 kata): Diapit tanda petik, dalam paragraf',
          'Kutipan panjang (>40 kata): Paragraf terpisah, menjorok 1 cm, tanpa tanda petik',
          'Selalu sertakan halaman: (Penulis, Tahun, hal. XX)',
          'Jangan mengubah kata-kata asli (kecuali dengan tanda [...])',
          'Gunakan [...] jika menghilangkan bagian dari kutipan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Kutipan Langsung Pendek:\n\nMenurut Sugiyono (2019, hal. 45), "Penelitian kuantitatif adalah penelitian yang berlandaskan pada filsafat positivisme."\n\nContoh Kutipan Langsung Panjang:\n\nSugiyono (2019, hal. 45) menjelaskan bahwa:\n\n     Penelitian kuantitatif adalah penelitian yang berlandaskan pada filsafat positivisme, digunakan untuk meneliti pada populasi atau sampel tertentu. Teknik pengambilan sampel pada umumnya dilakukan secara random, pengumpulan data menggunakan instrumen penelitian, analisis data bersifat kuantitatif/statistik dengan tujuan untuk menguji hipotesis yang telah ditetapkan.'
      },
      {
        type: 'heading',
        content: 'D. Teknik Parafrase'
      },
      {
        type: 'list',
        content: 'Langkah-langkah parafrase:',
        items: [
          '1. Baca dan pahami teks asli dengan baik',
          '2. Tutup sumber dan tulis dengan kata-kata sendiri',
          '3. Ubah struktur kalimat (aktif/pasif, urutan informasi)',
          '4. Gunakan sinonim untuk kata-kata kunci',
          '5. Bandingkan dengan asli - pastikan berbeda namun maknanya sama',
          '6. Tetap cantumkan sumber (tanpa halaman jika bukan kutipan langsung)'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Parafrase:\n\nTeks Asli:\n"Motivasi adalah dorongan yang timbul dari dalam diri seseorang untuk melakukan suatu tindakan dengan tujuan tertentu." (Sardiman, 2018, hal. 73)\n\nParafrase yang Baik:\nSardiman (2018) mendefinisikan motivasi sebagai kekuatan internal yang menggerakkan individu untuk bertindak demi mencapai tujuan yang diinginkan.\n\nParafrase yang Buruk (terlalu mirip asli):\nMotivasi merupakan dorongan yang muncul dari dalam diri seseorang untuk bertindak dengan tujuan tertentu (Sardiman, 2018).'
      },
      {
        type: 'heading',
        content: 'E. Sistem Penulisan Referensi'
      },
      {
        type: 'table',
        content: 'Perbandingan Gaya Sitasi',
        tableData: {
          header: ['Gaya', 'Dalam Teks', 'Bidang Ilmu'],
          rows: [
            ['APA', '(Penulis, Tahun)', 'Psikologi, Pendidikan, Sosial'],
            ['MLA', '(Penulis Halaman)', 'Sastra, Humaniora'],
            ['Chicago', 'Catatan kaki/Footnote', 'Sejarah, Seni'],
            ['IEEE', '[1], [2], dst', 'Teknik, Komputer'],
            ['Vancouver', 'Angka superskrip', 'Kedokteran, Kesehatan']
          ]
        }
      },
      {
        type: 'heading',
        content: 'F. Format Daftar Pustaka (APA 7th Edition)'
      },
      {
        type: 'list',
        content: 'Format berdasarkan jenis sumber:',
        items: [
          'Buku: Penulis, A. A. (Tahun). Judul buku: Subjudul. Penerbit.',
          'Jurnal: Penulis, A. A. (Tahun). Judul artikel. Nama Jurnal, Volume(Issue), halaman. DOI',
          'Website: Penulis/Organisasi. (Tahun, Tanggal). Judul halaman. URL',
          'Skripsi/Tesis: Penulis, A. A. (Tahun). Judul skripsi/tesis [Skripsi/Tesis, Nama Universitas]. Repositori.'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Daftar Pustaka:\n\nBuku:\nSugiyono. (2019). Metode penelitian kuantitatif, kualitatif, dan R&D. Alfabeta.\n\nJurnal:\nWijaya, A., & Pratama, B. (2021). Pengaruh motivasi terhadap kinerja guru. Jurnal Pendidikan Indonesia, 10(2), 145-160. https://doi.org/10.xxxx\n\nWebsite:\nKementerian Pendidikan. (2023, 15 Januari). Kurikulum merdeka. https://kurikulum.kemdikbud.go.id\n\nSkripsi:\nHandayani, S. (2022). Analisis kepuasan pelanggan e-commerce [Skripsi, Universitas Indonesia]. UI Library Repository.'
      },
      {
        type: 'tip',
        content: 'Tips Manajemen Referensi:\n1. Gunakan software seperti Mendeley, Zotero, atau EndNote\n2. Simpan sumber sejak awal pencarian literatur\n3. Catat halaman saat membaca untuk memudahkan kutipan langsung\n4. Selalu verifikasi informasi bibliografis dari sumber asli'
      },
      {
        type: 'warning',
        content: 'Perhatian: Daftar pustaka hanya berisi sumber yang dikutip dalam teks. Jangan memasukkan sumber yang hanya dibaca tapi tidak dikutip.'
      }
    ]
  },

  // Lesson 4: Kalimat Ilmiah yang Efektif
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
        type: 'text',
        content: 'Kalimat ilmiah berbeda dengan kalimat dalam tulisan populer. Kalimat ilmiah harus jelas, objektif, dan menggunakan bahasa baku Indonesia yang sesuai dengan kaidah PUEBI.'
      },
      {
        type: 'heading',
        content: 'B. Prinsip Kalimat Efektif'
      },
      {
        type: 'table',
        content: 'Syarat Kalimat Efektif',
        tableData: {
          header: ['Prinsip', 'Penjelasan', 'Contoh'],
          rows: [
            ['Kesatuan', 'Satu gagasan utama per kalimat', 'Hindari kalimat yang terlalu panjang dengan banyak ide'],
            ['Kehematan', 'Tidak ada kata mubazir', '"Para mahasiswa" bukan "para mahasiswa-mahasiswa"'],
            ['Penekanan', 'Bagian penting diletakkan di awal/akhir', 'Letakkan informasi penting di posisi strategis'],
            ['Kevariasian', 'Struktur kalimat bervariasi', 'Kombinasi kalimat panjang dan pendek'],
            ['Kepaduan', 'Hubungan antarunsur jelas', 'Gunakan kata penghubung yang tepat'],
            ['Kelogisan', 'Masuk akal dan tidak kontradiktif', 'Subjek dan predikat harus sesuai']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Menghindari Subjek Personal'
      },
      {
        type: 'table',
        content: 'Alternatif Kata Ganti Personal',
        tableData: {
          header: ['Hindari', 'Gunakan', 'Contoh'],
          rows: [
            ['Saya', 'Penulis/Peneliti', 'Peneliti menganalisis data...'],
            ['Kami', 'Tim peneliti', 'Tim peneliti menemukan...'],
            ['Kita', 'Pembaca/Masyarakat', 'Pembaca dapat menyimpulkan...'],
            ['Aku', 'Penulis', 'Penulis berpendapat...'],
            ['Gue/Lo', 'Tidak boleh digunakan', '-']
          ]
        }
      },
      {
        type: 'example',
        content: 'Contoh Perbaikan Kalimat:\n\nKurang Tepat:\n"Saya menganalisis data menggunakan SPSS dan saya menemukan bahwa hasilnya signifikan."\n\nLebih Baik:\n"Data dianalisis menggunakan SPSS. Hasil analisis menunjukkan hubungan yang signifikan antara variabel X dan Y."\n\nKurang Tepat:\n"Menurut saya, pendidikan itu penting banget."\n\nLebih Baik:\n"Pendidikan memiliki peran vital dalam pembangunan sumber daya manusia (Depdiknas, 2020)."'
      },
      {
        type: 'heading',
        content: 'D. Kalimat Aktif vs Pasif'
      },
      {
        type: 'list',
        content: 'Kapan menggunakan kalimat pasif:',
        items: [
          'Ketika pelaku tidak diketahui atau tidak penting',
          'Untuk menekankan objek atau hasil',
          'Dalam penulisan metodologi penelitian',
          'Ketika menghindari subjek personal (saya/kami)'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Penggunaan:\n\nAktif (untuk penekanan pada pelaku):\n"Sugiyono (2019) mengembangkan model penelitian campuran."\n\nPasif (untuk penekanan pada objek):\n"Model penelitian campuran dikembangkan oleh Sugiyono (2019)."\n\nPasif (tanpa pelaku - dalam metodologi):\n"Data dikumpulkan melalui wawancara mendalam."\n"Sampel dipilih secara purposive sampling."'
      },
      {
        type: 'heading',
        content: 'E. Menghindari Kesalahan Umum'
      },
      {
        type: 'table',
        content: 'Kesalahan dan Perbaikan',
        tableData: {
          header: ['Kesalahan', 'Jenis', 'Perbaikan'],
          rows: [
            ['Banyak sekali', 'Redundansi', 'Banyak / sangat banyak'],
            ['Para siswa-siswa', 'Redundansi', 'Para siswa / siswa-siswa'],
            ['Agar supaya', 'Redundansi', 'Agar / supaya'],
            ['Adalah merupakan', 'Redundansi', 'Adalah / merupakan'],
            ['Dimana hal ini', 'Penggunaan "dimana"', 'Yang mana / hal tersebut'],
            ['Dikarenakan', 'Tidak baku', 'Karena'],
            ['Mengkaji tentang', 'Redundansi', 'Mengkaji']
          ]
        }
      },
      {
        type: 'heading',
        content: 'F. Kata Penghubung dalam Kalimat Ilmiah'
      },
      {
        type: 'table',
        content: 'Kata Penghubung Berdasarkan Fungsi',
        tableData: {
          header: ['Fungsi', 'Kata Penghubung'],
          rows: [
            ['Penambahan', 'selain itu, di samping itu, lebih lanjut, juga'],
            ['Pertentangan', 'namun, akan tetapi, sebaliknya, meskipun demikian'],
            ['Sebab-akibat', 'oleh karena itu, dengan demikian, akibatnya, sehingga'],
            ['Perbandingan', 'demikian pula, berbeda dengan, serupa dengan'],
            ['Urutan', 'pertama, kedua, selanjutnya, akhirnya'],
            ['Simpulan', 'dapat disimpulkan, singkatnya, sebagai kesimpulan']
          ]
        }
      },
      {
        type: 'tip',
        content: 'Tips Menulis Kalimat Ilmiah:\n1. Baca ulang setiap kalimat - apakah sudah jelas?\n2. Periksa keselarasan subjek-predikat\n3. Hilangkan kata-kata yang tidak perlu\n4. Variasikan struktur kalimat agar tidak monoton\n5. Gunakan kamus dan PUEBI sebagai referensi'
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
        content: 'Plagiarisme adalah tindakan mengambil, menggunakan, atau menyajikan ide, tulisan, atau karya orang lain tanpa memberikan pengakuan atau kredit yang semestinya. Plagiarisme merupakan pelanggaran etika akademik yang serius dan dapat berakibat hukum.'
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Plagiarisme'
      },
      {
        type: 'table',
        content: 'Tipe Plagiarisme',
        tableData: {
          header: ['Jenis', 'Deskripsi', 'Tingkat Keparahan'],
          rows: [
            ['Plagiarisme Total', 'Menyalin seluruh karya tanpa izin', 'Sangat Berat'],
            ['Plagiarisme Parsial', 'Menyalin sebagian tanpa mencantumkan sumber', 'Berat'],
            ['Plagiarisme Mosaic', 'Menggabungkan potongan dari berbagai sumber', 'Sedang-Berat'],
            ['Self-Plagiarism', 'Menggunakan karya sendiri yang sudah dipublikasi', 'Sedang'],
            ['Parafrase Tanpa Sumber', 'Mengubah kata tanpa mencantumkan sumber', 'Sedang'],
            ['Plagiarisme Ide', 'Mengambil ide/konsep tanpa atribusi', 'Sedang'],
            ['Ghostwriting', 'Mengakui karya orang lain yang ditulis untuk kita', 'Berat']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Konsekuensi Plagiarisme'
      },
      {
        type: 'list',
        content: 'Dampak plagiarisme:',
        items: [
          'Akademik: Nilai F, pengulangan mata kuliah, skorsing, pembatalan gelar',
          'Reputasi: Kehilangan kredibilitas, tercoreng nama baik',
          'Profesional: Pemecatan, blacklist dari jurnal/konferensi',
          'Hukum: Tuntutan pelanggaran hak cipta, denda, gugatan perdata',
          'Institusional: Menurunkan reputasi institusi pendidikan'
        ]
      },
      {
        type: 'heading',
        content: 'D. Cara Menghindari Plagiarisme'
      },
      {
        type: 'list',
        content: 'Langkah pencegahan:',
        items: [
          '1. Pahami materi sebelum menulis - baca dari berbagai sumber',
          '2. Catat semua sumber saat riset literatur',
          '3. Gunakan teknik parafrase yang benar',
          '4. Selalu cantumkan sumber untuk setiap ide bukan milik sendiri',
          '5. Gunakan kutipan langsung hanya jika diperlukan',
          '6. Manajemen waktu yang baik - hindari deadline mendesak',
          '7. Cek karya dengan software anti-plagiarisme sebelum submit',
          '8. Minta orang lain membaca dan memberikan feedback'
        ]
      },
      {
        type: 'heading',
        content: 'E. Software Deteksi Plagiarisme'
      },
      {
        type: 'table',
        content: 'Tools Anti-Plagiarisme',
        tableData: {
          header: ['Software', 'Karakteristik', 'Penggunaan'],
          rows: [
            ['Turnitin', 'Database terlengkap, standar universitas', 'Institusi pendidikan'],
            ['iThenticate', 'Untuk jurnal dan penelitian', 'Penerbit jurnal'],
            ['Grammarly', 'Cek grammar + plagiarisme', 'Personal/umum'],
            ['Copyscape', 'Cek konten web', 'Blogger/penulis online'],
            ['Quetext', 'Gratis dengan batasan', 'Mahasiswa'],
            ['Duplichecker', 'Online gratis', 'Umum']
          ]
        }
      },
      {
        type: 'heading',
        content: 'F. Parafrase yang Benar'
      },
      {
        type: 'example',
        content: 'Teknik Parafrase yang Benar:\n\nTeks Asli (Sugiyono, 2019, hal. 45):\n"Penelitian kuantitatif adalah penelitian yang berlandaskan pada filsafat positivisme, digunakan untuk meneliti pada populasi atau sampel tertentu."\n\nParafrase SALAH (terlalu mirip):\n"Penelitian kuantitatif merupakan penelitian yang berdasarkan pada filsafat positivisme, dipakai untuk meneliti populasi atau sampel tertentu."\n\nParafrase BENAR (restrukturisasi + sinonim):\n"Sugiyono (2019) menjelaskan bahwa pendekatan kuantitatif berakar pada filosofi positivisme dan diterapkan untuk mengkaji kelompok subjek tertentu, baik populasi maupun sampel."\n\nParafrase BENAR (sintesis pemahaman):\n"Berdasarkan pandangan positivis, metode kuantitatif memungkinkan peneliti untuk mengumpulkan dan menganalisis data numerik dari sampel yang mewakili populasi (Sugiyono, 2019)."'
      },
      {
        type: 'heading',
        content: 'G. Kapan Tidak Perlu Mengutip'
      },
      {
        type: 'list',
        content: 'Hal yang tidak perlu dikutip:',
        items: [
          'Pengetahuan umum: "Indonesia terletak di Asia Tenggara"',
          'Fakta historis yang diakui: "Proklamasi kemerdekaan RI pada 17 Agustus 1945"',
          'Hasil penelitian/data yang Anda kumpulkan sendiri',
          'Analisis dan interpretasi orisinal Anda',
          'Pengalaman atau observasi pribadi'
        ]
      },
      {
        type: 'tip',
        content: 'Tips Praktis:\n1. Jika ragu apakah perlu mengutip, lebih baik kutip\n2. Simpan semua sumber dalam reference manager dari awal\n3. Bedakan warna teks kutipan saat menulis draft\n4. Lakukan self-check dengan Turnitin/Grammarly sebelum submit\n5. Batas toleransi plagiarisme umumnya <20%, tapi setiap institusi berbeda'
      },
      {
        type: 'warning',
        content: 'Peringatan Serius:\n- Membeli skripsi/karya ilmiah adalah plagiarisme berat\n- Meminta orang lain menulis untuk Anda adalah plagiarisme\n- Self-plagiarism tetap dianggap pelanggaran etika\n- "Tidak tahu" bukan pembelaan yang valid untuk plagiarisme'
      }
    ]
  }
]

// Lessons 6-10 tambahan
const academicWritingMaterialsExtra: LearningMaterial[] = [
  {
    id: 'aw-mat-6',
    lessonId: 'aw-6',
    title: 'Paragraf Pembuka dan Penutup',
    content: [
      { type: 'heading', content: 'A. Fungsi Paragraf Pembuka' },
      { type: 'text', content: 'Paragraf pembuka (pendahuluan) adalah gerbang masuk karya ilmiah. Paragraf ini harus mampu menarik perhatian pembaca, memberikan konteks, dan mengarahkan pembaca ke inti tulisan.' },
      { type: 'list', content: 'Fungsi paragraf pembuka:', items: [
        'Menarik perhatian pembaca',
        'Memberikan konteks dan latar belakang topik',
        'Menyatakan tesis atau pokok argumen',
        'Menunjukkan ruang lingkup tulisan',
        'Memotivasi pembaca untuk membaca lebih lanjut'
      ]},
      { type: 'heading', content: 'B. Teknik Pembuka: Funnel Approach' },
      { type: 'text', content: 'Pendekatan corong (funnel approach) bergerak dari pernyataan umum menuju pernyataan khusus. Ini adalah teknik paling umum dalam penulisan akademik.' },
      { type: 'example', content: 'Struktur Funnel Approach:\n\n1. UMUM: Pernyataan luas tentang topik\n   → "Literasi digital telah menjadi kebutuhan mendasar di abad ke-21."\n\n2. LEBIH KHUSUS: Menyempitkan fokus\n   → "Di Indonesia, penetrasi internet mencapai 73% namun kemampuan literasi digital masih rendah."\n\n3. KONTEKS: Data atau fakta pendukung\n   → "Menurut survei Kominfo 2023, hanya 36% pengguna internet Indonesia mampu mendeteksi berita palsu."\n\n4. TESIS: Pernyataan inti tulisan\n   → "Penelitian ini bertujuan mengidentifikasi faktor-faktor yang memengaruhi tingkat literasi digital pelajar SMA di Kota Bandung."' },
      { type: 'heading', content: 'C. Pernyataan Tesis (Thesis Statement)' },
      { type: 'text', content: 'Tesis adalah kalimat atau dua kalimat yang menyatakan argumen utama atau tujuan tulisan secara jelas dan spesifik.' },
      { type: 'table', content: 'Perbandingan Tesis Lemah vs Kuat', tableData: {
        header: ['Tesis Lemah', 'Tesis Kuat'],
        rows: [
          ['Penelitian ini membahas pendidikan.', 'Penelitian ini membuktikan bahwa metode pembelajaran berbasis proyek meningkatkan motivasi belajar siswa SD kelas 4 sebesar 45%.'],
          ['Rokok itu berbahaya.', 'Kebijakan cukai rokok yang progresif terbukti lebih efektif menurunkan prevalensi merokok remaja dibandingkan kampanye anti-rokok konvensional.'],
          ['Perubahan iklim adalah masalah.', 'Kenaikan suhu laut 1,5°C mengancam kepunahan 70% terumbu karang di Indonesia pada tahun 2050 jika tidak ada intervensi kebijakan segera.']
        ]
      }},
      { type: 'heading', content: 'D. Paragraf Penutup yang Efektif' },
      { type: 'list', content: 'Komponen paragraf penutup:', items: [
        'Restatement tesis — nyatakan kembali tesis dengan kata-kata berbeda',
        'Ringkasan poin utama — simpulkan argumen/temuan terpenting',
        'Implikasi atau rekomendasi — apa yang perlu dilakukan',
        'Kalimat penutup yang berkesan — meninggalkan kesan mendalam'
      ]},
      { type: 'warning', content: 'Kesalahan umum dalam penutup:\n❌ Memperkenalkan ide baru yang tidak dibahas di isi\n❌ Mengulang kata per kata dari tesis (harus diparafrase)\n❌ Menggunakan frasa klise: "Demikianlah yang bisa saya sampaikan"\n❌ Penutup terlalu singkat tidak proporsional dengan isi\n❌ Menulis "Sekian dan terima kasih" dalam karya ilmiah' },
      { type: 'example', content: 'Contoh paragraf penutup yang baik:\n\n"Berdasarkan analisis data yang telah diuraikan, dapat disimpulkan bahwa penerapan metode pembelajaran kooperatif tipe STAD secara signifikan meningkatkan prestasi belajar matematika siswa kelas VIII. Temuan ini mengonfirmasi bahwa interaksi sosial dalam proses belajar berperan krusial dalam pembentukan pemahaman konseptual. Rekomendasi yang dapat diberikan ialah (1) pelatihan guru untuk implementasi metode kooperatif, (2) penyesuaian kurikulum yang mengakomodasi pembelajaran kolaboratif, dan (3) penelitian lanjutan di berbagai konteks sekolah dan mata pelajaran."' }
    ]
  },
  {
    id: 'aw-mat-7',
    lessonId: 'aw-7',
    title: 'Kutipan dan Referensi',
    content: [
      { type: 'heading', content: 'A. Jenis-jenis Kutipan' },
      { type: 'text', content: 'Dalam penulisan ilmiah, kita harus mencantumkan sumber setiap kali menggunakan ide, data, atau kata-kata orang lain. Ada dua jenis utama kutipan.' },
      { type: 'table', content: 'Jenis Kutipan', tableData: {
        header: ['Jenis', 'Deskripsi', 'Kapan Digunakan'],
        rows: [
          ['Kutipan Langsung', 'Mengambil kata-kata persis dari sumber', 'Definisi teknis, pernyataan penting'],
          ['Kutipan Tidak Langsung (Parafrase)', 'Menulis ulang ide dengan kata sendiri', 'Kebanyakan kasus; lebih dianjurkan'],
          ['Ringkasan (Summary)', 'Merangkum teks panjang jadi beberapa kalimat', 'Menyajikan gambaran umum sumber']
        ]
      }},
      { type: 'heading', content: 'B. Kutipan Langsung: Pendek dan Panjang' },
      { type: 'example', content: 'Kutipan pendek (< 40 kata) — masuk dalam teks:\n\nMenurut Sugiyono (2019: 45), "Metode penelitian kualitatif adalah metode penelitian yang berlandaskan pada filsafat postpositivisme, digunakan untuk meneliti pada kondisi obyek yang alamiah."\n\nKutipan panjang (≥ 40 kata) — diindentasi, tanpa tanda petik:\n\n    Penelitian kualitatif adalah penelitian yang bermaksud untuk memahami\n    fenomena tentang apa yang dialami oleh subjek penelitian misalnya\n    perilaku, persepsi, motivasi, tindakan, dll., secara holistik, dan\n    dengan cara deskripsi dalam bentuk kata-kata dan bahasa, pada suatu\n    konteks khusus yang alamiah (Moleong, 2017: 6).' },
      { type: 'heading', content: 'C. Sistem Referensi yang Umum Digunakan di Indonesia' },
      { type: 'table', content: 'Sistem Referensi', tableData: {
        header: ['Sistem', 'Bidang', 'Format In-text', 'Contoh'],
        rows: [
          ['APA (7th ed.)', 'Psikologi, Pendidikan, Sosial', '(Penulis, tahun)', '(Hartono, 2022)'],
          ['Chicago/Turabian', 'Sejarah, Seni', 'Footnote atau author-date', 'Catatan kaki'],
          ['Vancouver', 'Kedokteran, Kesehatan', 'Nomor superscript', '[1] atau (1)'],
          ['MLA', 'Sastra, Humaniora', '(Penulis halaman)', '(Santoso 45)'],
          ['IEEE', 'Teknik, Komputer', 'Nomor dalam kurung siku', '[3]']
        ]
      }},
      { type: 'heading', content: 'D. Format Daftar Pustaka (APA)' },
      { type: 'example', content: 'Contoh format daftar pustaka APA:\n\nBuku:\nSugiyono. (2019). Metode penelitian kuantitatif, kualitatif, dan R&D. Alfabeta.\n\nArtikel jurnal:\nPratama, A., & Wijaya, B. (2022). Pengaruh media sosial terhadap perilaku konsumen. Jurnal Manajemen Indonesia, 14(2), 123–145. https://doi.org/xxx\n\nSitus web:\nKementerian Pendidikan. (2023, 15 Maret). Kurikulum Merdeka Belajar. https://kemdikbud.go.id/kurikulum-merdeka' },
      { type: 'heading', content: 'E. Menghindari Plagiarisme' },
      { type: 'list', content: 'Strategi menghindari plagiarisme:', items: [
        'Selalu cantumkan sumber setiap mengutip atau memparafrase',
        'Gunakan tanda petik untuk kutipan langsung',
        'Catat referensi saat membaca, jangan mengandalkan memori',
        'Gunakan software manajemen referensi: Mendeley, Zotero, EndNote',
        'Gunakan Turnitin atau iThenticate untuk cek kesamaan (similarity)',
        'Pastikan parafrase benar-benar menggunakan kata-kata sendiri',
        'Self-plagiarism juga dilarang — tidak boleh daur ulang karya sendiri tanpa atribusi'
      ]},
      { type: 'warning', content: 'Hukuman plagiarisme di Indonesia:\n• Skripsi/tesis: bisa dibatalkan kelulusannya\n• Dosen/peneliti: sanksi akademik, pencabutan gelar, pemecatan\n• Dasar hukum: UU No. 20/2003 tentang Sisdiknas, Permendiknas No. 17/2010' }
    ]
  },
  {
    id: 'aw-mat-8',
    lessonId: 'aw-8',
    title: 'Abstrak dan Kata Kunci',
    content: [
      { type: 'heading', content: 'A. Pengertian dan Fungsi Abstrak' },
      { type: 'text', content: 'Abstrak adalah ringkasan komprehensif sebuah karya ilmiah yang berdiri sendiri. Pembaca memutuskan apakah akan membaca artikel lengkap berdasarkan abstrak.' },
      { type: 'list', content: 'Fungsi abstrak:', items: [
        'Memberikan gambaran lengkap penelitian secara singkat',
        'Membantu indeksasi dan pencarian di database akademik',
        'Memudahkan pembaca menilai relevansi tulisan',
        'Representasi mandiri tanpa perlu membaca seluruh teks'
      ]},
      { type: 'heading', content: 'B. Komponen Abstrak (Pola IMRAD)' },
      { type: 'table', content: 'Struktur IMRAD dalam Abstrak', tableData: {
        header: ['Komponen', 'Isi', 'Jumlah Kalimat'],
        rows: [
          ['I — Introduction', 'Latar belakang dan tujuan penelitian', '1-2 kalimat'],
          ['M — Methods', 'Metode dan pendekatan yang digunakan', '1-2 kalimat'],
          ['R — Results', 'Temuan utama penelitian', '2-3 kalimat'],
          ['A — And', '(bagian dari Discussion)', '—'],
          ['D — Discussion', 'Kesimpulan dan implikasi', '1-2 kalimat']
        ]
      }},
      { type: 'heading', content: 'C. Cara Menulis Abstrak yang Baik' },
      { type: 'list', content: 'Prinsip penulisan abstrak:', items: [
        'Panjang: 150–250 kata (sesuai panduan jurnal/kampus)',
        'Tulis dalam satu paragraf tanpa subjudul',
        'Gunakan kalimat aktif dan past tense untuk metode/hasil',
        'Hindari singkatan yang tidak umum',
        'Jangan mengutip referensi di abstrak',
        'Jangan ada informasi yang tidak ada di teks utama',
        'Tulis setelah seluruh artikel selesai, bukan di awal'
      ]},
      { type: 'example', content: 'Contoh Abstrak:\n\nPenelitian ini bertujuan menganalisis pengaruh penggunaan media sosial Instagram terhadap citra tubuh remaja perempuan di Kota Surabaya. [Tujuan] Menggunakan pendekatan kuantitatif dengan desain survei, data dikumpulkan dari 250 siswi SMA yang dipilih secara random sampling. [Metode] Hasil analisis regresi berganda menunjukkan bahwa frekuensi penggunaan Instagram (β=0,42, p<0,01) dan paparan konten kecantikan (β=0,38, p<0,01) secara signifikan memengaruhi ketidakpuasan citra tubuh. [Hasil] Temuan ini menegaskan perlunya literasi media digital dalam kurikulum sekolah menengah sebagai upaya pencegahan gangguan citra tubuh pada remaja. [Kesimpulan]\n\nKata kunci: media sosial, citra tubuh, remaja, Instagram, literasi media' },
      { type: 'heading', content: 'D. Pemilihan Kata Kunci' },
      { type: 'list', content: 'Kriteria kata kunci yang baik:', items: [
        'Mencerminkan topik utama penelitian (3-5 kata kunci)',
        'Gunakan istilah yang dipakai dalam pencarian database',
        'Hindari kata-kata umum yang tidak spesifik (contoh: "penelitian", "Indonesia")',
        'Pertimbangkan sinonim dalam bahasa Indonesia dan Inggris',
        'Gunakan tesaurus atau daftar kata kunci resmi (MeSH untuk kesehatan)'
      ]},
      { type: 'tip', content: 'Abstrak dalam dua bahasa: Jurnal nasional terakreditasi SINTA umumnya mewajibkan abstrak dalam Bahasa Indonesia DAN Bahasa Inggris (biasanya disebut "Abstract"). Pastikan keduanya konsisten dan berkualitas sama.' }
    ]
  },
  {
    id: 'aw-mat-9',
    lessonId: 'aw-9',
    title: 'Bahasa Akademik dan Hedging',
    content: [
      { type: 'heading', content: 'A. Ciri-ciri Bahasa Akademik Indonesia' },
      { type: 'table', content: 'Perbandingan Bahasa Sehari-hari vs Akademik', tableData: {
        header: ['Bahasa Sehari-hari', 'Bahasa Akademik'],
        rows: [
          ['"Penelitian ini bagus."', '"Penelitian ini memberikan kontribusi signifikan."'],
          ['"Jadi hasilnya..."', '"Berdasarkan analisis data, dapat disimpulkan bahwa..."'],
          ['"Banyak orang tidak setuju."', '"Terdapat resistensi di kalangan sebagian ahli."'],
          ['"Kayaknya ini benar."', '"Data mengindikasikan kemungkinan kebenaran proposisi ini."'],
          ['"Kita semua tahu..."', '"Secara umum diterima bahwa..."']
        ]
      }},
      { type: 'heading', content: 'B. Hedging: Bahasa Kehatian-hatian' },
      { type: 'text', content: 'Hedging adalah penggunaan bahasa yang menunjukkan kehati-hatian dalam membuat klaim. Ini menunjukkan kejujuran ilmiah bahwa temuan mungkin tidak mutlak benar.' },
      { type: 'table', content: 'Kata dan Frasa Hedging', tableData: {
        header: ['Kategori', 'Contoh Kata/Frasa'],
        rows: [
          ['Kemungkinan', 'mungkin, barangkali, tampaknya, sepertinya, diduga, diperkirakan'],
          ['Frekuensi', 'umumnya, sebagian besar, dalam banyak kasus, cenderung'],
          ['Kepastian rendah', 'terdapat indikasi, data menunjukkan, hasil mengindikasikan'],
          ['Pembatasan', 'dalam konteks ini, pada kondisi tertentu, terbatas pada'],
          ['Atribusi', 'menurut [sumber], sebagaimana dinyatakan oleh, berdasarkan']
        ]
      }},
      { type: 'example', content: 'Contoh penggunaan hedging:\n\nTanpa hedging (terlalu absolut):\n"Metode ini selalu menghasilkan hasil terbaik."\n\nDengan hedging (lebih ilmiah):\n"Dalam kondisi eksperimental yang dikendalikan, metode ini cenderung menghasilkan hasil yang lebih konsisten dibandingkan metode konvensional."\n\n---\nTanpa hedging:\n"Siswa yang sering bermain game akan gagal di sekolah."\n\nDengan hedging:\n"Terdapat indikasi bahwa penggunaan game yang berlebihan dapat memengaruhi performa akademik pada sebagian kelompok siswa."' },
      { type: 'heading', content: 'C. Menghindari Bahasa Subjektif' },
      { type: 'list', content: 'Hindari kata-kata berikut dalam tulisan akademik:', items: [
        'Kata emosional: "sangat menyedihkan", "luar biasa indah", "sungguh buruk"',
        'Bahasa judgmental: "jelas sekali", "sudah pasti", "tidak diragukan lagi"',
        'Kata ganti orang pertama berlebihan: "menurut saya pribadi" → "berdasarkan data"',
        'Bahasa hiperbola: "penelitian terbaik yang pernah ada", "revolusi besar"',
        'Kata sehari-hari: "bagus", "jelek", "oke" → gunakan sinonim formal'
      ]},
      { type: 'heading', content: 'D. Kalimat Pasif dalam Tulisan Akademik' },
      { type: 'text', content: 'Kalimat pasif lebih sering digunakan dalam penulisan ilmiah Indonesia untuk menghindari penggunaan "saya" dan menciptakan nada objektif.' },
      { type: 'example', content: 'Aktif vs Pasif dalam konteks akademik:\n\nAktif: "Kami mengumpulkan data dari 300 responden."\nPasif: "Data dikumpulkan dari 300 responden."\n\nAktif: "Peneliti menganalisis menggunakan SPSS."\nPasif: "Analisis dilakukan menggunakan SPSS versi 25."\n\nAktif: "Saya menemukan bahwa..."\nPasif: "Ditemukan bahwa..." / "Hasil penelitian menunjukkan bahwa..."' },
      { type: 'tip', content: 'Kolokasi akademik penting:\n• "memberikan kontribusi terhadap" (bukan "memberi kontribusi ke")\n• "berdasarkan hasil analisis" (bukan "dari hasil analisis")\n• "terdapat perbedaan yang signifikan" (bukan "ada perbedaan signifikan")\n• "penelitian ini bertujuan untuk" (bukan "penelitian ini untuk")\n• "dapat disimpulkan bahwa" (bukan "jadi kesimpulannya")' }
    ]
  },
  {
    id: 'aw-mat-10',
    lessonId: 'aw-10',
    title: 'Revisi dan Penyuntingan Karya Ilmiah',
    content: [
      { type: 'heading', content: 'A. Perbedaan Revisi dan Penyuntingan' },
      { type: 'table', content: 'Revisi vs Penyuntingan', tableData: {
        header: ['Aspek', 'Revisi', 'Penyuntingan (Editing)'],
        rows: [
          ['Fokus', 'Konten dan struktur', 'Bahasa dan mekanika'],
          ['Pertanyaan', '"Apakah argumen kuat?"', '"Apakah kalimat ini benar?"'],
          ['Perubahan', 'Besar — reorganisasi, penambahan/penghapusan', 'Kecil — kata, tanda baca, ejaan'],
          ['Waktu', 'Dilakukan lebih awal', 'Dilakukan setelah revisi selesai'],
          ['Level', 'Makro (global)', 'Mikro (lokal)']
        ]
      }},
      { type: 'heading', content: 'B. Checklist Revisi Konten' },
      { type: 'list', content: 'Pertanyaan revisi konten:', items: [
        '□ Apakah tesis/tujuan dinyatakan jelas di pendahuluan?',
        '□ Apakah setiap paragraf mendukung tesis?',
        '□ Apakah ada bukti/data yang mendukung setiap klaim?',
        '□ Apakah urutan argumentasi logis dan koheren?',
        '□ Apakah ada celah (gap) dalam argumen?',
        '□ Apakah kesimpulan menjawab rumusan masalah?',
        '□ Apakah rekomendasi realistis dan berdasarkan data?'
      ]},
      { type: 'heading', content: 'C. Checklist Penyuntingan Bahasa' },
      { type: 'list', content: 'Pertanyaan penyuntingan:', items: [
        '□ Apakah ejaan sudah sesuai PUEBI?',
        '□ Apakah tanda baca sudah benar?',
        '□ Apakah kalimat efektif dan tidak bertele-tele?',
        '□ Apakah ada kalimat yang ambigu?',
        '□ Apakah konsistensi terminologi terjaga?',
        '□ Apakah format daftar pustaka konsisten?',
        '□ Apakah nomor halaman, header, footer sudah benar?'
      ]},
      { type: 'heading', content: 'D. Kesalahan Umum dalam Karya Ilmiah Indonesia' },
      { type: 'table', content: 'Kesalahan Bahasa yang Sering Ditemukan', tableData: {
        header: ['Kesalahan', 'Perbaikan'],
        rows: [
          ['"Dimana" (kata tanya)', '"Di mana" (ditulis terpisah)'],
          ['"daripada" untuk perbandingan setara', '"dibandingkan dengan" atau "dari"'],
          ['"menganalisa"', '"menganalisis"'],
          ['"aktifitas"', '"aktivitas"'],
          ['"sistim"', '"sistem"'],
          ['"di karenakan"', '"dikarenakan" (awalan, serangkai)'],
          ['"merubah"', '"mengubah"'],
          ['Kalimat terlalu panjang > 40 kata', 'Pecah jadi 2-3 kalimat']
        ]
      }},
      { type: 'heading', content: 'E. Proofreading yang Efektif' },
      { type: 'list', content: 'Strategi proofreading:', items: [
        'Istirahat setelah menulis sebelum membaca ulang — beri jarak',
        'Baca keras-keras untuk mendengar kalimat yang janggal',
        'Baca dari akhir ke awal untuk menemukan kesalahan ejaan',
        'Gunakan fitur "find & replace" untuk memeriksa kata yang sering salah',
        'Minta orang lain membaca (peer review)',
        'Gunakan alat bantu: Grammarly, LanguageTool, KBBI Daring'
      ]},
      { type: 'tip', content: 'Tips produktivitas menulis:\n• Gunakan teknik Pomodoro: 25 menit menulis, 5 menit istirahat\n• Tulis draf kasar tanpa berhenti untuk merevisi — selesaikan dulu\n• Buat outline sebelum menulis untuk menghindari writer\'s block\n• Target harian: 500-1000 kata lebih efektif dari target mingguan yang besar\n• Simpan versi yang berbeda (draft_v1, draft_v2) agar bisa kembali ke versi sebelumnya' }
    ]
  }
]
academicWritingMaterials.push(...academicWritingMaterialsExtra)

// Vocabulary untuk Academic Writing
export const academicWritingVocabularies = {
  'aw-1': [
    { id: 'awv1', word: 'Karya ilmiah', translation: 'Scientific/Academic work', pronunciation: 'kar-ya il-mi-ah', example: 'Karya ilmiah harus dapat dipertanggungjawabkan.', exampleTranslation: 'Scientific work must be accountable.' },
    { id: 'awv2', word: 'Hipotesis', translation: 'Hypothesis', pronunciation: 'hi-po-te-sis', example: 'Hipotesis penelitian harus diuji.', exampleTranslation: 'Research hypothesis must be tested.' },
    { id: 'awv3', word: 'Rumusan masalah', translation: 'Problem statement', pronunciation: 'ru-mus-an ma-sa-lah', example: 'Rumusan masalah ditulis dalam bentuk pertanyaan.', exampleTranslation: 'Problem statement is written in question form.' },
    { id: 'awv4', word: 'Latar belakang', translation: 'Background', pronunciation: 'la-tar be-la-kang', example: 'Latar belakang menjelaskan alasan penelitian.', exampleTranslation: 'Background explains the reason for research.' },
    { id: 'awv5', word: 'Metodologi', translation: 'Methodology', pronunciation: 'me-to-do-lo-gi', example: 'Metodologi penelitian dijelaskan di BAB III.', exampleTranslation: 'Research methodology is explained in Chapter III.' }
  ],
  'aw-2': [
    { id: 'awv6', word: 'Abstrak', translation: 'Abstract', pronunciation: 'ab-strak', example: 'Abstrak berisi ringkasan penelitian.', exampleTranslation: 'Abstract contains research summary.' },
    { id: 'awv7', word: 'Kata kunci', translation: 'Keywords', pronunciation: 'ka-ta kun-ci', example: 'Sertakan 3-5 kata kunci yang relevan.', exampleTranslation: 'Include 3-5 relevant keywords.' },
    { id: 'awv8', word: 'Ringkasan', translation: 'Summary', pronunciation: 'ring-kas-an', example: 'Ringkasan harus mencakup temuan utama.', exampleTranslation: 'Summary must include main findings.' }
  ],
  'aw-3': [
    { id: 'awv9', word: 'Kutipan', translation: 'Citation/Quote', pronunciation: 'ku-ti-pan', example: 'Kutipan langsung menggunakan tanda petik.', exampleTranslation: 'Direct quotes use quotation marks.' },
    { id: 'awv10', word: 'Daftar pustaka', translation: 'Bibliography/References', pronunciation: 'daf-tar pus-ta-ka', example: 'Daftar pustaka disusun alfabetis.', exampleTranslation: 'References are arranged alphabetically.' },
    { id: 'awv11', word: 'Parafrase', translation: 'Paraphrase', pronunciation: 'pa-ra-fra-se', example: 'Parafrase adalah menulis ulang dengan kata sendiri.', exampleTranslation: 'Paraphrase is rewriting in your own words.' },
    { id: 'awv12', word: 'Sumber', translation: 'Source', pronunciation: 'sum-ber', example: 'Cantumkan sumber yang dikutip.', exampleTranslation: 'Include the cited source.' }
  ],
  'aw-4': [
    { id: 'awv13', word: 'Kalimat efektif', translation: 'Effective sentence', pronunciation: 'ka-li-mat e-fek-tif', example: 'Kalimat efektif tidak bertele-tele.', exampleTranslation: 'Effective sentences are not wordy.' },
    { id: 'awv14', word: 'Objektif', translation: 'Objective', pronunciation: 'ob-jek-tif', example: 'Penulisan ilmiah harus objektif.', exampleTranslation: 'Scientific writing must be objective.' },
    { id: 'awv15', word: 'Lugas', translation: 'Straightforward', pronunciation: 'lu-gas', example: 'Gunakan bahasa yang lugas.', exampleTranslation: 'Use straightforward language.' }
  ],
  'aw-5': [
    { id: 'awv16', word: 'Plagiarisme', translation: 'Plagiarism', pronunciation: 'pla-gi-a-ris-me', example: 'Plagiarisme adalah pelanggaran etika.', exampleTranslation: 'Plagiarism is an ethical violation.' },
    { id: 'awv17', word: 'Integritas akademik', translation: 'Academic integrity', pronunciation: 'in-te-gri-tas a-ka-de-mik', example: 'Jaga integritas akademik dalam menulis.', exampleTranslation: 'Maintain academic integrity in writing.' },
    { id: 'awv18', word: 'Hak cipta', translation: 'Copyright', pronunciation: 'hak cip-ta', example: 'Hormati hak cipta karya orang lain.', exampleTranslation: 'Respect others\' copyright.' }
  ]
}

export default academicWritingMaterials
