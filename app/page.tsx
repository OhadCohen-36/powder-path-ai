'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function Home() {
  // 1. Declare state at the very top
  const [mode, setMode] = useState<'concierge' | 'budget'>('concierge');

  // 2. Use state in the hook after it has been declared
  const { messages, input, handleInputChange, handleSubmit, isLoading, append } = useChat({
    body: { mode }, 
  });
  
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const quickActions = [
    { label: "🏔️ Top Alps Resorts", prompt: "What are the top 3 ski resorts in the Alps for this season?" },
    { label: "🎿 Beginner Gear", prompt: "I'm a beginner. What gear do I actually need to buy vs rent?" },
    { label: "❄️ Best Snow", prompt: "Which regions currently have the best snow conditions?" },
    { label: "🍕 Après-ski", prompt: "Tell me about the best après-ski spots in Val Thorens." }
  ];

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-slate-50 text-black">
      <h1 className="text-4xl font-bold text-slate-900 mb-4 flex items-center gap-3">
        🏔️ PowderPath AI
      </h1>

      {/* Mode Selector Toggle */}
      <div className="flex bg-slate-200 p-1 rounded-xl mb-8 shadow-inner w-full max-w-xs">
        <button 
          onClick={() => setMode('concierge')}
          className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
            mode === 'concierge' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          ✨ Luxury
        </button>
        <button 
          onClick={() => setMode('budget')}
          className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
            mode === 'budget' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          🎒 Budget
        </button>
      </div>
      
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col h-[650px] overflow-hidden">
        
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
              <div className="space-y-2">
                <p className="text-xl font-semibold text-slate-700">Welcome to the mountains!</p>
                <p className="text-sm text-slate-400">Your {mode} assistant is ready.</p>
              </div>

              <div className="flex flex-wrap gap-2 justify-center max-w-md">
                {quickActions.map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => append({ role: 'user', content: chip.prompt })}
                    disabled={isLoading}
                    className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-full text-xs font-semibold transition-all active:scale-95 shadow-sm disabled:opacity-50"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
              }`}>
                <div className="text-sm leading-relaxed prose prose-slate max-w-none">
                  {m.role === 'user' ? (
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  ) : (
                    <ReactMarkdown
                      components={{
                        ul: ({...props}) => <ul {...props} className="list-disc ml-4 mb-2 space-y-1" />,
                        ol: ({...props}) => <ol {...props} className="list-decimal ml-4 mb-2 space-y-1" />,
                        h3: ({...props}) => <h3 {...props} className="font-bold text-base mt-3 mb-1" />,
                        p: ({...props}) => <p {...props} className="mb-2 last:mb-0" />,
                        a: ({...props}) => <a {...props} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline" />,
                      }}
                    >
                      {m.content}
                    </ReactMarkdown>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 text-slate-500 p-3 rounded-2xl rounded-tl-none border border-slate-200 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-xs font-medium italic ml-1">PowderPath is thinking...</span>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-200 flex gap-2">
          <input
            className="flex-1 p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white shadow-inner"
            value={input}
            disabled={isLoading}
            placeholder={isLoading ? "Waiting for response..." : "Ask about your dream ski trip..."}
            onChange={handleInputChange}
          />
          <button 
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${
              isLoading || !input.trim() ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95 shadow-md'
            }`}
          >
            {isLoading ? '...' : 'Send'}
          </button>
        </form>
      </div>
    </main>
  );
}