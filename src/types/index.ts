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

// ==========================================
// NEW FEATURE TYPES
// ==========================================

// Flashcard types
export interface Flashcard {
  id: string
  lessonId: string
  front: string
  back: string
  hint?: string
  category: 'vocabulary' | 'grammar' | 'phrase' | 'culture'
  difficulty: 'easy' | 'medium' | 'hard'
}

export interface FlashcardProgress {
  id: string
  userId: string
  flashcardId: string
  status: 'new' | 'learning' | 'mastered'
  correctCount: number
  incorrectCount: number
  lastReviewed?: Date
  nextReview?: Date
}

// Writing Practice types
export interface WritingPrompt {
  id: string
  lessonId: string
  type: 'sentence_completion' | 'short_answer' | 'translation' | 'composition' | 'correction'
  prompt: string
  instruction: string
  sampleAnswer?: string
  keyPoints?: string[]
  maxWords?: number
  minWords?: number
}

export interface WritingSubmission {
  id: string
  userId: string
  promptId: string
  content: string
  submittedAt: Date
  feedback?: string
  score?: number
}

// Interactive Dialog types
export interface DialogLine {
  speaker: string
  text: string
  translation?: string
  audio?: string
}

export interface InteractiveDialog {
  id: string
  lessonId: string
  title: string
  situation: string
  characters: string[]
  dialog: DialogLine[]
  practicePrompts?: DialogPractice[]
}

export interface DialogPractice {
  role: string
  cue: string
  expectedResponse: string
}

// Study Notes types
export interface StudyNote {
  id: string
  lessonId: string
  userId?: string
  title: string
  content: string
  category: 'summary' | 'tip' | 'example' | 'question' | 'custom'
  isPreset?: boolean
  createdAt: Date
  updatedAt: Date
}

// Bookmark types
export interface Bookmark {
  id: string
  userId: string
  lessonId: string
  type: 'vocabulary' | 'material' | 'quiz' | 'dialog' | 'flashcard'
  itemId: string
  note?: string
  createdAt: Date
}

// Pronunciation Guide types
export interface PronunciationGuide {
  id: string
  lessonId: string
  word: string
  syllables: string[]
  stress: number
  ipa?: string
  audio?: string
  tips?: string
}

// Cultural Note types
export interface CulturalNote {
  id: string
  lessonId: string
  title: string
  content: string
  category: 'etiquette' | 'tradition' | 'language' | 'social'
  region?: string
}

// Learning Session types
export interface LearningSession {
  id: string
  userId: string
  lessonId: string
  startedAt: Date
  endedAt?: Date
  activities: SessionActivity[]
  totalXpEarned: number
}

export interface SessionActivity {
  type: 'material' | 'vocabulary' | 'quiz' | 'flashcard' | 'writing' | 'dialog'
  itemId: string
  startedAt: Date
  completedAt?: Date
  score?: number
  xpEarned: number
}

// Extended Lesson Phase type
export type LessonPhase =
  | 'content'      // Reading material
  | 'vocabulary'   // Learning vocabulary
  | 'flashcard'    // Flashcard practice
  | 'dialog'       // Interactive dialog
  | 'writing'      // Writing practice
  | 'quiz'         // Quiz
  | 'complete'     // Completion screen

// Extended Content Section type (for materials)
export interface ContentSection {
  type: 'text' | 'heading' | 'list' | 'example' | 'table' | 'tip' | 'warning' | 'audio' | 'image'
  content: string
  items?: string[]
  tableData?: {
    header: string[]
    rows: string[][]
  }
  audioUrl?: string
  imageUrl?: string
  caption?: string
}

// Lesson Feature Flags
export interface LessonFeatures {
  hasMaterial: boolean
  hasVocabulary: boolean
  hasFlashcards: boolean
  hasDialog: boolean
  hasWriting: boolean
  hasQuiz: boolean
  hasCulturalNotes: boolean
  hasPronunciationGuide: boolean
}
