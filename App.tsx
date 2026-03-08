
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import PricingSection from './components/PricingSection';
import CarFormSection from './components/CarFormSection';
import ContactDialog from './components/ContactDialog';
import { ChevronUp } from 'lucide-react';

const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative bg-black min-h-screen selection:bg-[#FF6958]/30 selection:text-white">
      <Navbar onContactClick={() => setIsContactOpen(true)} />
      
      <main>
        <Hero />
        
        <div className="max-w-6xl mx-auto h-px bg-white/5"></div>
        
        <ServicesSection />
        
        <div className="max-w-6xl mx-auto h-px bg-white/5"></div>

        <div className="py-24 bg-white text-black overflow-hidden flex items-center h-40">
           <div className="animate-marquee whitespace-nowrap text-7xl font-black uppercase tracking-tighter opacity-10 flex gap-12 text-black">
             {Array(10).fill(0).map((_, i) => (
               <span key={i}>digency x Mary Peppins • Identidad Visual • Web Premium • Carta Digital • Custom Design • Gastronomy Sessions •</span>
             ))}
           </div>
           <style>{`
             @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
             .animate-marquee { animation: marquee 60s linear infinite; }
           `}</style>
        </div>
        
        <PricingSection />
        
        <CarFormSection />
      </main>

      <footer className="py-32 px-6 border-t border-white/5 bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-20">
          <div>
             <img 
               src="https://digency.es/wp-content/uploads/2022/09/Logo_blanco.png.webp" 
               alt="digency logo" 
               className="h-10 w-auto mb-8"
             />
             <p className="text-white max-w-xs mb-10 text-sm leading-relaxed uppercase tracking-widest font-bold italic opacity-60">Diseñando experiencias digitales de alto impacto.</p>
             <a href="mailto:info@digency.es" className="text-xl font-bold border-b border-white/10 pb-2 hover:border-[#FF6958] hover:text-[#FF6958] transition-all text-white">info@digency.es</a>
          </div>
          <div className="grid grid-cols-2 gap-20 text-[10px] font-bold uppercase tracking-widest">
            <div>
              <p className="text-[#FF6958] mb-6">Social</p>
              <ul className="space-y-4 text-white opacity-60">
                <li><a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Instagram</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[#FF6958] mb-6">Legal</p>
              <ul className="space-y-4 text-white opacity-60">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Privacidad</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Cookies</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-32 pt-12 border-t border-white/5 flex justify-between items-center text-[9px] font-bold text-white uppercase tracking-[0.5em] opacity-30">
          <span>digency creative agency</span>
          <span>© 2024 Madrid x Berlin x Barcelona x Mary Peppins</span>
        </div>
      </footer>

      {/* Floating Action for Contact */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100]">
        <button 
          onClick={() => setIsContactOpen(true)}
          className="glass-card h-12 px-6 flex items-center gap-4 rounded-full shadow-2xl hover:bg-white/10 transition-all group"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#FF6958] animate-pulse"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">Hablar con digency</span>
          <ChevronUp size={12} className="text-white/40 group-hover:translate-y-[-2px] transition-transform" />
        </button>
      </div>

      <ContactDialog isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
};

export default App;
