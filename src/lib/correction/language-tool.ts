// LanguageTool API Service untuk koreksi Bahasa Indonesia
// API ini gratis dan tidak memerlukan API key

const LANGUAGE_TOOL_API = 'https://api.languagetool.org/v2/check'

export interface LanguageToolMatch {
  message: string
  shortMessage: string
  replacements: { value: string }[]
  offset: number
  length: number
  context: {
    text: string
    offset: number
    length: number
  }
  sentence: string
  type: {
    typeName: string
  }
  rule: {
    id: string
    description: string
    issueType: string
    category: {
      id: string
      name: string
    }
  }
}

export interface LanguageToolResponse {
  software: {
    name: string
    version: string
  }
  language: {
    name: string
    code: string
  }
  matches: LanguageToolMatch[]
}

export interface CorrectionFromAPI {
  original: string
  corrected: string
  explanation: string
  type: 'grammar' | 'spelling' | 'punctuation' | 'word_choice' | 'structure' | 'typo'
  position: { start: number; end: number }
}

// Check koneksi internet
export async function checkOnlineStatus(): Promise<boolean> {
  if (!navigator.onLine) {
    return false
  }

  try {
    // Coba ping ke LanguageTool API dengan timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000)

    const response = await fetch('https://api.languagetool.org/v2/languages', {
      method: 'GET',
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    return response.ok
  } catch {
    return false
  }
}

// Map LanguageTool issue type ke tipe koreksi kita
function mapIssueType(issueType: string, categoryId: string): CorrectionFromAPI['type'] {
  const lowerIssue = issueType.toLowerCase()
  const lowerCategory = categoryId.toLowerCase()

  if (lowerCategory.includes('typo') || lowerIssue.includes('typo')) {
    return 'typo'
  }
  if (lowerCategory.includes('spell') || lowerIssue.includes('misspelling')) {
    return 'spelling'
  }
  if (lowerCategory.includes('grammar') || lowerIssue.includes('grammar')) {
    return 'grammar'
  }
  if (lowerCategory.includes('punctuation') || lowerIssue.includes('punctuation')) {
    return 'punctuation'
  }
  if (lowerCategory.includes('style') || lowerIssue.includes('style')) {
    return 'word_choice'
  }
  if (lowerCategory.includes('redundancy') || lowerCategory.includes('structure')) {
    return 'structure'
  }

  return 'grammar'
}

// Translate pesan error ke Bahasa Indonesia
function translateMessage(message: string, ruleId: string): string {
  // Common translations
  const translations: Record<string, string> = {
    'UPPERCASE_SENTENCE_START': 'Kalimat harus dimulai dengan huruf kapital.',
    'PUNCTUATION_PARAGRAPH_END': 'Kalimat sebaiknya diakhiri dengan tanda baca.',
    'DOUBLE_PUNCTUATION': 'Tanda baca ganda tidak diperlukan.',
    'WHITESPACE_RULE': 'Perhatikan penggunaan spasi.',
    'COMMA_PARENTHESIS_WHITESPACE': 'Perhatikan spasi di sekitar tanda baca.',
  }

  if (translations[ruleId]) {
    return translations[ruleId]
  }

  // Try to translate common English phrases
  let translated = message
    .replace(/This sentence does not start with an uppercase letter/gi, 'Kalimat ini tidak dimulai dengan huruf kapital')
    .replace(/Possible spelling mistake found/gi, 'Kemungkinan kesalahan ejaan ditemukan')
    .replace(/Did you mean/gi, 'Apakah maksud Anda')
    .replace(/Consider using/gi, 'Pertimbangkan menggunakan')
    .replace(/Possible typo/gi, 'Kemungkinan salah ketik')
    .replace(/Use a comma before/gi, 'Gunakan koma sebelum')
    .replace(/Missing comma/gi, 'Koma yang hilang')
    .replace(/Unnecessary comma/gi, 'Koma yang tidak perlu')
    .replace(/Wrong word/gi, 'Kata yang salah')
    .replace(/should be/gi, 'seharusnya')
    .replace(/instead of/gi, 'bukan')

  return translated
}

// Koreksi kalimat menggunakan LanguageTool API
export async function correctWithLanguageTool(text: string): Promise<{
  success: boolean
  corrections: CorrectionFromAPI[]
  correctedText: string
  error?: string
}> {
  try {
    const formData = new URLSearchParams()
    formData.append('text', text)
    formData.append('language', 'id') // Bahasa Indonesia
    formData.append('enabledOnly', 'false')

    const response = await fetch(LANGUAGE_TOOL_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json',
      },
      body: formData.toString(),
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }

    const data: LanguageToolResponse = await response.json()

    // Convert matches to our correction format
    const corrections: CorrectionFromAPI[] = data.matches.map((match) => {
      const original = text.substring(match.offset, match.offset + match.length)
      const corrected = match.replacements[0]?.value || original

      return {
        original,
        corrected,
        explanation: translateMessage(match.message, match.rule.id),
        type: mapIssueType(match.rule.issueType, match.rule.category.id),
        position: {
          start: match.offset,
          end: match.offset + match.length,
        },
      }
    })

    // Apply corrections to get corrected text (from end to start to preserve positions)
    let correctedText = text
    const sortedCorrections = [...corrections].sort((a, b) => b.position.start - a.position.start)

    for (const correction of sortedCorrections) {
      if (correction.corrected !== correction.original) {
        correctedText =
          correctedText.substring(0, correction.position.start) +
          correction.corrected +
          correctedText.substring(correction.position.end)
      }
    }

    // Filter out corrections where original equals corrected
    const validCorrections = corrections.filter(c => c.original !== c.corrected)

    return {
      success: true,
      corrections: validCorrections,
      correctedText,
    }
  } catch (error) {
    console.error('LanguageTool API error:', error)
    return {
      success: false,
      corrections: [],
      correctedText: text,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

// Kombinasi API + Rule-based untuk hasil terbaik
export async function correctWithHybrid(text: string): Promise<{
  success: boolean
  corrections: CorrectionFromAPI[]
  correctedText: string
  usedAPI: boolean
  error?: string
}> {
  // Import rule-based corrector (static import to avoid Vite warning)
  const { correctSentence } = await import(/* @vite-ignore */ './corrector')

  // Check if online
  const isOnline = await checkOnlineStatus()

  if (!isOnline) {
    // Use rule-based fallback
    const ruleResult = correctSentence(text)
    return {
      success: true,
      corrections: ruleResult.corrections.map(c => ({
        ...c,
        position: c.position || { start: 0, end: 0 },
      })),
      correctedText: ruleResult.correctedText,
      usedAPI: false,
    }
  }

  // Try API first
  const apiResult = await correctWithLanguageTool(text)

  if (apiResult.success) {
    // Also run rule-based for Indonesian-specific corrections
    const ruleResult = correctSentence(apiResult.correctedText)

    // Combine corrections (API first, then rule-based for things API might miss)
    const allCorrections = [
      ...apiResult.corrections,
      ...ruleResult.corrections
        .filter(rc => !apiResult.corrections.some(ac =>
          ac.original.toLowerCase() === rc.original.toLowerCase()
        ))
        .map(c => ({
          ...c,
          position: c.position || { start: 0, end: 0 },
        })),
    ]

    return {
      success: true,
      corrections: allCorrections,
      correctedText: ruleResult.correctedText,
      usedAPI: true,
    }
  }

  // Fallback to rule-based if API fails
  const ruleResult = correctSentence(text)
  return {
    success: true,
    corrections: ruleResult.corrections.map(c => ({
      ...c,
      position: c.position || { start: 0, end: 0 },
    })),
    correctedText: ruleResult.correctedText,
    usedAPI: false,
    error: apiResult.error,
  }
}
