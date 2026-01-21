import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Volume2,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Trophy,
  Star,
  Zap,
} from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle, Progress, Badge, Input } from '@/components/ui'
import { LessonContent } from '@/components/lesson'
import { getLessonById, getVocabulariesByLessonId, getQuizByLessonId, getCourseById } from '@/data/courses'
import { getMaterialByLessonId } from '@/data/learning-content'
import { useProgressStore, useAuthStore } from '@/stores'
import { cn } from '@/lib/utils'
import type { Vocabulary, QuizQuestion } from '@/types'

type LessonPhase = 'content' | 'vocabulary' | 'quiz' | 'complete'

export function Learn() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const { addProgress, addXp } = useProgressStore()
  const { user, updateUser } = useAuthStore()

  const lesson = lessonId ? getLessonById(lessonId) : undefined
  const vocabularies = lessonId ? getVocabulariesByLessonId(lessonId) : []
  const quizQuestions = lessonId ? getQuizByLessonId(lessonId) : []
  const course = lesson ? getCourseById(lesson.courseId) : undefined
  const material = lessonId ? getMaterialByLessonId(lessonId) : undefined

  // Determine initial phase based on available content
  const getInitialPhase = (): LessonPhase => {
    if (material) return 'content'
    if (vocabularies.length > 0) return 'vocabulary'
    if (quizQuestions.length > 0) return 'quiz'
    return 'complete'
  }

  const [phase, setPhase] = useState<LessonPhase>(getInitialPhase)
  const [vocabIndex, setVocabIndex] = useState(0)
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [fillBlankAnswer, setFillBlankAnswer] = useState('')
  const [isAnswerChecked, setIsAnswerChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [score, setScore] = useState(0)
  const [totalPoints, setTotalPoints] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)


  if (!lesson) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Pelajaran tidak ditemukan</h1>
        <Link to="/courses" className="mt-4">
          <Button>Kembali ke Daftar Kursus</Button>
        </Link>
      </div>
    )
  }

  const currentVocab = vocabularies[vocabIndex]
  const currentQuestion = quizQuestions[quizIndex]
  const maxPoints = quizQuestions.reduce((sum, q) => sum + q.points, 0)

  // Handler for completing content phase
  const handleContentComplete = () => {
    if (vocabularies.length > 0) {
      setPhase('vocabulary')
    } else if (quizQuestions.length > 0) {
      setPhase('quiz')
    } else {
      handleLessonComplete()
    }
  }

  const handleNextVocab = () => {
    if (vocabIndex < vocabularies.length - 1) {
      setVocabIndex(vocabIndex + 1)
    } else {
      // Move to quiz phase
      setPhase('quiz')
    }
  }

  const handlePrevVocab = () => {
    if (vocabIndex > 0) {
      setVocabIndex(vocabIndex - 1)
    }
  }

  const handleCheckAnswer = () => {
    if (!currentQuestion) return

    let correct = false
    if (currentQuestion.type === 'multiple_choice') {
      correct = selectedAnswer === currentQuestion.correctAnswer
    } else if (currentQuestion.type === 'fill_blank') {
      correct = fillBlankAnswer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase()
    }

    setIsCorrect(correct)
    setIsAnswerChecked(true)

    if (correct) {
      setScore(score + currentQuestion.points)
      setCorrectAnswers(correctAnswers + 1)
    }
    setTotalPoints(totalPoints + currentQuestion.points)
  }

  const handleNextQuestion = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(quizIndex + 1)
      setSelectedAnswer(null)
      setFillBlankAnswer('')
      setIsAnswerChecked(false)
    } else {
      // Complete the lesson
      handleLessonComplete()
    }
  }

  const handleLessonComplete = () => {
    setPhase('complete')

    // Calculate final XP
    const baseXp = lesson.xpReward
    const bonusXp = Math.round((score / maxPoints) * 20) // Up to 20 bonus XP for perfect score
    const totalXp = baseXp + bonusXp

    // Save progress
    addProgress({
      id: `${lesson.id}-${Date.now()}`,
      userId: user?.id || 'guest',
      courseId: lesson.courseId,
      lessonId: lesson.id,
      completed: true,
      score: Math.round((score / maxPoints) * 100),
      completedAt: new Date(),
    })

    // Add XP
    addXp(totalXp)

    // Update user streak
    if (user) {
      updateUser({
        xp: (user.xp || 0) + totalXp,
        streak: (user.streak || 0) + 1,
      })
    }
  }

  const speakWord = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'id-ID'
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    }
  }

  // Calculate overall progress
  const hasContent = !!material
  const contentSteps = hasContent ? 1 : 0
  const totalSteps = contentSteps + vocabularies.length + quizQuestions.length
  const currentStep = phase === 'content'
    ? 1
    : phase === 'vocabulary'
    ? contentSteps + vocabIndex + 1
    : phase === 'quiz'
    ? contentSteps + vocabularies.length + quizIndex + 1
    : totalSteps
  const progressPercent = totalSteps > 0 ? (currentStep / totalSteps) * 100 : 100

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to={course ? `/courses/${course.id}` : '/courses'}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            Kembali
          </Link>
          <Badge variant="outline">{lesson.title}</Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <Progress value={progressPercent} className="h-2" />
          <p className="mt-2 text-center text-sm text-muted-foreground">
            {phase === 'content' && 'Materi Pembelajaran'}
            {phase === 'vocabulary' && `Kosakata ${vocabIndex + 1}/${vocabularies.length}`}
            {phase === 'quiz' && `Soal ${quizIndex + 1}/${quizQuestions.length}`}
            {phase === 'complete' && 'Selesai!'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {/* Content Phase */}
          {phase === 'content' && material && (
            <motion.div
              key="content"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <LessonContent
                material={material}
                onComplete={handleContentComplete}
              />
            </motion.div>
          )}

          {/* Vocabulary Phase */}
          {phase === 'vocabulary' && currentVocab && (
            <motion.div
              key={`vocab-${vocabIndex}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <VocabularyCard
                vocabulary={currentVocab}
                onSpeak={speakWord}
                onNext={handleNextVocab}
                onPrev={handlePrevVocab}
                isFirst={vocabIndex === 0}
                isLast={vocabIndex === vocabularies.length - 1}
              />
            </motion.div>
          )}

          {/* Quiz Phase */}
          {phase === 'quiz' && currentQuestion && (
            <motion.div
              key={`quiz-${quizIndex}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <QuizCard
                question={currentQuestion}
                selectedAnswer={selectedAnswer}
                fillBlankAnswer={fillBlankAnswer}
                isAnswerChecked={isAnswerChecked}
                isCorrect={isCorrect}
                onSelectAnswer={setSelectedAnswer}
                onFillBlankChange={setFillBlankAnswer}
                onCheckAnswer={handleCheckAnswer}
                onNextQuestion={handleNextQuestion}
                isLastQuestion={quizIndex === quizQuestions.length - 1}
              />
            </motion.div>
          )}

          {/* Complete Phase */}
          {phase === 'complete' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CompletionCard
                lesson={lesson}
                score={score}
                maxPoints={maxPoints}
                correctAnswers={correctAnswers}
                totalQuestions={quizQuestions.length}
                courseId={lesson.courseId}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// Vocabulary Card Component
function VocabularyCard({
  vocabulary,
  onSpeak,
  onNext,
  onPrev,
  isFirst,
  isLast,
}: {
  vocabulary: Vocabulary
  onSpeak: (text: string) => void
  onNext: () => void
  onPrev: () => void
  isFirst: boolean
  isLast: boolean
}) {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-3xl">{vocabulary.word}</CardTitle>
        <button
          onClick={() => onSpeak(vocabulary.word)}
          className="mx-auto mt-2 flex items-center gap-2 text-primary hover:text-primary/80"
        >
          <Volume2 className="h-5 w-5" />
          <span className="text-sm">{vocabulary.pronunciation}</span>
        </button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">{vocabulary.translation}</p>
        </div>

        <div className="rounded-lg bg-muted p-4">
          <p className="text-sm font-medium text-muted-foreground mb-1">Contoh:</p>
          <p className="text-lg">{vocabulary.example}</p>
          <p className="text-sm text-muted-foreground mt-1">{vocabulary.exampleTranslation}</p>
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={onPrev}
            disabled={isFirst}
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Sebelumnya
          </Button>
          <Button onClick={onNext}>
            {isLast ? 'Mulai Quiz' : 'Selanjutnya'}
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// Quiz Card Component
function QuizCard({
  question,
  selectedAnswer,
  fillBlankAnswer,
  isAnswerChecked,
  isCorrect,
  onSelectAnswer,
  onFillBlankChange,
  onCheckAnswer,
  onNextQuestion,
  isLastQuestion,
}: {
  question: QuizQuestion
  selectedAnswer: string | null
  fillBlankAnswer: string
  isAnswerChecked: boolean
  isCorrect: boolean
  onSelectAnswer: (answer: string) => void
  onFillBlankChange: (answer: string) => void
  onCheckAnswer: () => void
  onNextQuestion: () => void
  isLastQuestion: boolean
}) {
  const canCheck = question.type === 'multiple_choice'
    ? selectedAnswer !== null
    : fillBlankAnswer.trim() !== ''

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge variant="outline">+{question.points} XP</Badge>
          <Badge>
            {question.type === 'multiple_choice' ? 'Pilihan Ganda' : 'Isi Jawaban'}
          </Badge>
        </div>
        <CardTitle className="mt-4 text-xl">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Multiple Choice */}
        {question.type === 'multiple_choice' && question.options && (
          <div className="space-y-2">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => !isAnswerChecked && onSelectAnswer(option)}
                disabled={isAnswerChecked}
                className={cn(
                  'w-full rounded-lg border p-4 text-left transition-all',
                  !isAnswerChecked && selectedAnswer === option && 'border-primary bg-primary/10',
                  !isAnswerChecked && selectedAnswer !== option && 'hover:border-primary/50',
                  isAnswerChecked && option === question.correctAnswer && 'border-green-500 bg-green-50',
                  isAnswerChecked && selectedAnswer === option && option !== question.correctAnswer && 'border-red-500 bg-red-50',
                )}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isAnswerChecked && option === question.correctAnswer && (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  )}
                  {isAnswerChecked && selectedAnswer === option && option !== question.correctAnswer && (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Fill in the Blank */}
        {question.type === 'fill_blank' && (
          <div className="space-y-2">
            <Input
              value={fillBlankAnswer}
              onChange={(e) => onFillBlankChange(e.target.value)}
              placeholder="Ketik jawaban Anda..."
              disabled={isAnswerChecked}
              className={cn(
                isAnswerChecked && isCorrect && 'border-green-500 bg-green-50',
                isAnswerChecked && !isCorrect && 'border-red-500 bg-red-50',
              )}
            />
            {isAnswerChecked && !isCorrect && (
              <p className="text-sm text-green-600">
                Jawaban yang benar: <strong>{question.correctAnswer}</strong>
              </p>
            )}
          </div>
        )}

        {/* Explanation (shown after checking) */}
        {isAnswerChecked && question.explanation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'rounded-lg p-4',
              isCorrect ? 'bg-green-50 text-green-800' : 'bg-orange-50 text-orange-800'
            )}
          >
            <div className="flex items-start gap-2">
              {isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
              )}
              <div>
                <p className="font-medium">{isCorrect ? 'Benar!' : 'Belum tepat'}</p>
                <p className="text-sm mt-1">{question.explanation}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex justify-end pt-4">
          {!isAnswerChecked ? (
            <Button onClick={onCheckAnswer} disabled={!canCheck}>
              Periksa Jawaban
            </Button>
          ) : (
            <Button onClick={onNextQuestion}>
              {isLastQuestion ? 'Selesai' : 'Soal Berikutnya'}
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Completion Card Component
function CompletionCard({
  lesson,
  score,
  maxPoints,
  correctAnswers,
  totalQuestions,
  courseId,
}: {
  lesson: { title: string; xpReward: number }
  score: number
  maxPoints: number
  correctAnswers: number
  totalQuestions: number
  courseId: string
}) {
  const percentage = maxPoints > 0 ? Math.round((score / maxPoints) * 100) : 100
  const bonusXp = Math.round((score / maxPoints) * 20)
  const totalXp = lesson.xpReward + bonusXp

  const getGrade = () => {
    if (percentage >= 90) return { grade: 'A', color: 'text-green-600', message: 'Luar biasa!' }
    if (percentage >= 80) return { grade: 'B', color: 'text-blue-600', message: 'Bagus sekali!' }
    if (percentage >= 70) return { grade: 'C', color: 'text-yellow-600', message: 'Cukup baik!' }
    return { grade: 'D', color: 'text-orange-600', message: 'Tetap semangat!' }
  }

  const { grade, color, message } = getGrade()

  return (
    <Card className="text-center">
      <CardContent className="py-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="mb-6"
        >
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
            <Trophy className="h-12 w-12 text-primary" />
          </div>
        </motion.div>

        <h2 className="text-2xl font-bold">Pelajaran Selesai!</h2>
        <p className="mt-2 text-muted-foreground">{lesson.title}</p>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="rounded-lg bg-muted p-4">
            <p className={cn('text-3xl font-bold', color)}>{grade}</p>
            <p className="text-sm text-muted-foreground">Nilai</p>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-3xl font-bold">{correctAnswers}/{totalQuestions}</p>
            <p className="text-sm text-muted-foreground">Benar</p>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-3xl font-bold text-primary">+{totalXp}</p>
            <p className="text-sm text-muted-foreground">XP</p>
          </div>
        </div>

        <div className="mt-6 rounded-lg bg-primary/5 p-4">
          <div className="flex items-center justify-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <span className="font-medium">{message}</span>
            <Star className="h-5 w-5 text-yellow-500" />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Skor: {percentage}% ({score}/{maxPoints} poin)
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link to={`/courses/${courseId}`}>
            <Button variant="outline" className="w-full sm:w-auto">
              <ArrowLeft className="mr-1 h-4 w-4" />
              Kembali ke Kursus
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button className="w-full sm:w-auto">
              <Zap className="mr-1 h-4 w-4" />
              Dashboard
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
