import {
  wordCorrections,
  shouldBeSeparated,
  shouldBeCombined,
  commonWords,
} from './dictionary'

export interface Correction {
  original: string
  corrected: string
  explanation: string
  type: 'grammar' | 'spelling' | 'punctuation' | 'word_choice' | 'structure' | 'typo'
  position?: { start: number; end: number }
}

export interface CorrectionResult {
  originalText: string
  correctedText: string
  corrections: Correction[]
  overallScore: number
  suggestions: string[]
}

// Kata-kata yang tidak boleh dikoreksi (preposisi, artikel, dll)
const skipWords = new Set([
  'buku', 'yang', 'dan', 'atau', 'untuk', 'dari',
  'dengan', 'pada', 'akan', 'ini', 'itu', 'ke', 'di', 'se', 'per', 'ter',
  'the', 'and', 'or', 'for', 'to', 'in', 'on', 'at', 'by', 'of',
  // Kata baku yang sering false positive
  'ada', 'bisa', 'harus', 'perlu', 'juga', 'sudah', 'belum', 'akan',
  'saya', 'anda', 'kita', 'kami', 'mereka', 'beliau',
])

// Kata kerja umum yang valid (tidak boleh false positive)
const validVerbs = new Set([
  'pergi', 'makan', 'minum', 'tidur', 'bangun', 'beli', 'jual', 'ambil',
  'bawa', 'lihat', 'dengar', 'tulis', 'baca', 'bicara', 'kerja', 'main',
  'cari', 'dapat', 'tahu', 'paham', 'ingat', 'lupa', 'suka', 'benci',
])

// Levenshtein distance for fuzzy matching
function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = []

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i]
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        )
      }
    }
  }

  return matrix[b.length][a.length]
}

// Check if word should be skipped from correction
function shouldSkipWord(word: string): boolean {
  const lowerWord = word.toLowerCase()

  // IMPORTANT: Check if word has a correction in dictionary FIRST
  // This allows short slang words like "gw", "lu", "ga" to be corrected
  if (wordCorrections[lowerWord]) {
    return false // Don't skip - this word needs correction
  }

  // Skip very short words that are NOT in the correction dictionary
  if (lowerWord.length <= 1) return true

  // Skip if in skipWords set
  if (skipWords.has(lowerWord)) return true

  // Skip if valid verb
  if (validVerbs.has(lowerWord)) return true

  // Skip if already a common word (baku)
  if (commonWords.has(lowerWord)) return true

  return false
}

// Find similar word from dictionary - more conservative
function findSimilarWord(word: string, maxDistance: number = 1): string | null {
  const lowerWord = word.toLowerCase()

  // Skip words that shouldn't be corrected
  if (shouldSkipWord(word)) return null

  // Check direct corrections first
  if (wordCorrections[lowerWord]) {
    const corrected = wordCorrections[lowerWord]
    // Don't correct if result is empty or same as original
    if (corrected && corrected !== lowerWord && corrected !== '') {
      return corrected
    }
  }

  // Check if it's already a common word
  if (commonWords.has(lowerWord)) {
    return null
  }

  // For fuzzy matching, be more conservative - only for longer words
  if (lowerWord.length < 4) return null

  // Find similar words using Levenshtein distance
  let bestMatch: string | null = null
  let bestDistance = maxDistance + 1

  // Check against common words - prefer exact or very close matches
  for (const commonWord of commonWords) {
    // Only check words of similar length
    if (Math.abs(commonWord.length - lowerWord.length) > 1) continue

    const distance = levenshteinDistance(lowerWord, commonWord)
    if (distance === 1 && distance < bestDistance) {
      bestDistance = distance
      bestMatch = commonWord
    }
  }

  return bestMatch
}

// Check common typo patterns - more conservative
function checkTypoPatterns(word: string): { corrected: string; type: string } | null {
  const lowerWord = word.toLowerCase()

  // Skip words that shouldn't be corrected
  if (shouldSkipWord(word)) return null

  // Skip if word is in dictionary
  if (commonWords.has(lowerWord)) return null

  // Double letter typos (e.g., "saaya" -> "saya") - only for 3+ repeats
  const tripleLetterPattern = /(.)\1{2,}/g
  if (tripleLetterPattern.test(lowerWord)) {
    const corrected = lowerWord.replace(/(.)\1{2,}/g, '$1$1')
    if (commonWords.has(corrected)) {
      return { corrected, type: 'huruf berulang' }
    }
    const singleLetter = lowerWord.replace(/(.)\1+/g, '$1')
    if (commonWords.has(singleLetter)) {
      return { corrected: singleLetter, type: 'huruf berulang' }
    }
  }

  // Skip other aggressive patterns for short words
  if (lowerWord.length < 4) return null

  // Swapped adjacent letters (e.g., "taht" -> "that")
  for (let i = 0; i < lowerWord.length - 1; i++) {
    const swapped = lowerWord.slice(0, i) + lowerWord[i + 1] + lowerWord[i] + lowerWord.slice(i + 2)
    if (commonWords.has(swapped) && !commonWords.has(lowerWord)) {
      return { corrected: swapped, type: 'huruf tertukar' }
    }
  }

  return null
}

// Main correction function
export function correctSentence(text: string): CorrectionResult {
  const corrections: Correction[] = []
  let correctedText = text

  // 1. Check for phrases that should be separated (preposisi)
  for (const [wrong, correct] of Object.entries(shouldBeSeparated)) {
    // Use word boundary to avoid false positives
    const regex = new RegExp(`(?<![a-zA-Z])${wrong}(?![a-zA-Z])`, 'gi')
    const matches = text.match(regex)
    if (matches) {
      matches.forEach((match) => {
        corrections.push({
          original: match,
          corrected: correct,
          explanation: `"${correct}" ditulis terpisah karena merupakan preposisi + kata keterangan tempat/arah.`,
          type: 'spelling',
        })
      })
      correctedText = correctedText.replace(regex, correct)
    }
  }

  // 2. Check for phrases that should be combined (awalan di-)
  for (const [wrong, correct] of Object.entries(shouldBeCombined)) {
    // Skip identity mappings
    if (wrong === correct) continue

    const regex = new RegExp(`(?<![a-zA-Z])${wrong}(?![a-zA-Z])`, 'gi')
    const matches = correctedText.match(regex)
    if (matches) {
      matches.forEach((match) => {
        if (wrong.startsWith('di ')) {
          corrections.push({
            original: match,
            corrected: correct,
            explanation: `"${correct}" ditulis serangkai karena "di-" adalah awalan (prefiks) untuk kata kerja pasif.`,
            type: 'spelling',
          })
        }
      })
      correctedText = correctedText.replace(regex, correct)
    }
  }

  // 3. Check individual words for spelling errors
  const words = correctedText.split(/(\s+|[.,!?;:'"()[\]{}])/g)
  const processedWords: string[] = []

  for (const segment of words) {
    // Skip whitespace and punctuation
    if (/^\s*$/.test(segment) || /^[.,!?;:'"()[\]{}]+$/.test(segment)) {
      processedWords.push(segment)
      continue
    }

    const word = segment
    const lowerWord = word.toLowerCase()

    // Skip if word should not be corrected
    if (shouldSkipWord(word)) {
      processedWords.push(word)
      continue
    }

    // Check direct corrections from dictionary
    if (wordCorrections[lowerWord]) {
      const corrected = wordCorrections[lowerWord]
      // Only correct if:
      // 1. The correction is different from original
      // 2. The correction is not empty
      // 3. The original is not already a valid common word
      if (corrected && corrected !== lowerWord && corrected !== '' && !commonWords.has(lowerWord)) {
        corrections.push({
          original: word,
          corrected: preserveCase(word, corrected),
          explanation: getExplanation(lowerWord, corrected),
          type: getErrorType(lowerWord, corrected),
        })
        processedWords.push(preserveCase(word, corrected))
        continue
      }
    }

    // Check for obvious typos (triple letters, etc.)
    const typoResult = checkTypoPatterns(word)
    if (typoResult && typoResult.corrected !== lowerWord) {
      corrections.push({
        original: word,
        corrected: preserveCase(word, typoResult.corrected),
        explanation: `Kemungkinan typo (${typoResult.type}): "${word}" seharusnya "${typoResult.corrected}".`,
        type: 'typo',
      })
      processedWords.push(preserveCase(word, typoResult.corrected))
      continue
    }

    // Check using Levenshtein distance (very conservative)
    const similarWord = findSimilarWord(word)
    if (similarWord && similarWord.toLowerCase() !== lowerWord && !commonWords.has(lowerWord)) {
      corrections.push({
        original: word,
        corrected: preserveCase(word, similarWord),
        explanation: `Kemungkinan salah ketik: "${word}" mungkin seharusnya "${similarWord}".`,
        type: 'typo',
      })
      processedWords.push(preserveCase(word, similarWord))
      continue
    }

    processedWords.push(word)
  }

  correctedText = processedWords.join('')

  // 4. Check punctuation - only for statements, not questions
  const trimmedText = correctedText.trim()
  if (trimmedText && !/[.!?]$/.test(trimmedText)) {
    // Check if it's a question (starts with question word)
    const questionWords = ['apa', 'siapa', 'kapan', 'dimana', 'di mana', 'mengapa', 'kenapa', 'bagaimana', 'berapa', 'mana']
    const firstWord = trimmedText.toLowerCase().split(/\s+/)[0]
    const isQuestion = questionWords.includes(firstWord)

    corrections.push({
      original: '(kalimat tanpa tanda baca akhir)',
      corrected: isQuestion ? '?' : '.',
      explanation: `Kalimat sebaiknya diakhiri dengan tanda baca ${isQuestion ? 'tanya (?)' : 'titik (.)'}`,
      type: 'punctuation',
    })
    correctedText = trimmedText + (isQuestion ? '?' : '.')
  }

  // 5. Check capitalization
  if (correctedText.length > 0 && /^[a-z]/.test(correctedText)) {
    const capitalized = correctedText.charAt(0).toUpperCase() + correctedText.slice(1)
    corrections.push({
      original: correctedText.charAt(0),
      corrected: correctedText.charAt(0).toUpperCase(),
      explanation: 'Huruf pertama kalimat harus kapital.',
      type: 'grammar',
    })
    correctedText = capitalized
  }

  // 6. Fix multiple spaces
  if (/\s{2,}/.test(correctedText)) {
    corrections.push({
      original: '(spasi ganda)',
      corrected: '(satu spasi)',
      explanation: 'Gunakan satu spasi antar kata.',
      type: 'structure',
    })
    correctedText = correctedText.replace(/\s{2,}/g, ' ')
  }

  // 7. Fix space before punctuation
  if (/\s+[.,!?;:]/.test(correctedText)) {
    corrections.push({
      original: '(spasi sebelum tanda baca)',
      corrected: '(tanpa spasi)',
      explanation: 'Tidak perlu spasi sebelum tanda baca.',
      type: 'punctuation',
    })
    correctedText = correctedText.replace(/\s+([.,!?;:])/g, '$1')
  }

  // Calculate score - weighted by error severity
  const uniqueCorrections = deduplicateCorrections(corrections)
  let errorPenalty = 0
  for (const c of uniqueCorrections) {
    switch (c.type) {
      case 'spelling': errorPenalty += 15; break
      case 'grammar': errorPenalty += 10; break
      case 'punctuation': errorPenalty += 5; break
      case 'word_choice': errorPenalty += 8; break
      case 'structure': errorPenalty += 3; break
      case 'typo': errorPenalty += 10; break
      default: errorPenalty += 10
    }
  }
  const overallScore = Math.max(0, Math.min(100, 100 - errorPenalty))

  // Generate suggestions
  const suggestions = generateSuggestions(corrections)

  return {
    originalText: text,
    correctedText,
    corrections: uniqueCorrections,
    overallScore,
    suggestions,
  }
}

// Helper function to preserve case
function preserveCase(original: string, corrected: string): string {
  if (original === original.toUpperCase()) {
    return corrected.toUpperCase()
  }
  if (original[0] === original[0].toUpperCase()) {
    return corrected.charAt(0).toUpperCase() + corrected.slice(1)
  }
  return corrected
}

// Get explanation for correction
function getExplanation(original: string, corrected: string): string {
  const explanations: Record<string, string> = {
    // Ejaan baku
    'aktifitas': 'Kata serapan dari "activity" yang benar adalah "aktivitas" dengan huruf "v".',
    'apotik': 'Ejaan yang baku adalah "apotek", bukan "apotik".',
    'nasehat': 'Ejaan yang baku adalah "nasihat", bukan "nasehat".',
    'praktek': 'Ejaan yang baku adalah "praktik", bukan "praktek".',
    'sistim': 'Ejaan yang baku adalah "sistem", bukan "sistim".',
    'jaman': 'Ejaan yang baku adalah "zaman", bukan "jaman".',
    'merubah': 'Kata yang benar adalah "mengubah" (me- + ubah), bukan "merubah".',
    'rubah': 'Sebagai kata kerja, yang benar adalah "ubah", bukan "rubah" (rubah = binatang).',
    'analisa': 'Ejaan yang baku adalah "analisis", bukan "analisa".',
    'kreatifitas': 'Ejaan yang baku adalah "kreativitas", bukan "kreatifitas".',
    'resiko': 'Ejaan yang baku adalah "risiko", bukan "resiko".',
    'tehnik': 'Ejaan yang baku adalah "teknik", bukan "tehnik".',
    'tehnologi': 'Ejaan yang baku adalah "teknologi", bukan "tehnologi".',
    'silahkan': 'Ejaan yang baku adalah "silakan", bukan "silahkan".',
    'managemen': 'Ejaan yang baku adalah "manajemen", bukan "managemen".',
    'propinsi': 'Ejaan yang baku adalah "provinsi", bukan "propinsi".',

    // Kata ganti orang (slang → baku)
    'gue': '"Gue" adalah bahasa gaul Jakarta. Dalam bahasa baku/formal, gunakan "saya".',
    'gw': '"Gw" adalah singkatan bahasa gaul. Dalam bahasa baku/formal, gunakan "saya".',
    'gwa': '"Gwa" adalah bahasa gaul. Dalam bahasa baku/formal, gunakan "saya".',
    'gua': '"Gua" adalah bahasa gaul. Dalam bahasa baku/formal, gunakan "saya".',
    'ane': '"Ane" adalah bahasa gaul internet. Dalam bahasa baku/formal, gunakan "saya".',
    'ogut': '"Ogut" adalah bahasa gaul Betawi. Dalam bahasa baku/formal, gunakan "saya".',
    'w': '"W" adalah singkatan slang untuk "saya". Dalam bahasa baku/formal, gunakan "saya".',
    'lo': '"Lo" adalah bahasa gaul Jakarta. Dalam bahasa baku/formal, gunakan "Anda" atau "kamu".',
    'lu': '"Lu" adalah bahasa gaul Jakarta. Dalam bahasa baku/formal, gunakan "Anda" atau "kamu".',
    'elo': '"Elo" adalah bahasa gaul Jakarta. Dalam bahasa baku/formal, gunakan "Anda".',
    'elu': '"Elu" adalah bahasa gaul. Dalam bahasa baku/formal, gunakan "Anda".',
    'loe': '"Loe" adalah bahasa gaul. Dalam bahasa baku/formal, gunakan "Anda".',
    'u': '"U" adalah singkatan dari "you". Dalam bahasa Indonesia baku, gunakan "Anda".',
    'ente': '"Ente" adalah bahasa gaul. Dalam bahasa baku/formal, gunakan "Anda".',
    'doi': '"Doi" adalah bahasa gaul untuk "dia". Gunakan "dia" atau "beliau" dalam bahasa formal.',

    // Kata negasi (slang → baku)
    'ga': '"Ga" adalah bahasa gaul. Dalam bahasa baku, gunakan "tidak".',
    'gak': '"Gak" adalah bahasa gaul. Dalam bahasa baku, gunakan "tidak".',
    'gk': '"Gk" adalah singkatan gaul. Dalam bahasa baku, gunakan "tidak".',
    'ngga': '"Ngga" adalah bahasa gaul. Dalam bahasa baku, gunakan "tidak".',
    'nggak': '"Nggak" adalah bahasa gaul. Dalam bahasa baku, gunakan "tidak".',
    'enggak': '"Enggak" adalah bahasa gaul. Dalam bahasa baku, gunakan "tidak".',
    'kagak': '"Kagak" adalah bahasa gaul Betawi. Dalam bahasa baku, gunakan "tidak".',
    'ogah': '"Ogah" adalah bahasa gaul. Dalam bahasa baku, gunakan "tidak mau".',

    // Kata tanya (slang → baku)
    'gimana': '"Gimana" adalah bahasa gaul. Dalam bahasa baku, gunakan "bagaimana".',
    'gmn': '"Gmn" adalah singkatan gaul. Dalam bahasa baku, gunakan "bagaimana".',
    'kenapa': '"Kenapa" sebaiknya diganti dengan "mengapa" dalam bahasa formal.',
    'knp': '"Knp" adalah singkatan gaul. Dalam bahasa baku, gunakan "mengapa".',
    'ngapain': '"Ngapain" adalah bahasa gaul. Dalam bahasa baku, gunakan "sedang apa".',
    'apaan': '"Apaan" adalah bahasa gaul. Dalam bahasa baku, gunakan "apa".',

    // Kata keterangan waktu (slang → baku)
    'udah': '"Udah" adalah bahasa gaul. Dalam bahasa baku, gunakan "sudah".',
    'udh': '"Udh" adalah singkatan gaul. Dalam bahasa baku, gunakan "sudah".',
    'belom': '"Belom" adalah bahasa gaul. Dalam bahasa baku, gunakan "belum".',
    'blom': '"Blom" adalah singkatan gaul. Dalam bahasa baku, gunakan "belum".',
    'ntar': '"Ntar" adalah bahasa gaul. Dalam bahasa baku, gunakan "nanti".',
    'bentar': '"Bentar" adalah bahasa gaul. Dalam bahasa baku, gunakan "sebentar".',
    'skrg': '"Skrg" adalah singkatan gaul. Dalam bahasa baku, gunakan "sekarang".',
    'kemaren': '"Kemaren" adalah bahasa gaul. Dalam bahasa baku, gunakan "kemarin".',
    'dulu': '"Dulu" sebaiknya diganti "dahulu" dalam bahasa formal.',
    'dloe': '"Dloe" adalah ejaan tidak baku. Dalam bahasa baku, gunakan "dahulu".',
    'dlu': '"Dlu" adalah singkatan gaul. Dalam bahasa baku, gunakan "dahulu".',
    'dolo': '"Dolo" adalah bahasa gaul. Dalam bahasa baku, gunakan "dahulu".',
    'duloe': '"Duloe" adalah ejaan lama/tidak baku. Dalam bahasa baku, gunakan "dahulu".',
    'doeloe': '"Doeloe" adalah ejaan lama (ejaan Van Ophuijsen). Dalam bahasa baku modern, gunakan "dahulu".',

    // Kata sifat/keterangan (slang → baku)
    'banget': '"Banget" adalah bahasa gaul. Dalam bahasa baku, gunakan "sangat" atau "sekali".',
    'bgt': '"Bgt" adalah singkatan gaul. Dalam bahasa baku, gunakan "sangat".',
    'bener': '"Bener" adalah bahasa gaul. Dalam bahasa baku, gunakan "benar".',
    'keren': '"Keren" adalah bahasa gaul. Dalam bahasa baku, gunakan "bagus" atau "hebat".',
    'mantap': '"Mantap" adalah bahasa gaul. Dalam bahasa baku, gunakan "bagus".',
    'gokil': '"Gokil" adalah bahasa gaul. Dalam bahasa baku, gunakan "luar biasa".',
    'bosen': '"Bosen" adalah bahasa gaul. Dalam bahasa baku, gunakan "bosan".',
    'capek': '"Capek" adalah bahasa gaul. Dalam bahasa baku, gunakan "lelah".',
    'kesel': '"Kesel" adalah bahasa gaul. Dalam bahasa baku, gunakan "kesal".',
    'males': '"Males" adalah bahasa gaul. Dalam bahasa baku, gunakan "malas".',
    'ribet': '"Ribet" adalah bahasa gaul. Dalam bahasa baku, gunakan "rumit".',
    'lebay': '"Lebay" adalah bahasa gaul. Dalam bahasa baku, gunakan "berlebihan".',

    // Kata kerja (slang → baku)
    'nyari': '"Nyari" adalah bahasa gaul. Dalam bahasa baku, gunakan "mencari".',
    'ngeliat': '"Ngeliat" adalah bahasa gaul. Dalam bahasa baku, gunakan "melihat".',
    'ngomong': '"Ngomong" adalah bahasa gaul. Dalam bahasa baku, gunakan "berbicara".',
    'nanya': '"Nanya" adalah bahasa gaul. Dalam bahasa baku, gunakan "bertanya".',
    'ngasih': '"Ngasih" adalah bahasa gaul. Dalam bahasa baku, gunakan "memberikan".',
    'ngerti': '"Ngerti" adalah bahasa gaul. Dalam bahasa baku, gunakan "mengerti".',
    'mudeng': '"Mudeng" adalah bahasa gaul. Dalam bahasa baku, gunakan "mengerti".',
    'ketemu': '"Ketemu" adalah bahasa gaul. Dalam bahasa baku, gunakan "bertemu".',
    'nongkrong': '"Nongkrong" adalah bahasa gaul. Dalam bahasa baku, gunakan "berkumpul".',
    'santuy': '"Santuy" adalah bahasa gaul. Dalam bahasa baku, gunakan "santai".',

    // Partikel/filler (slang → dihapus)
    'sih': '"Sih" adalah partikel bahasa gaul yang tidak perlu dalam bahasa formal.',
    'dong': '"Dong" adalah partikel bahasa gaul yang tidak perlu dalam bahasa formal.',
    'deh': '"Deh" adalah partikel bahasa gaul yang tidak perlu dalam bahasa formal.',
    'kok': '"Kok" adalah partikel bahasa gaul yang tidak perlu dalam bahasa formal.',
    'kan': '"Kan" adalah partikel bahasa gaul. Gunakan "bukan" atau hapus dalam bahasa formal.',

    // Kata penghubung (slang → baku)
    'aja': '"Aja" adalah bahasa gaul. Dalam bahasa baku, gunakan "saja".',
    'doang': '"Doang" adalah bahasa gaul. Dalam bahasa baku, gunakan "saja".',
    'cuma': '"Cuma" adalah bahasa gaul. Dalam bahasa baku, gunakan "hanya".',
    'cuman': '"Cuman" adalah bahasa gaul. Dalam bahasa baku, gunakan "hanya".',
    'kalo': '"Kalo" adalah bahasa gaul. Dalam bahasa baku, gunakan "kalau" atau "jika".',
    'klo': '"Klo" adalah singkatan gaul. Dalam bahasa baku, gunakan "kalau" atau "jika".',
    'trus': '"Trus" adalah bahasa gaul. Dalam bahasa baku, gunakan "lalu" atau "kemudian".',
    'terus': '"Terus" sebagai penghubung sebaiknya diganti "lalu" atau "kemudian" dalam bahasa formal.',
    'soalnya': '"Soalnya" sebaiknya diganti "karena" dalam bahasa formal.',
    'gegara': '"Gegara" adalah bahasa gaul. Dalam bahasa baku, gunakan "karena".',
    'buat': '"Buat" sebagai preposisi sebaiknya diganti "untuk" dalam bahasa formal.',
    'sama': '"Sama" sebagai preposisi sebaiknya diganti "dengan" dalam bahasa formal.',
    'ama': '"Ama" adalah bahasa gaul. Dalam bahasa baku, gunakan "dengan".',

    // Kata sapaan (slang → baku)
    'makasih': '"Makasih" adalah bahasa gaul. Dalam bahasa baku, gunakan "terima kasih".',
    'makasi': '"Makasi" adalah bahasa gaul. Dalam bahasa baku, gunakan "terima kasih".',
    'thanks': '"Thanks" adalah bahasa Inggris. Dalam bahasa Indonesia baku, gunakan "terima kasih".',
    'thx': '"Thx" adalah singkatan bahasa Inggris. Dalam bahasa Indonesia baku, gunakan "terima kasih".',
    'sori': '"Sori" adalah dari bahasa Inggris "sorry". Dalam bahasa baku, gunakan "maaf".',
    'sorry': '"Sorry" adalah bahasa Inggris. Dalam bahasa Indonesia baku, gunakan "maaf".',
    'maap': '"Maap" adalah ejaan tidak baku. Ejaan yang benar adalah "maaf".',

    // Singkatan umum
    'temen': '"Temen" adalah bahasa gaul. Dalam bahasa baku, gunakan "teman".',
    'cewek': '"Cewek" adalah bahasa gaul. Dalam bahasa baku, gunakan "perempuan" atau "wanita".',
    'cowok': '"Cowok" adalah bahasa gaul. Dalam bahasa baku, gunakan "laki-laki" atau "pria".',
    'bokap': '"Bokap" adalah bahasa gaul. Dalam bahasa baku, gunakan "ayah".',
    'nyokap': '"Nyokap" adalah bahasa gaul. Dalam bahasa baku, gunakan "ibu".',
    'ortu': '"Ortu" adalah singkatan gaul. Dalam bahasa baku, gunakan "orang tua".',
  }

  // Check for specific explanation
  if (explanations[original]) {
    return explanations[original]
  }

  // Generate dynamic explanation based on correction type
  if (corrected === '') {
    return `"${original}" adalah kata tidak baku yang sebaiknya dihapus dalam bahasa formal.`
  }

  // Check if it looks like slang
  const slangPatterns = ['gue', 'gw', 'lu', 'lo', 'ga', 'gak', 'ngga', 'aja', 'doang', 'banget']
  if (slangPatterns.some(p => original.toLowerCase().includes(p))) {
    return `"${original}" adalah bahasa gaul. Dalam bahasa baku/formal menurut KBBI, gunakan "${corrected}".`
  }

  return `"${original}" bukan kata baku. Menurut KBBI, kata yang benar adalah "${corrected}".`
}

// Get error type
function getErrorType(original: string, corrected: string): Correction['type'] {
  const lowerOriginal = original.toLowerCase()

  // Kata ganti orang slang
  const pronounSlang = ['gue', 'gw', 'gwa', 'gua', 'gwe', 'ogut', 'ane', 'aye', 'w', 'lo', 'lu', 'elo', 'elu', 'loe', 'u', 'ente', 'doi', 'dy']
  if (pronounSlang.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Kata negasi slang
  const negationSlang = ['ga', 'gak', 'gk', 'g', 'ngga', 'nggak', 'enggak', 'engga', 'kagak', 'kaga', 'ogah']
  if (negationSlang.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Kata tanya slang
  const questionSlang = ['gimana', 'gmn', 'gmna', 'kenapa', 'knp', 'knpa', 'napa', 'ngapain', 'apaan', 'apasih']
  if (questionSlang.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Kata keterangan slang
  const adverbSlang = ['udah', 'udh', 'uda', 'dah', 'belom', 'blom', 'ntar', 'bentar', 'skrg', 'banget', 'bgt', 'bener']
  if (adverbSlang.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Partikel/filler words
  const fillerWords = ['sih', 'dong', 'deh', 'nih', 'tuh', 'loh', 'lho', 'kan', 'kok', 'yah', 'woy', 'woi', 'eh']
  if (fillerWords.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Kata kerja slang
  const verbSlang = ['nyari', 'nyoba', 'ngeliat', 'ngomong', 'nanya', 'ngasih', 'ngerti', 'mudeng', 'ketemu', 'nongkrong', 'santuy', 'cabut']
  if (verbSlang.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Kata penghubung slang
  const conjunctionSlang = ['aja', 'doang', 'doank', 'cuma', 'cuman', 'kalo', 'klo', 'trus', 'terus', 'soalnya', 'gegara', 'ama', 'sama', 'buat']
  if (conjunctionSlang.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Kata sapaan slang
  const greetingSlang = ['makasih', 'makasi', 'makacih', 'thanks', 'thx', 'sori', 'sorry', 'maap', 'hai', 'hay', 'hi', 'bye']
  if (greetingSlang.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Singkatan chat/SMS
  const abbreviations = ['utk', 'yg', 'dgn', 'dlm', 'dpt', 'tdk', 'blm', 'sdh', 'krn', 'spy', 'shg', 'tsb', 'dll', 'dsb', 'dst', 'dr', 'kpd', 'pd', 'tgl', 'bln', 'thn', 'jd', 'bs', 'lg', 'org', 'tmn', 'rmh', 'kntr', 'sklh']
  if (abbreviations.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Kata slang umum lainnya
  const otherSlang = ['temen', 'cewek', 'cowok', 'bokap', 'nyokap', 'ortu', 'emak', 'babe', 'keren', 'mantap', 'gokil', 'bosen', 'capek', 'kesel', 'males', 'ribet', 'lebay', 'alay']
  if (otherSlang.includes(lowerOriginal)) {
    return 'word_choice'
  }

  // Jika koreksi adalah string kosong (kata dihapus), itu word_choice
  if (corrected === '') {
    return 'word_choice'
  }

  return 'spelling'
}

// Deduplicate corrections
function deduplicateCorrections(corrections: Correction[]): Correction[] {
  const seen = new Set<string>()
  return corrections.filter((c) => {
    const key = `${c.original.toLowerCase()}-${c.corrected.toLowerCase()}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

// Generate suggestions based on corrections
function generateSuggestions(corrections: Correction[]): string[] {
  const suggestions: string[] = []
  const types = new Set(corrections.map((c) => c.type))

  if (types.has('spelling')) {
    suggestions.push('Perhatikan ejaan kata-kata baku dalam Bahasa Indonesia.')
  }
  if (types.has('grammar')) {
    suggestions.push('Pastikan kalimat dimulai dengan huruf kapital.')
  }
  if (types.has('punctuation')) {
    suggestions.push('Gunakan tanda baca yang tepat di akhir kalimat.')
  }
  if (types.has('word_choice')) {
    suggestions.push('Hindari penggunaan bahasa gaul/singkatan dalam tulisan formal.')
  }
  if (types.has('typo')) {
    suggestions.push('Periksa kembali pengetikan Anda untuk menghindari typo.')
  }
  if (types.has('structure')) {
    suggestions.push('Perhatikan struktur kalimat dan penggunaan spasi.')
  }

  // Add general tips
  if (suggestions.length === 0) {
    suggestions.push('Tulisan Anda sudah baik! Terus berlatih.')
  }

  return suggestions.slice(0, 4)
}
