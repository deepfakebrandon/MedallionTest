import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative font-serif font-bold uppercase tracking-wider transition-all duration-100 active:translate-y-1 active:shadow-none border-2 border-mm-navy";
  
  const variants = {
    primary: "bg-mm-gold text-mm-navy hover:bg-mm-goldlight shadow-plate",
    secondary: "bg-mm-red text-white hover:bg-red-500 shadow-plate",
    outline: "bg-transparent text-mm-navy hover:bg-mm-navy hover:text-mm-gold shadow-plate border-mm-navy",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  // Screw heads decoration
  const Screw = ({ position }: { position: string }) => (
    <div className={`absolute ${position} w-2 h-2 rounded-full bg-mm-metal border border-slate-600 flex items-center justify-center`}>
      <div className="w-full h-[1px] bg-slate-800 rotate-45"></div>
    </div>
  );

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Decorative Industrial Screws */}
      <Screw position="top-1 left-1" />
      <Screw position="top-1 right-1" />
      <Screw position="bottom-1 left-1" />
      <Screw position="bottom-1 right-1" />
    </button>
  );
};