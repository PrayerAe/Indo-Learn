import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Mail,
  Calendar,
  Flame,
  Zap,
  Trophy,
  BookOpen,
  LogOut,
  Edit2,
  Save,
  X,
  Award,
  Target,
  Star,
} from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Badge, Progress } from '@/components/ui'
import { useAuthStore, useProgressStore } from '@/stores'
import { cn } from '@/lib/utils'

const achievements = [
  { id: 'a1', name: 'Pemula', description: 'Selesaikan pelajaran pertama', icon: Star, unlocked: true, date: '2024-01-15' },
  { id: 'a2', name: 'Streak 7 Hari', description: 'Belajar 7 hari berturut-turut', icon: Flame, unlocked: true, date: '2024-01-22' },
  { id: 'a3', name: 'Quiz Master', description: 'Dapat 100% di 5 quiz', icon: Trophy, unlocked: false },
  { id: 'a4', name: 'Polyglot', description: 'Selesaikan 10 pelajaran', icon: BookOpen, unlocked: false },
  { id: 'a5', name: 'Konsisten', description: 'Streak 30 hari', icon: Target, unlocked: false },
  { id: 'a6', name: 'Ahli', description: 'Capai level 10', icon: Award, unlocked: false },
]

export function Profile() {
  const navigate = useNavigate()
  const { user, updateUser, logout } = useAuthStore()
  const { xp, level, progress } = useProgressStore()

  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(user?.name || '')

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Silakan login terlebih dahulu</h1>
        <Button onClick={() => navigate('/login')} className="mt-4">
          Login
        </Button>
      </div>
    )
  }

  const handleSave = () => {
    if (editName.trim()) {
      updateUser({ name: editName.trim() })
    }
    setIsEditing(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const completedLessons = progress.filter((p) => p.completed).length
  const totalXp = xp || user.xp || 0
  const currentLevel = level || user.level || 1
  const xpProgress = totalXp % 100
  const unlockedAchievements = achievements.filter((a) => a.unlocked).length

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                {/* Avatar */}
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-4xl font-bold text-primary-foreground">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-background border-2 border-primary text-xs font-bold text-primary">
                    {currentLevel}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 text-center sm:text-left">
                  {isEditing ? (
                    <div className="flex items-center gap-2">
                      <Input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="max-w-xs"
                        autoFocus
                      />
                      <Button size="sm" onClick={handleSave}>
                        <Save className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setIsEditing(false)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 sm:justify-start">
                      <h1 className="text-2xl font-bold">{user.name}</h1>
                      <button
                        onClick={() => {
                          setEditName(user.name)
                          setIsEditing(true)
                        }}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground sm:justify-start">
                    <span className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Bergabung {new Date(user.createdAt).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                    </span>
                  </div>

                  {/* Level Progress */}
                  <div className="mt-4">
                    <div className="flex justify-between text-sm">
                      <span>Level {currentLevel}</span>
                      <span>{xpProgress}/{100} XP</span>
                    </div>
                    <Progress value={xpProgress} className="mt-1 h-2" />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    <LogOut className="mr-1 h-4 w-4" />
                    Keluar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 grid gap-4 sm:grid-cols-4"
        >
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{user.streak}</p>
                <p className="text-sm text-muted-foreground">Hari Streak</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalXp}</p>
                <p className="text-sm text-muted-foreground">Total XP</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedLessons}</p>
                <p className="text-sm text-muted-foreground">Pelajaran</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{unlockedAchievements}</p>
                <p className="text-sm text-muted-foreground">Pencapaian</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Pencapaian
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={cn(
                      'flex items-start gap-3 rounded-lg border p-4 transition-colors',
                      achievement.unlocked
                        ? 'bg-primary/5 border-primary/20'
                        : 'opacity-50'
                    )}
                  >
                    <div className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                      achievement.unlocked
                        ? 'bg-primary/10 text-primary'
                        : 'bg-muted text-muted-foreground'
                    )}>
                      <achievement.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{achievement.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {achievement.description}
                      </p>
                      {achievement.unlocked && achievement.date && (
                        <Badge variant="outline" className="mt-2 text-xs">
                          {new Date(achievement.date).toLocaleDateString('id-ID')}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              {progress.length > 0 ? (
                <div className="space-y-3">
                  {progress.slice(-5).reverse().map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-lg border p-3"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">
                          Menyelesaikan pelajaran
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Skor: {item.score}%
                        </p>
                      </div>
                      {item.completedAt && (
                        <span className="text-xs text-muted-foreground">
                          {new Date(item.completedAt).toLocaleDateString('id-ID')}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  Belum ada aktivitas. Mulai belajar sekarang!
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
