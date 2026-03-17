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
    set((state) => ({
      history: [...state.history.slice(-19), { name, usage }] // Keep last 20 points
    })),
}))
