import { X, Send, Loader2, Zap } from 'lucide-react'
import { useAIStore } from '../lib/ai-store'
import { useElectricityStore } from '../lib/electricity-store'
import { fetchAIRecommendations } from '../lib/ai-service'
import { useEffect, useRef } from 'react'

export const AIChatPanel = () => {
  const isOpen = useAIStore((state) => state.isOpen)
  const setIsOpen = useAIStore((state) => state.setIsOpen)
  const messages = useAIStore((state) => state.messages)
  const addMessage = useAIStore((state) => state.addMessage)
  const isLoading = useAIStore((state) => state.isLoading)
  const setLoading = useAIStore((state) => state.setLoading)
  
  const history = useElectricityStore((state) => state.history)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const handleAnalyze = async () => {
    if (isLoading) return
    
    setLoading(true)
    addMessage({ role: 'user', content: 'Analyze my current usage and give me recommendations.' })
    
    try {
      const recommendation = await fetchAIRecommendations(history)
      addMessage({ role: 'assistant', content: recommendation })
    } catch (error) {
      addMessage({ role: 'assistant', content: 'I am sorry, but I had trouble analyzing your data. Please check your API key and try again.' })
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50" 
        onClick={() => setIsOpen(false)} 
      />
      
      {/* Panel */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b flex items-center justify-between bg-primary/5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary text-primary-foreground">
              <Zap size={20} />
            </div>
            <div>
              <h2 className="font-bold text-lg">AI Energy Expert</h2>
              <p className="text-xs text-muted-foreground">Intelligent usage analysis</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-70">
              <div className="p-4 rounded-full bg-muted">
                <Send size={32} className="text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold">Ready to help!</p>
                <p className="text-sm text-muted-foreground max-w-[200px]">
                  Click the button below to analyze your recent electricity patterns.
                </p>
              </div>
            </div>
          )}
          
          {messages.map((msg, i) => (
            <div 
              key={i} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] p-4 rounded-3xl ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-none' 
                    : 'bg-muted rounded-tl-none prose prose-sm dark:prose-invert max-w-none w-full'
                }`}
              >
                {msg.role === 'assistant' ? (
                  <div dangerouslySetInnerHTML={{ __html: formatMarkdown(msg.content) }} />
                ) : (
                  msg.content
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted p-4 rounded-3xl rounded-tl-none flex items-center gap-2">
                <Loader2 size={16} className="animate-spin" />
                <span className="text-sm">Analyzing patterns...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t bg-muted/30">
          <button
            disabled={isLoading}
            onClick={handleAnalyze}
            className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            Analyze Usage Data
          </button>
        </div>
      </div>
    </>
  )
}

// Simple markdown subset formatter (since we aren't adding dependencies)
function formatMarkdown(text: string) {
  return text
    .replace(/^# (.*$)/gm, '<h1 class="text-xl font-bold mt-4 mb-2">$1</h1>')
    .replace(/^## (.*$)/gm, '<h2 class="text-lg font-bold mt-4 mb-2">$1</h2>')
    .replace(/^### (.*$)/gm, '<h3 class="text-md font-bold mt-3 mb-1">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^\d\. (.*$)/gm, '<li class="ml-4">$1</li>')
    .replace(/^- (.*$)/gm, '<li class="ml-4">$1</li>')
    .replace(/\n\n/g, '<br/>')
}
