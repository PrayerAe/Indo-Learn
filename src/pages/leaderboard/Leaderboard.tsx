import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Medal, Flame, Zap, Crown, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Badge } from '@/components/ui'
import { leaderboardData, weeklyLeaderboard } from '@/data/leaderboard'
import { useAuthStore } from '@/stores'
import { cn } from '@/lib/utils'

type LeaderboardTab = 'all_time' | 'weekly'

export function Leaderboard() {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('all_time')
  const { user } = useAuthStore()

  const data = activeTab === 'all_time' ? leaderboardData : weeklyLeaderboard

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />
      default:
        return null
    }
  }

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300'
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-300'
      case 3:
        return 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-300'
      default:
        return ''
    }
  }

  // Mock current user rank (would come from API)
  const currentUserRank = 42
  const currentUserXp = user?.xp || 150

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Trophy className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">Papan Peringkat</h1>
          <p className="mt-2 text-muted-foreground">
            Lihat peringkat Anda di antara pelajar lainnya
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex rounded-lg bg-muted p-1">
            <button
              onClick={() => setActiveTab('all_time')}
              className={cn(
                'flex-1 rounded-md py-2 text-sm font-medium transition-all',
                activeTab === 'all_time'
                  ? 'bg-background shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Sepanjang Waktu
            </button>
            <button
              onClick={() => setActiveTab('weekly')}
              className={cn(
                'flex-1 rounded-md py-2 text-sm font-medium transition-all',
                activeTab === 'weekly'
                  ? 'bg-background shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Minggu Ini
            </button>
          </div>
        </motion.div>

        {/* Current User Card */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <Card className="border-primary bg-primary/5">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                  #{currentUserRank}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{user.name} (Anda)</p>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Zap className="h-4 w-4 text-primary" />
                      {currentUserXp} XP
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame className="h-4 w-4 text-orange-500" />
                      {user.streak} hari
                    </span>
                  </div>
                </div>
                <Badge variant="outline" className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Naik 5
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-end justify-center gap-4">
            {/* 2nd Place */}
            <div className="text-center">
              <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 border-4 border-gray-300">
                <span className="text-2xl font-bold text-gray-600">2</span>
              </div>
              <p className="font-medium text-sm">{data[1]?.name}</p>
              <p className="text-xs text-muted-foreground">{data[1]?.xp.toLocaleString()} XP</p>
              <div className="mt-2 h-24 w-20 rounded-t-lg bg-gray-200"></div>
            </div>

            {/* 1st Place */}
            <div className="text-center">
              <Crown className="mx-auto mb-1 h-8 w-8 text-yellow-500" />
              <div className="mx-auto mb-2 flex h-20 w-20 items-center justify-center rounded-full bg-yellow-100 border-4 border-yellow-400">
                <span className="text-3xl font-bold text-yellow-600">1</span>
              </div>
              <p className="font-medium">{data[0]?.name}</p>
              <p className="text-sm text-muted-foreground">{data[0]?.xp.toLocaleString()} XP</p>
              <div className="mt-2 h-32 w-24 rounded-t-lg bg-yellow-200"></div>
            </div>

            {/* 3rd Place */}
            <div className="text-center">
              <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 border-4 border-amber-400">
                <span className="text-2xl font-bold text-amber-600">3</span>
              </div>
              <p className="font-medium text-sm">{data[2]?.name}</p>
              <p className="text-xs text-muted-foreground">{data[2]?.xp.toLocaleString()} XP</p>
              <div className="mt-2 h-16 w-20 rounded-t-lg bg-amber-200"></div>
            </div>
          </div>
        </motion.div>

        {/* Full Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Peringkat Lengkap</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {data.map((player, index) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className={cn(
                    'flex items-center gap-4 rounded-lg border p-3 transition-colors',
                    getRankBg(player.rank),
                    player.rank > 3 && 'hover:bg-muted/50'
                  )}
                >
                  {/* Rank */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                    {getRankIcon(player.rank) || (
                      <span className="text-lg font-bold text-muted-foreground">
                        {player.rank}
                      </span>
                    )}
                  </div>

                  {/* Avatar Placeholder */}
                  <div className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-medium text-white',
                    player.rank === 1 && 'bg-yellow-500',
                    player.rank === 2 && 'bg-gray-400',
                    player.rank === 3 && 'bg-amber-500',
                    player.rank > 3 && 'bg-primary',
                  )}>
                    {player.name.charAt(0)}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{player.name}</p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>Level {player.level}</span>
                      <span className="flex items-center gap-1">
                        <Flame className="h-3 w-3 text-orange-500" />
                        {player.streak}
                      </span>
                    </div>
                  </div>

                  {/* XP */}
                  <div className="text-right">
                    <p className="font-bold text-primary">{player.xp.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">XP</p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
