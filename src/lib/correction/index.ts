export { correctSentence } from './corrector'
export type { Correction, CorrectionResult } from './corrector'
export * from './dictionary'
export {
  correctWithLanguageTool,
  correctWithHybrid,
  checkOnlineStatus,
} from './language-tool'
export type { CorrectionFromAPI, LanguageToolMatch, LanguageToolResponse } from './language-tool'
