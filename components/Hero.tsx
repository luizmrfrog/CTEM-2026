
import React, { useState, useEffect } from 'react';

export const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const target = new Date();
    target.setDate(target.getDate() + 3);
    const interval = setInterval(() => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60)
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-ctem-dark">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid z-0" />
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-ctem-orange/10 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-ctem-turquoise/10 blur-[100px] rounded-full animate-float" />
      
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-10 transition-transform duration-[10000ms] scale-110 hover:scale-100"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070')` }}
      />
      
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-ctem-dark via-transparent to-ctem-dark" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center md:text-left">
        <div className="max-w-5xl mx-auto md:mx-0 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-orange border border-ctem-orange/40 text-ctem-orange font-bold text-xs uppercase tracking-widest mb-8 animate-glow">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ctem-orange opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ctem-orange"></span>
            </span>
            📍 PALMAS, TOCANTINS • NOV 2026
          </div>
          
          <h1 className="font-montserrat text-5xl md:text-8xl font-black text-white leading-[0.95] mb-8 uppercase tracking-tighter">
            A Revolução da <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ctem-turquoise via-ctem-orange to-ctem-turquoise bg-[length:200%_auto] animate-reveal text-glow-orange">Medicina</span> <br/>
            Chegou ao Tocantins.
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-100/80 mb-12 max-w-3xl leading-relaxed font-light">
            O ensino tradicional já não é suficiente. Junte-se à <span className="text-ctem-orange font-semibold">nova geração de médicos líderes</span> no maior encontro científico do estado. Garanta seu certificado, amplie seu networking e domine o futuro da profissão.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-10">
            <a 
              href="#offer" 
              className="w-full md:w-auto px-12 py-6 bg-ctem-turquoise text-ctem-blue font-black text-xl rounded-2xl transition-all hover:scale-105 hover:bg-white active:scale-95 shadow-2xl shadow-ctem-turquoise/20 uppercase tracking-widest text-center"
            >
              Garantir Minha Vaga
            </a>

            <div className="flex flex-col items-center md:items-start glass-light p-4 rounded-2xl border border-white/5 px-8">
              <span className="text-ctem-orange text-[10px] font-black uppercase tracking-[0.3em] mb-3">Virada de Lote em:</span>
              <div className="flex gap-6 font-montserrat">
                {[
                  { val: timeLeft.days, label: 'Dias' },
                  { val: timeLeft.hours, label: 'Horas' },
                  { val: timeLeft.minutes, label: 'Mins' }
                ].map((unit, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex flex-col items-center">
                      <span className="text-3xl font-black text-white leading-none tracking-tighter">{unit.val.toString().padStart(2, '0')}</span>
                      <span className="text-[10px] text-ctem-turquoise font-bold uppercase mt-1">{unit.label}</span>
                    </div>
                    {idx < 2 && <span className="text-2xl text-ctem-orange/50 font-black">:</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 hover:opacity-100 transition-opacity cursor-pointer">
        <span className="text-[10px] uppercase font-black tracking-widest">Descubra mais</span>
        <div className="w-6 h-10 border-2 border-ctem-orange rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-ctem-orange rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};
