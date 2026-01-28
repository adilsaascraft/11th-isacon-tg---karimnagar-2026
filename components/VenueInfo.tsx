
import React from 'react';
import { MapPin, Navigation, Car, Hotel } from 'lucide-react';

export const VenueInfo: React.FC = () => {
  return (
    <section id="venue" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-black font-montserrat text-slate-900 leading-tight">
                Prathima Institute of <br/>
                <span className="text-teal-600 underline decoration-purple-600 decoration-4 underline-offset-8">Medical Sciences</span>
              </h2>
              <p className="text-lg text-slate-600">
                PIMS Karimnagar is a premier medical educational institution with world-class infrastructure and state-of-the-art facilities, providing an ideal academic environment for the conference.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                <Hotel className="text-purple-600" size={24} />
                <h4 className="font-bold text-slate-900">Accomodation</h4>
                <p className="text-sm text-slate-500">Special rates for delegates at partner hotels nearby.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                <Navigation className="text-teal-600" size={24} />
                <h4 className="font-bold text-slate-900">Location</h4>
                <p className="text-sm text-slate-500">Nagnur Road, Karimnagar, Telangana 505417.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all">
                <MapPin size={20} />
                Open in Maps
              </button>
              <button className="flex items-center gap-2 text-slate-600 font-bold hover:text-teal-600 transition-colors">
                <Car size={20} />
                Parking Info
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 w-full h-[400px] md:h-[500px] bg-slate-200 rounded-[3rem] overflow-hidden shadow-2xl relative">
            {/* Mock Map View */}
            <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
               <div className="text-center p-8 space-y-4">
                 <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <MapPin size={32} />
                 </div>
                 <p className="text-slate-500 font-bold">Interactive Map Component Loading...</p>
                 <img src="https://picsum.photos/seed/map/800/800" alt="Map View" className="absolute inset-0 w-full h-full object-cover opacity-50" />
               </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl flex items-center justify-between">
              <div>
                <p className="text-xs font-black uppercase text-slate-400 tracking-wider">Conference Venue</p>
                <p className="text-sm font-bold text-slate-800">PIMS, Karimnagar Main Auditorium</p>
              </div>
              <div className="bg-teal-500 text-white p-2 rounded-lg">
                <Navigation size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
