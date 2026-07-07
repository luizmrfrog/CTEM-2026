
import React from 'react';

export const Manifesto: React.FC = () => {
  return (
    <section className="py-32 bg-white text-ctem-dark overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-ctem-dark to-transparent opacity-5" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-3/5 space-y-10 reveal-on-scroll">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 bg-ctem-blue/5 text-ctem-blue font-black tracking-[0.3em] text-[10px] uppercase rounded-md mb-2">
                O Maior Congresso Médico do Norte do Brasil
              </div>
              <h2 className="font-montserrat text-4xl md:text-6xl font-black leading-[1.1] text-ctem-dark tracking-tighter uppercase">
                Não é apenas um congresso.<br/>É o seu <span className="text-ctem-orange relative italic">diferencial competitivo<span className="absolute bottom-0 left-0 w-full h-3 bg-ctem-orange/20 -z-10"></span></span>.
              </h2>
            </div>
            
            <div className="space-y-8 text-xl text-slate-500 leading-relaxed font-light">
              <p>
                O mercado médico está saturado de diplomas, mas carente de excelência. Enquanto faculdades novas abrem todos os dias com performance questionável, a exigência do mercado e das residências só aumenta.
              </p>
              <div className="p-8 border-l-4 border-ctem-orange bg-slate-50 rounded-r-2xl">
                <p className="font-bold text-ctem-dark text-2xl italic">
                  "O CTEM 2026 foi desenhado para ser o divisor de águas na sua formação. É o portal onde a tecnologia, a inovação e a ciência se encontram para transformar a forma como a medicina é praticada."
                </p>
              </div>
              <p>
                Reunimos no Capim Dourado Shopping os palestrantes mais renomados do Brasil. Você terá acesso ao que há de mais avançado em tecnologia médica sem precisar sair de Palmas.
              </p>
              <p className="text-ctem-blue font-black uppercase tracking-tight flex items-center gap-4">
                <span className="w-12 h-[2px] bg-ctem-orange"></span>
                Esteja preparado para enfrentar o mercado. Esteja na linha de frente.
              </p>
            </div>
          </div>

          <div className="lg:w-2/5 relative reveal-on-scroll" style={{ transitionDelay: '0.2s' }}>
            <div className="absolute -inset-8 bg-ctem-orange/10 rounded-full blur-3xl opacity-50 animate-pulse" />
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(11,20,71,0.2)]">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=1200" 
                alt="Estudante de medicina" 
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ctem-dark/40 to-transparent" />
            </div>
            
            {/* Elegant Glass Floating Badge */}
            <div className="absolute -bottom-8 -left-12 z-20 glass-premium p-8 rounded-[2rem] shadow-2xl flex items-center gap-5 border border-ctem-orange/20 animate-float">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-ctem-orange to-[#ff9b64] flex items-center justify-center text-white shadow-lg">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
              </div>
              <div>
                <p className="text-white font-black text-xl leading-none">Certificado</p>
                <p className="text-ctem-orange/80 text-xs font-bold uppercase mt-2 tracking-widest">Válido em todo Brasil</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
