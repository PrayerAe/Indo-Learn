import { Link, useLocation } from 'react-router-dom'
import { Flame, BookOpen, Menu, X, PenLine, BookMarked, Zap } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui'
import { useAuthStore } from '@/stores'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { isAuthenticated, user } = useAuthStore()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/')

  const navLinkClass = (path: string) =>
    `relative px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 ${
      isActive(path)
        ? 'text-white bg-gradient-to-r from-red-600 to-red-500 shadow-md shadow-red-500/25'
        : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
    }`

  return (
    <>
      {/* Top Red Bar - Indonesian Flag Accent */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-700 via-red-500 to-red-700 z-[60]" />

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-1 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-2 glass-bold'
            : 'py-4 bg-white/60 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo - Bold Indonesian Flag */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex h-12 w-12 items-center justify-center rounded-2xl overflow-hidden shadow-xl shadow-red-500/30 animate-wave-flag"
              >
                {/* Indonesian Flag */}
                <div className="absolute inset-0 flex flex-col">
                  <div className="flex-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600" />
                  <div className="flex-1 bg-gradient-to-r from-white via-gray-50 to-white" />
                </div>
                {/* Overlay Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                <BookOpen className="h-6 w-6 text-red-700 relative z-10 drop-shadow-lg" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-gradient tracking-tight">IndoLearn</span>
                <span className="text-[10px] text-red-600/70 font-semibold tracking-wide hidden sm:block">BELAJAR BAHASA INDONESIA</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-2 md:flex">
              <nav className="flex items-center gap-1 rounded-2xl bg-white/80 backdrop-blur-sm p-1.5 border-2 border-red-100 shadow-lg shadow-red-500/5">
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

            {/* Auth Buttons */}
            <div className="hidden items-center gap-3 md:flex">
              {isAuthenticated && user ? (
                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-50 via-white to-red-50 px-4 py-2.5 border-2 border-red-200 shadow-lg"
                  >
                    <div className="p-1 rounded-full bg-gradient-to-br from-orange-400 to-red-500">
                      <Flame className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-lg font-black text-red-600">{user.streak}</span>
                    <span className="text-xs text-red-400 font-semibold">HARI</span>
                  </motion.div>
                  <Link to="/dashboard">
                    <Button variant="outline" size="sm" className="rounded-2xl px-5 font-bold border-2 border-red-200 hover:border-red-400 hover:bg-red-50">
                      <Zap className="mr-1.5 h-4 w-4 text-red-500" />
                      Dashboard
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login">
                    <Button variant="ghost" size="sm" className="rounded-2xl px-5 font-bold hover:bg-red-50 hover:text-red-600">
                      Masuk
                    </Button>
                  </Link>
                  <Link to="/register">
                    <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                      <Button size="sm" className="rounded-2xl px-6 font-bold bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 shadow-xl shadow-red-500/30 border-0">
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
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border-2 border-red-200 shadow-lg md:hidden"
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
                    <X className="h-6 w-6 text-red-600" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-6 w-6 text-red-600" />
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
              className="absolute top-full left-0 right-0 bg-white/98 backdrop-blur-2xl border-b-4 border-red-500 shadow-2xl md:hidden"
            >
              {/* Mobile Flag Accent */}
              <div className="h-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600" />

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
                      className={`flex items-center gap-3 rounded-2xl px-4 py-4 text-base font-bold transition-all duration-200 ${
                        isActive(item.to)
                          ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-500/25'
                          : 'hover:bg-red-50 text-gray-700 hover:text-red-600'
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
                  className="pt-4 mt-4 border-t-2 border-red-100 space-y-3"
                >
                  {isAuthenticated ? (
                    <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                      <Button className="w-full rounded-2xl h-14 text-base font-bold bg-gradient-to-r from-red-600 to-red-500 shadow-xl shadow-red-500/25">
                        <Zap className="mr-2 h-5 w-5" />
                        Dashboard
                      </Button>
                    </Link>
                  ) : (
                    <>
                      <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="outline" className="w-full rounded-2xl h-14 text-base font-bold border-2 border-red-200 hover:bg-red-50">
                          Masuk
                        </Button>
                      </Link>
                      <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                        <Button className="w-full rounded-2xl h-14 text-base font-bold bg-gradient-to-r from-red-600 to-red-500 shadow-xl shadow-red-500/25">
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
    </>
  )
}
