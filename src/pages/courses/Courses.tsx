import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Clock,
  ChevronRight,
  Filter,
  Search,
  Sparkles,
  GraduationCap,
  Globe,
  Baby,
  Briefcase,
  Home,
  PenTool,
  BookText,
  Star,
  Users,
  TrendingUp,
  Zap,
  Award,
} from 'lucide-react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Badge, Input, Progress } from '@/components/ui'
import { courses, lessons } from '@/data/courses'
import { useProgressStore } from '@/stores'
import { cn } from '@/lib/utils'

const levelConfig = {
  beginner: {
    label: 'Pemula',
    color: 'from-emerald-400 to-teal-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
    icon: Sparkles,
  },
  intermediate: {
    label: 'Menengah',
    color: 'from-blue-400 to-indigo-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    textColor: 'text-blue-600 dark:text-blue-400',
    borderColor: 'border-blue-200 dark:border-blue-800',
    icon: TrendingUp,
  },
  advanced: {
    label: 'Lanjutan',
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-50 dark:bg-purple-950/30',
    textColor: 'text-purple-600 dark:text-purple-400',
    borderColor: 'border-purple-200 dark:border-purple-800',
    icon: Award,
  },
}

const categoryConfig: Record<string, { label: string; icon: typeof Globe; emoji: string; color: string }> = {
  bipa: { label: 'BIPA', icon: Globe, emoji: '🌏', color: 'from-cyan-400 to-blue-500' },
  children: { label: 'Anak-anak', icon: Baby, emoji: '👶', color: 'from-pink-400 to-rose-500' },
  business: { label: 'Bisnis', icon: Briefcase, emoji: '💼', color: 'from-amber-400 to-orange-500' },
  daily: { label: 'Sehari-hari', icon: Home, emoji: '🏠', color: 'from-green-400 to-emerald-500' },
  academic: { label: 'Akademik', icon: GraduationCap, emoji: '🎓', color: 'from-indigo-400 to-purple-500' },
  writing: { label: 'Penulisan', icon: PenTool, emoji: '✍️', color: 'from-violet-400 to-purple-500' },
  grammar: { label: 'Tata Bahasa', icon: BookText, emoji: '📚', color: 'from-teal-400 to-cyan-500' },
}

// Course illustrations - decorative SVG patterns for each category
const courseIllustrations: Record<string, React.ReactNode> = {
  bipa: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="grad-bipa" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(199 89% 60%)" />
          <stop offset="100%" stopColor="hsl(217 91% 60%)" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="35" fill="url(#grad-bipa)" opacity="0.2" />
      <circle cx="50" cy="50" r="25" fill="url(#grad-bipa)" opacity="0.3" />
      <circle cx="50" cy="50" r="15" fill="url(#grad-bipa)" opacity="0.5" />
      <path d="M30 50 Q50 30 70 50 Q50 70 30 50" fill="none" stroke="white" strokeWidth="2" opacity="0.8" />
    </svg>
  ),
  children: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="grad-children" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(330 80% 65%)" />
          <stop offset="100%" stopColor="hsl(350 80% 55%)" />
        </linearGradient>
      </defs>
      <circle cx="35" cy="40" r="12" fill="url(#grad-children)" opacity="0.3" />
      <circle cx="65" cy="45" r="15" fill="url(#grad-children)" opacity="0.2" />
      <circle cx="50" cy="65" r="10" fill="url(#grad-children)" opacity="0.4" />
      <path d="M25 70 Q50 50 75 70" fill="none" stroke="white" strokeWidth="2" opacity="0.6" />
    </svg>
  ),
  business: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="grad-business" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(38 92% 55%)" />
          <stop offset="100%" stopColor="hsl(25 95% 53%)" />
        </linearGradient>
      </defs>
      <rect x="25" y="55" width="12" height="25" rx="2" fill="url(#grad-business)" opacity="0.3" />
      <rect x="44" y="40" width="12" height="40" rx="2" fill="url(#grad-business)" opacity="0.4" />
      <rect x="63" y="30" width="12" height="50" rx="2" fill="url(#grad-business)" opacity="0.5" />
      <path d="M20 85 L80 85" stroke="white" strokeWidth="2" opacity="0.5" />
    </svg>
  ),
  daily: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="grad-daily" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(160 84% 45%)" />
          <stop offset="100%" stopColor="hsl(172 66% 45%)" />
        </linearGradient>
      </defs>
      <path d="M50 25 L75 45 L75 75 L25 75 L25 45 Z" fill="url(#grad-daily)" opacity="0.25" />
      <path d="M50 25 L75 45 L25 45 Z" fill="url(#grad-daily)" opacity="0.35" />
      <rect x="40" y="55" width="20" height="20" rx="2" fill="white" opacity="0.5" />
    </svg>
  ),
  academic: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="grad-academic" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(250 91% 65%)" />
          <stop offset="100%" stopColor="hsl(280 91% 60%)" />
        </linearGradient>
      </defs>
      <polygon points="50,20 80,40 80,60 50,80 20,60 20,40" fill="url(#grad-academic)" opacity="0.2" />
      <polygon points="50,30 70,42 70,58 50,70 30,58 30,42" fill="url(#grad-academic)" opacity="0.35" />
      <circle cx="50" cy="50" r="8" fill="white" opacity="0.6" />
    </svg>
  ),
  writing: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="grad-writing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(270 91% 60%)" />
          <stop offset="100%" stopColor="hsl(280 91% 55%)" />
        </linearGradient>
      </defs>
      <path d="M30 70 L70 30" stroke="url(#grad-writing)" strokeWidth="8" strokeLinecap="round" opacity="0.3" />
      <path d="M25 75 L35 65 L40 70 L30 80 Z" fill="url(#grad-writing)" opacity="0.4" />
      <circle cx="70" cy="30" r="8" fill="url(#grad-writing)" opacity="0.25" />
    </svg>
  ),
  grammar: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="grad-grammar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(172 66% 50%)" />
          <stop offset="100%" stopColor="hsl(199 89% 48%)" />
        </linearGradient>
      </defs>
      <rect x="25" y="30" width="50" height="8" rx="2" fill="url(#grad-grammar)" opacity="0.3" />
      <rect x="25" y="46" width="40" height="8" rx="2" fill="url(#grad-grammar)" opacity="0.4" />
      <rect x="25" y="62" width="45" height="8" rx="2" fill="url(#grad-grammar)" opacity="0.35" />
    </svg>
  ),
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
}

export function Courses() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const { progress } = useProgressStore()

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLevel = !selectedLevel || course.level === selectedLevel
    const matchesCategory = !selectedCategory || course.category === selectedCategory
    return matchesSearch && matchesLevel && matchesCategory
  })

  const getCourseProgress = (courseId: string) => {
    const courseLessons = lessons[courseId] || []
    if (courseLessons.length === 0) return 0
    const completedLessons = progress.filter(
      (p) => p.courseId === courseId && p.completed
    ).length
    return Math.round((completedLessons / courseLessons.length) * 100)
  }

  return (
    <div className="min-h-screen bg-courses-animated py-8">
      {/* Animated background elements */}
      <div className="bg-orb-extra" />
      <div className="fixed inset-0 -z-10 bg-gradient-mesh opacity-50" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4"
          >
            <BookOpen className="h-4 w-4" />
            Jelajahi Kursus
          </motion.div>
          <h1 className="text-4xl lg:text-5xl font-extrabold">
            <span className="text-gradient">Kursus Pembelajaran</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Pilih kursus yang sesuai dengan level dan kebutuhan Anda. Mulai perjalanan belajar Bahasa Indonesia sekarang!
          </p>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex flex-wrap justify-center gap-6"
          >
            {[
              { icon: BookOpen, label: 'Kursus', value: courses.length, color: 'text-primary' },
              { icon: Users, label: 'Pelajar Aktif', value: '2.5K+', color: 'text-emerald-500' },
              { icon: Star, label: 'Rating', value: '4.9', color: 'text-amber-500' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50 shadow-sm">
                <stat.icon className={cn('h-5 w-5', stat.color)} />
                <span className="font-bold">{stat.value}</span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-10"
        >
          <Card variant="glass" className="overflow-visible">
            <CardContent className="p-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Cari kursus berdasarkan nama atau deskripsi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 text-base rounded-2xl"
                  />
                </div>

                {/* Level Filter */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Filter className="h-4 w-4" />
                    Level:
                  </div>
                  <div className="flex gap-2">
                    {Object.entries(levelConfig).map(([key, config]) => {
                      const IconComp = config.icon
                      return (
                        <motion.button
                          key={key}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedLevel(selectedLevel === key ? null : key)}
                          className={cn(
                            'flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-300',
                            selectedLevel === key
                              ? `bg-linear-to-r ${config.color} text-white shadow-lg`
                              : `${config.bgColor} ${config.textColor} border ${config.borderColor} hover:shadow-md`
                          )}
                        >
                          <IconComp className="h-4 w-4" />
                          {config.label}
                        </motion.button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Category Filter */}
              <div className="mt-6 pt-6 border-t border-border/50">
                <p className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Kategori Kursus
                </p>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(categoryConfig).map(([key, config]) => {
                    const IconComp = config.icon
                    return (
                      <motion.button
                        key={key}
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedCategory(selectedCategory === key ? null : key)}
                        className={cn(
                          'flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-sm font-medium transition-all duration-300',
                          selectedCategory === key
                            ? `border-transparent bg-linear-to-r ${config.color} text-white shadow-lg`
                            : 'border-border/50 bg-card/50 hover:border-primary/30 hover:bg-card hover:shadow-md'
                        )}
                      >
                        <span className="text-lg">{config.emoji}</span>
                        <IconComp className="h-4 w-4" />
                        {config.label}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Course Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredCourses.map((course) => {
            const courseProgress = getCourseProgress(course.id)
            const courseLessons = lessons[course.id] || []
            const levelConf = levelConfig[course.level]
            const categoryConf = categoryConfig[course.category]
            const LevelIcon = levelConf.icon
            const CategoryIcon = categoryConf.icon

            return (
              <motion.div
                key={course.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <Card variant="glass" className="h-full overflow-hidden border-2 border-transparent hover:border-primary/20 transition-all duration-500">
                  {/* Course Header with Illustration */}
                  <div className={cn(
                    'relative h-44 overflow-hidden',
                    `bg-linear-to-br ${levelConf.color}`
                  )}>
                    {/* Decorative pattern */}
                    <div className="absolute inset-0 card-pattern-dots opacity-30" />

                    {/* Animated illustration */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="w-32 h-32 opacity-60"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                      >
                        {courseIllustrations[course.category] || courseIllustrations.grammar}
                      </motion.div>
                    </div>

                    {/* Main icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm border border-white/30 shadow-xl"
                      >
                        <CategoryIcon className="h-10 w-10 text-white drop-shadow-lg" />
                      </motion.div>
                    </div>

                    {/* Sparkles */}
                    <motion.div
                      animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.1, 0.9] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-4 right-4"
                    >
                      <Sparkles className="h-6 w-6 text-white/60" />
                    </motion.div>

                    {/* Level badge on header */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/20 backdrop-blur-sm border-white/30 text-white shadow-lg">
                        <LevelIcon className="h-3 w-3 mr-1" />
                        {levelConf.label}
                      </Badge>
                    </div>

                    {/* Category emoji */}
                    <div className="absolute bottom-4 right-4 text-3xl opacity-80 drop-shadow-lg">
                      {categoryConf.emoji}
                    </div>

                    {/* Gradient overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/30 to-transparent" />
                  </div>

                  <CardHeader className="pb-2 pt-5">
                    <div className="flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className={cn(
                          'flex items-center gap-1.5 font-semibold',
                          levelConf.bgColor,
                          levelConf.textColor,
                          levelConf.borderColor
                        )}
                      >
                        <CategoryIcon className="h-3.5 w-3.5" />
                        {categoryConf.label}
                      </Badge>
                      {courseProgress > 0 && (
                        <Badge variant="success" className="shadow-sm">
                          <Zap className="h-3 w-3 mr-1" />
                          {courseProgress}%
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="mt-3 text-xl line-clamp-1 group-hover:text-primary transition-colors">
                      {course.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4 pb-6">
                    <CardDescription className="line-clamp-2 text-sm leading-relaxed">
                      {course.description}
                    </CardDescription>

                    {/* Stats */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted/50 text-sm">
                        <BookOpen className="h-4 w-4 text-primary" />
                        <span className="font-medium">{courseLessons.length}</span>
                        <span className="text-muted-foreground">Pelajaran</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted/50 text-sm">
                        <Clock className="h-4 w-4 text-amber-500" />
                        <span className="font-medium">{course.estimatedHours}</span>
                        <span className="text-muted-foreground">Jam</span>
                      </div>
                    </div>

                    {/* Progress bar */}
                    {courseProgress > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3.5 w-3.5" />
                            Progress Belajar
                          </span>
                          <span className="font-bold text-primary">{courseProgress}%</span>
                        </div>
                        <Progress value={courseProgress} variant="gradient" className="h-2.5" />
                      </div>
                    )}

                    {/* Action Button */}
                    <Link to={`/courses/${course.id}`} className="block pt-2">
                      <Button
                        className={cn(
                          'w-full rounded-xl h-12 text-base font-semibold transition-all duration-300',
                          courseProgress > 0 && 'bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600'
                        )}
                      >
                        {courseProgress > 0 ? (
                          <>
                            <Zap className="mr-2 h-5 w-5" />
                            Lanjutkan Belajar
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-2 h-5 w-5" />
                            Mulai Belajar
                          </>
                        )}
                        <ChevronRight className="ml-auto h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-20 text-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="mx-auto w-24 h-24 rounded-3xl bg-linear-to-br from-primary/20 to-violet-500/20 flex items-center justify-center mb-6"
            >
              <Search className="h-12 w-12 text-primary/60" />
            </motion.div>
            <h3 className="text-2xl font-bold">Tidak ada kursus ditemukan</h3>
            <p className="mt-3 text-muted-foreground max-w-md mx-auto">
              Coba ubah filter atau kata kunci pencarian Anda untuk menemukan kursus yang sesuai
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="outline"
                size="lg"
                className="mt-6 rounded-2xl"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedLevel(null)
                  setSelectedCategory(null)
                }}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Reset Semua Filter
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
