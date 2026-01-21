import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Gamepad2,
  Globe2,
  GraduationCap,
  MessageCircle,
  Mic,
  Play,
  Sparkles,
  Star,
  Trophy,
  Users,
  Zap,
} from 'lucide-react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui'

const features = [
  {
    icon: Brain,
    title: 'AI Chatbot Tutor',
    description: 'Latihan percakapan dengan AI yang memahami konteks dan memberikan feedback personal.',
    color: 'from-violet-500 to-purple-600',
    bgColor: 'bg-violet-500/10',
  },
  {
    icon: Mic,
    title: 'Speech Recognition',
    description: 'Evaluasi pengucapan real-time untuk meningkatkan kemampuan berbicara.',
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-500/10',
  },
  {
    icon: Gamepad2,
    title: 'Gamifikasi',
    description: 'XP, badge, streak, dan leaderboard untuk membuat belajar lebih menyenangkan.',
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-500/10',
  },
  {
    icon: Sparkles,
    title: 'Personalized Learning',
    description: 'Jalur pembelajaran yang menyesuaikan dengan kecepatan dan gaya belajar Anda.',
    color: 'from-pink-500 to-rose-600',
    bgColor: 'bg-pink-500/10',
  },
  {
    icon: Globe2,
    title: 'Konteks Budaya',
    description: 'Pelajari bahasa dengan konteks budaya Indonesia yang kaya dan beragam.',
    color: 'from-cyan-500 to-blue-600',
    bgColor: 'bg-cyan-500/10',
  },
  {
    icon: Users,
    title: 'Komunitas',
    description: 'Bergabung dengan komunitas pelajar dari seluruh dunia.',
    color: 'from-indigo-500 to-violet-600',
    bgColor: 'bg-indigo-500/10',
  },
]

const courses = [
  {
    title: 'Bahasa Indonesia untuk Pemula',
    description: 'Mulai dari nol dengan dasar-dasar Bahasa Indonesia',
    level: 'Pemula',
    lessons: 20,
    gradient: 'from-emerald-400 to-teal-500',
    icon: BookOpen,
  },
  {
    title: 'Percakapan Sehari-hari',
    description: 'Kuasai percakapan untuk situasi sehari-hari',
    level: 'Menengah',
    lessons: 15,
    gradient: 'from-blue-400 to-indigo-500',
    icon: MessageCircle,
  },
  {
    title: 'Bahasa Indonesia Bisnis',
    description: 'Bahasa formal untuk lingkungan profesional',
    level: 'Lanjutan',
    lessons: 12,
    gradient: 'from-violet-400 to-purple-500',
    icon: GraduationCap,
  },
]

const stats = [
  { value: '10K+', label: 'Pengguna Aktif', icon: Users },
  { value: '50+', label: 'Pelajaran', icon: BookOpen },
  { value: '1000+', label: 'Kosakata', icon: Brain },
  { value: '95%', label: 'Kepuasan', icon: Star },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
}

export function Landing() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  return (
    <div className="relative overflow-hidden">
      {/* Background decorations */}
      <div className="fixed inset-0 -z-10 bg-gradient-mesh opacity-60" />
      <div className="fixed inset-0 -z-10 bg-dot-pattern opacity-30" />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden py-20 lg:py-0">
        {/* Animated background blobs */}
        <motion.div
          style={{ y }}
          className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[100px]"
        />
        <motion.div
          style={{ y }}
          className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-accent/30 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-secondary/40 blur-[80px]"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="flex flex-col justify-center"
            >
              <motion.div
                variants={itemVariants}
                className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20 px-5 py-2 text-sm font-semibold text-primary"
              >
                <Sparkles className="h-4 w-4 animate-pulse" />
                100% Gratis & Open Source
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Belajar{' '}
                <span className="text-gradient">
                  Bahasa Indonesia
                </span>{' '}
                dengan AI
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl"
              >
                Platform pembelajaran interaktif dengan AI chatbot, speech recognition,
                dan gamifikasi. Cocok untuk penutur asing, anak-anak, dan siapa saja
                yang ingin meningkatkan kemampuan berbahasa.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="mt-10 flex flex-col gap-4 sm:flex-row"
              >
                <Link to="/register">
                  <Button size="xl" className="w-full sm:w-auto group">
                    Mulai Belajar Gratis
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/courses">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto group">
                    <Play className="mr-2 h-5 w-5" />
                    Lihat Demo
                  </Button>
                </Link>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                variants={itemVariants}
                className="mt-10 flex items-center gap-6 text-sm text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <span>Tanpa kartu kredit</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <span>Akses selamanya</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="relative flex items-center justify-center"
            >
              <div className="relative h-80 w-80 lg:h-[450px] lg:w-[450px]">
                {/* Animated rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-8 rounded-full border-2 border-dashed border-primary/30"
                />

                {/* Glowing background */}
                <div className="absolute inset-12 rounded-full bg-linear-to-br from-primary/40 to-violet-500/40 blur-2xl animate-pulse" />

                {/* Main card */}
                <motion.div
                  whileHover={{ scale: 1.02, rotate: 2 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="absolute inset-16 flex items-center justify-center rounded-3xl bg-linear-to-br from-primary via-primary/90 to-violet-600 shadow-2xl shadow-primary/30"
                >
                  <div className="text-center text-white p-6">
                    <BookOpen className="h-20 w-20 lg:h-24 lg:w-24 mx-auto mb-4" />
                    <p className="text-xl lg:text-2xl font-bold">IndoLearn</p>
                    <p className="text-white/80 text-sm mt-1">Belajar Mudah & Menyenangkan</p>
                  </div>
                </motion.div>

                {/* Floating badges with glass effect */}
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="absolute -left-2 top-16 rounded-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-4 shadow-xl border border-white/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-purple-600">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">AI Chat</p>
                      <p className="text-xs text-muted-foreground">Latihan 24/7</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, delay: 0.5, ease: 'easeInOut' }}
                  className="absolute -right-2 top-24 rounded-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-4 shadow-xl border border-white/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-amber-400 to-orange-500">
                      <Trophy className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Gamifikasi</p>
                      <p className="text-xs text-muted-foreground">XP & Badges</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, delay: 1, ease: 'easeInOut' }}
                  className="absolute -left-4 bottom-24 rounded-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-4 shadow-xl border border-white/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-emerald-400 to-teal-500">
                      <Mic className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Speech</p>
                      <p className="text-xs text-muted-foreground">Latihan ucapan</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, delay: 1.5, ease: 'easeInOut' }}
                  className="absolute right-0 bottom-16 rounded-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-4 shadow-xl border border-white/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-pink-400 to-rose-500">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">Cepat</p>
                      <p className="text-xs text-muted-foreground">Hasil nyata</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-linear-to-r from-primary/5 via-transparent to-primary/5" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className="grid grid-cols-2 gap-6 md:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative"
              >
                <div className="relative rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border border-white/50 dark:border-gray-700/50 p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300">
                  {/* Icon background */}
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <stat.icon className="h-7 w-7" />
                  </div>
                  <div className="text-3xl font-extrabold text-gradient lg:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Fitur Lengkap
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Semua yang Anda Butuhkan untuk{' '}
              <span className="text-gradient">Belajar Bahasa</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Teknologi AI terbaru dikombinasikan dengan metode pembelajaran terbukti
              untuk pengalaman belajar yang optimal dan menyenangkan.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={containerVariants}
            className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Card variant="glass" className="h-full group cursor-pointer">
                  <CardHeader>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${feature.color} text-white shadow-lg`}
                    >
                      <feature.icon className="h-7 w-7" />
                    </motion.div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Courses Preview Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-linear-to-b from-muted/50 via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-px bg-linear-to-r from-transparent via-border to-transparent" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-success/10 text-success text-sm font-semibold mb-4">
              Kursus Populer
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Mulai Perjalanan Belajar Anda
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Pilih jalur pembelajaran yang sesuai dengan level dan kebutuhan Anda.
              Setiap kursus dirancang dengan cermat oleh ahli bahasa.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={containerVariants}
            className="mt-16 grid gap-8 md:grid-cols-3"
          >
            {courses.map((course) => (
              <motion.div
                key={course.title}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="h-full overflow-hidden border-0 shadow-xl">
                  {/* Gradient header */}
                  <div className={`h-32 bg-linear-to-br ${course.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        className="h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
                      >
                        <course.icon className="h-8 w-8 text-white" />
                      </motion.div>
                    </div>
                    {/* Floating particles */}
                    <div className="absolute top-4 right-4 h-3 w-3 rounded-full bg-white/30 animate-bounce-subtle" />
                    <div className="absolute bottom-6 left-6 h-2 w-2 rounded-full bg-white/20 animate-bounce-subtle animate-delay-200" />
                  </div>

                  <CardHeader className="pt-6">
                    <div className="flex items-center justify-between">
                      <span className={`rounded-full bg-linear-to-r ${course.gradient} px-4 py-1.5 text-xs font-bold text-white shadow-md`}>
                        {course.level}
                      </span>
                      <span className="text-sm text-muted-foreground font-medium">
                        {course.lessons} pelajaran
                      </span>
                    </div>
                    <CardTitle className="mt-4 text-xl">{course.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="leading-relaxed">
                      {course.description}
                    </CardDescription>
                    <Link to="/courses">
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                        Lihat Detail
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 text-center"
          >
            <Link to="/courses">
              <Button size="xl" className="group">
                Lihat Semua Kursus
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-primary via-violet-600 to-purple-700 px-8 py-20 text-center text-white shadow-2xl shadow-primary/30 sm:px-16 lg:px-24"
          >
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-white/5 blur-2xl"
              />
            </div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                viewport={{ once: true }}
                className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
              >
                <Sparkles className="h-10 w-10" />
              </motion.div>

              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Siap untuk Mulai Belajar?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg lg:text-xl text-white/90 leading-relaxed">
                Bergabung dengan ribuan pelajar lainnya dan kuasai Bahasa Indonesia
                dengan cara yang menyenangkan dan efektif.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button
                    size="xl"
                    className="bg-white text-primary hover:bg-white/95 shadow-xl shadow-black/20 group"
                  >
                    Daftar Gratis Sekarang
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/courses">
                  <Button
                    size="xl"
                    variant="glass"
                    className="border-white/30 text-white hover:bg-white/20"
                  >
                    Jelajahi Kursus
                  </Button>
                </Link>
              </div>

              {/* Social proof */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-12 flex items-center justify-center gap-8 text-white/80"
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center text-xs font-bold"
                      >
                        {String.fromCharCode(65 + i)}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-medium">10K+ pengguna aktif</span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-sm font-medium">4.9/5 rating</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
