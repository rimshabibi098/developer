// src/components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-[100] px-6 py-4">
      {/* Glassmorphism Background Container */}
      <div className="max-w-7xl mx-auto bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-full px-8 py-3 flex justify-between items-center shadow-2xl">
        
        {/* Logo Section */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-black text-xs">R</span>
          </div>
          <span className="text-xl font-black tracking-tighter bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            RIMSHA<span className="text-cyan-500">.AI</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: 'Home', path: '/', color: 'hover:text-cyan-400' },
            { name: 'About', path: '/about', color: 'hover:text-purple-400' },
            { name: 'Services', path: '/services', color: 'hover:text-pink-400' },
            { name: 'Abilities', path: '/abilities', color: 'hover:text-blue-400' },
          ].map((link) => (
            <Link 
              key={link.name} 
              href={link.path} 
              className={`text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 ${link.color} transition-colors duration-300`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Contact Button (Colored Button) */}
        <Link 
          href="/contact" 
          className="relative group px-6 py-2 overflow-hidden rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
        >
          <span className="relative z-10">Contact</span>
          {/* Subtle RGB Hover Glow behind button */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
        </Link>

        {/* Mobile Menu Icon (Simple SVG) */}
        <div className="md:hidden flex items-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </div>
      </div>
    </nav>
  );
}