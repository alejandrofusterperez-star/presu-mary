
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onContactClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] px-6 transition-all duration-500 flex justify-between items-center ${
        isScrolled 
          ? 'py-4 bg-black/90 backdrop-blur-xl border-b border-white/10' 
          : 'py-8 bg-transparent'
      }`}
    >
      <div className="flex flex-col">
        <img 
          src="https://digency.es/wp-content/uploads/2022/09/Logo_blanco.png.webp" 
          alt="digency logo" 
          className={`h-8 w-auto cursor-pointer transition-transform duration-500 ${isScrolled ? 'scale-90' : 'scale-100'}`}
          onClick={(e) => handleNavClick(e, 'overview')}
        />
      </div>
      
      <div className="hidden md:flex items-center gap-10">
        <button onClick={(e) => handleNavClick(e, 'overview')} className="text-[10px] font-bold uppercase tracking-widest text-white hover:text-[#FF6958] transition-colors">Resumen</button>
        <button onClick={(e) => handleNavClick(e, 'services')} className="text-[10px] font-bold uppercase tracking-widest text-white hover:text-[#FF6958] transition-colors">Servicios</button>
        <button onClick={(e) => handleNavClick(e, 'precio')} className="text-[10px] font-bold uppercase tracking-widest text-white hover:text-[#FF6958] transition-colors">Inversión</button>
      </div>

      <button 
        onClick={onContactClick}
        className={`border text-white px-6 py-2 rounded-full font-bold text-[10px] uppercase tracking-tighter transition-all ${
          isScrolled 
            ? 'border-[#FF6958] text-[#FF6958] bg-[#FF6958]/5' 
            : 'border-white/20 hover:border-[#FF6958] hover:text-[#FF6958]'
        }`}
      >
        Hablar con digency
      </button>
    </nav>
  );
};

export default Navbar;
