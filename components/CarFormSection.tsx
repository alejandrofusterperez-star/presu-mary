import React, { useState } from 'react';
import { Send, Loader2, Car } from 'lucide-react';

const CarFormSection: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    modeloCoche: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    const data = new FormData();
    data.set('nombre', formData.nombre);
    data.set('telefono', formData.telefono);
    data.set('modelo_coche', formData.modeloCoche);

    try {
      const response = await fetch('https://formspree.io/f/xzdanwod', {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      
      if (response.ok) {
        setFormState('success');
        setFormData({ nombre: '', telefono: '', modeloCoche: '' });
      } else {
        setFormState('error');
      }
    } catch (error) {
      setFormState('error');
    }
  };

  return (
    <section className="py-32 px-6 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-[#FF6958]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#FF6958]">
            <Car size={32} />
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none text-white mb-4">
            Valora tu <span className="text-[#FF6958]">vehículo</span>
          </h2>
          <p className="text-white/60 text-sm uppercase tracking-widest font-bold">
            Déjanos tus datos y te contactaremos con una oferta.
          </p>
        </div>

        <div className="glass-card rounded-[3rem] p-10 md:p-14 border-white/10 shadow-2xl">
          {formState === 'success' ? (
            <div className="text-center py-10 space-y-6 animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 bg-[#25D366]/20 rounded-full flex items-center justify-center mx-auto text-[#25D366]">
                <Send size={32} />
              </div>
              <h3 className="text-3xl font-black tracking-tight uppercase text-white">¡Solicitud Enviada!</h3>
              <p className="text-white/60 text-xs uppercase font-bold tracking-widest max-w-sm mx-auto">
                Nos pondremos en contacto contigo lo antes posible para valorar tu coche.
              </p>
              <button 
                onClick={() => setFormState('idle')}
                className="mt-8 bg-white/10 text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/20 transition-all"
              >
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] ml-4">Nombre Completo</label>
                  <input 
                    required
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    placeholder="Ej. Juan Pérez"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm font-bold text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF6958] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] ml-4">Teléfono</label>
                  <input 
                    required
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    placeholder="Ej. 600 000 000"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm font-bold text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF6958] transition-colors"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] ml-4">Modelo de Coche</label>
                <input 
                  required
                  type="text"
                  name="modeloCoche"
                  value={formData.modeloCoche}
                  onChange={handleChange}
                  placeholder="Ej. Volkswagen Golf 2019"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-sm font-bold text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF6958] transition-colors"
                />
              </div>

              {formState === 'error' && (
                <p className="text-red-400 text-xs font-bold text-center uppercase tracking-widest">
                  Hubo un error al enviar. Por favor, inténtalo de nuevo.
                </p>
              )}

              <div className="pt-6">
                <button 
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full bg-[#FF6958] text-white py-6 rounded-2xl font-black text-sm uppercase tracking-widest hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-[0_10px_30px_rgba(255,105,88,0.2)]"
                >
                  {formState === 'submitting' ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                  {formState === 'submitting' ? 'ENVIANDO...' : 'SOLICITAR VALORACIÓN'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default CarFormSection;
