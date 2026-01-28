
import React from 'react';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-purple-50 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-teal-50 skew-x-12 -translate-x-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-3/5 text-center lg:text-left space-y-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 mb-4">
              <img src="https://picsum.photos/seed/isa1/80/80" alt="ISA Logo" className="rounded-full border-4 border-white shadow-md" />
              <img src="https://picsum.photos/seed/isa2/80/80" alt="ISA TS Logo" className="rounded-full border-4 border-white shadow-md" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-500 font-montserrat flex items-center justify-center lg:justify-start gap-2">
                11<sup className="text-sm">th</sup> <span className="text-purple-700">Annual Conference</span>
              </h2>
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black font-montserrat leading-none tracking-tighter">
                <span className="text-purple-900">ISA</span>
                <span className="text-teal-500">CON</span>
                <span className="text-slate-800"> TG</span>
              </h1>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-4">
                <span className="text-3xl md:text-4xl font-bold text-slate-700 uppercase tracking-widest font-montserrat">
                  Karimnagar <span className="text-purple-600">2026</span>
                </span>
                <div className="hidden sm:block h-10 w-px bg-slate-300"></div>
                <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
                  <div className="w-12 h-1 bg-teal-500 rounded-full"></div>
                  <img src="https://cdn-icons-png.flaticon.com/512/822/822143.png" alt="syringe" className="w-6 h-6 grayscale" />
                  <div className="w-12 h-1 bg-purple-500 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 group hover:border-purple-200 transition-colors">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-all">
                  <Calendar size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Dates</h3>
                  <p className="text-slate-600 font-medium">3<sup>rd</sup>, 4<sup>th</sup> & 5<sup>th</sup> July 2026</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 group hover:border-teal-200 transition-colors">
                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl group-hover:bg-teal-600 group-hover:text-white transition-all">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Venue</h3>
                  <p className="text-slate-600 font-medium line-clamp-2">Prathima Institute of Medical Sciences</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4">
              <button className="px-10 py-4 bg-purple-700 text-white rounded-full font-black text-lg shadow-2xl shadow-purple-300 hover:bg-purple-800 hover:-translate-y-1 transition-all">
                Register Today
              </button>
              <a href="http://www.tgisacon2026.com" className="flex items-center gap-2 text-slate-500 font-bold hover:text-teal-600 transition-colors text-lg">
                www.tgisacon2026.com
                <ExternalLink size={18} />
              </a>
            </div>
          </div>

          <div className="lg:w-2/5 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white">
                <img src="https://picsum.photos/seed/krim1/400/400" alt="Bridge" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-2xl -rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white mt-12">
                <img src="https://picsum.photos/seed/krim2/400/400" alt="Heritage" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="aspect-video w-full bg-slate-200 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img src="https://picsum.photos/seed/krim3/600/400" alt="Dam" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
