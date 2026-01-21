import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Clock, CheckCircle2, Lock, ChevronRight, ArrowLeft } from 'lucide-react'
import { Button, Card, CardContent, Badge, Progress } from '@/components/ui'
import { courses, lessons } from '@/data/courses'
import { useProgressStore } from '@/stores'
import { cn } from '@/lib/utils'

const levelColors = {
  beginner: 'bg-green-100 text-green-700',
  intermediate: 'bg-blue-100 text-blue-700',
  advanced: 'bg-purple-100 text-purple-700',
}

const levelLabels = {
  beginner: 'Pemula',
  intermediate: 'Menengah',
  advanced: 'Lanjutan',
}

export function CourseDetail() {
  const { courseId } = useParams<{ courseId: string }>()
  const { progress } = useProgressStore()

  const course = courses.find((c) => c.id === courseId)
  const courseLessons = courseId ? lessons[courseId] || [] : []

  if (!course) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Kursus tidak ditemukan</h1>
        <Link to="/courses" className="mt-4">
          <Button>Kembali ke Daftar Kursus</Button>
        </Link>
      </div>
    )
  }

  const isLessonCompleted = (lessonId: string) => {
    return progress.some((p) => p.lessonId === lessonId && p.completed)
  }

  const isLessonUnlocked = (lessonIndex: number) => {
    if (lessonIndex === 0) return true
    const prevLesson = courseLessons[lessonIndex - 1]
    return isLessonCompleted(prevLesson.id)
  }

  const completedCount = courseLessons.filter((l) => isLessonCompleted(l.id)).length
  const progressPercent = courseLessons.length > 0
    ? Math.round((completedCount / courseLessons.length) * 100)
    : 0

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/courses" className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-1 h-4 w-4" />
          Kembali ke Daftar Kursus
        </Link>

        {/* Course Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="overflow-hidden">
            <div className={cn(
              'h-40 flex items-center justify-center',
              course.level === 'beginner' && 'bg-gradient-to-br from-green-400 to-green-600',
              course.level === 'intermediate' && 'bg-gradient-to-br from-blue-400 to-blue-600',
              course.level === 'advanced' && 'bg-gradient-to-br from-purple-400 to-purple-600',
            )}>
              <BookOpen className="h-20 w-20 text-white/80" />
            </div>
            <CardContent className="p-6">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge className={levelColors[course.level]}>
                  {levelLabels[course.level]}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  <span>{courseLessons.length} Pelajaran</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{course.estimatedHours} Jam</span>
                </div>
              </div>

              <h1 className="text-2xl font-bold">{course.title}</h1>
              <p className="mt-2 text-muted-foreground">{course.description}</p>

              {/* Progress */}
              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress Kursus</span>
                  <span className="font-medium">{completedCount}/{courseLessons.length} Pelajaran</span>
                </div>
                <Progress value={progressPercent} className="h-3" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Lessons List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <h2 className="mb-4 text-xl font-semibold">Daftar Pelajaran</h2>
          <div className="space-y-3">
            {courseLessons.map((lesson, index) => {
              const completed = isLessonCompleted(lesson.id)
              const unlocked = isLessonUnlocked(index)

              return (
                <Card
                  key={lesson.id}
                  className={cn(
                    'transition-all',
                    !unlocked && 'opacity-60',
                    unlocked && !completed && 'hover:shadow-md',
                  )}
                >
                  <CardContent className="flex items-center gap-4 p-4">
                    {/* Lesson Number / Status */}
                    <div className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold',
                      completed && 'bg-green-100 text-green-600',
                      !completed && unlocked && 'bg-primary text-primary-foreground',
                      !unlocked && 'bg-muted text-muted-foreground',
                    )}>
                      {completed ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : !unlocked ? (
                        <Lock className="h-4 w-4" />
                      ) : (
                        index + 1
                      )}
                    </div>

                    {/* Lesson Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium">{lesson.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {lesson.description}
                      </p>
                    </div>

                    {/* XP Reward */}
                    <div className="shrink-0 text-right">
                      <span className="text-sm font-medium text-primary">+{lesson.xpReward} XP</span>
                    </div>

                    {/* Action */}
                    {unlocked && (
                      <Link to={`/learn/${lesson.id}`}>
                        <Button
                          variant={completed ? 'outline' : 'default'}
                          size="sm"
                        >
                          {completed ? 'Ulangi' : 'Mulai'}
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
