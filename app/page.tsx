'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function Home() {
  // 1. Declare State
  const [mode, setMode] = useState<'concierge' | 'budget'>('concierge');

  // 2. Hook with 'setMessages' for the "Clear Chat" feature
  const { messages, input, handleInputChange, handleSubmit, isLoading, append, setMessages } = useChat({
    body: { mode },
  });
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Handler to reset the chat
  const handleNewChat = () => {
    setMessages([]);
  };

  const quickActions = [
    { label: "🏔️ Top Alps Resorts", prompt: "What are the top 3 ski resorts in the Alps for this season?" },
    { label: "🎿 Beginner Gear", prompt: "I'm a beginner. What gear do I actually need to buy vs rent?" },
    { label: "❄️ Best Snow", prompt: "Which regions currently have the best snow conditions?" },
    { label: "🍕 Après-ski", prompt: "Tell me about the best après-ski spots in Val Thorens." }
  ];

  return (
    <main className="relative min-h-screen flex flex-col items-center p-8 md:p-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-[-1] bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2000&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />
      </div>

      <div className="w-full max-w-2xl flex flex-col">
        {/* Header Section */}
        <div className="flex justify-between items-end mb-6">
          <div className="text-white">
            <h1 className="text-4xl font-bold flex items-center gap-3 drop-shadow-md">
              🏔️ PowderPath AI
            </h1>
            <p className="text-sm opacity-90 font-medium">Your {mode} assistant is ready.</p>
          </div>
          
          <button 
            onClick={handleNewChat}
            className="text-xs font-bold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-3 py-2 rounded-lg transition-all active:scale-95"
          >
            + New Chat
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-black/20 backdrop-blur-md p-1 rounded-xl mb-6 shadow-xl border border-white/10 w-full max-w-xs self-center">
          <button 
            onClick={() => setMode('concierge')}
            className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'concierge' ? 'bg-white text-blue-600 shadow-lg' : 'text-white/60 hover:text-white'
            }`}
          >
            ✨ Luxury
          </button>
          <button 
            onClick={() => setMode('budget')}
            className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'budget' ? 'bg-white text-blue-600 shadow-lg' : 'text-white/60 hover:text-white'
            }`}
          >
            🎒 Budget
          </button>
        </div>
        
        {/* Main Chat Container */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 flex flex-col h-[600px] overflow-hidden">
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
                <div className="space-y-2">
                  <p className="text-2xl font-bold text-slate-800">Ready for the slopes?</p>
                  <p className="text-sm text-slate-500 max-w-xs mx-auto">
                    Pick a quick action below or type your own question to start planning.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 justify-center max-w-md">
                  {quickActions.map((chip) => (
                    <button
                      key={chip.label}
                      onClick={() => append({ role: 'user', content: chip.prompt })}
                      disabled={isLoading}
                      className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-full text-xs font-bold transition-all active:scale-95 shadow-sm"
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
                          ul: ({...props}) => <ul {...props} className="list-disc ml-4 mb-2" />,
                          ol: ({...props}) => <ol {...props} className="list-decimal ml-4 mb-2" />,
                          h3: ({...props}) => <h3 {...props} className="font-bold text-base mt-3 mb-1" />,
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
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input
              className="flex-1 p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-slate-50 shadow-inner transition-all"
              value={input}
              disabled={isLoading}
              placeholder="Where is the best powder right now?"
              onChange={handleInputChange}
            />
            <button 
              type="submit"
              disabled={isLoading || !input.trim()}
              className={`px-6 py-2 rounded-xl font-bold transition-all ${
                isLoading || !input.trim() ? 'bg-slate-200 text-slate-400' : 'bg-blue-600 text-white shadow-lg active:scale-95'
              }`}
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}