// src/app/contact/page.tsx

export default function Contact() {
  const phoneNumber = "+923000000000"; // Apna number yahan add karein
  const whatsappMessage = "Hi Rimsha, I saw your portfolio and I'm interested in your Agentic AI Automation services.";
  const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-[#020617] text-white overflow-hidden relative">
      
      {/* RGB Background Glows */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-green-600/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] animate-pulse"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-green-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent uppercase tracking-tighter">
            Initiate Contact
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to scale with Autonomous Agents? Direct access to my workspace via the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* WhatsApp Card (Using Inline SVG) */}
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 bg-white/[0.03] border border-green-500/20 rounded-3xl hover:border-green-400 transition-all duration-500 hover:bg-green-500/[0.05]"
          >
            <div className="w-14 h-14 bg-green-500/20 border border-green-500/40 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-10.6 8.38 8.38 0 0 1 3.8.9L22 4l-1.5 6.5Z"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2 text-green-400 uppercase tracking-tight">WhatsApp</h3>
            <p className="text-gray-400 mb-6">Direct line for immediate project deployment discussions.</p>
            <span className="text-sm font-bold text-green-400 group-hover:translate-x-2 transition-transform inline-flex items-center gap-2">
              SEND MESSAGE <span>→</span>
            </span>
          </a>

          {/* Call Card (Using Inline SVG) */}
          <a 
            href={`tel:${phoneNumber}`}
            className="group p-8 bg-white/[0.03] border border-blue-500/20 rounded-3xl hover:border-blue-400 transition-all duration-500 hover:bg-blue-500/[0.05]"
          >
            <div className="w-14 h-14 bg-blue-500/20 border border-blue-500/40 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2 text-blue-400 uppercase tracking-tight">Voice Call</h3>
            <p className="text-gray-400 mb-6">Available for technical consultancy and strategy calls.</p>
            <span className="text-sm font-bold text-blue-400 group-hover:translate-x-2 transition-transform inline-flex items-center gap-2">
              DIAL NUMBER <span>→</span>
            </span>
          </a>

        </div>

        {/* Global Status Banner */}
        <div className="border border-white/10 bg-white/[0.02] rounded-full px-8 py-4 flex flex-wrap justify-center items-center gap-8 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-300">Available Now</span>
          </div>
          <div className="hidden sm:block w-[1px] h-4 bg-white/10"></div>
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Timezone: PKT (UTC+5)</span>
          <div className="hidden sm:block w-[1px] h-4 bg-white/10"></div>
          <span className="text-xs font-bold uppercase tracking-widest text-gray-300 italic">Rimsha@Agentic.AI</span>
        </div>
      </div>

      {/* Background Bottom Text */}
      <div className="absolute bottom-10 left-0 w-full text-center opacity-10 pointer-events-none">
        <h2 className="text-[12vw] font-black leading-none uppercase select-none">Contact</h2>
      </div>
    </main>
  );
}