
import React from 'react';
import { TIMELINE } from '../constants';

const TimelineSection: React.FC = () => {
  return (
    <section id="phases" className="py-32 px-6 bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-7xl font-black mb-6 uppercase tracking-tighter">Fases de <br/><span className="text-[#FF6958]">Ejecución.</span></h2>
          <p className="text-sm uppercase tracking-[0.3em] font-bold text-white/30">Metodología ágil orientada a resultados industriales.</p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF6958] via-[#FF6958]/20 to-transparent"></div>

          <div className="space-y-16">
            {TIMELINE.map((step, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-center gap-12 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                <div className="flex-1 w-full">
                  <div className={`p-10 glass-card rounded-[2.5rem] border border-white/5 hover:border-[#FF6958]/30 transition-all duration-500 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <div className={`flex items-center gap-4 mb-4 ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                      <span className="text-[#FF6958] text-xs font-black tracking-[0.3em] uppercase">{step.duration}</span>
                      <span className="w-8 h-px bg-white/10"></span>
                    </div>
                    <h3 className="text-3xl font-bold mb-6 tracking-tight uppercase">{step.phase}</h3>
                    <div className={`flex flex-wrap gap-3 ${idx % 2 === 0 ? 'justify-start' : 'md:justify-end justify-start'}`}>
                      {step.deliverables.map((d, i) => (
                        <span key={i} className="px-4 py-2 rounded-full bg-white/5 text-[10px] font-bold uppercase tracking-widest text-white/40 border border-white/5">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full bg-black border border-white/10 z-10">
                  <div className="w-3 h-3 rounded-full bg-[#FF6958] shadow-[0_0_15px_rgba(255,105,88,0.8)]"></div>
                </div>

                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
