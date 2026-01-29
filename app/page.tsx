export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-50">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex flex-col">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">🏔️ PowderPath AI</h1>
        <p className="text-lg text-slate-600 mb-8 text-center">
          Your autonomous assistant for the perfect ski vacation.
        </p>
        
        {/* This is where our Chat Component will go later */}
        <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-md border border-slate-200">
          <p className="text-slate-400 italic">Chat interface coming soon...</p>
        </div>
      </div>
    </main>
  );
}
