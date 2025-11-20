import React from 'react';
import { Button } from './ui/Button';
import { Star } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 blueprint-bg opacity-30 -z-10"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-mm-gold/10 to-transparent -z-10"></div>
      
      {/* Animated Gears Background */}
      <div className="absolute -left-20 top-40 opacity-10 animate-spin-slow -z-10 text-mm-navy">
        <SettingsIcon size={300} />
      </div>
      <div className="absolute -right-20 bottom-20 opacity-10 animate-spin-reverse-slow -z-10 text-mm-navy">
        <SettingsIcon size={400} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="space-y-8 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-mm-gold/20 border border-mm-gold px-4 py-1 rounded-full mx-auto">
            <Star className="w-4 h-4 text-mm-gold fill-current" />
            <span className="text-mm-navy font-bold text-xs tracking-widest uppercase">Over 25 Years of Excellence</span>
          </div>
          
          <h1 className="font-black text-5xl md:text-7xl leading-tight text-mm-navy drop-shadow-sm font-sans">
            Minting Memories <br/>
            <span className="metal-text relative inline-block">
              One Coin
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-mm-gold/50" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </span> 
            <br/> at a Time
          </h1>
          
          <p className="font-sans text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Oklahoma’s premier manufacturer of custom souvenir coin machines and medallions. 
            Bringing the charm of the arcade to the polish of a museum.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" onClick={() => scrollToSection('products')}>
              View Machines
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollToSection('generator')}>
              Design a Coin
            </Button>
          </div>

          <div className="flex items-center justify-center space-x-8 pt-8 opacity-80">
            <Badge text="Made in USA" />
            <Badge text="24/7 Support" />
            <Badge text="Lifetime Warranty" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ text }: { text: string }) => (
  <div className="flex flex-col items-center">
    <div className="w-12 h-12 rounded-full bg-mm-navy flex items-center justify-center mb-2 shadow-lg border-2 border-mm-gold">
      <Star className="text-mm-gold w-6 h-6" />
    </div>
    <span className="font-sans font-bold text-xs uppercase tracking-wide text-mm-navy">{text}</span>
  </div>
);

const SettingsIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
     <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
);