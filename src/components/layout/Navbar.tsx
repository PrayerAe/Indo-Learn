import { Link, useLocation } from 'react-router-dom'
import { Flame, BookOpen, Menu, X, PenLine, BookMarked, Sparkles, Zap } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui'
import { useAuthStore } from '@/stores'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { isAuthenticated, user } = useAuthStore()
  const location = useLocation()

  // Detect scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Check if link is active
  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/')

  const navLinkClass = (path: string) =>
    `relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${
      isActive(path)
        ? 'text-primary bg-primary/10'
        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
    }`

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl border-b border-white/20 shadow-lg shadow-black/5'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-primary via-violet-500 to-purple-600 text-white shadow-lg shadow-primary/30"
            >
              <BookOpen className="h-5 w-5" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-linear-to-br from-amber-400 to-orange-500 shadow-md"
              >
                <Sparkles className="h-3 w-3 text-white" />
              </motion.div>
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-gradient">IndoLearn</span>
              <span className="text-[10px] text-muted-foreground font-medium -mt-0.5 hidden sm:block">Belajar Bahasa Indonesia</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            <nav className="flex items-center gap-1 rounded-2xl bg-muted/30 backdrop-blur-sm p-1.5">
              <Link to="/courses" className={navLinkClass('/courses')}>
                Kursus
              </Link>
              <Link to="/practice" className={navLinkClass('/practice')}>
                Latihan
              </Link>
              <Link to="/tools/sentence-correction" className={navLinkClass('/tools/sentence-correction')}>
                <span className="flex items-center gap-1.5">
                  <PenLine className="h-4 w-4" />
                  Koreksi
                </span>
              </Link>
              <Link to="/dictionary" className={navLinkClass('/dictionary')}>
                <span className="flex items-center gap-1.5">
                  <BookMarked className="h-4 w-4" />
                  Kamus
                </span>
              </Link>
              <Link to="/leaderboard" className={navLinkClass('/leaderboard')}>
                Peringkat
              </Link>
            </nav>
          </div>

          {/* Auth Buttons / User Menu */}
          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 rounded-2xl bg-linear-to-r from-orange-100 via-amber-100 to-yellow-100 dark:from-orange-900/30 dark:via-amber-900/30 dark:to-yellow-900/30 px-4 py-2 text-orange-600 dark:text-orange-400 shadow-md border border-orange-200/50 dark:border-orange-800/50"
                >
                  <Flame className="h-5 w-5 animate-pulse" />
                  <span className="text-sm font-bold">{user.streak}</span>
                  <span className="text-xs text-orange-500/70">hari</span>
                </motion.div>
                <Link to="/dashboard">
                  <Button variant="outline" size="sm" className="rounded-2xl px-5 font-semibold">
                    <Zap className="mr-1.5 h-4 w-4" />
                    Dashboard
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="rounded-2xl px-5 font-semibold">
                    Masuk
                  </Button>
                </Link>
                <Link to="/register">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button size="sm" className="rounded-2xl px-6 font-semibold">
                      Mulai Belajar
                    </Button>
                  </motion.div>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-muted/50 backdrop-blur-sm border border-border/50 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute top-full left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border-b border-border/50 shadow-xl md:hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {[
                { to: '/courses', label: 'Kursus', icon: null },
                { to: '/practice', label: 'Latihan', icon: null },
                { to: '/tools/sentence-correction', label: 'Koreksi Kalimat', icon: PenLine },
                { to: '/dictionary', label: 'Kamus', icon: BookMarked },
                { to: '/leaderboard', label: 'Peringkat', icon: null },
              ].map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={item.to}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-base font-medium transition-all duration-200 ${
                      isActive(item.to)
                        ? 'bg-primary/10 text-primary shadow-sm'
                        : 'hover:bg-muted/70'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.icon && <item.icon className="h-5 w-5" />}
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="pt-4 mt-4 border-t border-border/50 space-y-3"
              >
                {isAuthenticated ? (
                  <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full rounded-2xl h-12 text-base">
                      <Zap className="mr-2 h-5 w-5" />
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" className="w-full rounded-2xl h-12 text-base">
                        Masuk
                      </Button>
                    </Link>
                    <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                      <Button className="w-full rounded-2xl h-12 text-base">
                        Mulai Belajar Gratis
                      </Button>
                    </Link>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
