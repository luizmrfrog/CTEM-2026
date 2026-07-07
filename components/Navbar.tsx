
import React from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-ctem-dark/80 backdrop-blur-xl py-4 shadow-2xl border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="bg-gradient-to-br from-ctem-orange to-[#ff9b64] w-12 h-12 rounded-2xl flex items-center justify-center font-montserrat font-black text-white text-2xl shadow-lg shadow-ctem-orange/20 group-hover:rotate-12 transition-transform">
            C
          </div>
          <div className="flex flex-col">
            <span className="font-montserrat font-black text-xl tracking-tighter leading-none">CTEM 2026</span>
            <span className="text-ctem-turquoise text-[10px] font-black uppercase tracking-[0.3em] mt-1">Tocantins</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6 md:gap-12">
          <div className="hidden lg:flex gap-10 text-[10px] font-black uppercase tracking-[0.3em]">
            <a href="#offer" className="text-white hover:text-ctem-orange transition-colors">Vagas</a>
            <a href="#local" className="text-white hover:text-ctem-orange transition-colors">Local</a>
            <a href="#scientific" className="text-white hover:text-ctem-orange transition-colors">Científico</a>
          </div>
          <a 
            href="#offer" 
            className="bg-ctem-orange text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg shadow-ctem-orange/20"
          >
            Inscrever-se
          </a>
        </div>
      </div>
    </nav>
  );
};
