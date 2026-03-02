// src/components/Footer.tsx

export default function Footer() {
  return (
    <footer className="w-full bg-[#020617] border-t border-white/10 py-12 px-6 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        
        {/* Logo & Vision */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            RIMSHA.AI
          </h2>
          <p className="text-gray-500 text-sm mt-2 max-w-xs font-mono">
            Autonomous Agents. <br /> Intelligent Automation. <br /> Future Ready.
          </p>
        </div>

        {/* Integration Links (GitHub & Vercel) */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <p className="text-gray-500 text-xs uppercase tracking-[0.3em] font-bold">Deployments:</p>
          <div className="flex gap-4">
            {/* GITHUB */}
            <a 
              href="https://github.com/your-username" // Yahan apna GitHub link dalain
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative px-6 py-2 bg-white/5 border border-white/10 rounded-full overflow-hidden transition-all duration-500 hover:border-cyan-500/50"
            >
              <span className="relative z-10 text-sm font-bold group-hover:text-cyan-400 transition-colors uppercase tracking-widest">GitHub</span>
              <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>

            {/* VERCEL */}
            <a 
              href="https://vercel.com/your-username" // Yahan apna Vercel link dalain
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative px-6 py-2 bg-white/5 border border-white/10 rounded-full overflow-hidden transition-all duration-500 hover:border-purple-500/50"
            >
              <span className="relative z-10 text-sm font-bold group-hover:text-purple-400 transition-colors uppercase tracking-widest">Vercel</span>
              <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.4em] text-gray-600">
        <p>© 2026 RIMSHA AGENTIC AI AUTOMATION</p>
        <p className="mt-4 md:mt-0">Built with Next.js • Tailwind • Intelligence</p>
      </div>

      {/* Subtle Bottom RGB Animation */}
      <div className="mt-8 flex justify-center gap-1">
        <div className="w-1 h-1 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-1 h-1 bg-pink-500 rounded-full animate-bounce"></div>
      </div>
    </footer>
  );
}