# IndoLearn - Platform Belajar Bahasa Indonesia

Platform pembelajaran Bahasa Indonesia online untuk penutur asing (BIPA). Dibangun dengan React, TypeScript, dan Tailwind CSS.

## Fitur

- Kursus bahasa Indonesia bertingkat (Pemula, Menengah, Lanjutan)
- Materi pembelajaran interaktif (percakapan sehari-hari, tata bahasa, penulisan formal, dll.)
- Latihan dan kuis
- Kamus bahasa Indonesia
- Sistem leaderboard
- Chat dan diskusi
- Dashboard progress belajar
- Profil pengguna

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4
- **Routing:** React Router DOM 7
- **State Management:** Zustand
- **Data Fetching:** TanStack React Query
- **Animasi:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel

## Cara Menjalankan

### Prasyarat

- Node.js (versi 18 atau lebih baru)
- npm

### Instalasi

```bash
# Clone repository
git clone https://github.com/username/indo-learn.git
cd indo-learn

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`.

### Script yang Tersedia

| Script | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build untuk production |
| `npm run preview` | Preview hasil build |
| `npm run lint` | Menjalankan ESLint |

## Struktur Folder

```
src/
├── components/     # Komponen UI (layout, ui)
├── data/           # Data statis dan materi pembelajaran
├── hooks/          # Custom React hooks
├── lib/            # Utility functions
├── pages/          # Halaman aplikasi
├── stores/         # Zustand state stores
├── types/          # TypeScript type definitions
└── main.tsx        # Entry point
```

## Lisensi

Hak cipta dilindungi.
