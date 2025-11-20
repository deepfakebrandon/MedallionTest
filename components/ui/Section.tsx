import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'white' | 'blueprint' | 'dark';
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  id, 
  className = '', 
  background = 'white' 
}) => {
  const backgrounds = {
    white: "bg-mm-offwhite",
    blueprint: "blueprint-bg border-y-4 border-mm-navy",
    dark: "bg-mm-navy text-mm-offwhite",
  };

  return (
    <section id={id} className={`py-20 lg:py-32 ${backgrounds[background]} ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {children}
      </div>
    </section>
  );
};