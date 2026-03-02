// src/app/skills/page.tsx

export default function Skills() {
  const technicalToolkit = [
    { category: "Frameworks", items: ["LangChain", "LangGraph", "CrewAI", "AutoGen"] },
    { category: "LLMs", items: ["OpenAI (GPT-4o)", "Anthropic (Claude)", "Llama 3 (Ollama)"] },
    { category: "Automation", items: ["N8n", "Make.com", "Python (FastAPI)", "Streamlit"] },
    { category: "Vector DBs", items: ["Pinecone", "ChromaDB", "Weaviate"] },
  ];

  const projectsTable = [
    { 
      name: "Autonomous Researcher", 
      tech: "GPT-4o, Tavily, LangGraph", 
      agentic: "Agent searches, verifies, and writes reports without human input." 
    },
    { 
      name: "AI Support Agent", 
      tech: "CrewAI, Pinecone, Python", 
      agentic: "3 agents working together (Support, Technical, and Quality Assurance)." 
    },
    { 
      name: "Lead Gen Specialist", 
      tech: "LinkedIn API, N8n, OpenAI", 
      agentic: "Agent identifies prospects, analyzes their profile, and drafts personalized emails." 
    },
  ];

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-[#020617] text-white overflow-hidden relative">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center md:text-left mb-16">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent uppercase tracking-tighter">
            Technical Arsenal
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl font-mono">
            &gt; Expert in orchestrating multi-agent systems and autonomous AI architectures.
          </p>
        </div>

        {/* Toolkit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {technicalToolkit.map((skill, idx) => (
            <div key={idx} className="p-8 bg-white/[0.03] border border-white/10 rounded-3xl hover:border-blue-500/50 transition-all group">
              <h3 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-6">{skill.category}</h3>
              <ul className="space-y-3">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300 font-medium group-hover:text-white transition-colors">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Detailed Project Table */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold flex items-center gap-4">
            <span className="h-8 w-1 bg-blue-500 rounded-full"></span>
            Project Capabilities
          </h2>
          
          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-600/10">
                  <th className="p-6 text-blue-400 font-bold uppercase text-xs tracking-[0.2em]">Project Name</th>
                  <th className="p-6 text-blue-400 font-bold uppercase text-xs tracking-[0.2em]">Tech Stack</th>
                  <th className="p-6 text-blue-400 font-bold uppercase text-xs tracking-[0.2em]">The Agentic Edge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {projectsTable.map((project, index) => (
                  <tr key={index} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="p-6 font-bold text-lg group-hover:text-blue-400 transition-colors">{project.name}</td>
                    <td className="p-6 font-mono text-sm text-gray-400">{project.tech}</td>
                    <td className="p-6 text-gray-300 leading-relaxed italic border-l border-white/5">{project.agentic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Interactive Placeholder Image */}
        <div className="mt-24 relative rounded-[40px] overflow-hidden border border-white/10 group">
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" 
            alt="Advanced AI Tech" 
            className="w-full h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent"></div>
          <div className="absolute bottom-10 left-10">
            <p className="text-blue-400 font-mono text-sm uppercase tracking-widest mb-2">Systems Status</p>
            <h3 className="text-3xl font-black uppercase tracking-tighter">Fully Autonomous Workflows Engaged</h3>
          </div>
        </div>
      </div>
    </main>
  );
}