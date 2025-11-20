import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-mm-navy text-white border-t-4 border-mm-gold">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand */}
          <div>
            <div className="font-serif font-bold text-2xl text-mm-gold mb-4">MEDALLION MINT</div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Crafting timeless souvenirs with American steel and ingenuity since 1998.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-mm-gold"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-mm-gold"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-mm-gold"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold uppercase text-sm tracking-widest mb-6">Contact Us</h4>
            <ul className="space-y-4 text-slate-300 text-sm">
              <li className="flex items-center">
                <Phone size={16} className="mr-2 text-mm-teal" />
                <span>+1 (800) 555-MINT</span>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="mr-2 text-mm-teal" />
                <span>hello@medallionmint.com</span>
              </li>
              <li>
                123 Industrial Blvd<br/>
                Chickasha, OK 73018
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold uppercase text-sm tracking-widest mb-6">Stay Updated</h4>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-slate-800 border border-slate-700 px-4 py-2 text-sm w-full focus:outline-none focus:border-mm-gold text-white"
              />
              <button className="bg-mm-gold text-mm-navy px-4 py-2 font-bold text-sm uppercase hover:bg-white transition-colors">
                Join
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-2">No spam. Just shiny updates.</p>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="bg-slate-950 py-4">
        <div className="container mx-auto px-4 text-center text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Medallion Mint. All rights reserved. Designed with ⚙️ in Oklahoma.
        </div>
      </div>
    </footer>
  );
};