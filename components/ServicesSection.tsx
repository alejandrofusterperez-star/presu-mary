
import React from 'react';
import { SERVICES } from '../constants';
import { Check, ChevronDown } from 'lucide-react';

const ServicesSection: React.FC = () => {
  return (
    <div id="services">
      {SERVICES.map((service, index) => (
        <section 
          key={service.id} 
          className={`relative min-h-screen py-32 px-6 flex flex-col justify-center overflow-hidden border-b border-white/5 ${index % 2 === 0 ? 'bg-black' : 'bg-[#0a0a0a]'}`}
          style={{ '--accent-service': service.color } as React.CSSProperties}
        >
          {/* Background Ambient Glow */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px] pointer-events-none"
            style={{ backgroundColor: service.color }}
          ></div>

          <div className="max-w-4xl mx-auto w-full relative z-10">
            <div className="flex flex-col items-center text-center space-y-12">
              
              {/* Text Side */}
              <div className="space-y-10 w-full">
                <div className="flex justify-center items-center gap-4">
                  <div 
                    className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] border shadow-lg"
                    style={{ borderColor: `${service.color}33`, color: service.color, backgroundColor: `${service.color}11` }}
                  >
                    {service.tag}
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-6xl md:text-9xl font-black tracking-tighter leading-none uppercase">
                    {service.id === 'logotipo' ? (
                      <>VISUAL <br /><span style={{ color: service.color }}>IDENTITY.</span></>
                    ) : service.id === 'web-premium' ? (
                      <>DIGITAL <br /><span style={{ color: service.color }}>EXPERIENCE.</span></>
                    ) : (
                      <>GRAPHIC <br /><span style={{ color: service.color }}>DESIGN.</span></>
                    )}
                  </h2>
                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white">{service.title}</h3>
                </div>

                <p className="text-white text-lg md:text-2xl leading-relaxed max-w-2xl mx-auto italic font-light">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 max-w-3xl mx-auto">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-4 group justify-center sm:justify-start">
                      <div className="mt-1 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity" style={{ color: service.color }}>
                        <Check size={16} />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-white leading-relaxed group-hover:text-[#FF6958] transition-colors text-left">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Scroll Indicator for next section */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
            <ChevronDown size={24} />
          </div>
        </section>
      ))}
    </div>
  );
};

export default ServicesSection;
