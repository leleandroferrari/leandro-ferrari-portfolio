import React from 'react';
import { motion } from 'framer-motion';
import { Milestone } from '../types';

const milestones: Milestone[] = [
  {
    year: '2023',
    title: 'The Awakening in Thailand',
    description: 'Started the AI journey running a car & bike rental business. Built automated workflows to manage bookings and customer service, realizing the true power of AI agents.',
    location: 'Phuket, Thailand'
  },
  {
    year: '2023-24',
    title: 'Top Rated on Upwork',
    description: 'Returned to Switzerland with a mission. Quickly climbed the ranks to become a Top Rated freelancer, delivering high-impact automation solutions for global clients.',
    location: 'Zurich, Switzerland'
  },
  {
    year: '2024',
    title: 'The Agency & The Army',
    description: 'Founded a dedicated AI Automation Agency. Simultaneously managing the brand face and social media for a major Swiss Army supplier (55k+ followers).',
    location: 'Switzerland'
  }
];

const Story: React.FC = () => {
  return (
    <section id="journey" className="py-32 bg-swiss-dark text-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          <div className="sticky top-32 h-fit">
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs font-mono uppercase tracking-widest text-swiss-gray mb-4"
            >
              The Journey
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold leading-tight mb-8"
            >
              From automating rentals in Thailand to revolutionizing Swiss industries.
            </motion.p>
            <div className="w-24 h-1 bg-swiss-red mb-8"></div>
            <p className="text-lg text-swiss-gray max-w-md leading-relaxed">
              Precision is not just a habit; it's a standard. As a Lieutenant in the Swiss Army and a seasoned automation expert, I bring discipline and tactical thinking to business growth.
            </p>
          </div>

          <div className="space-y-24">
            {milestones.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative pl-8 border-l border-white/10 group hover:border-swiss-red transition-colors duration-500"
              >
                <span className="absolute -left-1.5 top-0 w-3 h-3 bg-swiss-dark border border-white/30 group-hover:bg-swiss-red group-hover:border-swiss-red transition-all duration-300 rounded-full"></span>
                
                <div className="flex flex-col space-y-2 mb-4">
                   <span className="font-mono text-swiss-red text-sm">{item.year}</span>
                   <span className="text-xs font-mono text-swiss-gray uppercase">{item.location}</span>
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-swiss-gray leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Story;