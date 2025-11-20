import React, { useState } from 'react';
import { Section } from './ui/Section';
import { Button } from './ui/Button';
import { generateCoinConcept, CoinConcept } from '../services/geminiService';
import { Sparkles, Loader2, Coins } from 'lucide-react';

export const CoinGenerator: React.FC = () => {
  const [theme, setTheme] = useState('');
  const [concept, setConcept] = useState<CoinConcept | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!theme.trim()) return;

    setLoading(true);
    setError('');
    setConcept(null);

    try {
      const result = await generateCoinConcept(theme);
      setConcept(result);
    } catch (err) {
      setError('The minting press is jammed! Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="generator" background="blueprint" className="min-h-screen flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="bg-white border-4 border-mm-navy p-8 md:p-12 shadow-2xl relative">
          {/* Industrial Header Plate */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-mm-navy text-mm-gold px-8 py-2 border-2 border-mm-gold shadow-lg min-w-[300px] text-center">
            <h2 className="font-bold text-2xl uppercase tracking-widest">Concept Lab</h2>
          </div>

          <div className="text-center mt-8 mb-10">
            <p className="text-slate-600 mb-8 text-lg">
              Not sure what to mint? Use our AI-powered <strong>Medallion Concept Smith</strong> to brainstorm unique souvenir designs for your venue.
            </p>
            
            <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="Enter a theme (e.g., 'Space Museum', 'Haunted Hotel')"
                className="flex-1 bg-slate-100 border-2 border-slate-300 p-4 font-sans font-medium focus:border-mm-gold focus:outline-none text-lg"
              />
              <Button type="submit" disabled={loading} className="min-w-[180px]">
                {loading ? <Loader2 className="animate-spin" /> : <><Sparkles className="w-4 h-4 mr-2 inline" /> Mint Idea</>}
              </Button>
            </form>
            {error && <p className="text-mm-red mt-4 font-bold">{error}</p>}
          </div>

          {/* Output Display */}
          {concept && (
            <div className="animate-fade-in border-t-2 border-dashed border-slate-300 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Coin Visual Representation (Abstract) */}
                <div className="flex justify-center items-center">
                  <div className="relative w-64 h-64 rounded-full bg-gradient-to-br from-mm-gold via-yellow-300 to-mm-bronze shadow-xl flex items-center justify-center p-1 border-4 border-yellow-600 group hover:rotate-y-12 transition-transform duration-700 perspective-1000">
                     <div className="absolute inset-0 rounded-full border-2 border-white/50"></div>
                     <div className="text-center p-6 text-mm-navy">
                        <Coins className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <h3 className="font-black text-xl leading-tight uppercase mb-2">{concept.name}</h3>
                        <p className="text-xs font-sans font-bold bg-mm-navy text-mm-gold px-2 py-1 inline-block rounded-sm">{concept.materialSuggestion}</p>
                     </div>
                  </div>
                </div>

                {/* Concept Details */}
                <div className="space-y-8 text-left">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-mm-navy text-sm uppercase tracking-wider text-slate-400 mb-1">Obverse (Front)</h4>
                      <p className="text-mm-navy text-lg font-medium leading-snug">"{concept.obverseDescription}"</p>
                    </div>
                    <div>
                       <h4 className="font-bold text-mm-navy text-sm uppercase tracking-wider text-slate-400 mb-1">Reverse (Back)</h4>
                      <p className="text-mm-navy text-lg font-medium leading-snug">"{concept.reverseDescription}"</p>
                    </div>
                  </div>
                  
                  <div className="bg-mm-navy p-6 border-l-4 border-mm-gold shadow-lg">
                    <span className="text-mm-gold text-xs uppercase tracking-widest block mb-2 font-bold">Marketing Slogan</span>
                    <p className="text-white font-bold text-xl italic">"{concept.slogan}"</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};