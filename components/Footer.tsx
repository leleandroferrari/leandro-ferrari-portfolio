import React from 'react';
import { Linkedin, Youtube, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-swiss-dark text-white border-t border-white/10 pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tighter uppercase font-mono mb-6">
              Leandro<span className="text-swiss-red">.</span>Ferrari
            </h2>
            <p className="text-swiss-gray max-w-sm">
              Helping businesses scale through intelligent automation and strategic AI implementation. Based in Switzerland, operating globally.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Sitemap</h4>
            <ul className="space-y-4 text-swiss-gray text-sm">
              <li><a href="#journey" className="hover:text-white transition-colors">Journey</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Socials</h4>
            <div className="flex space-x-6 text-swiss-gray">
              <a href="#" className="hover:text-swiss-red transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-swiss-red transition-colors"><Youtube size={20} /></a>
              <a href="#" className="hover:text-swiss-red transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-xs text-swiss-gray font-mono">
          <p>© {new Date().getFullYear()} Leandro Ferrari. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Imprint</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;