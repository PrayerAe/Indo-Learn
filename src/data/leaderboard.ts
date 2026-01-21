export interface LeaderboardUser {
  id: string
  name: string
  avatar?: string
  xp: number
  level: number
  streak: number
  rank: number
}

export const leaderboardData: LeaderboardUser[] = [
  { id: '1', name: 'Sarah Chen', xp: 15420, level: 25, streak: 45, rank: 1 },
  { id: '2', name: 'Ahmad Rizki', xp: 14850, level: 24, streak: 32, rank: 2 },
  { id: '3', name: 'Maria Santos', xp: 13200, level: 22, streak: 28, rank: 3 },
  { id: '4', name: 'John Smith', xp: 12100, level: 20, streak: 21, rank: 4 },
  { id: '5', name: 'Yuki Tanaka', xp: 11500, level: 19, streak: 18, rank: 5 },
  { id: '6', name: 'David Lee', xp: 10800, level: 18, streak: 15, rank: 6 },
  { id: '7', name: 'Anna Müller', xp: 9500, level: 16, streak: 12, rank: 7 },
  { id: '8', name: 'Budi Santoso', xp: 8900, level: 15, streak: 10, rank: 8 },
  { id: '9', name: 'Emma Wilson', xp: 8200, level: 14, streak: 8, rank: 9 },
  { id: '10', name: 'Kim Min-jun', xp: 7600, level: 13, streak: 7, rank: 10 },
  { id: '11', name: 'Lucas Silva', xp: 7100, level: 12, streak: 6, rank: 11 },
  { id: '12', name: 'Fatima Al-Hassan', xp: 6500, level: 11, streak: 5, rank: 12 },
  { id: '13', name: 'Pierre Dubois', xp: 5900, level: 10, streak: 4, rank: 13 },
  { id: '14', name: 'Olga Petrova', xp: 5400, level: 9, streak: 3, rank: 14 },
  { id: '15', name: 'Marco Rossi', xp: 4800, level: 8, streak: 2, rank: 15 },
]

export const weeklyLeaderboard: LeaderboardUser[] = [
  { id: '3', name: 'Maria Santos', xp: 2100, level: 22, streak: 28, rank: 1 },
  { id: '1', name: 'Sarah Chen', xp: 1950, level: 25, streak: 45, rank: 2 },
  { id: '5', name: 'Yuki Tanaka', xp: 1800, level: 19, streak: 18, rank: 3 },
  { id: '2', name: 'Ahmad Rizki', xp: 1650, level: 24, streak: 32, rank: 4 },
  { id: '8', name: 'Budi Santoso', xp: 1500, level: 15, streak: 10, rank: 5 },
  { id: '4', name: 'John Smith', xp: 1350, level: 20, streak: 21, rank: 6 },
  { id: '6', name: 'David Lee', xp: 1200, level: 18, streak: 15, rank: 7 },
  { id: '9', name: 'Emma Wilson', xp: 1100, level: 14, streak: 8, rank: 8 },
  { id: '7', name: 'Anna Müller', xp: 950, level: 16, streak: 12, rank: 9 },
  { id: '10', name: 'Kim Min-jun', xp: 800, level: 13, streak: 7, rank: 10 },
]
