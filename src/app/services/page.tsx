export default function Services() {
  const services = [
    {
      title: "Multi-Agent Orchestration",
      description: "Building systems where multiple specialized AI agents (like CrewAI or LangGraph) work together to solve complex business problems.",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      color: "border-cyan-500/30",
      glow: "group-hover:shadow-cyan-500/20"
    },
    {
      title: "Self-Healing Workflows",
      description: "Developing autonomous automations that can detect errors, reason through the failure, and fix themselves without human intervention.",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      color: "border-purple-500/30",
      glow: "group-hover:shadow-purple-500/20"
    },
    {
      title: "Custom Tool Integration",
      description: "Connecting LLMs to your specific business tools and APIs (Function Calling) so the AI can actually 'do' work, not just talk.",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-pink-400">
          <path d="m21 21-6-6m6 6v-4.8m0 4.8h-4.8M3 16.2V21m0 0h4.8M3 21l6-6M21 7.8V3m0 0h-4.8M21 3l-6 6M3 7.8V3m0 0h4.8M3 3l6 6" />
        </svg>
      ),
      color: "border-pink-500/30",
      glow: "group-hover:shadow-pink-500/20"
    },
    {
      title: "RAG & Knowledge Bases",
      description: "Implementing Retrieval-Augmented Generation with Vector Databases (Pinecone/Chroma) for AI that knows your company's data.",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
      ),
      color: "border-blue-500/30",
      glow: "group-hover:shadow-blue-500/20"
    }
  ];

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-[#020617] text-white overflow-hidden">
      
      {/* Background Hero Image - High Quality Placeholder */}
      <div className="absolute top-0 left-0 w-full h-[500px] opacity-10 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1620712943543-bcc4628c9757?auto=format&fit=crop&q=80&w=1600" 
          alt="AI Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#020617]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-cyan-400 font-mono text-sm tracking-[0.4em] uppercase mb-4 animate-pulse">
            Solutions Architecture
          </h2>
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight italic">
            Agentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Capabilities.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I don&apos;t build static bots. I build autonomous labor forces that think, plan, and execute.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`group p-10 bg-white/[0.02] border ${service.color} rounded-[40px] transition-all duration-500 hover:bg-white/[0.05] hover:shadow-2xl ${service.glow}`}
            >
              <div className="mb-6 p-4 w-fit bg-black/40 rounded-2xl border border-white/5 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent transition-all duration-700"></div>
            </div>
          ))}
        </div>

        {/* Call to Action Bar */}
        <div className="mt-20 p-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-[30px]">
          <div className="bg-[#020617] rounded-[28px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <h2 className="text-3xl font-bold mb-2">Need a custom AI Agent?</h2>
              <p className="text-gray-400">Let&apos;s discuss how autonomous agents can save you 100+ hours/week.</p>
            </div>
            <a href="/contact" className="px-10 py-4 bg-white text-black font-black rounded-full hover:scale-105 transition-transform uppercase tracking-tighter">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}