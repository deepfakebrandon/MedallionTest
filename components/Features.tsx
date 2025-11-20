import React from 'react';
import { Section } from './ui/Section';
import { ShieldCheck, Wrench, Clock, MapPin } from 'lucide-react';

const features = [
  {
    icon: <Clock className="w-8 h-8 text-mm-gold" />,
    title: "25+ Years Experience",
    description: "We have been defining the souvenir industry since the late 90s with unwavering quality."
  },
  {
    icon: <Wrench className="w-8 h-8 text-mm-gold" />,
    title: "Custom Craftsmanship",
    description: "Every machine is built to order in our Oklahoma workshop, tailored to your venue's aesthetic."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-mm-gold" />,
    title: "Lifetime Warranty",
    description: "Built like a tank. If it breaks, we fix it. Our machines are designed to outlast the building."
  },
  {
    icon: <MapPin className="w-8 h-8 text-mm-gold" />,
    title: "Oklahoma Based",
    description: "Proudly American-made in the heartland. Visit our showroom in Chickasha."
  }
];

export const Features: React.FC = () => {
  return (
    <Section id="features" className="min-h-screen flex flex-col justify-center">
      <div className="text-center mb-16">
        <h2 className="font-bold text-4xl mb-4 text-mm-navy uppercase">The Medallion Standard</h2>
        <div className="h-1 w-24 bg-mm-gold mx-auto"></div>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">
          We don't just build machines; we build revenue-generating attractions that guests love to interact with.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-white border-2 border-slate-200 p-8 hover:-translate-y-2 transition-transform duration-300 shadow-lg relative overflow-hidden group">
            {/* Corner rivets */}
            <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-slate-300"></div>
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-slate-300"></div>
            <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-slate-300"></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-slate-300"></div>

            <div className="bg-mm-navy w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border-2 border-mm-gold">
              {feature.icon}
            </div>
            <h3 className="font-bold text-xl mb-3 text-mm-navy">{feature.title}</h3>
            <p className="font-sans text-slate-600 text-sm leading-relaxed">
              {feature.description}
            </p>
            
            {/* Hover Effect Border */}
            <div className="absolute inset-0 border-4 border-mm-gold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </div>
        ))}
      </div>
    </Section>
  );
};