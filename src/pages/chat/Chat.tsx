import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bot,
  Send,
  User,
  Lightbulb,
  RefreshCw,
  Volume2,
  Copy,
  Check,
} from 'lucide-react'
import { Button, Card, CardContent, Input } from '@/components/ui'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const suggestedPrompts = [
  'Bagaimana cara memperkenalkan diri dalam Bahasa Indonesia?',
  'Apa perbedaan "di mana" dan "dimana"?',
  'Jelaskan penggunaan kata "nya" dalam kalimat',
  'Berikan contoh percakapan di restoran',
  'Bagaimana cara menghitung angka 1-20?',
]

// Mock AI response - replace with actual API call
const getMockAIResponse = async (message: string): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000))

  const responses: Record<string, string> = {
    'perkenalan': `Untuk memperkenalkan diri dalam Bahasa Indonesia, Anda bisa menggunakan pola berikut:

**Formal:**
- "Perkenalkan, nama saya [nama]."
- "Saya berasal dari [kota/negara]."
- "Senang berkenalan dengan Anda."

**Informal:**
- "Halo, nama aku [nama]."
- "Aku dari [kota/negara]."
- "Salam kenal ya!"

**Contoh lengkap:**
"Selamat pagi, perkenalkan nama saya Budi. Saya berasal dari Jakarta. Saya bekerja sebagai guru. Senang berkenalan dengan Anda."`,

    'di mana': `**Perbedaan "di mana" dan "dimana":**

✅ **"Di mana" (terpisah)** - BENAR
Digunakan sebagai kata tanya untuk menanyakan tempat.
- "Di mana rumahmu?" ✓
- "Di mana kamu bekerja?" ✓

❌ **"Dimana" (serangkai)** - SALAH
Penulisan ini tidak baku dan sebaiknya dihindari.

**Tips:**
"Di" sebagai kata depan (preposisi) selalu ditulis terpisah dari kata yang mengikutinya jika menunjukkan tempat:
- di atas
- di bawah
- di dalam
- di luar
- di mana`,

    'nya': `**Penggunaan "-nya" dalam Bahasa Indonesia:**

1. **Sebagai kata ganti kepunyaan (possessive)**
   - "Bukunya bagus" = Buku dia bagus
   - "Rumahnya besar" = Rumah dia besar

2. **Sebagai penegas/penunjuk**
   - "Orangnya sudah datang" = Orang yang dimaksud sudah datang
   - "Masalahnya adalah..." = Masalah yang dimaksud adalah...

3. **Dalam kalimat pasif**
   - "Pintu dibukanya" = Pintu dibuka olehnya

**Contoh dalam kalimat:**
- "Mobilnya berwarna merah." (kepunyaan)
- "Hebatnya, dia bisa berbicara 5 bahasa." (penegas)
- "Soalnya, saya tidak punya uang." (penunjuk)`,

    'restoran': `**Contoh Percakapan di Restoran:**

**Pelayan:** Selamat siang, selamat datang. Mau pesan apa?

**Tamu:** Siang. Boleh lihat menunya?

**Pelayan:** Silakan, ini menunya.

**Tamu:** Saya pesan nasi goreng satu dan es teh manis.

**Pelayan:** Baik, nasi goreng satu dan es teh manis. Ada yang lain?

**Tamu:** Itu saja, terima kasih.

**Pelayan:** Mohon tunggu sebentar ya.

---

**Kosakata penting:**
- Pesan = Order
- Menu = Menu
- Minta = Request
- Tambah = Add more
- Bayar/Minta bon = Pay/Get the bill`,

    'angka': `**Angka 1-20 dalam Bahasa Indonesia:**

| Angka | Indonesia |
|-------|-----------|
| 1 | Satu |
| 2 | Dua |
| 3 | Tiga |
| 4 | Empat |
| 5 | Lima |
| 6 | Enam |
| 7 | Tujuh |
| 8 | Delapan |
| 9 | Sembilan |
| 10 | Sepuluh |
| 11 | Sebelas |
| 12 | Dua belas |
| 13 | Tiga belas |
| 14 | Empat belas |
| 15 | Lima belas |
| 16 | Enam belas |
| 17 | Tujuh belas |
| 18 | Delapan belas |
| 19 | Sembilan belas |
| 20 | Dua puluh |

**Pola:**
- 11-19: [angka] + belas
- 20, 30, 40...: [angka] + puluh`,
  }

  // Find matching response
  const lowerMessage = message.toLowerCase()
  for (const [key, response] of Object.entries(responses)) {
    if (lowerMessage.includes(key)) {
      return response
    }
  }

  // Default response
  return `Terima kasih atas pertanyaannya!

Saya adalah AI tutor yang membantu Anda belajar Bahasa Indonesia. Saya bisa membantu dengan:

1. **Tata bahasa** - Aturan dan struktur kalimat
2. **Kosakata** - Kata-kata baru dan artinya
3. **Percakapan** - Contoh dialog sehari-hari
4. **Ejaan** - Penulisan yang benar
5. **Budaya** - Konteks budaya Indonesia

Silakan tanyakan hal spesifik yang ingin Anda pelajari, misalnya:
- "Bagaimana cara menyapa dalam Bahasa Indonesia?"
- "Apa arti kata 'selamat'?"
- "Berikan contoh kalimat dengan kata 'sudah'"

Saya siap membantu! 🇮🇩`
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Halo! Saya adalah AI tutor Bahasa Indonesia. Saya siap membantu Anda belajar bahasa, menjawab pertanyaan tentang tata bahasa, kosakata, atau budaya Indonesia. Apa yang ingin Anda pelajari hari ini? 🇮🇩',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await getMockAIResponse(userMessage.content)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error getting AI response:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSuggestedPrompt = (prompt: string) => {
    setInput(prompt)
  }

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      // Remove markdown formatting for speech
      const cleanText = text.replace(/[*_#|`\[\]]/g, '').replace(/\n+/g, '. ')
      const utterance = new SpeechSynthesisUtterance(cleanText)
      utterance.lang = 'id-ID'
      utterance.rate = 0.9
      speechSynthesis.speak(utterance)
    }
  }

  const copyText = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: 'Halo! Saya adalah AI tutor Bahasa Indonesia. Saya siap membantu Anda belajar bahasa, menjawab pertanyaan tentang tata bahasa, kosakata, atau budaya Indonesia. Apa yang ingin Anda pelajari hari ini? 🇮🇩',
        timestamp: new Date(),
      },
    ])
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-muted/30">
      <div className="mx-auto w-full max-w-4xl flex-1 flex flex-col px-4 py-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-semibold">AI Tutor</h1>
              <p className="text-xs text-muted-foreground">Siap membantu belajar</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={clearChat}>
            <RefreshCw className="mr-1 h-4 w-4" />
            Reset
          </Button>
        </motion.div>

        {/* Messages */}
        <Card className="flex-1 overflow-hidden">
          <CardContent className="flex h-full flex-col p-0">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'flex gap-3',
                      message.role === 'user' && 'flex-row-reverse'
                    )}
                  >
                    <div className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                      message.role === 'assistant' && 'bg-primary text-primary-foreground',
                      message.role === 'user' && 'bg-muted'
                    )}>
                      {message.role === 'assistant' ? (
                        <Bot className="h-4 w-4" />
                      ) : (
                        <User className="h-4 w-4" />
                      )}
                    </div>
                    <div className={cn(
                      'group relative max-w-[80%] rounded-2xl px-4 py-3',
                      message.role === 'assistant' && 'bg-muted',
                      message.role === 'user' && 'bg-primary text-primary-foreground'
                    )}>
                      <div className={cn(
                        'prose prose-sm max-w-none',
                        message.role === 'user' && 'prose-invert'
                      )}>
                        <div className="whitespace-pre-wrap text-sm">
                          {message.content}
                        </div>
                      </div>

                      {/* Message Actions */}
                      {message.role === 'assistant' && (
                        <div className="mt-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => speakText(message.content)}
                            className="text-muted-foreground hover:text-foreground"
                            title="Dengarkan"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => copyText(message.id, message.content)}
                            className="text-muted-foreground hover:text-foreground"
                            title="Salin"
                          >
                            {copiedId === message.id ? (
                              <Check className="h-4 w-4 text-green-600" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Loading indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl bg-muted px-4 py-3">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]"></span>
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]"></span>
                      <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground"></span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Prompts */}
            {messages.length <= 2 && (
              <div className="border-t p-4">
                <p className="mb-2 flex items-center gap-1 text-sm text-muted-foreground">
                  <Lightbulb className="h-4 w-4" />
                  Coba tanyakan:
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestedPrompt(prompt)}
                      className="rounded-full border px-3 py-1 text-sm hover:bg-muted transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ketik pertanyaan Anda..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSend()
                    }
                  }}
                  disabled={isLoading}
                />
                <Button onClick={handleSend} disabled={!input.trim() || isLoading}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                AI dapat membuat kesalahan. Verifikasi informasi penting.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
