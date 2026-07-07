
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ctem-blue pt-20 pb-10 text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-20">
          <div className="space-y-6">
             <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white text-ctem-blue rounded-xl flex items-center justify-center font-montserrat font-black text-xl">CT</div>
              <span className="font-montserrat font-black text-2xl tracking-tighter">CTEM 2026</span>
            </div>
            <p className="text-blue-100/60 leading-relaxed max-w-sm">
              O maior congresso médico do Tocantins focado em elevar o nível da prática e formação médica no Norte do país.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="font-montserrat font-black text-xl uppercase tracking-tight">Suporte ao Congressista</h4>
            <p className="text-blue-100/60 text-sm">Ficou com alguma dúvida ou precisa de condições para caravanas? Nossa equipe está pronta para atendê-lo.</p>
            <div className="space-y-4">
              <a href="tel:63992421841" className="flex items-center gap-3 text-ctem-turquoise hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                (63) 99242-1841
              </a>
              <a href="mailto:adm@medassina.com.br" className="flex items-center gap-3 text-ctem-turquoise hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                adm@medassina.com.br
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-montserrat font-black text-xl uppercase tracking-tight">Newsletter</h4>
            <p className="text-blue-100/60 text-sm">Receba atualizações exclusivas sobre a grade científica.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Seu melhor e-mail" className="bg-white/10 border border-white/10 rounded-lg px-4 py-2 flex-grow focus:outline-none focus:border-ctem-turquoise" />
              <button className="bg-ctem-turquoise text-ctem-blue px-4 py-2 rounded-lg font-bold">OK</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-blue-100/40 uppercase font-bold tracking-[0.2em]">
          <p>CTEM 2026 © Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Políticas</a>
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">LGPD</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
