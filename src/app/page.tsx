// src/app/page.tsx
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-[#020617] text-white min-h-screen font-sans selection:bg-cyan-500">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
          RIMSHA.AI
        </h1>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <Link href="/about" className="hover:text-purple-400 transition">About</Link>
          <Link href="/services" className="hover:text-pink-400 transition">Services</Link>
          <Link href="/skills" className="hover:text-blue-400 transition">Skills</Link>
          <Link href="/contact" className="hover:text-green-400 transition">Contact</Link>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 -left-20 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] animate-pulse" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left z-10">
            <h2 className="text-cyan-400 font-mono mb-4 text-sm tracking-widest uppercase">
               &lt; Agentic AI Automation Developer /&gt;
            </h2>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Building Autonomous Workflows that <br/>
              <span className="animate-gradient-x bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Think & Execute.
              </span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mb-8">
              Hi, I&apos;m Rimsha. I build Agentic AI systems that don&apos;t just follow rules—they solve problems using Multi-Agent Orchestration.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link href="/about" className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-bold shadow-lg shadow-cyan-900/40 transition-all">About Me</Link>
              <Link href="/services" className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-bold shadow-lg shadow-purple-900/40 transition-all">Services</Link>
              <Link href="/skills" className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold shadow-lg shadow-blue-900/40 transition-all">My Skills</Link>
              <Link href="/contact" className="px-6 py-3 bg-pink-600 hover:bg-pink-500 rounded-lg font-bold shadow-lg shadow-pink-900/40 transition-all">Hire Me</Link>
            </div>
          </div>

          {/* Hero Image Resized & Optimized */}
          <div className="flex-1 relative group w-full max-w-[500px]">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 shadow-2xl transition duration-500 grayscale hover:grayscale-0">
               <img 
                src="/rimshaa.jpeg" 
                alt="Rimsha Portfolio" 
                className="w-full h-full object-cover" // Object-cover ensure photo stretch nahi hogi
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURED PROJECTS --- */}
      <section className="py-20 px-6 bg-[#030816]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 text-center">Featured <span className="text-cyan-500">Projects</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Project Card 1 */}
            <div className="bg-white/5 border border-white/10 p-2 rounded-3xl group hover:border-cyan-500/50 transition duration-500 overflow-hidden">
              <div className="relative aspect-video overflow-hidden rounded-2xl mb-4">
                <img src="https://images.unsplash.com/photo-1664575602554-2087b04935a5?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500" alt="Autonomous Researcher" />
              </div>
              <div className="p-4">
                <h4 className="text-xl font-bold mb-2 text-white">Autonomous Researcher</h4>
                <p className="text-gray-400 text-sm mb-4">GPT-4o, Tavily, LangGraph</p>
                <div className="text-xs font-mono text-cyan-400">#MultiAgent #Research</div>
              </div>
            </div>

            {/* Project Card 2 (Resized Image) */}
            <div className="bg-white/5 border border-white/10 p-2 rounded-3xl group hover:border-purple-500/50 transition duration-500 overflow-hidden">
              <div className="relative aspect-video overflow-hidden rounded-2xl mb-4">
                <img src="/aiii.jpg" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500" alt="AI Support Agent" />
              </div>
              <div className="p-4">
                <h4 className="text-xl font-bold mb-2 text-white">AI Support Agent</h4>
                <p className="text-gray-400 text-sm mb-4">CrewAI, Pinecone, Python</p>
                <div className="text-xs font-mono text-purple-400">#SelfHealing #CustomerSupport</div>
              </div>
            </div>

            {/* Project Card 3 (Resized Image) */}
            <div className="bg-white/5 border border-white/10 p-2 rounded-3xl group hover:border-pink-500/50 transition duration-500 overflow-hidden">
              <div className="relative aspect-video overflow-hidden rounded-2xl mb-4">
                <img src="/lead.jpg" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500" alt="Lead Gen Specialist" />
              </div>
              <div className="p-4">
                <h4 className="text-xl font-bold mb-2 text-white">Lead Gen Specialist</h4>
                <p className="text-gray-400 text-sm mb-4">LinkedIn API, N8n, OpenAI</p>
                <div className="text-xs font-mono text-pink-400">#Automation #SalesAI</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto bg-gradient-to-b from-white/5 to-transparent p-12 rounded-3xl border border-white/10 text-center">
          <h2 className="text-4xl font-bold mb-6 italic text-white">Let&apos;s Automate Your Future</h2>
          <p className="text-gray-400 mb-10">Connect with me for Agentic AI solutions.</p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="tel:+92XXXXXXXXXX" className="w-full md:w-auto px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition text-center">
              Call Me
            </a>
            <a href="https://wa.me/92XXXXXXXXXX" target="_blank" className="w-full md:w-auto px-8 py-3 bg-[#25D366] text-white rounded-full font-bold hover:scale-105 transition text-center">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 px-6 border-t border-white/10 flex flex-col items-center gap-6">
        <div className="flex gap-8 items-center">
          <a href="https://github.com/rimsha-dev" target="_blank" className="text-gray-500 hover:text-white transition uppercase tracking-tighter font-bold text-xl">Github</a>
          <a href="https://vercel.com/rimsha-dev" target="_blank" className="text-gray-500 hover:text-white transition uppercase tracking-tighter font-bold text-xl">Vercel</a>
        </div>
        <p className="text-gray-600 text-sm">© 2026 Rimsha Agentic AI. Powered by Intelligence.</p>
      </footer>
    </div>
  );
}