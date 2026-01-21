# IndoLearn - Platform Pembelajaran Bahasa Indonesia

<div align="center">

![IndoLearn](https://img.shields.io/badge/IndoLearn-Platform%20Pembelajaran-6366f1?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**Platform pembelajaran Bahasa Indonesia yang modern, interaktif, dan gratis untuk semua kalangan.**

[Demo](https://indo-learn.vercel.app) | [Dokumentasi](#dokumentasi) | [Kontribusi](#kontribusi)

</div>

---

## Fitur Utama

- **Kursus Interaktif** - Materi pembelajaran terstruktur dari level pemula hingga mahir
- **Koreksi Kalimat AI** - Analisis dan koreksi tata bahasa Indonesia secara real-time
- **Kamus Digital** - Pencarian kata dengan definisi, sinonim, dan contoh kalimat
- **Gamifikasi** - Sistem XP, level, streak, dan achievement untuk motivasi belajar
- **Dashboard Personal** - Pantau progress belajar dengan visualisasi yang menarik
- **Responsive Design** - Tampilan optimal di desktop, tablet, dan mobile

## Tech Stack

- **Frontend Framework:** React 19.2 dengan TypeScript
- **Styling:** Tailwind CSS 4 dengan custom animations
- **State Management:** Zustand
- **Data Fetching:** TanStack React Query
- **Routing:** React Router DOM v7
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Build Tool:** Vite 7

## Instalasi

### Prasyarat

- Node.js 18+
- npm atau yarn

### Langkah Instalasi

```bash
# Clone repository
git clone https://github.com/username/indo-learn.git
cd indo-learn

# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview
```

## Struktur Proyek

```
indo-learn/
├── src/
│   ├── components/     # Komponen UI reusable
│   │   ├── ui/         # Komponen dasar (Button, Card, Input, dll)
│   │   └── layout/     # Komponen layout (Navbar, Footer)
│   ├── pages/          # Halaman aplikasi
│   │   ├── Landing.tsx
│   │   ├── courses/
│   │   ├── dashboard/
│   │   └── tools/
│   ├── stores/         # Zustand stores
│   ├── lib/            # Utilities dan helpers
│   ├── data/           # Data statis (courses, lessons)
│   └── types/          # TypeScript type definitions
├── public/             # Static assets
└── dist/               # Production build output
```

## Scripts

| Script | Deskripsi |
|--------|-----------|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build aplikasi untuk production |
| `npm run preview` | Preview production build |
| `npm run lint` | Menjalankan ESLint |

## Deployment

### Vercel (Rekomendasi)

1. Push repository ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Vercel akan auto-detect konfigurasi Vite
4. Deploy!

### Manual Build

```bash
npm run build
# Output akan ada di folder dist/
```

## Kontribusi

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## Kontak

Project Link: [https://github.com/username/indo-learn](https://github.com/username/indo-learn)

---

<div align="center">
Made with love in Indonesia
</div>
