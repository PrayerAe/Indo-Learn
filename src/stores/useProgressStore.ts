import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserProgress, Streak } from '@/types'

interface ProgressState {
  progress: UserProgress[]
  streak: Streak | null
  xp: number
  level: number

  // Actions
  addProgress: (progress: UserProgress) => void
  updateStreak: (streak: Streak) => void
  addXp: (amount: number) => void
  calculateLevel: () => number
}

const XP_PER_LEVEL = 100

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: [],
      streak: null,
      xp: 0,
      level: 1,

      addProgress: (newProgress) =>
        set((state) => ({
          progress: [...state.progress, newProgress],
        })),

      updateStreak: (streak) => set({ streak }),

      addXp: (amount) =>
        set((state) => {
          const newXp = state.xp + amount
          const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1
          return { xp: newXp, level: newLevel }
        }),

      calculateLevel: () => {
        const { xp } = get()
        return Math.floor(xp / XP_PER_LEVEL) + 1
      },
    }),
    {
      name: 'progress-storage',
    }
  )
)
