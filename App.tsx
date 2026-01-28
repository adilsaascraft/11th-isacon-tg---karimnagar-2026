
import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  Info, 
  Users, 
  Image as ImageIcon, 
  Mail, 
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Stethoscope
} from 'lucide-react';
import { Hero } from './components/Hero';
import { Countdown } from './components/Countdown';
import { LandmarkGallery } from './components/LandmarkGallery';
import { VenueInfo } from './components/VenueInfo';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col selection:bg-teal-500 selection:text-white">
      <Navbar isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      
      <main className="flex-grow">
        <Hero />
        
        <section id="countdown" className="bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-white text-center text-3xl font-bold mb-12 font-montserrat">
              Countdown to ISACON TG 2026
            </h2>
            <Countdown targetDate="2026-07-03T09:00:00" />
          </div>
        </section>

        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-700 font-semibold text-sm">
                  <Info size={16} />
                  <span>About The Event</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 font-montserrat leading-tight">
                  The <span className="text-purple-700">11th</span> Annual State Conference
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Join the Indian Society of Anaesthesiologists (ISA) Telangana State Branch for three days of academic excellence, hands-on workshops, and networking with leading professionals in the field.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-3xl font-bold text-teal-600">1000+</span>
                    <span className="text-slate-500 font-medium">Expected Delegates</span>
                  </div>
                  <div className="flex flex-col p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-3xl font-bold text-purple-600">50+</span>
                    <span className="text-slate-500 font-medium">Expert Speakers</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-teal-600 transition-all shadow-xl hover:shadow-teal-200 group">
                  Learn More 
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="md:w-1/2 relative">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-100 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-teal-100 rounded-full blur-3xl opacity-60"></div>
                <img 
                  src="https://picsum.photos/seed/med/800/600" 
                  alt="Medical Professional Conference" 
                  className="rounded-3xl shadow-2xl relative z-10 border-8 border-white"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="landmarks" className="py-24 bg-slate-50 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl font-black font-montserrat text-slate-900">Explore Karimnagar</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Karimnagar, the city of granite and heritage, welcomes you with its magnificent landmarks and scenic beauty.
              </p>
            </div>
            <LandmarkGallery />
          </div>
        </section>

        <VenueInfo />

        <section id="register" className="py-24">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-br from-teal-500 to-indigo-600 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden text-center">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Stethoscope size={200} />
              </div>
              <div className="relative z-10 space-y-8">
                <h2 className="text-4xl md:text-6xl font-black font-montserrat">Secure Your Spot Today</h2>
                <p className="text-xl opacity-90 max-w-2xl mx-auto">
                  Be a part of the most anticipated anaesthesiology event in Telangana. Early bird registrations are now open.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <button className="bg-white text-indigo-600 px-10 py-4 rounded-full font-black text-lg hover:bg-slate-100 transition-all shadow-xl">
                    Register Now
                  </button>
                  <button className="bg-indigo-900/40 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-black text-lg hover:bg-indigo-900/60 transition-all">
                    Scientific Program
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
