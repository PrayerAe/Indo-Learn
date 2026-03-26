// Materi Pembelajaran untuk Kursus Penulisan Formal & Surat Resmi
// Konten lengkap tentang penulisan dokumen formal dalam Bahasa Indonesia

import type { LearningMaterial } from './learning-content'

export const formalWritingMaterials: LearningMaterial[] = [
  // Lesson 1: Surat Resmi dan Dinas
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
        content: 'Surat resmi adalah surat yang digunakan untuk keperluan formal atau kedinasan, baik oleh instansi pemerintah, perusahaan, maupun organisasi. Surat resmi memiliki format baku dan menggunakan bahasa Indonesia yang baku.'
      },
      {
        type: 'heading',
        content: 'B. Ciri-ciri Surat Resmi'
      },
      {
        type: 'list',
        content: 'Karakteristik surat resmi:',
        items: [
          'Menggunakan bahasa baku dan formal',
          'Memiliki nomor surat',
          'Menggunakan kop surat (untuk instansi/organisasi)',
          'Ada kepala surat, isi, dan penutup',
          'Mencantumkan tanggal, lampiran, dan perihal',
          'Ditandatangani oleh pejabat yang berwenang',
          'Menggunakan stempel resmi (jika ada)'
        ]
      },
      {
        type: 'heading',
        content: 'C. Struktur Surat Resmi'
      },
      {
        type: 'table',
        content: 'Bagian-bagian Surat Resmi',
        tableData: {
          header: ['Bagian', 'Isi', 'Keterangan'],
          rows: [
            ['Kop Surat', 'Logo, nama instansi, alamat, kontak', 'Di bagian atas'],
            ['Nomor Surat', 'Kode nomor urut surat', 'Format: 123/XX/I/2024'],
            ['Tanggal Surat', 'Tanggal pembuatan', 'Jakarta, 20 Januari 2024'],
            ['Lampiran', 'Jumlah dokumen yang dilampirkan', 'Lampiran: 2 lembar'],
            ['Perihal/Hal', 'Pokok isi surat', 'Perihal: Undangan Rapat'],
            ['Alamat Tujuan', 'Yth. + nama/jabatan penerima', 'Yth. Kepala Dinas...'],
            ['Salam Pembuka', 'Dengan hormat,', 'Diakhiri koma'],
            ['Isi Surat', 'Paragraf pembuka, inti, penutup', 'Minimal 3 paragraf'],
            ['Salam Penutup', 'Hormat kami,', 'Diakhiri koma'],
            ['Tanda Tangan', 'Nama, jabatan, NIP (jika ada)', 'Dengan stempel']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Format Penulisan Nomor Surat'
      },
      {
        type: 'example',
        content: 'Contoh Format Nomor Surat:\n\n1. Instansi Pemerintah:\n   Nomor: 123/UN.5.1/KP/2024\n   \n   Keterangan:\n   - 123: Nomor urut\n   - UN.5.1: Kode unit/instansi\n   - KP: Kode jenis surat (Kepegawaian)\n   - 2024: Tahun\n\n2. Perusahaan:\n   Nomor: 045/HRD-PT.ABC/I/2024\n   \n   Keterangan:\n   - 045: Nomor urut\n   - HRD: Departemen\n   - PT.ABC: Nama perusahaan\n   - I: Bulan (Januari)\n   - 2024: Tahun\n\n3. Organisasi:\n   Nomor: 001/PO/OSIS-SMAN1/2024\n   \n   Keterangan:\n   - 001: Nomor urut\n   - PO: Pengurus Osis\n   - OSIS-SMAN1: Organisasi\n   - 2024: Tahun'
      },
      {
        type: 'heading',
        content: 'E. Penulisan Alamat Tujuan'
      },
      {
        type: 'table',
        content: 'Format Alamat yang Benar vs Salah',
        tableData: {
          header: ['Salah', 'Benar', 'Keterangan'],
          rows: [
            ['Kepada Yth.', 'Yth.', 'Tidak perlu "Kepada"'],
            ['Yth: Bapak', 'Yth. Bapak', 'Gunakan titik, bukan titik dua'],
            ['Kepada Yth. Bpk.', 'Yth. Bapak', 'Tulis lengkap "Bapak"'],
            ['YTH. DIREKTUR', 'Yth. Direktur', 'Bukan huruf kapital semua']
          ]
        }
      },
      {
        type: 'heading',
        content: 'F. Contoh Surat Resmi Lengkap'
      },
      {
        type: 'example',
        content: '[KOP SURAT]\nSMA NEGERI 1 JAKARTA\nJl. Pendidikan No. 1, Jakarta Pusat\nTelepon: (021) 1234567 | Email: info@sman1jkt.sch.id\n═══════════════════════════════════════════════\n\nNomor    : 025/UN/SMAN1-JKT/I/2024\nLampiran : 1 lembar\nPerihal  : Undangan Rapat Orang Tua\n\n                                       Jakarta, 20 Januari 2024\n\nYth. Bapak/Ibu Orang Tua/Wali Murid\nKelas XII IPA 1\ndi Tempat\n\nDengan hormat,\n\n      Sehubungan dengan persiapan Ujian Nasional tahun ajaran 2023/2024, kami mengundang Bapak/Ibu untuk menghadiri rapat yang akan dilaksanakan pada:\n\n      Hari/Tanggal  : Sabtu, 27 Januari 2024\n      Waktu         : Pukul 09.00 – selesai\n      Tempat        : Aula SMA Negeri 1 Jakarta\n      Acara         : Sosialisasi persiapan Ujian Nasional\n\n      Mengingat pentingnya acara ini, kami mengharapkan kehadiran Bapak/Ibu tepat waktu. Demikian undangan ini kami sampaikan. Atas perhatian dan kehadirannya, kami ucapkan terima kasih.\n\n                                       Hormat kami,\n                                       Kepala Sekolah,\n\n                                       [tanda tangan]\n                                       [stempel]\n\n                                       Drs. Ahmad Wijaya, M.Pd.\n                                       NIP 196512341990031001'
      },
      {
        type: 'tip',
        content: 'Tips Menulis Surat Resmi:\n1. Gunakan kalimat yang singkat, jelas, dan padat\n2. Hindari pengulangan kata yang tidak perlu\n3. Periksa ejaan dan tanda baca sebelum mengirim\n4. Gunakan kata sapaan yang tepat sesuai jabatan\n5. Jangan lupa mencantumkan tanggal dan nomor surat'
      },
      {
        type: 'warning',
        content: 'Kesalahan Umum:\n❌ "Bersama ini kami beritahukan..." (bertele-tele)\n✓ "Kami menginformasikan bahwa..."\n\n❌ "Demikian surat ini kami buat..." (tidak perlu)\n✓ "Demikian kami sampaikan."\n\n❌ "Atas perhatian dan kerja samanya diucapkan terima kasih."\n✓ "Atas perhatiannya, kami ucapkan terima kasih."'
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
        content: 'Proposal adalah dokumen tertulis yang berisi rencana kegiatan yang diajukan kepada pihak tertentu untuk mendapatkan persetujuan, dukungan, atau dana. Proposal harus disusun secara sistematis, jelas, dan meyakinkan.'
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Proposal'
      },
      {
        type: 'table',
        content: 'Tipe Proposal',
        tableData: {
          header: ['Jenis', 'Keterangan', 'Contoh'],
          rows: [
            ['Proposal Kegiatan', 'Rencana pelaksanaan acara/kegiatan', 'Proposal seminar, bakti sosial'],
            ['Proposal Bisnis', 'Rencana usaha atau kerjasama', 'Proposal investasi, kemitraan'],
            ['Proposal Penelitian', 'Rencana penelitian ilmiah', 'Proposal skripsi, hibah riset'],
            ['Proposal Sponsorship', 'Pengajuan dukungan sponsor', 'Proposal event, lomba']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Struktur Proposal Kegiatan'
      },
      {
        type: 'table',
        content: 'Bagian-bagian Proposal',
        tableData: {
          header: ['Bagian', 'Isi'],
          rows: [
            ['Judul/Nama Kegiatan', 'Nama acara yang jelas dan menarik'],
            ['Latar Belakang', 'Alasan mengapa kegiatan perlu dilakukan'],
            ['Tujuan', 'Apa yang ingin dicapai (umum & khusus)'],
            ['Manfaat', 'Keuntungan bagi peserta/masyarakat'],
            ['Tema', 'Topik utama kegiatan'],
            ['Sasaran/Peserta', 'Siapa target kegiatan'],
            ['Waktu dan Tempat', 'Kapan dan di mana kegiatan dilaksanakan'],
            ['Susunan Acara', 'Rundown/jadwal kegiatan'],
            ['Susunan Panitia', 'Struktur organisasi pelaksana'],
            ['Anggaran/RAB', 'Rincian biaya yang diperlukan'],
            ['Penutup', 'Harapan dan permohonan dukungan']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Menulis Latar Belakang yang Baik'
      },
      {
        type: 'list',
        content: 'Komponen latar belakang:',
        items: [
          'Situasi/kondisi saat ini (masalah yang ada)',
          'Dampak jika masalah tidak ditangani',
          'Solusi yang ditawarkan (kegiatan ini)',
          'Alasan mengapa solusi ini tepat',
          'Didukung data/fakta yang relevan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Latar Belakang:\n\n"Kesadaran masyarakat Indonesia tentang pentingnya literasi masih tergolong rendah. Berdasarkan data UNESCO, indeks minat baca masyarakat Indonesia hanya 0,001% atau satu dari 1.000 orang yang memiliki minat baca serius.\n\nRendahnya minat baca berdampak pada kualitas sumber daya manusia dan daya saing bangsa di tingkat global. Oleh karena itu, diperlukan upaya nyata untuk meningkatkan literasi masyarakat, khususnya generasi muda.\n\nMenanggapi kondisi tersebut, OSIS SMA Negeri 1 Jakarta bermaksud menyelenggarakan kegiatan \'Festival Literasi 2024\' sebagai upaya menumbuhkan minat baca di kalangan pelajar dan masyarakat umum."'
      },
      {
        type: 'heading',
        content: 'E. Menyusun Rincian Anggaran Biaya (RAB)'
      },
      {
        type: 'example',
        content: 'Contoh Format RAB:\n\n╔════════════════════════════════════════════════════════════╗\n║ RINCIAN ANGGARAN BIAYA KEGIATAN FESTIVAL LITERASI 2024    ║\n╠════╦════════════════════════╦══════╦══════════╦═══════════╣\n║ No ║ Uraian                 ║ Vol. ║ Harga    ║ Jumlah    ║\n╠════╬════════════════════════╬══════╬══════════╬═══════════╣\n║ A. ║ SEKRETARIAT            ║      ║          ║           ║\n║ 1  ║ Proposal (fotokopi)    ║ 20   ║    5.000 ║   100.000 ║\n║ 2  ║ Sertifikat             ║ 100  ║    3.000 ║   300.000 ║\n║ 3  ║ ATK                    ║ 1 pkt║  200.000 ║   200.000 ║\n╠════╬════════════════════════╬══════╬══════════╬═══════════╣\n║ B. ║ KONSUMSI               ║      ║          ║           ║\n║ 1  ║ Snack peserta          ║ 100  ║   15.000 ║ 1.500.000 ║\n║ 2  ║ Makan siang panitia    ║ 20   ║   25.000 ║   500.000 ║\n╠════╬════════════════════════╬══════╬══════════╬═══════════╣\n║ C. ║ PERLENGKAPAN           ║      ║          ║           ║\n║ 1  ║ Spanduk                ║ 2    ║  150.000 ║   300.000 ║\n║ 2  ║ Backdrop               ║ 1    ║  500.000 ║   500.000 ║\n╠════╩════════════════════════╩══════╩══════════╬═══════════╣\n║                              TOTAL            ║ 3.400.000 ║\n╚═══════════════════════════════════════════════╩═══════════╝\n\nTerbilang: Tiga juta empat ratus ribu rupiah'
      },
      {
        type: 'heading',
        content: 'F. Tips Proposal Sponsorship'
      },
      {
        type: 'list',
        content: 'Yang harus ada dalam proposal sponsorship:',
        items: [
          'Profil penyelenggara yang kredibel',
          'Keuntungan/manfaat bagi sponsor (exposure, branding)',
          'Paket sponsorship dengan tingkatan (platinum, gold, silver)',
          'Jumlah peserta/pengunjung yang diharapkan',
          'Media publikasi dan jangkauannya',
          'Kontraprestasi yang jelas (logo di spanduk, booth, dll)',
          'Deadline konfirmasi sponsorship'
        ]
      },
      {
        type: 'tip',
        content: 'Tips Membuat Proposal Menarik:\n1. Gunakan desain yang profesional dan rapi\n2. Sertakan data/fakta pendukung yang valid\n3. Buat ringkasan eksekutif di awal\n4. Jelaskan manfaat bagi pembaca proposal\n5. Gunakan bahasa yang persuasif tapi tetap formal\n6. Lampirkan portofolio kegiatan sebelumnya (jika ada)'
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
        content: 'Laporan adalah dokumen yang berisi informasi tentang suatu kegiatan, peristiwa, atau hasil kerja yang disampaikan kepada pihak yang berkepentingan. Laporan harus disusun secara sistematis, faktual, dan objektif.'
      },
      {
        type: 'heading',
        content: 'B. Jenis-jenis Laporan'
      },
      {
        type: 'table',
        content: 'Tipe Laporan',
        tableData: {
          header: ['Jenis', 'Keterangan', 'Contoh'],
          rows: [
            ['Laporan Kegiatan', 'Hasil pelaksanaan suatu acara', 'Laporan seminar, pelatihan'],
            ['Laporan Pertanggungjawaban (LPJ)', 'Akuntabilitas penggunaan dana/tugas', 'LPJ keuangan, LPJ organisasi'],
            ['Laporan Berkala', 'Laporan rutin per periode', 'Laporan bulanan, tahunan'],
            ['Laporan Penelitian', 'Hasil penelitian ilmiah', 'Laporan skripsi, riset'],
            ['Laporan Perjalanan Dinas', 'Hasil perjalanan kerja', 'Laporan kunjungan kerja']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Struktur Laporan Kegiatan'
      },
      {
        type: 'table',
        content: 'Bagian-bagian Laporan',
        tableData: {
          header: ['Bagian', 'Isi'],
          rows: [
            ['Halaman Judul', 'Judul laporan, nama pembuat, tanggal'],
            ['Kata Pengantar', 'Ucapan syukur dan terima kasih'],
            ['Daftar Isi', 'Navigasi halaman'],
            ['BAB I Pendahuluan', 'Latar belakang, tujuan, manfaat'],
            ['BAB II Pelaksanaan', 'Waktu, tempat, peserta, rundown'],
            ['BAB III Hasil', 'Capaian, dokumentasi, feedback'],
            ['BAB IV Evaluasi', 'Analisis, kendala, pembelajaran'],
            ['BAB V Penutup', 'Kesimpulan dan saran'],
            ['Lampiran', 'Dokumentasi, keuangan, daftar hadir']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Laporan Pertanggungjawaban (LPJ)'
      },
      {
        type: 'list',
        content: 'Komponen LPJ yang wajib:',
        items: [
          'Identitas kegiatan (nama, tanggal, tempat)',
          'Tujuan yang sudah ditetapkan',
          'Realisasi kegiatan (apa yang terlaksana)',
          'Perbandingan target vs realisasi',
          'Laporan keuangan (anggaran vs realisasi)',
          'Kendala dan solusi yang dilakukan',
          'Bukti-bukti pendukung (kuitansi, foto, dll)',
          'Rekomendasi untuk kegiatan selanjutnya'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Format Laporan Keuangan:\n\n╔════════════════════════════════════════════════════════════╗\n║        LAPORAN REALISASI ANGGARAN KEGIATAN                ║\n║             FESTIVAL LITERASI 2024                        ║\n╠════╦════════════════════╦════════════╦════════════╦═══════╣\n║ No ║ Uraian             ║ Anggaran   ║ Realisasi  ║ Selisih║\n╠════╬════════════════════╬════════════╬════════════╬═══════╣\n║ 1  ║ Sekretariat        ║    600.000 ║    580.000 ║  20.000║\n║ 2  ║ Konsumsi           ║  2.000.000 ║  1.950.000 ║  50.000║\n║ 3  ║ Perlengkapan       ║    800.000 ║    870.000 ║ -70.000║\n╠════╩════════════════════╬════════════╬════════════╬═══════╣\n║                  TOTAL  ║  3.400.000 ║  3.400.000 ║      0 ║\n╚═════════════════════════╩════════════╩════════════╩═══════╝\n\nKeterangan:\n- Dana dari sponsor: Rp2.500.000\n- Iuran panitia: Rp900.000\n- Total dana: Rp3.400.000\n- Sisa dana: Rp0 (digunakan seluruhnya)'
      },
      {
        type: 'heading',
        content: 'E. Menulis Evaluasi yang Baik'
      },
      {
        type: 'list',
        content: 'Aspek yang dievaluasi:',
        items: [
          'Ketercapaian tujuan (tercapai/tidak, persentase)',
          'Kesesuaian dengan rencana (waktu, anggaran, peserta)',
          'Kendala yang dihadapi dan cara mengatasinya',
          'Hal-hal positif yang patut dipertahankan',
          'Hal-hal yang perlu diperbaiki',
          'Pelajaran yang dapat diambil (lesson learned)',
          'Rekomendasi untuk kegiatan serupa di masa depan'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Evaluasi:\n\n"Secara keseluruhan, kegiatan Festival Literasi 2024 dapat dikatakan BERHASIL dengan tingkat ketercapaian tujuan sebesar 90%.\n\nHal Positif:\n1. Jumlah peserta melebihi target (120 dari target 100)\n2. Narasumber menyampaikan materi dengan baik\n3. Antusiasme peserta sangat tinggi\n\nKendala:\n1. Ruangan kurang luas untuk jumlah peserta\n   Solusi: Menambah kursi dan membuka overflow room\n2. Keterlambatan pengiriman merchandise\n   Solusi: Merchandise dikirim ke alamat peserta setelah acara\n\nRekomendasi:\n1. Untuk kegiatan serupa, pilih venue yang lebih besar\n2. Pesan merchandise minimal 2 minggu sebelum acara\n3. Sediakan live streaming untuk peserta online"'
      },
      {
        type: 'tip',
        content: 'Tips Menulis Laporan:\n1. Tulis secara kronologis (berurutan waktu)\n2. Gunakan data dan fakta, bukan opini\n3. Sertakan bukti visual (foto, grafik)\n4. Jujur tentang kendala yang dihadapi\n5. Berikan rekomendasi yang konstruktif\n6. Pastikan angka-angka sudah dicek ulang'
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
        content: 'Email adalah alat komunikasi utama dalam dunia kerja dan akademik. Kemampuan menulis email profesional menunjukkan kompetensi dan kredibilitas seseorang. Email yang baik harus jelas, ringkas, dan sopan.'
      },
      {
        type: 'heading',
        content: 'B. Komponen Email Profesional'
      },
      {
        type: 'table',
        content: 'Bagian-bagian Email',
        tableData: {
          header: ['Komponen', 'Fungsi', 'Tips'],
          rows: [
            ['To (Kepada)', 'Penerima utama', 'Pastikan alamat email benar'],
            ['Cc (Carbon Copy)', 'Penerima tembusan', 'Untuk yang perlu tahu'],
            ['Bcc (Blind Carbon Copy)', 'Tembusan tersembunyi', 'Penerima lain tidak melihat'],
            ['Subject', 'Judul/pokok email', 'Jelas dan spesifik'],
            ['Salam Pembuka', 'Pembukaan', 'Dengan hormat, / Yth. ...'],
            ['Isi Email', 'Pesan utama', 'Singkat, jelas, to the point'],
            ['Salam Penutup', 'Penutup', 'Hormat saya, / Terima kasih,'],
            ['Tanda Tangan', 'Identitas pengirim', 'Nama, jabatan, kontak'],
            ['Attachment', 'Lampiran file', 'Sebut nama file di body email']
          ]
        }
      },
      {
        type: 'heading',
        content: 'C. Menulis Subject yang Efektif'
      },
      {
        type: 'table',
        content: 'Subject Baik vs Buruk',
        tableData: {
          header: ['Buruk', 'Baik', 'Alasan'],
          rows: [
            ['Halo', 'Permohonan Izin Cuti 20-22 Jan', 'Spesifik dan informatif'],
            ['PENTING!!!', 'Urgent: Revisi Proposal Deadline Hari Ini', 'Profesional, tetap jelas'],
            ['(kosong)', 'Konfirmasi Kehadiran Rapat 25 Jan', 'Mudah dicari dan dipahami'],
            ['Tanya', 'Pertanyaan: Jadwal Sidang Skripsi Sem. Genap', 'Lengkap dan jelas']
          ]
        }
      },
      {
        type: 'heading',
        content: 'D. Struktur Isi Email'
      },
      {
        type: 'list',
        content: 'Pola penulisan isi email:',
        items: [
          'Paragraf 1: Salam dan perkenalan (jika perlu) + tujuan email',
          'Paragraf 2-3: Isi/detail informasi yang ingin disampaikan',
          'Paragraf terakhir: Tindak lanjut yang diharapkan + ucapan terima kasih',
          'Gunakan bullet points untuk informasi yang banyak',
          'Satu email = satu topik utama'
        ]
      },
      {
        type: 'example',
        content: 'Contoh Email Permohonan Izin:\n\n──────────────────────────────────────────────\nTo: hrd@perusahaan.com\nCc: manager.divisi@perusahaan.com\nSubject: Permohonan Izin Cuti Tahunan 20-22 Januari 2024\n──────────────────────────────────────────────\n\nYth. Bapak/Ibu HRD,\n\nDengan hormat,\n\nSaya yang bertanda tangan di bawah ini:\nNama    : Ahmad Fauzi\nNIK     : 12345\nJabatan : Staff Marketing\nDivisi  : Marketing Communication\n\nBermaksud mengajukan permohonan cuti tahunan selama 3 (tiga) hari kerja, dengan rincian sebagai berikut:\n• Tanggal cuti: 20 – 22 Januari 2024\n• Alasan: Keperluan keluarga (pernikahan adik)\n\nSelama saya cuti, tugas-tugas saya akan didelegasikan kepada Sdr. Budi Santoso (ext. 123).\n\nDemikian permohonan ini saya ajukan. Besar harapan saya agar permohonan ini dapat dikabulkan. Atas perhatian dan persetujuannya, saya ucapkan terima kasih.\n\nHormat saya,\n\nAhmad Fauzi\nStaff Marketing | PT Maju Bersama\nTelp: 021-1234567 ext. 456\nEmail: ahmad.fauzi@perusahaan.com'
      },
      {
        type: 'heading',
        content: 'E. Contoh Email Berbagai Keperluan'
      },
      {
        type: 'example',
        content: 'Contoh Email Mengirim Lampiran:\n\n──────────────────────────────────────────────\nSubject: Pengiriman Proposal Kerjasama PT ABC - PT XYZ\n──────────────────────────────────────────────\n\nYth. Bapak Direktur PT XYZ,\n\nDengan hormat,\n\nMenindaklanjuti pertemuan kita pada tanggal 15 Januari 2024, bersama email ini saya kirimkan proposal kerjasama sebagaimana yang telah kita diskusikan.\n\nTerlampir:\n1. Proposal_Kerjasama_ABC_XYZ.pdf (5 halaman)\n2. Company_Profile_PT_ABC.pdf (10 halaman)\n\nMohon kesediaannya untuk menelaah proposal tersebut. Jika ada hal yang perlu didiskusikan lebih lanjut, saya siap untuk melakukan presentasi atau meeting lanjutan sesuai waktu yang Bapak tentukan.\n\nTerima kasih atas perhatian dan kerja samanya.\n\nHormat saya,\n\n[Nama]\n[Jabatan]'
      },
      {
        type: 'heading',
        content: 'F. Etika Email Profesional'
      },
      {
        type: 'table',
        content: 'Do and Don\'t Email',
        tableData: {
          header: ['Do (Lakukan)', 'Don\'t (Hindari)'],
          rows: [
            ['Balas email dalam 24-48 jam', 'Membiarkan email tidak dibalas berhari-hari'],
            ['Gunakan bahasa formal dan sopan', 'Menggunakan bahasa gaul atau singkatan (btw, thx)'],
            ['Periksa ejaan sebelum kirim', 'Mengirim email dengan typo/kesalahan'],
            ['Gunakan subject yang jelas', 'Subject kosong atau tidak relevan'],
            ['Sertakan tanda tangan profesional', 'Email tanpa identitas pengirim'],
            ['Cc pihak yang relevan', 'Cc terlalu banyak orang yang tidak perlu'],
            ['Sebut nama lampiran di body', 'Mengirim lampiran tanpa penjelasan'],
            ['Baca ulang sebelum kirim', 'Kirim email saat emosi']
          ]
        }
      },
      {
        type: 'heading',
        content: 'G. Email Follow-up'
      },
      {
        type: 'example',
        content: 'Contoh Email Follow-up:\n\n──────────────────────────────────────────────\nSubject: Follow-up: Proposal Kerjasama PT ABC - PT XYZ\n──────────────────────────────────────────────\n\nYth. Bapak Direktur,\n\nDengan hormat,\n\nSaya ingin menindaklanjuti email saya sebelumnya pada tanggal 18 Januari 2024 mengenai proposal kerjasama yang telah saya kirimkan.\n\nApakah Bapak sudah sempat menelaah proposal tersebut? Jika ada pertanyaan atau memerlukan informasi tambahan, saya dengan senang hati siap untuk berdiskusi lebih lanjut.\n\nMohon konfirmasinya jika Bapak berkenan untuk mengadakan pertemuan lanjutan.\n\nTerima kasih atas perhatiannya.\n\nHormat saya,\n[Nama]'
      },
      {
        type: 'tip',
        content: 'Tips Tambahan:\n1. Gunakan alamat email profesional (nama@domain, bukan nama_lucu@...)\n2. Hindari huruf KAPITAL di body email (terkesan marah)\n3. Jangan gunakan emoji dalam email formal\n4. Reply All hanya jika memang perlu semua orang tahu\n5. Forward email hanya dengan izin atau jika diperlukan\n6. Hapus bagian email yang tidak perlu saat reply'
      },
      {
        type: 'warning',
        content: 'Kesalahan Fatal:\n❌ Mengirim email ke orang yang salah (selalu periksa alamat!)\n❌ Membalas email sensitif ke semua (Reply All)\n❌ Lupa melampirkan file yang disebutkan\n❌ Mengirim email saat marah atau emosi\n❌ Tidak proofread sebelum mengirim'
      }
    ]
  }
]

// Lessons 5-8 tambahan
const formalWritingMaterialsExtra: LearningMaterial[] = [
  {
    id: 'fw-mat-5',
    lessonId: 'fw-5',
    title: 'Menulis Notulen dan Berita Acara',
    content: [
      { type: 'heading', content: 'A. Pengertian Notulen Rapat' },
      { type: 'text', content: 'Notulen adalah catatan resmi hasil rapat yang mencakup semua pembahasan, keputusan, dan tindak lanjut yang disepakati. Notulen berfungsi sebagai bukti tertulis dan panduan pelaksanaan keputusan.' },
      { type: 'heading', content: 'B. Komponen Notulen yang Lengkap' },
      { type: 'list', content: 'Komponen wajib notulen:', items: [
        'Judul: "NOTULEN RAPAT [nama rapat]"',
        'Hari, tanggal, dan waktu rapat',
        'Tempat/lokasi pelaksanaan',
        'Pemimpin rapat (ketua/moderator)',
        'Notulis (pencatat)',
        'Peserta hadir dan tidak hadir',
        'Agenda rapat',
        'Hasil pembahasan per agenda',
        'Keputusan dan kesimpulan',
        'Tindak lanjut (action items) beserta penanggung jawab',
        'Tanda tangan pimpinan rapat dan notulis'
      ]},
      { type: 'example', content: 'Format Notulen Rapat:\n\nNOTULEN RAPAT\nDivisi Pemasaran PT Maju Bersama\n\nHari/Tanggal : Senin, 15 April 2024\nWaktu        : Pukul 09.00 – 11.00 WIB\nTempat       : Ruang Rapat Lantai 3\nPemimpin     : Budi Santoso (Manajer Pemasaran)\nNotulis      : Rina Dewi\n\nPeserta Hadir: 1. Budi Santoso, 2. Ahmad Fauzi, 3. Siti Rahayu\nTidak Hadir : 1. Dono Prasetyo (izin sakit)\n\nAgenda:\n1. Evaluasi target penjualan Q1 2024\n2. Rencana kampanye Q2 2024\n\nHasil Pembahasan:\n[Agenda 1] Target Q1 tercapai 87%. Kekurangan 13% disebabkan...\n\nKeputusan:\n1. Tim akan meningkatkan kunjungan pelanggan menjadi 5x/minggu\n2. Peluncuran produk baru dijadwalkan 1 Mei 2024\n\nTindak Lanjut:\nNo | Kegiatan | Penanggung Jawab | Tenggat\n1  | Buat proposal kampanye | Ahmad | 20 April\n2  | Survei pasar | Siti | 25 April\n\nMengetahui,         Notulis,\nBudi Santoso       Rina Dewi' },
      { type: 'heading', content: 'C. Berita Acara vs Notulen' },
      { type: 'table', content: 'Perbedaan Berita Acara dan Notulen', tableData: {
        header: ['Aspek', 'Notulen', 'Berita Acara'],
        rows: [
          ['Isi', 'Proses dan keputusan rapat', 'Fakta kejadian/serah terima'],
          ['Sifat', 'Catatan rapat', 'Dokumen hukum/administratif'],
          ['Format', 'Lebih fleksibel', 'Lebih formal dan baku'],
          ['Penggunaan', 'Internal rapat', 'Serah terima, acara resmi'],
          ['Kekuatan hukum', 'Lebih rendah', 'Lebih kuat sebagai bukti']
        ]
      }},
      { type: 'example', content: 'Contoh Berita Acara Serah Terima:\n\nBERITA ACARA SERAH TERIMA\nNomor: 001/BA-ST/IV/2024\n\nPada hari ini, Senin, tanggal 15 April 2024, bertempat di Kantor Dinas Pendidikan Kota Bandung, kami yang bertanda tangan di bawah ini:\n\nPihak Pertama:\nNama  : Dr. Ahmad Yusuf, M.Pd.\nJabatan: Kepala Dinas Pendidikan\n\nPihak Kedua:\nNama  : Budi Hartono, S.T.\nJabatan: Kepala SMP Negeri 5\n\nmenyatakan telah melakukan serah terima 30 unit komputer dengan kondisi baik...\n\nDemikian berita acara ini dibuat untuk dipergunakan sebagaimana mestinya.\n\nPihak Pertama,          Pihak Kedua,\n[TTD]                   [TTD]' },
      { type: 'tip', content: 'Tips menulis notulen yang efektif:\n• Siapkan template sebelum rapat dimulai\n• Catat poin-poin penting, bukan kata per kata\n• Segera finalisasi notulen maksimal 1x24 jam setelah rapat\n• Kirimkan ke semua peserta untuk konfirmasi sebelum ditandatangani\n• Arsipkan dengan sistem penomoran yang jelas' }
    ]
  },
  {
    id: 'fw-mat-6',
    lessonId: 'fw-6',
    title: 'Laporan Formal dan Laporan Kegiatan',
    content: [
      { type: 'heading', content: 'A. Jenis-jenis Laporan Formal' },
      { type: 'table', content: 'Jenis Laporan di Indonesia', tableData: {
        header: ['Jenis Laporan', 'Isi', 'Contoh'],
        rows: [
          ['Laporan Kegiatan', 'Dokumentasi pelaksanaan suatu acara', 'Laporan seminar, perkemahan'],
          ['Laporan Keuangan', 'Rekapitulasi pemasukan dan pengeluaran', 'Laporan keuangan bulanan'],
          ['Laporan Penelitian', 'Hasil penelitian/studi', 'Skripsi, tesis, laporan PKL'],
          ['Laporan Perjalanan Dinas', 'Hasil kunjungan/perjalanan resmi', 'Laporan kunjungan ke daerah'],
          ['Laporan Tahunan', 'Pencapaian dan evaluasi satu tahun', 'Laporan tahunan perusahaan'],
          ['Laporan Insiden', 'Kejadian khusus atau masalah', 'Laporan kecelakaan kerja']
        ]
      }},
      { type: 'heading', content: 'B. Struktur Laporan Kegiatan' },
      { type: 'list', content: 'Komponen laporan kegiatan:', items: [
        '1. Halaman Judul: nama kegiatan, penyelenggara, tanggal, tempat',
        '2. Kata Pengantar: ucapan syukur dan terima kasih',
        '3. Daftar Isi: navigasi laporan',
        '4. BAB I Pendahuluan: latar belakang, tujuan, manfaat',
        '5. BAB II Pelaksanaan: waktu, tempat, peserta, susunan acara',
        '6. BAB III Hasil dan Pembahasan: capaian, hambatan, evaluasi',
        '7. BAB IV Penutup: kesimpulan dan rekomendasi',
        '8. Lampiran: foto, daftar hadir, anggaran'
      ]},
      { type: 'heading', content: 'C. Bahasa Laporan yang Formal dan Objektif' },
      { type: 'table', content: 'Bahasa Informal vs Formal dalam Laporan', tableData: {
        header: ['Informal', 'Formal'],
        rows: [
          ['"Acaranya sukses banget"', '"Kegiatan berlangsung dengan baik dan mencapai target yang ditetapkan."'],
          ['"Pesertanya banyak"', '"Kegiatan diikuti oleh 250 peserta dari 15 institusi."'],
          ['"Ada masalah sedikit"', '"Terdapat kendala teknis pada sesi kedua berupa gangguan listrik selama 15 menit."'],
          ['"Kami senang bisa..."', '"Penyelenggara menyampaikan apresiasi atas partisipasi seluruh peserta."']
        ]
      }},
      { type: 'example', content: 'Contoh paragraf laporan kegiatan yang baik:\n\nBAB III HASIL DAN PEMBAHASAN\n\nA. Capaian Kegiatan\nKegiatan Seminar Nasional Pendidikan 2024 yang diselenggarakan pada 10-11 Maret 2024 di Aula Universitas X berjalan sesuai rencana. Dari target 200 peserta, terdaftar 247 peserta aktif dengan tingkat kehadiran 94,3%. Seluruh narasumber hadir tepat waktu dan menyampaikan materi sesuai jadwal yang ditetapkan.\n\nB. Hambatan dan Solusi\nTerdapat kendala teknis berupa kegagalan sistem registrasi online pada hari pertama sehingga sebagian peserta perlu melakukan pendaftaran manual. Masalah ini telah diatasi dengan penambahan meja registrasi dan perpanjangan waktu pendaftaran selama 30 menit.' },
      { type: 'tip', content: 'Hal penting dalam laporan:\n• Gunakan data dan angka konkret, hindari pernyataan samar\n• Sertakan lampiran foto sebagai bukti visual pelaksanaan\n• Laporan keuangan harus balance (pemasukan = pengeluaran + saldo)\n• Kirimkan laporan maksimal 2 minggu setelah kegiatan selesai' }
    ]
  },
  {
    id: 'fw-mat-7',
    lessonId: 'fw-7',
    title: 'Proposal Kegiatan dan Penelitian',
    content: [
      { type: 'heading', content: 'A. Pengertian dan Tujuan Proposal' },
      { type: 'text', content: 'Proposal adalah rencana tertulis yang diajukan untuk mendapatkan persetujuan, dukungan, atau pendanaan. Proposal harus mampu meyakinkan pembaca bahwa kegiatan/penelitian layak dilaksanakan.' },
      { type: 'heading', content: 'B. Komponen Proposal Kegiatan' },
      { type: 'list', content: 'Struktur proposal kegiatan:', items: [
        '1. Halaman Judul',
        '2. Latar Belakang — mengapa kegiatan ini diperlukan',
        '3. Tujuan — apa yang ingin dicapai',
        '4. Manfaat — siapa yang akan mendapat manfaat',
        '5. Sasaran Peserta — siapa target peserta',
        '6. Waktu dan Tempat Pelaksanaan',
        '7. Susunan Panitia',
        '8. Susunan Acara / Rundown',
        '9. Rencana Anggaran Biaya (RAB)',
        '10. Penutup dan Lembar Pengesahan'
      ]},
      { type: 'heading', content: 'C. Rencana Anggaran Biaya (RAB)' },
      { type: 'example', content: 'Contoh format RAB:\n\nRENCANA ANGGARAN BIAYA\nSeminar Nasional Pendidikan 2024\n\nNo | Uraian              | Satuan | Jumlah | Harga Satuan | Total\n1  | Sewa Aula          | hari   | 2      | Rp 5.000.000 | Rp 10.000.000\n2  | Konsumsi peserta   | orang  | 250    | Rp 50.000    | Rp 12.500.000\n3  | Honor narasumber   | orang  | 5      | Rp 2.000.000 | Rp 10.000.000\n4  | Spanduk dan materi | paket  | 1      | Rp 3.000.000 | Rp  3.000.000\n5  | Dokumentasi        | paket  | 1      | Rp 2.000.000 | Rp  2.000.000\n\nTotal Anggaran: Rp 37.500.000\nSumber Dana: Sponsorship + Tiket Peserta' },
      { type: 'heading', content: 'D. Bahasa Persuasif dalam Proposal' },
      { type: 'table', content: 'Frasa Persuasif dalam Proposal', tableData: {
        header: ['Konteks', 'Frasa yang Efektif'],
        rows: [
          ['Urgensi kegiatan', '"Mengingat pentingnya... maka perlu dilaksanakan..."'],
          ['Dampak positif', '"Kegiatan ini diharapkan dapat memberikan kontribusi nyata terhadap..."'],
          ['Meminta dukungan', '"Kami mohon bantuan dan dukungan Bapak/Ibu demi terlaksananya..."'],
          ['Menutup proposal', '"Demikian proposal ini kami buat. Atas perhatian dan dukungannya, kami ucapkan terima kasih."']
        ]
      }},
      { type: 'tip', content: 'Kiat proposal yang diterima:\n• Latar belakang harus kuat dan didukung data/fakta\n• RAB harus realistis — jangan terlalu murah atau terlalu mahal\n• Jelaskan manfaat bagi pemberi dana/izin secara eksplisit\n• Tanda tangan pejabat yang berwenang memberikan legitimasi\n• Kirimkan jauh sebelum batas waktu (minimal 2-4 minggu sebelum kegiatan)' }
    ]
  },
  {
    id: 'fw-mat-8',
    lessonId: 'fw-8',
    title: 'Surat Keputusan dan Dokumen Hukum',
    content: [
      { type: 'heading', content: 'A. Bahasa Hukum (Bahasa Yuridis) Indonesia' },
      { type: 'text', content: 'Bahasa hukum Indonesia memiliki ciri khas tersendiri: sangat formal, tidak ambigu, menggunakan istilah teknis, dan kalimat panjang yang terstruktur. Tujuannya adalah kepastian hukum.' },
      { type: 'list', content: 'Ciri bahasa hukum Indonesia:', items: [
        'Menggunakan kata-kata latin atau Belanda yang telah diadopsi: "sah demi hukum", "actio"',
        'Kalimat panjang dengan banyak anak kalimat',
        'Penggunaan kata "bahwa" untuk memulai konsideran',
        'Penggunaan "Mengingat", "Menimbang", "Memutuskan"',
        'Kalimat pasif: "ditetapkan", "diputuskan", "dinyatakan"',
        'Nomor dan tanggal selalu tercantum secara lengkap'
      ]},
      { type: 'heading', content: 'B. Surat Keputusan (SK): Struktur' },
      { type: 'example', content: 'Struktur Surat Keputusan:\n\nKEPUTUSAN KEPALA SMA NEGERI 1 BANDUNG\nNomor: 045/SMAN1-Bdg/SK/IV/2024\n\nTENTANG\nPENGANGKATAN PENGURUS OSIS\nTAHUN PELAJARAN 2024/2025\n\nKEPALA SMA NEGERI 1 BANDUNG,\n\nMenimbang: a. bahwa dalam rangka pembinaan kesiswaan, perlu\n               dibentuk kepengurusan OSIS;\n            b. bahwa siswa yang namanya tersebut di bawah ini\n               dipandang cakap dan mampu;\n\nMengingat:  1. Undang-Undang Nomor 20 Tahun 2003 tentang Sisdiknas;\n            2. Peraturan Menteri Pendidikan...;\n\nMEMUTUSKAN:\n\nMenetapkan: KEPUTUSAN KEPALA SEKOLAH TENTANG...\n\nKESATU   : Mengangkat siswa yang namanya tersebut...\nKEDUA    : Keputusan ini berlaku sejak tanggal ditetapkan...\nKETIGA   : Apabila dikemudian hari terdapat kekeliruan...\n\nDitetapkan di: Bandung\nPada tanggal : 1 April 2024\n\nKepala Sekolah,\n\nDr. Ahmad Basuki, M.Pd.\nNIP. 197205141998031001' },
      { type: 'heading', content: 'C. Surat Kuasa' },
      { type: 'example', content: 'Format Surat Kuasa Sederhana:\n\nSURAT KUASA\nNomor: —\n\nYang bertanda tangan di bawah ini:\nNama  : Budi Santoso\nNIK   : 3273012345678901\nAlamat: Jl. Merdeka No. 10, Bandung\n\nSelanjutnya disebut Pemberi Kuasa\n\nmemberikan kuasa penuh kepada:\nNama  : Siti Rahayu\nNIK   : 3273019876543210\nAlamat: Jl. Pahlawan No. 5, Bandung\n\nSelanjutnya disebut Penerima Kuasa\n\nuntuk mewakili saya dalam: mengambil dokumen ijazah di Universitas X atas nama saya.\n\nDemikian surat kuasa ini dibuat dengan sebenarnya untuk digunakan sebagaimana mestinya.\n\nBandung, 15 April 2024\n\nPemberi Kuasa,      Penerima Kuasa,\n(materai 10.000)\nBudi Santoso       Siti Rahayu' },
      { type: 'heading', content: 'D. Kosakata Hukum yang Sering Digunakan' },
      { type: 'table', content: 'Istilah Hukum Indonesia', tableData: {
        header: ['Istilah', 'Arti'],
        rows: [
          ['Menimbang', 'Considering (konsideran)'],
          ['Mengingat', 'In view of (dasar hukum)'],
          ['Memutuskan/Menetapkan', 'Decided/Decreed'],
          ['Sah demi hukum', 'Legally valid'],
          ['Demi hukum', 'By law / by operation of law'],
          ['Para pihak', 'The parties involved'],
          ['Wanprestasi', 'Breach of contract'],
          ['Ganti rugi', 'Compensation/damages'],
          ['Sesuai ketentuan berlaku', 'In accordance with applicable regulations'],
          ['Terhitung sejak', 'Effective from']
        ]
      }},
      { type: 'warning', content: 'Penting: Untuk dokumen hukum yang mengikat (perjanjian, akta, dll.), sangat disarankan berkonsultasi dengan notaris atau pengacara. Kesalahan redaksi dalam dokumen hukum dapat berakibat fatal secara hukum.' }
    ]
  }
]
formalWritingMaterials.push(...formalWritingMaterialsExtra)

// Vocabulary untuk Formal Writing
export const formalWritingVocabularies = {
  'fw-1': [
    { id: 'fwv1', word: 'Surat resmi', translation: 'Official letter', pronunciation: 'su-rat res-mi', example: 'Surat resmi harus menggunakan bahasa baku.', exampleTranslation: 'Official letters must use standard language.' },
    { id: 'fwv2', word: 'Kop surat', translation: 'Letterhead', pronunciation: 'kop su-rat', example: 'Kop surat berisi logo dan alamat instansi.', exampleTranslation: 'Letterhead contains the logo and institution address.' },
    { id: 'fwv3', word: 'Perihal', translation: 'Subject/Regarding', pronunciation: 'pe-ri-hal', example: 'Perihal surat adalah undangan rapat.', exampleTranslation: 'The subject of the letter is a meeting invitation.' },
    { id: 'fwv4', word: 'Lampiran', translation: 'Attachment', pronunciation: 'lam-pir-an', example: 'Lampiran berisi dokumen pendukung.', exampleTranslation: 'The attachment contains supporting documents.' }
  ],
  'fw-2': [
    { id: 'fwv5', word: 'Proposal', translation: 'Proposal', pronunciation: 'pro-po-sal', example: 'Proposal kegiatan harus disetujui dulu.', exampleTranslation: 'Activity proposals must be approved first.' },
    { id: 'fwv6', word: 'Latar belakang', translation: 'Background', pronunciation: 'la-tar be-la-kang', example: 'Latar belakang menjelaskan alasan kegiatan.', exampleTranslation: 'Background explains the reason for the activity.' },
    { id: 'fwv7', word: 'Anggaran', translation: 'Budget', pronunciation: 'ang-gar-an', example: 'Anggaran kegiatan harus dirinci.', exampleTranslation: 'The activity budget must be detailed.' },
    { id: 'fwv8', word: 'Sasaran', translation: 'Target', pronunciation: 'sa-sar-an', example: 'Sasaran kegiatan adalah mahasiswa.', exampleTranslation: 'The target audience is college students.' }
  ],
  'fw-3': [
    { id: 'fwv9', word: 'Laporan', translation: 'Report', pronunciation: 'la-por-an', example: 'Laporan kegiatan diserahkan setelah acara.', exampleTranslation: 'The activity report is submitted after the event.' },
    { id: 'fwv10', word: 'Evaluasi', translation: 'Evaluation', pronunciation: 'e-va-lu-a-si', example: 'Evaluasi berisi penilaian kegiatan.', exampleTranslation: 'Evaluation contains activity assessment.' },
    { id: 'fwv11', word: 'Pertanggungjawaban', translation: 'Accountability', pronunciation: 'per-tang-gung-ja-wab-an', example: 'LPJ adalah laporan pertanggungjawaban.', exampleTranslation: 'LPJ is an accountability report.' }
  ],
  'fw-4': [
    { id: 'fwv12', word: 'Email', translation: 'Email', pronunciation: 'i-mel', example: 'Email harus ditulis dengan sopan.', exampleTranslation: 'Emails must be written politely.' },
    { id: 'fwv13', word: 'Tanda tangan digital', translation: 'Digital signature', pronunciation: 'tan-da tang-an di-gi-tal', example: 'Sertakan tanda tangan digital di email.', exampleTranslation: 'Include digital signature in emails.' },
    { id: 'fwv14', word: 'Tembusan', translation: 'Carbon copy (Cc)', pronunciation: 'tem-bus-an', example: 'Kirim tembusan ke manajer.', exampleTranslation: 'Send a copy to the manager.' }
  ]
}

export default formalWritingMaterials
