import React from 'react';
import { Section } from './ui/Section';
import { Button } from './ui/Button';

const products = [
  {
    id: 'legacy',
    name: 'The Legacy Press',
    tagline: 'Automatic Multi-Payment System',
    specs: ['Fully Automatic', '4 Die Options', 'Solid Oak Cabinet', 'Accepts Cash & Cards', 'Custom Engraving', 'Industrial Grade Components'],
    image: 'https://images.unsplash.com/photo-1584799580661-53b7c6b9941b?auto=format&fit=crop&q=80&w=800',
  }
];

export const ProductShowcase: React.FC = () => {
  return (
    <Section id="products" className="bg-stone-200 min-h-screen flex flex-col justify-center">
      <div className="text-center mb-12">
        <h2 className="font-bold text-4xl text-mm-navy uppercase tracking-tight">Our Flagship</h2>
        <div className="w-24 h-1 bg-mm-gold mx-auto mt-4"></div>
        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
          The ultimate souvenir experience. Combining classic aesthetics with modern convenience, our flagship model handles high volume with ease.
        </p>
      </div>

      <div className="max-w-4xl mx-auto w-full">
        {products.map((product) => (
          <div key={product.id} className="group relative bg-white rounded-sm shadow-2xl overflow-hidden border-b-8 border-mm-navy">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Product Image Area */}
              <div className="h-96 lg:h-auto bg-slate-800 relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                
                {/* Badge */}
                <div className="absolute top-6 left-6 bg-mm-gold text-mm-navy font-bold px-4 py-2 shadow-plate transform -rotate-2">
                  BEST SELLER
                </div>
              </div>

              {/* Specs Card */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="font-black text-4xl text-mm-navy mb-2">{product.name}</h3>
                <p className="text-mm-gold font-bold text-lg uppercase tracking-widest mb-8">{product.tagline}</p>
                
                <ul className="space-y-4 mb-10">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-center text-base font-sans font-medium text-slate-600 border-b border-slate-100 pb-2">
                      <span className="w-3 h-3 bg-mm-teal rounded-full mr-4 shadow-sm"></span>
                      {spec}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="w-full">Download Specs</Button>
                  <Button variant="outline" size="lg" className="w-full">Request Quote</Button>
                </div>
              </div>
            </div>
            
            {/* Industrial Screws Corners */}
             <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-slate-300 border border-slate-400"></div>
             <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-slate-300 border border-slate-400"></div>
             <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full bg-slate-300 border border-slate-400"></div>
             <div className="absolute bottom-2 right-2 w-3 h-3 rounded-full bg-slate-300 border border-slate-400"></div>
          </div>
        ))}
      </div>
    </Section>
  );
};