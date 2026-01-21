import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Target,
  Flame,
  Zap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  Clock,
  BookOpen,
} from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle, Badge, Progress, Input } from '@/components/ui'
import { cn } from '@/lib/utils'
import { useProgressStore } from '@/stores'

interface PracticeQuestion {
  id: string
  type: 'translate' | 'fill_blank' | 'multiple_choice' | 'listening'
  question: string
  options?: string[]
  correctAnswer: string
  hint?: string
  category: string
}

const practiceQuestions: PracticeQuestion[] = [
  {
    id: 'p1',
    type: 'translate',
    question: 'Terjemahkan: "Good morning"',
    correctAnswer: 'selamat pagi',
    hint: 'Salam di pagi hari',
    category: 'Salam',
  },
  {
    id: 'p2',
    type: 'multiple_choice',
    question: 'Apa arti "Terima kasih"?',
    options: ['Hello', 'Thank you', 'Goodbye', 'Please'],
    correctAnswer: 'Thank you',
    category: 'Salam',
  },
  {
    id: 'p3',
    type: 'fill_blank',
    question: 'Selamat ____, selamat tidur.',
    correctAnswer: 'malam',
    hint: 'Waktu setelah sore',
    category: 'Salam',
  },
  {
    id: 'p4',
    type: 'multiple_choice',
    question: 'Angka "7" dalam Bahasa Indonesia adalah...',
    options: ['Lima', 'Enam', 'Tujuh', 'Delapan'],
    correctAnswer: 'Tujuh',
    category: 'Angka',
  },
  {
    id: 'p5',
    type: 'translate',
    question: 'Terjemahkan: "My name is..."',
    correctAnswer: 'nama saya',
    hint: 'Perkenalan diri',
    category: 'Perkenalan',
  },
  {
    id: 'p6',
    type: 'multiple_choice',
    question: 'Warna langit adalah...',
    options: ['Merah', 'Hijau', 'Biru', 'Kuning'],
    correctAnswer: 'Biru',
    category: 'Warna',
  },
  {
    id: 'p7',
    type: 'fill_blank',
    question: 'Satu, dua, ____, empat, lima.',
    correctAnswer: 'tiga',
    category: 'Angka',
  },
  {
    id: 'p8',
    type: 'multiple_choice',
    question: '"You\'re welcome" dalam Bahasa Indonesia adalah...',
    options: ['Terima kasih', 'Sama-sama', 'Maaf', 'Permisi'],
    correctAnswer: 'Sama-sama',
    category: 'Salam',
  },
  {
    id: 'p9',
    type: 'translate',
    question: 'Terjemahkan: "How are you?"',
    correctAnswer: 'apa kabar',
    hint: 'Menanyakan keadaan',
    category: 'Salam',
  },
  {
    id: 'p10',
    type: 'multiple_choice',
    question: 'Hasil dari "lima + empat" adalah...',
    options: ['Delapan', 'Sembilan', 'Sepuluh', 'Tujuh'],
    correctAnswer: 'Sembilan',
    category: 'Angka',
  },
]

export function Practice() {
  const [isStarted, setIsStarted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [inputAnswer, setInputAnswer] = useState('')
  const [isChecked, setIsChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const { addXp } = useProgressStore()

  const currentQuestion = practiceQuestions[currentIndex]
  const totalQuestions = practiceQuestions.length

  const startPractice = () => {
    setIsStarted(true)
    setCurrentIndex(0)
    setScore(0)
    setStreak(0)
    setIsComplete(false)
  }

  const checkAnswer = () => {
    if (!currentQuestion) return

    let correct = false
    if (currentQuestion.type === 'multiple_choice') {
      correct = selectedAnswer === currentQuestion.correctAnswer
    } else {
      correct = inputAnswer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase()
    }

    setIsCorrect(correct)
    setIsChecked(true)

    if (correct) {
      const points = 10 + streak * 2 // Bonus for streak
      setScore(score + points)
      setStreak(streak + 1)
    } else {
      setStreak(0)
    }
  }

  const nextQuestion = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelectedAnswer(null)
      setInputAnswer('')
      setIsChecked(false)
      setShowHint(false)
    } else {
      // Practice complete
      setIsComplete(true)
      addXp(score)
    }
  }

  const resetPractice = () => {
    setIsStarted(false)
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setInputAnswer('')
    setIsChecked(false)
    setIsCorrect(false)
    setScore(0)
    setStreak(0)
    setShowHint(false)
    setIsComplete(false)
  }

  const canCheck = currentQuestion?.type === 'multiple_choice'
    ? selectedAnswer !== null
    : inputAnswer.trim() !== ''

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-muted/30 py-8">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <Target className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Latihan Harian</h1>
            <p className="mt-2 text-muted-foreground">
              Uji kemampuan Bahasa Indonesia Anda dengan {totalQuestions} soal latihan
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <Card>
              <CardContent className="p-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="flex items-center gap-3 rounded-lg bg-muted p-4">
                    <BookOpen className="h-8 w-8 text-primary" />
                    <div>
                      <p className="text-2xl font-bold">{totalQuestions}</p>
                      <p className="text-sm text-muted-foreground">Soal</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-muted p-4">
                    <Zap className="h-8 w-8 text-yellow-500" />
                    <div>
                      <p className="text-2xl font-bold">+{totalQuestions * 10}</p>
                      <p className="text-sm text-muted-foreground">Max XP</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-muted p-4">
                    <Clock className="h-8 w-8 text-blue-500" />
                    <div>
                      <p className="text-2xl font-bold">~5</p>
                      <p className="text-sm text-muted-foreground">Menit</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-lg bg-primary/5 p-4">
                  <h3 className="font-medium">Kategori Soal:</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['Salam', 'Angka', 'Warna', 'Perkenalan'].map((cat) => (
                      <Badge key={cat} variant="outline">{cat}</Badge>
                    ))}
                  </div>
                </div>

                <Button onClick={startPractice} className="mt-6 w-full" size="lg">
                  <Target className="mr-2 h-5 w-5" />
                  Mulai Latihan
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  if (isComplete) {
    const percentage = Math.round((score / (totalQuestions * 10)) * 100)
    const grade = percentage >= 80 ? 'A' : percentage >= 60 ? 'B' : percentage >= 40 ? 'C' : 'D'

    return (
      <div className="min-h-screen bg-muted/30 py-8">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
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

                <h2 className="text-2xl font-bold">Latihan Selesai!</h2>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="rounded-lg bg-muted p-4">
                    <p className={cn(
                      'text-3xl font-bold',
                      grade === 'A' && 'text-green-600',
                      grade === 'B' && 'text-blue-600',
                      grade === 'C' && 'text-yellow-600',
                      grade === 'D' && 'text-red-600',
                    )}>{grade}</p>
                    <p className="text-sm text-muted-foreground">Nilai</p>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-3xl font-bold">{percentage}%</p>
                    <p className="text-sm text-muted-foreground">Akurasi</p>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-3xl font-bold text-primary">+{score}</p>
                    <p className="text-sm text-muted-foreground">XP</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                  <Button variant="outline" onClick={resetPractice}>
                    <RotateCcw className="mr-1 h-4 w-4" />
                    Ulangi
                  </Button>
                  <Button onClick={() => window.location.href = '/dashboard'}>
                    Dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {/* Header Stats */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1 text-orange-600">
              <Flame className="h-4 w-4" />
              <span className="font-semibold">{streak}</span>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary">
              <Zap className="h-4 w-4" />
              <span className="font-semibold">{score} XP</span>
            </div>
          </div>
          <Badge variant="outline">{currentQuestion.category}</Badge>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <Progress value={((currentIndex + 1) / totalQuestions) * 100} className="h-2" />
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Soal {currentIndex + 1} dari {totalQuestions}
          </p>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Multiple Choice */}
                {currentQuestion.type === 'multiple_choice' && currentQuestion.options && (
                  <div className="space-y-2">
                    {currentQuestion.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => !isChecked && setSelectedAnswer(option)}
                        disabled={isChecked}
                        className={cn(
                          'w-full rounded-lg border p-4 text-left transition-all',
                          !isChecked && selectedAnswer === option && 'border-primary bg-primary/10',
                          !isChecked && selectedAnswer !== option && 'hover:border-primary/50',
                          isChecked && option === currentQuestion.correctAnswer && 'border-green-500 bg-green-50',
                          isChecked && selectedAnswer === option && option !== currentQuestion.correctAnswer && 'border-red-500 bg-red-50',
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>
                          {isChecked && option === currentQuestion.correctAnswer && (
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                          )}
                          {isChecked && selectedAnswer === option && option !== currentQuestion.correctAnswer && (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Fill Blank / Translate */}
                {(currentQuestion.type === 'fill_blank' || currentQuestion.type === 'translate') && (
                  <div className="space-y-2">
                    <Input
                      value={inputAnswer}
                      onChange={(e) => setInputAnswer(e.target.value)}
                      placeholder="Ketik jawaban Anda..."
                      disabled={isChecked}
                      className={cn(
                        isChecked && isCorrect && 'border-green-500 bg-green-50',
                        isChecked && !isCorrect && 'border-red-500 bg-red-50',
                      )}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && canCheck && !isChecked) {
                          checkAnswer()
                        }
                      }}
                    />
                    {isChecked && !isCorrect && (
                      <p className="text-sm text-green-600">
                        Jawaban yang benar: <strong>{currentQuestion.correctAnswer}</strong>
                      </p>
                    )}
                  </div>
                )}

                {/* Hint */}
                {currentQuestion.hint && !isChecked && (
                  <div>
                    {showHint ? (
                      <p className="text-sm text-muted-foreground">
                        💡 Hint: {currentQuestion.hint}
                      </p>
                    ) : (
                      <button
                        onClick={() => setShowHint(true)}
                        className="text-sm text-primary hover:underline"
                      >
                        Tampilkan hint
                      </button>
                    )}
                  </div>
                )}

                {/* Result Feedback */}
                {isChecked && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'flex items-center gap-2 rounded-lg p-4',
                      isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                    )}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="font-medium">Benar! +{10 + (streak - 1) * 2} XP</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5" />
                        <span className="font-medium">Belum tepat</span>
                      </>
                    )}
                  </motion.div>
                )}

                {/* Actions */}
                <div className="flex justify-end pt-4">
                  {!isChecked ? (
                    <Button onClick={checkAnswer} disabled={!canCheck}>
                      Periksa
                    </Button>
                  ) : (
                    <Button onClick={nextQuestion}>
                      {currentIndex < totalQuestions - 1 ? 'Lanjut' : 'Selesai'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
