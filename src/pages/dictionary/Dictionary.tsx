import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  BookOpen,
  Filter,
  AlertTriangle,
  Shuffle,
  X,
} from 'lucide-react'
import { Button, Card, CardContent, Input, Badge } from '@/components/ui'
import { DictionaryCard } from '@/components/dictionary'
import {
  dictionaryData,
  searchDictionary,
  getEntriesWithNonStandard,
  getRandomEntries,
  type DictionaryEntry,
} from '@/data/dictionary'
import { cn } from '@/lib/utils'

type CategoryFilter = DictionaryEntry['category'] | 'all' | 'salah_kaprah'

const categoryOptions: { value: CategoryFilter; label: string; icon?: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'salah_kaprah', label: 'Sering Salah', icon: '⚠️' },
  { value: 'kata_dasar', label: 'Kata Dasar' },
  { value: 'kata_serapan', label: 'Kata Serapan' },
  { value: 'kata_majemuk', label: 'Kata Majemuk' },
  { value: 'idiom', label: 'Idiom' },
  { value: 'slang', label: 'Slang Modern' },
]

export function Dictionary() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [showRandom, setShowRandom] = useState(false)
  const [randomEntries, setRandomEntries] = useState<DictionaryEntry[]>([])

  // Filter entries based on search and category
  const filteredEntries = useMemo(() => {
    let entries: DictionaryEntry[]

    if (showRandom && randomEntries.length > 0) {
      entries = randomEntries
    } else if (searchQuery.trim()) {
      entries = searchDictionary(searchQuery)
    } else if (selectedCategory === 'salah_kaprah') {
      entries = getEntriesWithNonStandard()
    } else if (selectedCategory === 'all') {
      entries = dictionaryData
    } else {
      entries = dictionaryData.filter(e => e.category === selectedCategory)
    }

    // Sort alphabetically
    return entries.sort((a, b) => a.word.localeCompare(b.word, 'id'))
  }, [searchQuery, selectedCategory, showRandom, randomEntries])

  const handleRandomize = () => {
    const random = getRandomEntries(5)
    setRandomEntries(random)
    setShowRandom(true)
    setSearchQuery('')
    setSelectedCategory('all')
  }

  const clearRandom = () => {
    setShowRandom(false)
    setRandomEntries([])
  }

  const handleToggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  const handleCategoryChange = (category: CategoryFilter) => {
    setSelectedCategory(category)
    setShowRandom(false)
    setExpandedId(null)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setShowRandom(false)
    if (!value.trim()) {
      setExpandedId(null)
    }
  }

  // Stats
  const totalWords = dictionaryData.length
  const commonMistakes = getEntriesWithNonStandard().length

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Kamus & Referensi Cepat</h1>
          </div>
          <p className="text-muted-foreground">
            Cari kata baku, pelajari penggunaan formal dan santai, serta hindari kesalahan umum.
          </p>

          {/* Stats */}
          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-2 text-sm">
              <Badge variant="secondary">{totalWords} kata</Badge>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Badge variant="outline" className="text-amber-600 border-amber-300">
                <AlertTriangle className="h-3 w-3 mr-1" />
                {commonMistakes} kata sering salah
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Card>
            <CardContent className="p-4 space-y-4">
              {/* Search Bar */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Cari kata (baku atau tidak baku)..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => handleSearchChange('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <Button
                  variant="outline"
                  onClick={handleRandomize}
                  title="Tampilkan kata acak"
                >
                  <Shuffle className="h-4 w-4" />
                </Button>
              </div>

              {/* Category Filters */}
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="h-4 w-4 text-muted-foreground" />
                {categoryOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleCategoryChange(option.value)}
                    className={cn(
                      'rounded-full px-3 py-1 text-sm font-medium transition-colors',
                      'flex items-center gap-1',
                      selectedCategory === option.value && !showRandom
                        ? option.value === 'salah_kaprah'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300'
                          : 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    )}
                  >
                    {option.icon && <span>{option.icon}</span>}
                    {option.label}
                  </button>
                ))}
              </div>

              {/* Random mode indicator */}
              {showRandom && (
                <div className="flex items-center justify-between bg-primary/5 rounded-lg px-3 py-2">
                  <span className="text-sm text-primary">
                    Menampilkan 5 kata acak
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearRandom}
                    className="text-primary"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Tutup
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Results */}
        <div className="space-y-4">
          {/* Results count */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredEntries.length} kata ditemukan
            </p>
            {searchQuery && filteredEntries.length === 0 && (
              <Button
                variant="link"
                size="sm"
                onClick={() => handleSearchChange('')}
              >
                Hapus pencarian
              </Button>
            )}
          </div>

          {/* Entry cards */}
          {filteredEntries.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              {filteredEntries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <DictionaryCard
                    entry={entry}
                    isExpanded={expandedId === entry.id}
                    onToggle={() => handleToggleExpand(entry.id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 text-center"
            >
              <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">Kata tidak ditemukan</h3>
              <p className="mt-2 text-muted-foreground">
                {searchQuery
                  ? `Tidak ada hasil untuk "${searchQuery}"`
                  : 'Coba cari kata lain atau ubah filter'}
              </p>
              {searchQuery && (
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Tips: Coba cari dengan kata tidak baku untuk menemukan bentuk bakunya
                  </p>
                  <Button variant="outline" onClick={handleRandomize}>
                    <Shuffle className="h-4 w-4 mr-2" />
                    Lihat Kata Acak
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Kata yang Sering Salah
              </h3>
              <div className="flex flex-wrap gap-2">
                {getEntriesWithNonStandard().slice(0, 8).map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => {
                      setSearchQuery(entry.word)
                      setExpandedId(entry.id)
                    }}
                    className="text-sm bg-background rounded-lg px-3 py-1.5 hover:bg-muted transition-colors border"
                  >
                    <span className="text-red-500 line-through mr-1">
                      {entry.nonStandard?.[0]}
                    </span>
                    <span className="text-green-600 font-medium">
                      → {entry.word}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
