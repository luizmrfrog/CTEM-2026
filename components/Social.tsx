
import React from 'react';

export const Social: React.FC = () => {
  return (
    <section className="py-32 bg-white text-ctem-dark">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-20 reveal-on-scroll">
          <div className="text-ctem-orange font-black text-xs uppercase tracking-[0.4em] mb-4">Experiências Reais</div>
          <h2 className="font-montserrat text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
            Quem viveu a experiência, <span className="text-ctem-blue">Recomenda.</span>
          </h2>
          <p className="text-slate-500 text-xl font-light">
            Veja o depoimento de quem já transformou sua carreira nos nossos eventos anteriores.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 reveal-on-scroll" style={{ transitionDelay: '0.2s' }}>
          {[1, 2, 3].map((item) => (
            <div key={item} className="aspect-video bg-slate-100 rounded-[2.5rem] overflow-hidden relative group cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              <img 
                src={`https://picsum.photos/seed/${item + 50}/800/450`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" 
                alt="Depoimento"
              />
              <div className="absolute inset-0 bg-ctem-dark/40 group-hover:bg-ctem-dark/20 transition-colors flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-ctem-orange transition-all duration-500">
                  <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-premium rounded-2xl text-white opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 duration-500 border border-white/10">
                <p className="font-black text-sm uppercase tracking-widest">Depoimento Exclusivo</p>
                <p className="text-blue-100/60 text-xs mt-1">Acadêmico de Medicina - 10º Período</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
