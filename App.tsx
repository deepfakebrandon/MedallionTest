import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { ProductShowcase } from './components/ProductShowcase';
import { Process } from './components/Process';
import { CoinGenerator } from './components/CoinGenerator';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-mm-navy bg-mm-offwhite selection:bg-mm-gold selection:text-mm-navy overflow-x-hidden flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <ProductShowcase />
        <Process />
        <CoinGenerator />
      </main>
      <Footer />
    </div>
  );
};

export default App;