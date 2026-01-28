
import React from 'react';
import { Mail, Phone, Globe, Facebook, Twitter, Instagram, Stethoscope } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white">
                <Stethoscope size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-montserrat font-black text-xl tracking-tighter leading-none">ISACON TG</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Karimnagar 2026</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Official conference of the Indian Society of Anaesthesiologists, Telangana State Branch. Bringing together the best minds in anaesthesia and critical care.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-all"><Instagram size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Conference</a></li>
              <li><a href="#scientific" className="hover:text-white transition-colors">Scientific Program</a></li>
              <li><a href="#register" className="hover:text-white transition-colors">Registration Details</a></li>
              <li><a href="#landmarks" className="hover:text-white transition-colors">Explore Karimnagar</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-teal-500 shrink-0" />
                <span>info@tgisacon2026.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-teal-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-3">
                <Globe size={18} className="text-teal-500 shrink-0" />
                <span>www.tgisacon2026.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Organizing Committee</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              ISA Telangana State Branch & ISA Karimnagar City Branch.
            </p>
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
              <p className="text-xs font-bold text-teal-500 uppercase mb-1">Organizing Secretary</p>
              <p className="font-bold text-white">Dr. K. Srinivas Rao</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-xs font-medium">
          <p>© 2026 11th ISACON TG. All rights reserved. Designed for the Medical Community.</p>
        </div>
      </div>
    </footer>
  );
};
