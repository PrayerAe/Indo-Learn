import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PenLine,
  Sparkles,
  Copy,
  Check,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  BookOpen,
  Wifi,
  WifiOff,
  Cloud,
  HardDrive,
} from 'lucide-react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Badge } from '@/components/ui'
import { cn } from '@/lib/utils'
import { correctSentence, correctWithHybrid, checkOnlineStatus, type Correction } from '@/lib/correction'

interface CorrectionResultState {
  originalText: string
  correctedText: string
  corrections: Correction[]
  overallScore: number
  usedAPI?: boolean
}

const typeLabels: Record<Correction['type'], { label: string; color: string }> = {
  grammar: { label: 'Tata Bahasa', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' },
  spelling: { label: 'Ejaan', color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' },
  punctuation: { label: 'Tanda Baca', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' },
  word_choice: { label: 'Pilihan Kata', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' },
  structure: { label: 'Struktur', color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
  typo: { label: 'Typo', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300' },
}

export function SentenceCorrection() {
  const [inputText, setInputText] = useState('')
  const [result, setResult] = useState<CorrectionResultState | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [checkingConnection, setCheckingConnection] = useState(true)

  // Check online status on mount and when connection changes
  useEffect(() => {
    const checkConnection = async () => {
      setCheckingConnection(true)
      const online = await checkOnlineStatus()
      setIsOnline(online)
      setCheckingConnection(false)
    }

    checkConnection()

    // Listen for online/offline events
    const handleOnline = () => checkConnection()
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Check connection periodically
    const interval = setInterval(checkConnection, 30000)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      clearInterval(interval)
    }
  }, [])

  const handleCorrect = async () => {
    if (!inputText.trim()) return

    setIsLoading(true)
    try {
      if (isOnline) {
        // Use hybrid approach (API + rule-based)
        const hybridResult = await correctWithHybrid(inputText)

        // Calculate score
        let errorPenalty = 0
        for (const c of hybridResult.corrections) {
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

        setResult({
          originalText: inputText,
          correctedText: hybridResult.correctedText,
          corrections: hybridResult.corrections,
          overallScore,
          usedAPI: hybridResult.usedAPI,
        })
      } else {
        // Use rule-based only
        const ruleResult = correctSentence(inputText)
        setResult({
          ...ruleResult,
          usedAPI: false,
        })
      }
    } catch (error) {
      console.error('Error correcting sentence:', error)
      // Fallback to rule-based
      const ruleResult = correctSentence(inputText)
      setResult({
        ...ruleResult,
        usedAPI: false,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = async () => {
    if (result?.correctedText) {
      await navigator.clipboard.writeText(result.correctedText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleReset = () => {
    setInputText('')
    setResult(null)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const exampleSentences = [
    'saya pergi ke pasar kemarin',
    'Dia tinggal diatas gunung yang tinggi',
    'Tolong berikan nasehat untuk merubah sistim ini',
    'Saya membeli obat di apotik praktek dokter',
    'aktifitas kreatifitas anak sangat bagus',
    'gue mau pergi kesana sama temen',
    'dimana kamu beli buku itu kemarin',
  ]

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <PenLine className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold">Koreksi Kalimat</h1>
          <p className="mt-2 text-muted-foreground">
            Perbaiki tata bahasa, ejaan, dan struktur kalimat Bahasa Indonesia Anda
          </p>

          {/* Connection Status */}
          <div className="mt-4 flex justify-center">
            {checkingConnection ? (
              <Badge variant="outline" className="gap-2">
                <RefreshCw className="h-3 w-3 animate-spin" />
                Memeriksa koneksi...
              </Badge>
            ) : isOnline ? (
              <Badge variant="outline" className="gap-2 border-green-300 bg-green-50 text-green-700 dark:border-green-700 dark:bg-green-950 dark:text-green-300">
                <Wifi className="h-3 w-3" />
                Online - Koreksi AI Aktif
              </Badge>
            ) : (
              <Badge variant="outline" className="gap-2 border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-700 dark:bg-orange-950 dark:text-orange-300">
                <WifiOff className="h-3 w-3" />
                Offline - Mode Dasar
              </Badge>
            )}
          </div>
        </motion.div>

        {/* Offline Warning */}
        {!isOnline && !checkingConnection && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Card className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
              <CardContent className="flex items-start gap-3 p-4">
                <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="font-medium text-orange-800 dark:text-orange-200">
                    Koneksi Internet Tidak Tersedia
                  </p>
                  <p className="mt-1 text-sm text-orange-700 dark:text-orange-300">
                    Fitur koreksi AI memerlukan koneksi internet (data seluler atau WiFi).
                    Saat ini menggunakan mode koreksi dasar dengan kemampuan terbatas.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Masukkan Kalimat
                  </CardTitle>
                  <CardDescription>
                    Tulis atau tempel kalimat Bahasa Indonesia yang ingin dikoreksi
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Contoh: saya pergi ke pasar kemarin..."
                    className="min-h-[150px] w-full resize-none rounded-lg border bg-background p-4 text-base focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {inputText.length} karakter
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={handleReset}
                        disabled={!inputText && !result}
                      >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Reset
                      </Button>
                      <Button
                        onClick={handleCorrect}
                        disabled={!inputText.trim() || isLoading}
                      >
                        {isLoading ? (
                          <>
                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                            Menganalisis...
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Koreksi
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Result Section */}
            <AnimatePresence mode="wait">
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                          Hasil Koreksi
                        </CardTitle>
                        <div className="flex items-center gap-4">
                          {/* API/Offline indicator */}
                          <Badge variant="outline" className={cn(
                            'gap-1.5',
                            result.usedAPI
                              ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-700 dark:bg-blue-950 dark:text-blue-300'
                              : 'border-gray-300 bg-gray-50 text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300'
                          )}>
                            {result.usedAPI ? (
                              <>
                                <Cloud className="h-3 w-3" />
                                AI
                              </>
                            ) : (
                              <>
                                <HardDrive className="h-3 w-3" />
                                Lokal
                              </>
                            )}
                          </Badge>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Skor:</span>
                            <span className={cn('text-2xl font-bold', getScoreColor(result.overallScore))}>
                              {result.overallScore}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Corrected Text */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Kalimat yang Dikoreksi:</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleCopy}
                            className="h-8"
                          >
                            {copied ? (
                              <>
                                <Check className="mr-1 h-4 w-4 text-green-600" />
                                Tersalin
                              </>
                            ) : (
                              <>
                                <Copy className="mr-1 h-4 w-4" />
                                Salin
                              </>
                            )}
                          </Button>
                        </div>
                        <div className="rounded-lg bg-green-50 p-4 text-green-900 dark:bg-green-950 dark:text-green-100">
                          {result.correctedText}
                        </div>
                      </div>

                      {/* Comparison */}
                      {result.corrections.length > 0 && (
                        <div className="space-y-2">
                          <span className="text-sm font-medium">Perbandingan:</span>
                          <div className="grid gap-2 sm:grid-cols-2">
                            <div className="rounded-lg bg-red-50 p-3 dark:bg-red-950">
                              <span className="text-xs font-medium text-red-600 dark:text-red-400">Sebelum</span>
                              <p className="mt-1 text-sm text-red-900 line-through dark:text-red-100">
                                {result.originalText}
                              </p>
                            </div>
                            <div className="rounded-lg bg-green-50 p-3 dark:bg-green-950">
                              <span className="text-xs font-medium text-green-600 dark:text-green-400">Sesudah</span>
                              <p className="mt-1 text-sm text-green-900 dark:text-green-100">
                                {result.correctedText}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Corrections List */}
                      {result.corrections.length > 0 && (
                        <div className="space-y-3">
                          <span className="text-sm font-medium">
                            Detail Koreksi ({result.corrections.length}):
                          </span>
                          <div className="space-y-2">
                            {result.corrections.map((correction, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-3 rounded-lg border p-3"
                              >
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                                <div className="flex-1 space-y-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-sm font-medium text-red-600 line-through dark:text-red-400">
                                      {correction.original}
                                    </span>
                                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm font-medium text-green-600 dark:text-green-400">
                                      {correction.corrected}
                                    </span>
                                    <Badge className={cn('text-xs', typeLabels[correction.type].color)}>
                                      {typeLabels[correction.type].label}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground">
                                    {correction.explanation}
                                  </p>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* No corrections needed */}
                      {result.corrections.length === 0 && (
                        <div className="flex items-center gap-3 rounded-lg bg-green-50 p-4 dark:bg-green-950">
                          <CheckCircle2 className="h-6 w-6 text-green-600" />
                          <div>
                            <p className="font-medium text-green-900 dark:text-green-100">Sempurna!</p>
                            <p className="text-sm text-green-700 dark:text-green-300">
                              Kalimat Anda sudah benar dan tidak perlu koreksi.
                            </p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Example Sentences */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    Contoh Kalimat
                  </CardTitle>
                  <CardDescription>
                    Klik untuk mencoba
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {exampleSentences.map((sentence, index) => (
                    <button
                      key={index}
                      onClick={() => setInputText(sentence)}
                      className="w-full rounded-lg border p-3 text-left text-sm transition-colors hover:bg-muted"
                    >
                      "{sentence}"
                    </button>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Tips Menulis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      Gunakan huruf kapital di awal kalimat
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      "Di" sebagai preposisi ditulis terpisah (di atas, di bawah)
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      "Di" sebagai awalan ditulis serangkai (dibaca, ditulis)
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      Akhiri kalimat dengan tanda baca (. ! ?)
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Connection Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    {isOnline ? <Wifi className="h-4 w-4 text-green-600" /> : <WifiOff className="h-4 w-4 text-orange-600" />}
                    Mode Koreksi
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {isOnline ? (
                    <div className="space-y-2">
                      <p className="flex items-center gap-2">
                        <Cloud className="h-4 w-4 text-blue-500" />
                        <span><strong>AI Mode:</strong> Koreksi cerdas dengan LanguageTool API</span>
                      </p>
                      <p className="text-xs">
                        Menggunakan kecerdasan buatan untuk analisis konteks dan grammar yang lebih akurat.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="flex items-center gap-2">
                        <HardDrive className="h-4 w-4 text-gray-500" />
                        <span><strong>Mode Lokal:</strong> Koreksi berbasis aturan</span>
                      </p>
                      <p className="text-xs">
                        Menggunakan database kata baku offline. Koneksi internet diperlukan untuk koreksi yang lebih akurat.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Stats */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Statistik</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">
                          {result.corrections.length}
                        </p>
                        <p className="text-xs text-muted-foreground">Kesalahan</p>
                      </div>
                      <div className="text-center">
                        <p className={cn('text-2xl font-bold', getScoreColor(result.overallScore))}>
                          {result.overallScore}%
                        </p>
                        <p className="text-xs text-muted-foreground">Skor</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
