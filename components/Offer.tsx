
import React from 'react';

export const Offer: React.FC = () => {
  return (
    <section id="offer" className="py-32 bg-ctem-navy-light relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-ctem-orange/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-ctem-turquoise/5 blur-[120px] rounded-full" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20 reveal-on-scroll">
          <h2 className="font-montserrat text-4xl md:text-7xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
            Acesso Exclusivo:<br/><span className="text-ctem-orange">Lote Promocional</span>
          </h2>
          <p className="text-blue-100/70 font-medium text-xl max-w-2xl mx-auto italic">
            Sua aprovação na residência começa com as escolhas que você faz hoje.
          </p>
        </div>

        <div className="max-w-3xl mx-auto reveal-on-scroll" style={{ transitionDelay: '0.2s' }}>
          <div className="glass-premium rounded-[3rem] p-10 md:p-20 border-2 border-ctem-orange/30 shadow-[0_0_80px_rgba(233,122,63,0.15)] relative overflow-hidden group hover:border-ctem-orange transition-all duration-700">
            
            {/* Pulsing Orange Highlight */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-ctem-orange/20 blur-3xl animate-pulse" />

            <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-ctem-orange to-[#ff9b64] text-white px-10 py-3 rounded-b-3xl font-black text-xs uppercase tracking-[0.3em] shadow-xl">
              Lote de Lançamento
            </div>

            <div className="space-y-10 mb-16">
              {[
                { title: 'Full Pass CTEM', desc: 'Acesso total aos 3 dias de imersão presencial e palestras.' },
                { title: 'Certificado Validado', desc: 'Horas extracurriculares essenciais para a Residência Médica.' },
                { title: 'Networking High-Level', desc: 'Conexão direta com palestrantes e alunos de todo o Brasil.' }
              ].map((benefit, i) => (
                <div key={i} className="flex gap-6 group/item">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-ctem-orange to-[#ff9b64] flex items-center justify-center text-white shadow-lg group-hover/item:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <div>
                    <h3 className="text-white font-black text-2xl tracking-tight mb-1">{benefit.title}</h3>
                    <p className="text-blue-100/50 text-base leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-orange rounded-3xl p-8 border border-ctem-orange/30 mb-16 flex flex-col sm:flex-row items-center gap-6 group/bonus hover:bg-ctem-orange/20 transition-colors">
              <div className="text-6xl animate-bounce">🎁</div>
              <div className="text-center sm:text-left">
                <h4 className="text-ctem-orange font-black uppercase text-xs tracking-[0.4em] mb-2">Super Bônus</h4>
                <p className="text-white font-black text-2xl leading-none">
                  KIT CONGRESSISTA EXCLUSIVO
                </p>
                <p className="text-blue-100/40 text-sm mt-3 font-medium">
                  Válido apenas para este lote. Pasta, Bloco, Caneta Premium e Brindes exclusivos.
                </p>
              </div>
            </div>

            <div className="text-center relative">
              <p className="text-white/30 line-through text-2xl font-bold mb-4">De R$ 497,00</p>
              <div className="flex items-center justify-center gap-4 mb-8">
                <span className="text-3xl font-black text-ctem-orange mt-4 uppercase tracking-tighter">por apenas</span>
                <div className="flex items-baseline">
                  <span className="text-4xl font-black text-white mr-2">R$</span>
                  <span className="text-9xl font-black text-white tracking-tighter leading-none text-glow-orange">179</span>
                  <span className="text-3xl font-black text-white">,00</span>
                </div>
              </div>
              <p className="text-ctem-turquoise font-black text-sm mb-12 uppercase tracking-[0.2em]">Pagamento Facilitado: Pix, Boleto ou Cartão</p>
              
              <button className="w-full py-8 bg-ctem-orange text-white font-black text-2xl rounded-3xl btn-pulsing-orange hover:scale-[1.03] transition-all uppercase shadow-[0_20px_40px_rgba(233,122,63,0.4)] tracking-widest relative overflow-hidden group/btn">
                <span className="relative z-10">Quero Meu Kit e Meu Ingresso</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-10 transition-opacity" />
              </button>
              
              <div className="mt-12 flex flex-wrap items-center justify-center gap-10 text-[10px] text-white/30 font-black uppercase tracking-[0.2em]">
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-ctem-turquoise" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
                  Ambiente 100% Seguro
                </span>
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-ctem-orange" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>
                  Últimas Vagas Disponíveis
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
