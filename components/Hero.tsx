
import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('precio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="overview" className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden bg-black">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-80 transition-opacity duration-1000"
        >
          <source src="https://digency.es/wp-content/uploads/2023/03/web-anuncio-digency-2.mp4" type="video/mp4" />
        </video>
        
        {/* Apple-style Gradient Overlays - Optimized for visibility & contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full z-10">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8 animate-in fade-in slide-in-from-left duration-1000">
            <span className="w-8 h-px bg-[#FF6958]"></span>
            <p className="text-[#FF6958] font-bold tracking-[0.2em] uppercase text-[10px]">Propuesta Exclusiva / MARY PEPPINS</p>
          </div>
          <h1 className="text-5xl md:text-8xl font-extrabold leading-[1] tracking-tighter mb-10 animate-in fade-in slide-in-from-bottom duration-1000 delay-200 uppercase">
            PACK BRANDING <br />
            <span className="text-outline">MARY PEPPINS.</span>
          </h1>
          
          <div className="flex items-center gap-8 animate-in fade-in zoom-in duration-1000 delay-600 mt-12">
            <button 
              onClick={scrollToPricing}
              className="bg-[#FF6958] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:brightness-110 hover:scale-105 transition-all flex items-center gap-2 group shadow-[0_20px_40px_rgba(255,105,88,0.2)]"
            >
              Consultar Inversión 
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;