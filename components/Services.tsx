
import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { siteContent } from '../siteContent';

const Services: React.FC = () => {
  const { services } = siteContent;

  return (
    <section id={services.id} className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <span className="text-rose-500 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">{services.header}</span>
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">{services.title}</h2>
        <p className="mt-6 text-slate-500 max-w-2xl mx-auto font-medium">{services.description}</p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {services.packages.map((pkg, i) => (
          <div key={i} className={`relative p-1 rounded-[2.5rem] bg-gradient-to-br ${pkg.gradient} hover:scale-105 transition-transform duration-300 shadow-xl`}>
             <div className="bg-white h-full w-full rounded-[2.3rem] p-8 flex flex-col relative overflow-hidden">
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-500 to-rose-500 text-white text-[10px] font-black uppercase py-1 px-6 rounded-bl-xl tracking-widest">
                    Popular
                  </div>
                )}
                
                {/* Video Preview Header */}
                <div className="rounded-2xl overflow-hidden aspect-video mb-6 relative group">
                    <iframe
                        className="w-full h-full pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity"
                        src={`https://www.youtube.com/embed/${pkg.youtubeId}?autoplay=0&mute=1&controls=0&loop=1&playlist=${pkg.youtubeId}`}
                        title={pkg.name}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    ></iframe>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                         <h3 className="text-white font-black text-2xl shadow-sm">{pkg.name}</h3>
                    </div>
                </div>

                <div className="mb-6">
                    <p className="text-slate-500 text-sm mb-4 min-h-[40px]">{pkg.description}</p>
                    <div className="text-3xl font-black text-slate-900">{pkg.price}</div>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {pkg.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm font-bold text-slate-700">
                      <CheckCircle size={18} className="text-rose-500 flex-shrink-0 mt-0.5" /> 
                      <span className="text-xs">{f}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-xl font-black flex items-center justify-center gap-2 transition-all ${pkg.popular ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                  {pkg.cta || "Get Started"} <ArrowRight size={16} />
                </button>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
