
import React from 'react';

export const Legacy: React.FC = () => {
  return (
    <section id="scientific" className="py-32 bg-ctem-dark relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-ctem-turquoise/5 blur-[120px] rounded-full animate-pulse" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 reveal-on-scroll">
            <div className="text-ctem-turquoise font-black text-xs uppercase tracking-[0.4em] mb-4">Contribuição Científica</div>
            <h2 className="font-montserrat text-4xl md:text-6xl font-black text-white mb-8 uppercase leading-[1.05] tracking-tighter">
              Seu Nome na <br/><span className="text-ctem-orange">História Médica</span>
            </h2>
            <p className="text-blue-100/60 text-xl mb-10 leading-relaxed font-light">
              A Comissão Científica do CTEM 2026 convida você a contribuir com o avanço da ciência. Apresentar um trabalho aqui é uma chancela de autoridade para o seu currículo.
            </p>
            
            <div className="glass-orange border-2 border-ctem-orange/30 rounded-3xl p-8 mb-12 flex items-center justify-between group hover:border-ctem-orange transition-all">
              <div>
                <p className="text-ctem-orange font-black text-3xl tracking-tighter">R$ 45,00</p>
                <p className="text-white font-bold text-xs uppercase tracking-widest mt-1 opacity-50">Taxa de Submissão</p>
              </div>
              <div className="text-right">
                <p className="text-white font-black text-lg">Investimento no Currículo</p>
                <p className="text-blue-100/40 text-xs mt-1">Sua autoridade acadêmica começa aqui.</p>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { n: '1', label: 'Edital nº 1 – Abertura e Normas' },
                { n: '2', label: 'Download do Template Oficial (E-poster)' },
                { n: '3', label: 'Escala de Apresentação' }
              ].map((link, i) => (
                <a key={i} href="#" className="flex items-center gap-5 text-white hover:text-ctem-orange transition-all group bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-ctem-orange/30">
                  <span className="w-12 h-12 rounded-xl bg-ctem-turquoise text-ctem-blue flex items-center justify-center font-black text-xl group-hover:bg-ctem-orange group-hover:text-white transition-colors">{link.n}</span>
                  <span className="font-bold text-lg tracking-tight">{link.label}</span>
                  <svg className="w-6 h-6 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full reveal-on-scroll" style={{ transitionDelay: '0.3s' }}>
            <div className="relative space-y-8 before:absolute before:left-10 before:top-10 before:bottom-10 before:w-1 before:bg-gradient-to-b before:from-ctem-orange before:to-ctem-turquoise before:opacity-20">
              {[
                { title: 'Edital', desc: 'Leia atentamente as normas, prazos de submissão e regras de formatação.' },
                { title: 'Aprovação', desc: 'Seu trabalho passará por uma rigorosa validação por banca acadêmica especializada.' },
                { title: 'Apresentação', desc: 'Apresente seu e-poster digital no sábado pela manhã para congressistas e avaliadores.' }
              ].map((step, i) => (
                <div key={i} className="relative pl-24 group">
                  <div className="absolute left-6 top-4 w-8 h-8 bg-ctem-dark border-4 border-ctem-orange rounded-full z-10 group-hover:scale-125 transition-transform group-hover:bg-ctem-orange shadow-[0_0_15px_rgba(233,122,63,0.5)]" />
                  <div className="glass-premium p-8 rounded-[2rem] border border-white/5 hover:border-ctem-orange/20 transition-all duration-500">
                    <h4 className="text-white font-black text-2xl mb-2 tracking-tight uppercase">{step.title}</h4>
                    <p className="text-blue-100/50 text-base leading-relaxed font-light">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
