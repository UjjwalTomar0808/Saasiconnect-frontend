import React, { useState } from 'react';
import { Menu, X, Apple } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-saasi-dark text-white border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-saasi-lime rounded flex items-center justify-center">
            <div className="grid grid-cols-2 gap-[2px]">
              <div className="w-1.5 h-1.5 bg-saasi-dark rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-saasi-dark rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-saasi-dark rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-saasi-dark rounded-full"></div>
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight">SAASI</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {['Solution', 'Features', 'Use Cases', 'Pricing', 'Resources'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-saasi-lime transition-colors">
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button className="flex items-center gap-2 bg-saasi-lime hover:bg-green-400 text-saasi-dark font-bold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-green-900/20 text-sm">
            <Apple size={16} fill="currentColor" />
            DOWNLOAD APP
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-saasi-dark border-t border-white/10 px-6 py-6 flex flex-col gap-4 shadow-xl">
           {['Solution', 'Features', 'Use Cases', 'Pricing', 'Resources'].map((item) => (
            <a key={item} href="#" className="text-lg font-medium text-gray-200 hover:text-saasi-lime">
              {item}
            </a>
          ))}
          <button className="flex items-center justify-center gap-2 bg-saasi-lime text-saasi-dark font-bold px-6 py-3 rounded-full w-full mt-4">
            <Apple size={18} fill="currentColor" />
            DOWNLOAD APP
          </button>
        </div>
      )}
    </nav>
  );
};

export default Header;