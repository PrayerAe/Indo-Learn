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
    <footer className="relative border-t bg-linear-to-b from-background to-muted/30">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-primary via-violet-500 to-purple-600 text-white shadow-lg shadow-primary/25"
              >
                <BookOpen className="h-6 w-6" />
              </motion.div>
              <div>
                <span className="text-2xl font-extrabold text-gradient">IndoLearn</span>
                <p className="text-xs text-muted-foreground">Belajar Bahasa Indonesia</p>
              </div>
            </Link>
            <p className="mt-6 max-w-md text-sm text-muted-foreground leading-relaxed">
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
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted/50 text-muted-foreground hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>

            {/* Newsletter hint */}
            <div className="mt-8 p-4 rounded-2xl bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" />
                100% Gratis & Open Source
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Berkontribusi di GitHub untuk membuat platform ini lebih baik
              </p>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              Pembelajaran
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.pembelajaran.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              Fitur
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.fitur.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              Tentang
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.tentang.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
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
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} IndoLearn. Open source & gratis untuk semua.
            </p>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              Dibuat dengan
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="h-4 w-4 text-red-500 fill-red-500" />
              </motion.span>
              di Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
