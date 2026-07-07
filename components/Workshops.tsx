
import React from 'react';

export const Workshops: React.FC = () => {
  return (
    <section className="py-32 bg-slate-50 text-ctem-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <h2 className="text-[30rem] font-black absolute -right-40 -top-40 leading-none tracking-tighter">CTEM</h2>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-20 reveal-on-scroll">
          <div className="text-ctem-orange font-black text-xs uppercase tracking-[0.4em] mb-4">Vivência Clínica</div>
          <h2 className="font-montserrat text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
            Da Teoria à Prática:<br/><span className="text-ctem-blue">Domine a Técnica</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-xl font-light">
            A medicina se aprende fazendo. Participe de workshops e simulações que elevarão sua confiança técnica e preparem você para o plantão real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          {[
            { icon: '🩺', title: 'Simulação Realística', desc: 'Treinamento prático imersivo com equipamentos de alta tecnologia.' },
            { icon: '🚑', title: 'Emergências Médicas', desc: 'Domine protocolos de trauma e suporte avançado de vida sob pressão.' },
            { icon: '💉', title: 'Suturas e Procedimentos', desc: 'Aperfeiçoamento de técnicas cirúrgicas invasivas essenciais no dia a dia.' }
          ].map((item, i) => (
            <div key={i} className="reveal-on-scroll group bg-white p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(11,20,71,0.05)] border border-slate-100 hover:border-ctem-orange/50 transition-all duration-500 hover:-translate-y-2">
              <div className="text-6xl mb-8 group-hover:scale-125 transition-transform duration-500 block h-16">{item.icon}</div>
              <h3 className="text-2xl font-black mb-4 text-ctem-dark tracking-tight uppercase">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed font-light">{item.desc}</p>
              <div className="mt-8 h-1 w-0 bg-ctem-orange group-hover:w-full transition-all duration-500 rounded-full" />
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-6 reveal-on-scroll" style={{ transitionDelay: '0.3s' }}>
          <button className="flex-1 px-10 py-6 border-2 border-ctem-blue text-ctem-blue font-black rounded-2xl hover:bg-ctem-blue hover:text-white transition-all uppercase tracking-widest text-sm">
            📅 Grade de Horários
          </button>
          <button className="flex-1 px-10 py-6 border-2 border-ctem-blue text-ctem-blue font-black rounded-2xl hover:bg-ctem-blue hover:text-white transition-all uppercase tracking-widest text-sm">
            📄 Edital de Práticas
          </button>
          <button className="flex-[1.5] px-10 py-6 bg-ctem-orange text-white font-black rounded-2xl hover:bg-ctem-dark transition-all shadow-[0_15px_30px_rgba(233,122,63,0.3)] uppercase tracking-widest text-sm">
            🚀 Submeter Proposta de Prática
          </button>
        </div>
      </div>
    </section>
  );
};
