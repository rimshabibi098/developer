import Image from 'next/image';

export default function About() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-[#020617] text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* --- SECTION 1: INTRODUCTION --- */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-24">
          <div className="flex-1 relative">
            {/* RGB Glow behind image */}
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?auto=format&fit=crop&q=80&w=800" 
              alt="Rimsha's AI Workspace" 
              className="relative rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition duration-700 shadow-2xl"
            />
          </div>
          
          <div className="flex-1">
            <h1 className="text-5xl font-extrabold mb-6">
              I am <span className="text-cyan-400">Rimsha</span>, <br />
              <span className="text-gray-400 text-3xl">Architect of Autonomous Intelligence.</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              My mission isn&apos;t just to build bots, but to create **Agentic Systems** capable of human-like reasoning. I design next-generation AI workflows that handle complex tasks with complete autonomy, bridging the gap between static code and adaptive intelligence.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <h3 className="text-cyan-400 font-bold text-2xl">2026</h3>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Future Ready Tech</p>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <h3 className="text-purple-400 font-bold text-2xl">∞</h3>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Scalable Solutions</p>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 2: THE AGENTIC EDGE (Comparison) --- */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold mb-12 text-center italic">The <span className="text-pink-500">"Agentic"</span> Edge</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Standard Automation */}
            <div className="p-8 bg-red-950/10 border border-red-500/20 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                <span className="text-6xl font-black italic">Legacy</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-red-400 uppercase tracking-widest text-center">Standard Automation</h3>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">❌ Linear & Rule-based (If-Then-Else)</li>
                <li className="flex items-center gap-3">❌ Breaks when input format changes</li>
                <li className="flex items-center gap-3">❌ Requires constant human monitoring</li>
                <li className="flex items-center gap-3">❌ No reasoning or tool usage capabilities</li>
              </ul>
            </div>

            {/* Agentic Automation */}
            <div className="p-8 bg-cyan-950/10 border border-cyan-500/40 rounded-3xl relative overflow-hidden group shadow-[0_0_30px_rgba(6,182,212,0.1)]">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                <span className="text-6xl font-black italic text-cyan-500">Modern</span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-cyan-400 uppercase tracking-widest text-center">Agentic AI (My Work)</h3>
              <ul className="space-y-4 text-cyan-50/80">
                <li className="flex items-center gap-3">✅ Autonomous Multi-Agent Reasoning</li>
                <li className="flex items-center gap-3">✅ Self-Healing (Adapts to errors)</li>
                <li className="flex items-center gap-3">✅ Dynamic Tool Use (APIs & DBs)</li>
                <li className="flex items-center gap-3">✅ Long-term Memory & Context Awareness</li>
              </ul>
            </div>

          </div>
        </div>

        {/* --- SECTION 3: CORE EXPERTISE CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl hover:bg-white/10 transition cursor-default">
            <h4 className="text-cyan-400 font-bold mb-2">Multi-Agent Systems</h4>
            <p className="text-xs text-gray-400">Orchestrating complex task execution using LangGraph and CrewAI.</p>
          </div>
          <div className="p-6 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl hover:bg-white/10 transition cursor-default">
            <h4 className="text-purple-400 font-bold mb-2">Tool Integration</h4>
            <p className="text-xs text-gray-400">Connecting AI to real-world tools and APIs via Function Calling.</p>
          </div>
          <div className="p-6 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl hover:bg-white/10 transition cursor-default">
            <h4 className="text-pink-400 font-bold mb-2">Self-Healing</h4>
            <p className="text-xs text-gray-400">Workflows that detect errors and autonomously correct their path.</p>
          </div>
          <div className="p-6 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl hover:bg-white/10 transition cursor-default">
            <h4 className="text-blue-400 font-bold mb-2">Memory Systems</h4>
            <p className="text-xs text-gray-400">Implementing long-term memory for consistent and contextual AI behavior.</p>
          </div>
        </div>

      </div>
    </main>
  );
}