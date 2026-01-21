import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Flame,
  Trophy,
  Target,
  ChevronRight,
  Zap,
  Award,
  Sparkles,
  TrendingUp,
  Calendar,
  Star,
  ArrowRight,
  MessageSquare,
} from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle, Progress, Badge } from '@/components/ui'
import { useAuthStore, useProgressStore } from '@/stores'

const recentLessons = [
  {
    id: '1',
    title: 'Salam dan Perkenalan',
    course: 'Pemula',
    progress: 100,
    xp: 50,
    icon: '👋',
  },
  {
    id: '2',
    title: 'Angka dan Bilangan',
    course: 'Pemula',
    progress: 60,
    xp: 30,
    icon: '🔢',
  },
  {
    id: '3',
    title: 'Warna dan Bentuk',
    course: 'Pemula',
    progress: 0,
    xp: 0,
    icon: '🎨',
  },
]

const achievements = [
  { icon: Flame, label: 'Streak 7 Hari', unlocked: true, color: 'from-orange-400 to-red-500' },
  { icon: Trophy, label: '10 Pelajaran', unlocked: true, color: 'from-amber-400 to-yellow-500' },
  { icon: Target, label: '100 XP', unlocked: false, color: 'from-blue-400 to-indigo-500' },
  { icon: Award, label: 'Quiz Master', unlocked: false, color: 'from-purple-400 to-pink-500' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export function Dashboard() {
  const { user } = useAuthStore()
  const { xp, level, streak } = useProgressStore()

  const xpProgress = (xp % 100)
  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? 'Selamat Pagi' : currentHour < 17 ? 'Selamat Siang' : 'Selamat Malam'

  return (
    <div className="min-h-screen bg-linear-to-b from-background via-background to-muted/30 py-8">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 bg-gradient-mesh opacity-30" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-3"
              >
                <Sparkles className="h-4 w-4" />
                {greeting}!
              </motion.div>
              <h1 className="text-3xl lg:text-4xl font-extrabold">
                Halo, <span className="text-gradient">{user?.name || 'Pelajar'}</span>!
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Lanjutkan perjalanan belajar Anda hari ini
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-linear-to-r from-orange-100 via-amber-100 to-yellow-100 dark:from-orange-900/30 dark:to-amber-900/30 border border-orange-200/50">
                <Flame className="h-6 w-6 text-orange-500 animate-pulse" />
                <div>
                  <p className="text-xs text-orange-600/70 font-medium">Streak</p>
                  <p className="text-lg font-bold text-orange-600">{streak?.currentStreak || user?.streak || 0} hari</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              icon: Zap,
              label: 'Total XP',
              value: xp || user?.xp || 0,
              gradient: 'from-violet-500 to-purple-600',
              bgLight: 'bg-violet-50 dark:bg-violet-950/50',
              textColor: 'text-violet-600 dark:text-violet-400',
              trend: '+50 hari ini',
            },
            {
              icon: Trophy,
              label: 'Level',
              value: level || user?.level || 1,
              gradient: 'from-emerald-500 to-teal-600',
              bgLight: 'bg-emerald-50 dark:bg-emerald-950/50',
              textColor: 'text-emerald-600 dark:text-emerald-400',
              trend: '80% ke level 2',
            },
            {
              icon: BookOpen,
              label: 'Pelajaran Selesai',
              value: '2/10',
              gradient: 'from-blue-500 to-indigo-600',
              bgLight: 'bg-blue-50 dark:bg-blue-950/50',
              textColor: 'text-blue-600 dark:text-blue-400',
              trend: '8 tersisa',
            },
            {
              icon: Calendar,
              label: 'Hari Aktif',
              value: 14,
              gradient: 'from-pink-500 to-rose-600',
              bgLight: 'bg-pink-50 dark:bg-pink-950/50',
              textColor: 'text-pink-600 dark:text-pink-400',
              trend: 'bulan ini',
            },
          ].map((stat) => (
            <motion.div key={stat.label} variants={itemVariants}>
              <Card variant="glass" className="group overflow-visible">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${stat.gradient} text-white shadow-lg`}
                    >
                      <stat.icon className="h-7 w-7" />
                    </motion.div>
                    <div className={`flex items-center gap-1 ${stat.textColor} text-xs font-medium`}>
                      <TrendingUp className="h-3 w-3" />
                      {stat.trend}
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                    <p className="text-3xl font-extrabold mt-1">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card variant="glass">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle>Lanjutkan Belajar</CardTitle>
                  </div>
                  <Link to="/courses">
                    <Button variant="ghost" size="sm" className="group">
                      Lihat Semua
                      <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent className="space-y-3 pt-4">
                  {recentLessons.map((lesson, index) => (
                    <motion.div
                      key={lesson.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{ scale: 1.01, x: 5 }}
                      className="group flex items-center gap-4 rounded-2xl border border-border/50 bg-card/50 p-4 transition-all hover:bg-card hover:shadow-lg hover:border-primary/20"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary/20 to-primary/5 text-3xl">
                        {lesson.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold truncate group-hover:text-primary transition-colors">{lesson.title}</h3>
                          {lesson.progress === 100 && (
                            <Badge variant="success" className="shrink-0 shadow-sm">
                              <Star className="h-3 w-3 mr-1" />
                              Selesai
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">{lesson.course} • {lesson.xp} XP</p>
                        {lesson.progress > 0 && lesson.progress < 100 && (
                          <div className="mt-2">
                            <Progress value={lesson.progress} className="h-2" />
                            <p className="text-xs text-muted-foreground mt-1">{lesson.progress}% selesai</p>
                          </div>
                        )}
                      </div>
                      <Link to={`/learn/${lesson.id}`}>
                        <Button
                          variant={lesson.progress === 100 ? 'outline' : 'default'}
                          size="sm"
                          className="rounded-xl group-hover:shadow-md transition-all"
                        >
                          {lesson.progress === 0 ? 'Mulai' : lesson.progress === 100 ? 'Ulangi' : 'Lanjut'}
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                      </Link>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Daily Goal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card variant="gradient">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-violet-600 text-white shadow-lg"
                    >
                      <Target className="h-6 w-6" />
                    </motion.div>
                    <div>
                      <CardTitle>Target Harian</CardTitle>
                      <p className="text-sm text-muted-foreground mt-0.5">Capai targetmu hari ini!</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5">
                    <div className="p-4 rounded-2xl bg-card/70 border border-border/50">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="flex items-center gap-2 font-medium">
                          <Zap className="h-4 w-4 text-amber-500" />
                          XP Hari Ini
                        </span>
                        <span className="font-bold text-primary">30/50 XP</span>
                      </div>
                      <Progress value={60} className="h-3" />
                    </div>
                    <div className="p-4 rounded-2xl bg-card/70 border border-border/50">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="flex items-center gap-2 font-medium">
                          <BookOpen className="h-4 w-4 text-emerald-500" />
                          Pelajaran Hari Ini
                        </span>
                        <span className="font-bold text-primary">1/2 Pelajaran</span>
                      </div>
                      <Progress value={50} className="h-3" />
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-3 rounded-2xl bg-linear-to-r from-primary/10 to-violet-500/10 p-4 border border-primary/20"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                        <Sparkles className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Bonus 10 XP menanti!</p>
                        <p className="text-xs text-muted-foreground">Selesaikan 1 pelajaran lagi</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Level Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card variant="glass" className="overflow-visible">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-amber-500" />
                    Progress Level
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center py-4">
                    <div className="relative flex h-36 w-36 items-center justify-center">
                      {/* Glow effect */}
                      <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl" />

                      <svg className="absolute inset-0 h-full w-full -rotate-90">
                        <circle
                          cx="72"
                          cy="72"
                          r="60"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="10"
                          className="text-muted/50"
                        />
                        <circle
                          cx="72"
                          cy="72"
                          r="60"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeDasharray={`${(xpProgress / 100) * 377} 377`}
                          className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="hsl(250 91% 63%)" />
                            <stop offset="100%" stopColor="hsl(280 91% 63%)" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="text-center relative z-10">
                        <motion.p
                          key={level}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-4xl font-extrabold text-gradient"
                        >
                          {level || 1}
                        </motion.p>
                        <p className="text-sm text-muted-foreground font-medium">Level</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 text-center p-3 rounded-xl bg-muted/50">
                    <p className="text-sm font-medium">
                      <span className="text-primary font-bold">{xpProgress}</span>
                      <span className="text-muted-foreground"> / 100 XP ke level berikutnya</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card variant="glass">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-purple-500" />
                    Pencapaian
                  </CardTitle>
                  <Link to="/achievements">
                    <Button variant="ghost" size="sm" className="group">
                      Semua
                      <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: achievement.unlocked ? 1.05 : 1 }}
                        className={`relative flex flex-col items-center gap-2 rounded-2xl p-4 transition-all ${
                          achievement.unlocked
                            ? 'bg-card border border-border/50 shadow-md hover:shadow-lg'
                            : 'bg-muted/50 opacity-60'
                        }`}
                      >
                        {achievement.unlocked && (
                          <div className="absolute -top-1 -right-1">
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success text-white text-[10px]">✓</span>
                          </div>
                        )}
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                          achievement.unlocked
                            ? `bg-linear-to-br ${achievement.color} text-white shadow-lg`
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          <achievement.icon className="h-6 w-6" />
                        </div>
                        <span className="text-xs text-center font-medium leading-tight">
                          {achievement.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card variant="glass">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-amber-500" />
                    Aksi Cepat
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { to: '/practice', icon: Target, label: 'Latihan Harian', color: 'from-emerald-500 to-teal-600', desc: 'Tingkatkan skillmu' },
                    { to: '/chat', icon: MessageSquare, label: 'Chat dengan AI', color: 'from-violet-500 to-purple-600', desc: 'Tanya apa saja' },
                    { to: '/leaderboard', icon: Trophy, label: 'Leaderboard', color: 'from-amber-500 to-orange-600', desc: 'Lihat peringkatmu' },
                  ].map((action) => (
                    <motion.div
                      key={action.to}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link to={action.to}>
                        <div className="flex items-center gap-3 p-3 rounded-2xl border border-border/50 bg-card/50 hover:bg-card hover:shadow-md transition-all group">
                          <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br ${action.color} text-white shadow-md`}>
                            <action.icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-sm group-hover:text-primary transition-colors">{action.label}</p>
                            <p className="text-xs text-muted-foreground">{action.desc}</p>
                          </div>
                          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
