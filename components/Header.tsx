import React, { useState, useEffect } from 'react';
import { Menu, X, Coins } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 bg-mm-navy shadow-lg border-b border-mm-gold ${
        isScrolled 
          ? 'py-2' 
          : 'py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#" className="flex items-center space-x-3 group">
          <div className={`w-10 h-10 rounded-full border-2 border-mm-gold flex items-center justify-center bg-mm-navy transition-opacity perspective-1000`}>
            <Coins className="text-mm-gold w-6 h-6 animate-flip-slow group-hover:text-white" />
          </div>
          <span className="font-bold text-2xl tracking-wider uppercase text-mm-offwhite">
            Medallion<span className="text-mm-gold">Mint</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex space-x-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="font-bold text-sm uppercase tracking-widest hover:text-mm-gold transition-colors border-b-2 border-transparent hover:border-mm-gold text-mm-offwhite"
            >
              {item.label}
            </a>
          ))}
          <button className="bg-mm-gold text-mm-navy px-4 py-1 font-bold text-sm uppercase rounded-sm hover:bg-white transition-colors shadow-plate">
            Get Quote
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-mm-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-mm-navy border-t border-mm-gold shadow-xl p-6 flex flex-col space-y-4 animate-fade-in">
           {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-mm-offwhite font-bold text-lg uppercase tracking-wider hover:text-mm-gold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button className="w-full bg-mm-gold text-mm-navy py-3 font-bold uppercase mt-4 shadow-plate">
            Get Quote
          </button>
        </div>
      )}
    </header>
  );
};