
import React from 'react';

export const Logos: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="space-y-20">
          <div className="text-center">
            <h3 className="text-slate-400 font-bold uppercase tracking-[0.3em] text-xs mb-10">Realização</h3>
            <div className="flex justify-center items-center gap-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
               <div className="flex items-center gap-4 text-ctem-blue">
                 <div className="w-16 h-16 bg-ctem-blue text-white rounded-2xl flex items-center justify-center font-montserrat font-black text-2xl">CT</div>
                 <span className="font-montserrat font-black text-3xl tracking-tighter">CTEM 2026</span>
               </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-slate-400 font-bold uppercase tracking-[0.3em] text-xs mb-10">Patrocínio</h3>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-12 w-32 bg-slate-200 rounded-lg animate-pulse grayscale opacity-40" />
              ))}
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-slate-400 font-bold uppercase tracking-[0.3em] text-xs mb-10">Parceiros</h3>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-8 w-24 bg-slate-200 rounded-lg animate-pulse grayscale opacity-40" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
