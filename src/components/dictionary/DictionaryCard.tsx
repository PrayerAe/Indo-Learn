import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Volume2,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  MessageSquare,
  Briefcase,
  Hash,
} from 'lucide-react'
import { Card, CardContent, Badge } from '@/components/ui'
import { cn } from '@/lib/utils'
import type { DictionaryEntry } from '@/data/dictionary'

interface DictionaryCardProps {
  entry: DictionaryEntry
  isExpanded?: boolean
  onToggle?: () => void
}

const categoryLabels: Record<string, string> = {
  kata_dasar: 'Kata Dasar',
  kata_serapan: 'Kata Serapan',
  kata_majemuk: 'Kata Majemuk',
  idiom: 'Idiom',
  slang: 'Slang',
}

const categoryColors: Record<string, string> = {
  kata_dasar: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  kata_serapan: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  kata_majemuk: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  idiom: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
  slang: 'bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300',
}

const partOfSpeechLabels: Record<string, string> = {
  nomina: 'kata benda',
  verba: 'kata kerja',
  adjektiva: 'kata sifat',
  adverbia: 'kata keterangan',
  preposisi: 'kata depan',
  konjungsi: 'kata hubung',
  pronomina: 'kata ganti',
  interjeksi: 'kata seru',
}

export function DictionaryCard({ entry, isExpanded = false, onToggle }: DictionaryCardProps) {
  const [localExpanded, setLocalExpanded] = useState(isExpanded)
  const expanded = onToggle ? isExpanded : localExpanded

  const handleToggle = () => {
    if (onToggle) {
      onToggle()
    } else {
      setLocalExpanded(!localExpanded)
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

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-0">
        {/* Header - Always visible */}
        <button
          onClick={handleToggle}
          className="w-full p-4 text-left hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              {/* Word and pronunciation */}
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl font-bold text-primary">{entry.word}</h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    speakWord(entry.word)
                  }}
                  className="p-1 rounded-full hover:bg-primary/10 transition-colors"
                  title="Dengarkan pengucapan"
                >
                  <Volume2 className="h-4 w-4 text-primary" />
                </button>
                {entry.pronunciation && (
                  <span className="text-sm text-muted-foreground">
                    /{entry.pronunciation}/
                  </span>
                )}
              </div>

              {/* Non-standard forms warning */}
              {entry.nonStandard && entry.nonStandard.length > 0 && (
                <div className="flex items-center gap-1.5 mt-1 text-sm">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  <span className="text-amber-600 dark:text-amber-400">
                    Bukan: {entry.nonStandard.join(', ')}
                  </span>
                </div>
              )}

              {/* Definition preview */}
              <p className={cn(
                "mt-2 text-muted-foreground",
                !expanded && "line-clamp-1"
              )}>
                {entry.definition}
              </p>

              {/* Badges */}
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge className={categoryColors[entry.category]}>
                  {categoryLabels[entry.category]}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {partOfSpeechLabels[entry.partOfSpeech]}
                </Badge>
              </div>
            </div>

            {/* Expand icon */}
            <div className="shrink-0 mt-1">
              {expanded ? (
                <ChevronUp className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              )}
            </div>
          </div>
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 space-y-4 border-t">
                {/* Examples - Formal vs Informal */}
                <div className="pt-4 grid gap-3 sm:grid-cols-2">
                  {/* Formal example */}
                  <div className="rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Briefcase className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm font-medium text-green-700 dark:text-green-300">
                        Formal
                      </span>
                    </div>
                    <p className="text-sm text-green-800 dark:text-green-200">
                      "{entry.examples.formal}"
                    </p>
                  </div>

                  {/* Informal example */}
                  <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                        Santai
                      </span>
                    </div>
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      "{entry.examples.informal}"
                    </p>
                  </div>
                </div>

                {/* Etymology */}
                {entry.etymology && (
                  <div className="flex items-start gap-2">
                    <BookOpen className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <span className="text-sm font-medium">Asal kata: </span>
                      <span className="text-sm text-muted-foreground">{entry.etymology}</span>
                    </div>
                  </div>
                )}

                {/* Synonyms and Antonyms */}
                {(entry.synonyms || entry.antonyms) && (
                  <div className="flex flex-wrap gap-4">
                    {entry.synonyms && entry.synonyms.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Sinonim:</span>
                        <div className="flex flex-wrap gap-1">
                          {entry.synonyms.map((syn, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {syn}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {entry.antonyms && entry.antonyms.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Antonim:</span>
                        <div className="flex flex-wrap gap-1">
                          {entry.antonyms.map((ant, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {ant}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Related words */}
                {entry.relatedWords && entry.relatedWords.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-muted-foreground">Kata terkait:</span>
                    <div className="flex flex-wrap gap-1">
                      {entry.relatedWords.map((word, i) => (
                        <span key={i} className="text-sm text-primary">
                          {word}{i < entry.relatedWords!.length - 1 && ', '}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notes */}
                {entry.notes && (
                  <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                      <p className="text-sm text-amber-800 dark:text-amber-200">
                        {entry.notes}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}

// Compact version for inline display
export function DictionaryBadge({ entry, onClick }: { entry: DictionaryEntry; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-sm",
        "bg-primary/10 text-primary hover:bg-primary/20 transition-colors",
        "border border-primary/20"
      )}
    >
      <Hash className="h-3 w-3" />
      {entry.word}
      {entry.nonStandard && (
        <AlertTriangle className="h-3 w-3 text-amber-500" />
      )}
    </button>
  )
}
