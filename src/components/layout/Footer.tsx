import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Github, Twitter, Instagram, Heart, Sparkles, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  pembelajaran: [
    { label: 'Semua Kursus', to: '/courses' },
    { label: 'Pemula', to: '/courses/beginner' },
    { label: 'Menengah', to: '/courses/intermediate' },
    { label: 'Mahir', to: '/courses/advanced' },
  ],
  fitur: [
    { label: 'Koreksi Kalimat', to: '/tools/sentence-correction' },
    { label: 'Kamus', to: '/dictionary' },
    { label: 'Chat AI', to: '/chat' },
    { label: 'Leaderboard', to: '/leaderboard' },
  ],
  tentang: [
    { label: 'Tentang Kami', to: '/about' },
    { label: 'Privasi', to: '/privacy' },
    { label: 'Ketentuan', to: '/terms' },
    { label: 'Kontak', to: '/contact' },
  ],
}

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
]

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-white to-red-50/50 dark:from-gray-900 dark:to-red-950/20 overflow-hidden">
      {/* Top Indonesian Flag Bar */}
      <div className="h-2 bg-gradient-to-r from-red-700 via-red-500 to-red-700" />

      {/* Decorative Orbs */}
      <div className="orb-merah w-96 h-96 -top-48 -right-48 opacity-30" />
      <div className="orb-emas w-64 h-64 -bottom-32 -left-32 opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative flex h-14 w-14 items-center justify-center rounded-2xl overflow-hidden shadow-xl shadow-red-500/30"
              >
                {/* Indonesian Flag */}
                <div className="absolute inset-0 flex flex-col">
                  <div className="flex-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600" />
                  <div className="flex-1 bg-gradient-to-r from-white via-gray-50 to-white" />
                </div>
                <BookOpen className="h-7 w-7 text-red-700 relative z-10 drop-shadow-lg" />
              </motion.div>
              <div>
                <span className="text-2xl font-black text-gradient">IndoLearn</span>
                <p className="text-xs text-red-500 font-semibold tracking-wide">BELAJAR BAHASA INDONESIA</p>
              </div>
            </Link>
            <p className="mt-6 max-w-md text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Platform pembelajaran Bahasa Indonesia gratis dan open source untuk semua kalangan.
              Belajar dengan AI, gamifikasi, dan konten interaktif yang menyenangkan.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white dark:bg-gray-800 text-red-500 hover:bg-gradient-to-br hover:from-red-600 hover:to-red-500 hover:text-white transition-all duration-300 shadow-lg border-2 border-red-100 dark:border-red-900/30 hover:border-transparent hover:shadow-red-500/25"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>

            {/* Open Source Badge */}
            <div className="mt-8 p-4 rounded-2xl bg-gradient-to-r from-red-50 to-white dark:from-red-950/30 dark:to-gray-900 border-2 border-red-200 dark:border-red-800/30 shadow-lg">
              <div className="flex items-center gap-2 text-sm font-bold text-red-600 dark:text-red-400">
                <Sparkles className="h-5 w-5" />
                100% Gratis & Open Source
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Berkontribusi di GitHub untuk membuat platform ini lebih baik
              </p>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-red-600 dark:text-red-400">
              Pembelajaran
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.pembelajaran.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 font-medium transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-red-600 dark:text-red-400">
              Fitur
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.fitur.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 font-medium transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-red-600 dark:text-red-400">
              Tentang
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.tentang.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 font-medium transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t-2 border-red-100 dark:border-red-900/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
              &copy; {new Date().getFullYear()} IndoLearn. Open source & gratis untuk semua.
            </p>
            <p className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 font-medium">
              Dibuat dengan
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="h-5 w-5 text-red-500 fill-red-500" />
              </motion.span>
              di
              <span className="inline-flex items-center gap-1 font-bold text-red-600 dark:text-red-400">
                <span className="inline-block w-4 h-3 rounded-sm overflow-hidden shadow-sm">
                  <span className="block h-1/2 bg-red-600" />
                  <span className="block h-1/2 bg-white" />
                </span>
                Indonesia
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom White Bar (representing white part of flag) */}
      <div className="h-1 bg-gradient-to-r from-gray-200 via-white to-gray-200" />
    </footer>
  )
}
