'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef } from 'react';

export default function Home() {
  // Get chat helpers from the AI SDK
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();
  
  // Reference for the scrollable message container
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom whenever messages update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-slate-50">
      <h1 className="text-4xl font-bold text-slate-900 mb-8 flex items-center gap-3">
        🏔️ PowderPath AI
      </h1>
      
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col h-[600px] overflow-hidden">
        
        {/* Message Display Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-4 text-black scroll-smooth"
        >
          {messages.length === 0 && (
            <div className="text-center text-slate-400 mt-20">
              <p className="text-lg">Welcome to the mountains!</p>
              <p className="text-sm">Ask me about resorts, gear, or snow conditions.</p>
            </div>
          )}

          {messages.map((m) => (
            <div 
              key={m.id} 
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-3 rounded-2xl shadow-sm ${
                m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
              }`}>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">
                  {m.content}
                </p>
              </div>
            </div>
          ))}

          {/* Thinking State */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 text-slate-500 p-3 rounded-2xl rounded-tl-none border border-slate-200 animate-pulse flex items-center gap-2">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-xs font-medium italic ml-1">PowderPath is thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form 
          onSubmit={handleSubmit} 
          className="p-4 bg-slate-50 border-t border-slate-200 flex gap-2"
        >
          <input
            className="flex-1 p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-white transition-all shadow-sm"
            value={input}
            disabled={isLoading}
            placeholder={isLoading ? "Waiting for response..." : "Ask about a ski trip..."}
            onChange={handleInputChange}
          />
          <button 
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`px-6 py-2 rounded-lg font-bold transition-all shadow-md ${
              isLoading || !input.trim()
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95'
            }`}
          >
            {isLoading ? '...' : 'Send'}
          </button>
        </form>
      </div>

      <p className="mt-4 text-slate-400 text-xs uppercase tracking-widest font-semibold">
        Powered by Gemini 2.5 Flash
      </p>
    </main>
  );
}