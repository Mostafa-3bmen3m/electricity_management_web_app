import { create } from 'zustand'

export interface ElectricityData {
  usage: number
  unit: string
  timestamp: number
}

interface ElectricityStore {
  currentUsage: ElectricityData | null
  history: { name: string; usage: number }[]
  setUsage: (data: ElectricityData) => void
  addHistoryPoint: (name: string, usage: number) => void
}

export const useElectricityStore = create<ElectricityStore>((set) => ({
  currentUsage: null,
  history: [],
  setUsage: (data) => set({ currentUsage: data }),
  addHistoryPoint: (name, usage) => 
    set((state) => {
      // Avoid duplicate names if polling happens fast
      if (state.history.length > 0 && state.history[state.history.length - 1].name === name) {
        const newHistory = [...state.history]
        newHistory[newHistory.length - 1] = { name, usage }
        return { history: newHistory }
      }
      return {
        history: [...state.history.slice(-19), { name, usage }]
      }
    }),
}))
