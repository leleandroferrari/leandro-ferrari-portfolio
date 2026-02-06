import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-swiss-dark text-white">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-noise opacity-20 z-10 pointer-events-none"></div>

      {/* Blurred Background Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1000&auto=format&fit=crop"
          alt="Abstract Background"
          className="w-full h-full object-cover blur-2xl opacity-50 grayscale"
        />
      </motion.div>

      <div className="container relative z-20 px-6 mx-auto flex flex-col items-center justify-center h-full">
        {/* Sharp Center Image - Portrait Mode */}
        <motion.div
          initial={{ clipPath: 'inset(100% 0 0 0)', y: 50 }}
          animate={{ clipPath: 'inset(0% 0 0 0)', y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="w-[85vw] h-[60vh] md:w-[40vw] md:h-[80vh] overflow-hidden mb-12 shadow-2xl relative"
        >
          {/* Main Image */}
          <img
            src="/images/leandro.jpg"
            alt="Leandro Ferrari"
            className="w-full h-full object-cover grayscale brightness-110 contrast-125"
          />

          {/* Red Light Leak Effect Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-swiss-red)]/40 via-transparent to-transparent mix-blend-overlay pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-bl from-[var(--color-swiss-red)]/10 via-transparent to-transparent mix-blend-screen pointer-events-none"></div>

          <div className="absolute top-0 right-0 p-4 md:p-8 bg-[var(--color-swiss-dark)]/80 backdrop-blur-md border-l border-b border-white/10 z-10">
            <div className="flex flex-col text-right">
              <span className="text-xs font-mono text-[var(--color-swiss-gray)]">LOC</span>
              <span className="text-sm font-bold text-[var(--color-swiss-light)]">ZURICH, CH</span>
            </div>
          </div>
        </motion.div>

        <div className="absolute bottom-10 left-6 md:left-24 text-left z-30 mix-blend-difference pointer-events-none">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-6xl md:text-9xl font-bold tracking-tighter leading-none"
          >
            LEANDRO
          </motion.h1>
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-6xl md:text-9xl font-bold tracking-tighter leading-none text-transparent stroke-white stroke-2"
            style={{ WebkitTextStroke: '1px white' }}
          >
            FERRARI
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-8"
          >
            <p className="font-mono text-sm tracking-widest uppercase text-swiss-gray">
              // Swiss AI Automation
            </p>
            <p className="font-mono text-sm tracking-widest uppercase text-swiss-gray">
              // Lead Generation
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;