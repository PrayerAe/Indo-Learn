// User types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  level: number
  xp: number
  streak: number
  createdAt: Date
  updatedAt: Date
}

// Course types
export interface Course {
  id: string
  title: string
  description: string
  level: 'beginner' | 'intermediate' | 'advanced'
  imageUrl?: string
  totalLessons: number
  estimatedHours: number
  category: CourseCategory
}

export type CourseCategory = 'bipa' | 'children' | 'business' | 'daily' | 'academic' | 'writing' | 'grammar'

// Lesson types
export interface Lesson {
  id: string
  courseId: string
  title: string
  description: string
  order: number
  xpReward: number
  content: LessonContent[]
}

export interface LessonContent {
  id: string
  type: 'text' | 'vocabulary' | 'audio' | 'video' | 'quiz'
  data: unknown
}

// Vocabulary types
export interface Vocabulary {
  id: string
  word: string
  translation: string
  pronunciation: string
  audioUrl?: string
  example: string
  exampleTranslation: string
}

// Quiz types
export interface Quiz {
  id: string
  lessonId: string
  questions: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  type: 'multiple_choice' | 'fill_blank' | 'matching' | 'listening' | 'speaking'
  question: string
  options?: string[]
  correctAnswer: string
  explanation?: string
  points: number
}

// Progress types
export interface UserProgress {
  id: string
  userId: string
  courseId: string
  lessonId: string
  completed: boolean
  score?: number
  completedAt?: Date
}

// Achievement types
export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  xpReward: number
  requirement: AchievementRequirement
}

export interface AchievementRequirement {
  type: 'lessons_completed' | 'streak_days' | 'xp_earned' | 'quiz_perfect'
  value: number
}

// Streak types
export interface Streak {
  userId: string
  currentStreak: number
  longestStreak: number
  lastActivityDate: Date
}
