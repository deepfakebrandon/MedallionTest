import React from 'react';
import { Section } from './ui/Section';
import { MessageSquare, PenTool, Settings, Truck } from 'lucide-react';

const steps = [
  {
    id: '01',
    title: 'Consultation',
    desc: 'We discuss your venue theme, traffic flow, and revenue goals.',
    icon: <MessageSquare className="w-6 h-6 text-white" />
  },
  {
    id: '02',
    title: 'Design',
    desc: 'Our artists create 3D proofs of your medallion dies.',
    icon: <PenTool className="w-6 h-6 text-white" />
  },
  {
    id: '03',
    title: 'Fabrication',
    desc: 'Machining and assembly in our Oklahoma facility.',
    icon: <Settings className="w-6 h-6 text-white" />
  },
  {
    id: '04',
    title: 'Installation',
    desc: 'White-glove delivery and staff training.',
    icon: <Truck className="w-6 h-6 text-white" />
  }
];

export const Process: React.FC = () => {
  return (
    <Section id="process" background="dark" className="min-h-screen flex flex-col justify-center">
      <div className="text-center mb-16">
        <h2 className="font-bold text-4xl text-mm-gold uppercase tracking-widest">How It Works</h2>
        <p className="text-mm-offwhite/70 mt-4 text-lg">From concept to coin in 4 simple steps.</p>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Connecting Line (Desktop) */}
        <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-slate-700 z-0"></div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 relative z-10">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-mm-navy flex items-center justify-center mb-6 relative shadow-plate group-hover:scale-110 transition-transform duration-300 z-10">
                {/* Number Badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-mm-red rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md border border-white/20">
                  {step.id}
                </div>
                <div className="bg-mm-gold/10 p-3 rounded-full">
                  {step.icon}
                </div>
              </div>
              
              <h3 className="font-bold text-xl text-mm-gold mb-3 uppercase">{step.title}</h3>
              <p className="font-sans text-sm text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};