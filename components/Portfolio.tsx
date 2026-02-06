import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  "Hilton Hotels",
  "Mövenpick",
  "Swiss Army Supplier",
  "Upwork Top Rated"
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 bg-swiss-dark text-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-24">
            <h2 className="text-xs font-mono uppercase tracking-widest text-swiss-gray mb-4">
              Trust & Authority
            </h2>
            <div className="flex flex-wrap gap-x-12 gap-y-8 opacity-50">
               {brands.map((brand, i) => (
                 <h3 key={i} className="text-3xl md:text-5xl font-bold text-transparent stroke-white stroke-1" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>
                   {brand}
                 </h3>
               ))}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="col-span-1 md:col-span-2 mb-12 flex justify-between items-end">
               <h3 className="text-4xl font-bold">Featured Projects</h3>
               <button className="hidden md:block px-8 py-3 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 uppercase text-xs tracking-widest">
                  View All Work
               </button>
            </div>

            {/* Project 1 */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="group relative h-[60vh] overflow-hidden bg-zinc-900"
            >
               <img 
                 src="https://picsum.photos/800/600?random=1" 
                 alt="Project 1" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
               />
               <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/80 to-transparent">
                  <span className="text-swiss-red font-mono text-xs mb-2 block">LEAD GEN</span>
                  <h4 className="text-2xl font-bold">Automated Outreach System</h4>
               </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="group relative h-[60vh] overflow-hidden bg-zinc-900"
            >
               <img 
                 src="https://picsum.photos/800/600?random=2" 
                 alt="Project 2" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
               />
               <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/80 to-transparent">
                  <span className="text-swiss-red font-mono text-xs mb-2 block">BRANDING & AI</span>
                  <h4 className="text-2xl font-bold">Swiss Military Gear Brand</h4>
               </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;