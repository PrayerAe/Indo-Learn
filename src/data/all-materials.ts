// Index file untuk semua materi pembelajaran
// Mengintegrasikan semua konten dari berbagai kursus

import type { LearningMaterial } from './learning-content'

import { beginnerMaterials } from './beginner-materials'
import { dailyConversationMaterials } from './daily-conversation-materials'
import { eydMaterials, eydVocabularies } from './eyd-materials'
import { academicWritingMaterials, academicWritingVocabularies } from './academic-writing-materials'
import { grammarAdvancedMaterials, grammarAdvancedVocabularies } from './grammar-advanced-materials'
import { formalWritingMaterials, formalWritingVocabularies } from './formal-writing-materials'
import { businessMaterials, businessVocabularies, businessQuizQuestions } from './business-materials'
import { childrenMaterials, childrenVocabularies, childrenQuizQuestions } from './children-materials'
import { presentationMaterials, presentationVocabularies, presentationQuizQuestions } from './presentation-materials'
import { criticalReadingMaterials, criticalReadingVocabularies, criticalReadingQuizQuestions } from './critical-reading-materials'

// Gabungkan semua materi
export const allMaterials: LearningMaterial[] = [
  ...eydMaterials,
  ...academicWritingMaterials,
  ...grammarAdvancedMaterials,
  ...formalWritingMaterials,
  ...beginnerMaterials,
  ...dailyConversationMaterials,
  ...businessMaterials,
  ...childrenMaterials,
  ...presentationMaterials,
  ...criticalReadingMaterials
]

// Helper function untuk mendapatkan materi berdasarkan lessonId
export const getMaterialByLessonId = (lessonId: string): LearningMaterial | undefined => {
  return allMaterials.find(m => m.lessonId === lessonId)
}

// Export semua vocabulary tambahan
export const additionalVocabularies = {
  ...eydVocabularies,
  ...academicWritingVocabularies,
  ...grammarAdvancedVocabularies,
  ...formalWritingVocabularies,
  ...businessVocabularies,
  ...childrenVocabularies,
  ...presentationVocabularies,
  ...criticalReadingVocabularies
}

// Export semua quiz tambahan
export const additionalQuizQuestions = {
  ...businessQuizQuestions,
  ...childrenQuizQuestions,
  ...presentationQuizQuestions,
  ...criticalReadingQuizQuestions
}

// Re-export individual materials for direct imports
export { beginnerMaterials } from './beginner-materials'
export { dailyConversationMaterials } from './daily-conversation-materials'
export { eydMaterials, eydVocabularies } from './eyd-materials'
export { academicWritingMaterials, academicWritingVocabularies } from './academic-writing-materials'
export { grammarAdvancedMaterials, grammarAdvancedVocabularies } from './grammar-advanced-materials'
export { formalWritingMaterials, formalWritingVocabularies } from './formal-writing-materials'
export { businessMaterials, businessVocabularies, businessQuizQuestions } from './business-materials'
export { childrenMaterials, childrenVocabularies, childrenQuizQuestions } from './children-materials'
export { presentationMaterials, presentationVocabularies, presentationQuizQuestions } from './presentation-materials'
export { criticalReadingMaterials, criticalReadingVocabularies, criticalReadingQuizQuestions } from './critical-reading-materials'

// Course features
export * from './course-features'
