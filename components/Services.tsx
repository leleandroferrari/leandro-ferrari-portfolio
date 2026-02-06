import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Lead Generation Systems',
    description: 'Custom AI agents that scrape, qualify, and outreach to prospects automatically. Turn cold data into warm conversations.',
    tags: ['Outreach', 'Scraping', 'CRM Sync']
  },
  {
    id: 2,
    title: 'Process Automation',
    description: 'End-to-end workflow automation. From client onboarding to invoice generation, removing human error and saving hundreds of hours.',
    tags: ['n8n', 'Zapier', 'Python']
  },
  {
    id: 3,
    title: 'AI Consulting',
    description: 'Strategic implementation of LLMs into your existing business infrastructure. Secure, scalable, and Swiss-grade reliable.',
    tags: ['Strategy', 'Implementation', 'Training']
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-swiss-light text-swiss-dark">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-swiss-dark/10 pb-12">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-swiss-gray mb-4">
              Services
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight">
              Tactical Solutions.
            </h3>
          </div>
          <div className="hidden md:block pb-2">
             <p className="font-mono text-sm text-swiss-gray">( WHAT I DO )</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-0">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group border-t border-swiss-dark/10 py-12 hover:bg-white transition-colors duration-500 cursor-pointer relative"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-start gap-8">
                <div className="flex gap-8">
                  <span className="font-mono text-swiss-gray/50 text-xl">
                    ({service.id.toString().padStart(2, '0')})
                  </span>
                  <div>
                    <h4 className="text-3xl font-bold mb-4 group-hover:text-swiss-red transition-colors duration-300">
                      {service.title}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map(tag => (
                        <span key={tag} className="text-xs font-mono border border-swiss-dark/20 px-2 py-1 rounded-sm uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="max-w-md">
                   <p className="text-swiss-dark/70 leading-relaxed mb-6">
                     {service.description}
                   </p>
                   <div className="w-12 h-12 rounded-full border border-swiss-dark/20 flex items-center justify-center group-hover:bg-swiss-red group-hover:border-swiss-red group-hover:text-white transition-all duration-300">
                      <ArrowUpRight size={20} />
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-swiss-dark/10"></div>
        </div>

      </div>
    </section>
  );
};

export default Services;