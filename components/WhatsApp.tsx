
import React from 'react';

export const WhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-8 right-8 z-[100] group">
      <div className="absolute right-full mr-6 top-1/2 -translate-y-1/2 bg-white text-ctem-dark px-6 py-3 rounded-2xl text-sm font-black shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 whitespace-nowrap hidden md:block border border-slate-100">
        <span className="text-ctem-orange">Olá!</span> Como podemos ajudar?
      </div>
      <a 
        href="https://wa.me/5563992421841" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_15px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform active:scale-95 flex items-center justify-center relative overflow-hidden group/btn"
        aria-label="WhatsApp"
      >
        <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity" />
        <svg className="w-9 h-9 relative z-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-2.32 0-4.591.899-6.233 2.541-1.642 1.642-2.541 3.913-2.541 6.233 0 1.056.208 2.083.619 3.057L3 21l3.057-.962c.974.411 2.001.619 3.057.619 4.832 0 8.761-3.929 8.761-8.761s-3.929-8.761-8.761-8.761zm4.814 11.232c-.198.557-1.168 1.037-1.613 1.103-.444.067-.889.067-2.618-.633-1.728-.7-2.846-2.454-2.932-2.57-.087-.116-.702-.931-.702-1.777 0-.845.444-1.261.602-1.427.159-.166.348-.208.463-.208.115 0 .23 0 .331.004.111.004.254-.043.398.3.144.343.492 1.196.536 1.282.043.086.072.186.015.3-.057.114-.086.186-.172.286-.086.1-.186.223-.266.301-.086.086-.176.18-.076.353.1.173.443.731.95 1.183.654.582 1.205.762 1.378.848.173.086.273.072.373-.043.1-.115.432-.5.547-.673.115-.173.23-.144.389-.086.159.058 1.009.476 1.182.563.173.086.288.13.332.202.043.072.043.414-.155.97z"/>
        </svg>
        <span className="absolute inset-0 rounded-full border-4 border-[#25D366] animate-ping opacity-25"></span>
      </a>
    </div>
  );
};
