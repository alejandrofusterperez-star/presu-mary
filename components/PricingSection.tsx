
import React, { useState, useEffect } from 'react';
import { QUOTE_DATA, SERVICES } from '../constants';
import { CreditCard, CheckCircle2, X, Send, PartyPopper, Loader2, MessageCircle, ShieldCheck, HelpCircle, MapPin } from 'lucide-react';

const PricingSection: React.FC = () => {
  const [notification, setNotification] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    const formData = new FormData();
    formData.set('client', 'Mary Peppins');
    formData.set('email', contactEmail);
    formData.set('project', 'MARY PEPPINS - Pack Identidad + Web + Carta');
    formData.set('investment_details', `Pack Completo (3800€)`);
    formData.set('notes', additionalNotes);

    try {
      const response = await fetch('https://formspree.io/f/xjggepra', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      
      if (response.ok) {
        setFormState('success');
      } else {
        setFormState('error');
      }
    } catch (error) {
      setFormState('error');
    }
  };

  return (
    <section id="precio" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Toast Notification */}
      <div className={`fixed top-10 left-1/2 -translate-x-1/2 z-[200] transition-all duration-500 ${notification ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0 pointer-events-none'}`}>
        <div className="bg-white/10 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl">
          <div className="w-2 h-2 rounded-full bg-[#FF6958] animate-pulse"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">{notification}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-white text-sm max-w-lg mx-auto uppercase tracking-widest font-bold italic">Selección de activos digitales para Mary Peppins.</p>
        </div>

        <div className="space-y-6">
          <p className="text-[10px] font-bold text-white/50 uppercase tracking-[0.3em] mb-4 ml-2 text-center md:text-left">Pack Integral</p>
          
          {/* Pack Item */}
          <div 
            className="glass-card rounded-[2.5rem] p-10 flex flex-col md:flex-row justify-between items-center transition-all duration-500 border-white/30 ring-1 ring-white/10 bg-white/[0.05] gap-6"
            style={{ borderColor: `${SERVICES[0].color}77` }}
          >
            <div className="flex items-center gap-6">
              <div 
                className="w-14 h-14 rounded-full flex items-center justify-center transition-all text-white shadow-lg"
                style={{ backgroundColor: SERVICES[0].color, boxShadow: `0 0 20px ${SERVICES[0].glowColor}` }}
              >
                <ShieldCheck size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">IDENTIDAD + WEB + CARTA</h3>
                <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Solución completa para restaurante</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <div className="text-6xl md:text-8xl font-black tracking-tighter text-[#FF6958] drop-shadow-[0_0_30px_rgba(255,105,88,0.3)]">3800€</div>
              <div className="text-[12px] text-white/50 font-bold uppercase tracking-[0.2em] mt-2">IVA no incluido *</div>
            </div>
          </div>

          {/* Conditions Note Box */}
          <div className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 space-y-6">
            <div className="flex items-center gap-3 text-white/80">
              <HelpCircle size={20} className="text-[#FF6958]" />
              <p className="text-[11px] font-black uppercase tracking-widest">Condiciones de Propuesta</p>
            </div>
            <p className="text-[11px] leading-relaxed text-white uppercase font-bold tracking-[0.1em]">
              * Consultar condiciones de precio. Esta propuesta tiene una validez de 15 días naturales. El inicio del proyecto requiere la aceptación del presupuesto y el abono del 50% en concepto de reserva.
            </p>
          </div>

          <div className="pt-10 flex justify-center">
             <button 
                onClick={() => setIsConfirming(true)}
                className="w-full max-w-md bg-white text-black py-8 rounded-full font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
              >
                <CreditCard size={20} />
                Aceptar Propuesta
              </button>
          </div>
        </div>

        {/* Confirmation Modal */}
        {isConfirming && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center px-6">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => formState !== 'submitting' && setIsConfirming(false)}></div>
            <div className="relative w-full max-w-xl glass-card rounded-[3.5rem] p-10 md:p-14 overflow-hidden border-white/10 shadow-[0_0_120px_rgba(255,105,88,0.1)] animate-in zoom-in-95 duration-500">
              
              {formState === 'success' ? (
                <div className="text-center py-10 space-y-8 animate-in zoom-in-90 duration-700">
                  <div className="w-24 h-24 bg-[#FF6958] rounded-full flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(255,105,88,0.4)]">
                    <PartyPopper size={48} className="text-white" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-4xl font-black tracking-tight uppercase leading-none text-white">¡Recibido!</h3>
                    <p className="text-white text-xs leading-relaxed max-w-xs mx-auto uppercase font-bold tracking-[0.2em]">
                      Hemos enviado tu solicitud a digency. En menos de 24h contactaremos contigo para planificar el arranque del proyecto de Mary Peppins.
                    </p>
                  </div>
                  <button onClick={() => setIsConfirming(false)} className="bg-white text-black px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">Cerrar</button>
                </div>
              ) : (
                <div className="space-y-10">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-bold text-[#FF6958] uppercase tracking-[0.5em] mb-3">digency x MARY PEPPINS</p>
                      <h3 className="text-4xl font-black tracking-tighter uppercase leading-none text-white">Aceptar<br/>Propuesta.</h3>
                    </div>
                    <button onClick={() => setIsConfirming(false)} className="p-3 bg-white/5 rounded-full text-white/40 hover:text-white transition-colors">
                      <X size={20} />
                    </button>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="space-y-6">
                      <input 
                        required
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="TU EMAIL PROFESIONAL"
                        className="w-full bg-white/5 border border-white/20 rounded-2xl py-6 px-8 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#FF6958] transition-colors placeholder:text-white/40 text-white"
                      />
                    </div>

                    <div className="relative group">
                      <textarea 
                        value={additionalNotes}
                        onChange={(e) => setAdditionalNotes(e.target.value)}
                        placeholder="¿ALGÚN DETALLE EXTRA SOBRE LAS SESIONES O EL PROYECTO?"
                        rows={4}
                        className="w-full bg-white/5 border border-white/20 rounded-[2.5rem] py-6 px-8 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#FF6958] transition-colors resize-none placeholder:text-white/40 leading-relaxed text-white"
                      />
                      <div className="absolute right-6 bottom-6 text-white/30 group-focus-within:text-[#FF6958] transition-colors">
                        <MessageCircle size={20} />
                      </div>
                    </div>

                    <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5">
                        <p className="text-[9px] font-bold text-white/40 uppercase tracking-[0.3em] mb-2">Servicios Incluidos</p>
                        <ul className="space-y-2">
                           <li className="text-[10px] font-bold text-white uppercase tracking-widest">• Logotipo (Básico)</li>
                           <li className="text-[10px] font-bold text-white uppercase tracking-widest">• Web (Premium Funcional)</li>
                           <li className="text-[10px] font-bold text-white uppercase tracking-widest">• Carta (Diseño Gráfico)</li>
                        </ul>
                    </div>

                    <button 
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="w-full bg-[#FF6958] text-white py-8 rounded-full font-black text-xs uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50 shadow-[0_20px_40px_rgba(255,105,88,0.2)]"
                    >
                      {formState === 'submitting' ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                      {formState === 'submitting' ? 'PROCESANDO...' : `SOLICITAR ARRANQUE`}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PricingSection;
