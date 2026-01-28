
import React from 'react';
import { Menu, X, Stethoscope } from 'lucide-react';

interface NavbarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isOpen, setIsOpen }) => {
  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Landmarks', href: '#landmarks' },
    { label: 'Venue', href: '#venue' },
    { label: 'Register', href: '#register' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white shadow-lg">
              <Stethoscope size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-montserrat font-black text-xl tracking-tighter leading-none">ISACON TG</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Karimnagar 2026</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                className="font-semibold text-slate-600 hover:text-purple-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button className="bg-purple-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-200">
              Register
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 py-6 px-4 space-y-4 shadow-xl">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="block text-lg font-bold text-slate-700 hover:text-purple-600 py-2"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold">
            Register Now
          </button>
        </div>
      )}
    </nav>
  );
};
