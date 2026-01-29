'use client';

import { useChat } from '@ai-sdk/react';

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-slate-50">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">🏔️ PowderPath AI</h1>
      
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-md border border-slate-200 flex flex-col h-[600px]">
        <div className="flex-1 overflow-y-auto p-6 space-y-4 text-black">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-lg ${
                m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-800'
              }`}>
                {m.content}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 flex gap-2">
          <input
            className="flex-1 p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            value={input}
            placeholder="Plan my ski trip..."
            onChange={handleInputChange}
          />
          <button 
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
}