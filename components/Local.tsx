
import React from 'react';

export const Local: React.FC = () => {
  return (
    <section id="local" className="relative py-32 overflow-hidden bg-ctem-dark group">
      <div 
        className="absolute inset-0 opacity-30 transition-transform duration-[8000ms] group-hover:scale-110"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&q=80&w=2070')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ctem-dark via-ctem-dark/80 to-ctem-dark" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20 reveal-on-scroll">
          <h2 className="font-montserrat text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
            Infraestrutura de Elite para um Conteúdo de Ponta
          </h2>
          <p className="text-xl text-blue-100/60 max-w-2xl mx-auto font-light">
            Conforto, segurança e acessibilidade. O evento acontece no coração de Palmas, proporcionando uma experiência imersiva única.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 reveal-on-scroll" style={{ transitionDelay: '0.2s' }}>
          <div className="glass-premium p-10 rounded-[2.5rem] border border-ctem-orange/10 flex flex-col md:flex-row items-center gap-8 group hover:border-ctem-orange/40 transition-all duration-500">
            <div className="bg-ctem-orange/20 p-6 rounded-3xl group-hover:bg-ctem-orange group-hover:text-white transition-all duration-500 text-ctem-orange">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            </div>
            <div className="text-center md:text-left">
              <p className="text-ctem-orange font-black uppercase text-xs tracking-[0.3em] mb-2">Localização Estratégica</p>
              <h3 className="text-white font-black text-3xl mb-1 tracking-tight">Capim Dourado Shopping</h3>
              <p className="text-blue-100/40 text-sm font-bold uppercase tracking-widest">Palmas / Tocantins</p>
            </div>
          </div>
          
          <div className="glass-premium p-10 rounded-[2.5rem] border border-ctem-turquoise/10 flex flex-col md:flex-row items-center gap-8 group hover:border-ctem-turquoise/40 transition-all duration-500">
            <div className="bg-ctem-turquoise/20 p-6 rounded-3xl group-hover:bg-ctem-turquoise group-hover:text-ctem-blue transition-all duration-500 text-ctem-turquoise">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            </div>
            <div className="text-center md:text-left">
              <p className="text-ctem-turquoise font-black uppercase text-xs tracking-[0.3em] mb-2">Reserve sua Agenda</p>
              <h3 className="text-white font-black text-3xl mb-1 tracking-tight">06, 07 e 08 de Novembro</h3>
              <p className="text-blue-100/40 text-sm font-bold uppercase tracking-widest">Sexta a Domingo • 2026</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
