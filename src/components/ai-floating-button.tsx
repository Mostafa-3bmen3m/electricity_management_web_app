import { Sparkles } from 'lucide-react'
import { useAIStore } from '../lib/ai-store'

export const AIFloatingButton = () => {
  const isOpen = useAIStore((state) => state.isOpen)
  const setIsOpen = useAIStore((state) => state.setIsOpen)

  return (
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-primary text-primary-foreground shadow-2xl hover:scale-105 transition-all group flex items-center gap-2"
    >
      <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
      <span className="font-semibold px-2">Analyze Usage</span>
    </button>
  )
}
