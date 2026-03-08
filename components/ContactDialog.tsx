
import React from 'react';
import { X, Mail, MessageSquare } from 'lucide-react';

interface ContactDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactDialog: React.FC<ContactDialogProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center px-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative w-full max-w-sm glass-card rounded-[3rem] p-10 overflow-hidden border-[#FF6958]/20 shadow-2xl animate-in zoom-in-95 duration-500">
        <button onClick={onClose} className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors">
          <X size={20} />
        </button>

        <div className="text-center mb-10">
          <p className="text-[10px] font-bold text-[#FF6958] uppercase tracking-[0.4em] mb-3">Contacto Directo</p>
          <h3 className="text-2xl font-black tracking-tighter uppercase leading-tight text-white">¿Hablamos con <br/>digency?</h3>
        </div>

        <div className="space-y-4">
          <a 
            href="mailto:info@digency.es"
            className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-[#FF6958]/30 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#FF6958]/20 group-hover:text-[#FF6958] transition-colors">
                <Mail size={18} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Email</p>
                <p className="text-xs font-bold text-white">info@digency.es</p>
              </div>
            </div>
          </a>

          <a 
            href="https://wa.me/34623283345" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-[#25D366]/30 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#25D366]/20 group-hover:text-[#25D366] transition-colors">
                <MessageSquare size={18} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">WhatsApp</p>
                <p className="text-xs font-bold text-white">+34 623 28 33 45</p>
              </div>
            </div>
          </a>
        </div>

        <p className="mt-8 text-[9px] text-white uppercase font-bold tracking-[0.2em] text-center opacity-40">
          Atención de Lunes a Viernes
        </p>
      </div>
    </div>
  );
};

export default ContactDialog;
