import { create } from 'zustand'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface AIStore {
  isOpen: boolean
  messages: Message[]
  isLoading: boolean
  setIsOpen: (isOpen: boolean) => void
  addMessage: (message: Message) => void
  setLoading: (isLoading: boolean) => void
  clearMessages: () => void
}

export const useAIStore = create<AIStore>((set) => ({
  isOpen: false,
  messages: [],
  isLoading: false,
  setIsOpen: (isOpen) => set({ isOpen }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setLoading: (isLoading) => set({ isLoading }),
  clearMessages: () => set({ messages: [] }),
}))
