import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Layout } from '@/components/layout'
import { Landing, Login, Register, Dashboard } from '@/pages'
import { SentenceCorrection } from '@/pages/tools/SentenceCorrection'
import { Courses, CourseDetail } from '@/pages/courses'
import { Learn } from '@/pages/learn'
import { Practice } from '@/pages/practice'
import { Leaderboard } from '@/pages/leaderboard'
import { Profile } from '@/pages/profile'
import { Chat } from '@/pages/chat'
import { Dictionary } from '@/pages/dictionary/Dictionary'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />

            {/* Courses */}
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />

            {/* Learning */}
            <Route path="/learn/:lessonId" element={<Learn />} />
            <Route path="/practice" element={<Practice />} />

            {/* Social */}
            <Route path="/leaderboard" element={<Leaderboard />} />

            {/* Tools */}
            <Route path="/tools/sentence-correction" element={<SentenceCorrection />} />
            <Route path="/dictionary" element={<Dictionary />} />
            <Route path="/chat" element={<Chat />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="mt-4 text-xl">Halaman tidak ditemukan</p>
      <a href="/" className="mt-4 text-primary hover:underline">
        Kembali ke beranda
      </a>
    </div>
  )
}

export default App
