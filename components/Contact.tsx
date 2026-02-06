import React from 'react';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-32 bg-[var(--color-swiss-light)]">
      {/* Split Layout Background */}
      <div className="absolute inset-0 flex">
        <div className="w-full md:w-1/2 bg-[var(--color-swiss-dark)] h-full hidden md:block"></div>
        <div className="w-full md:w-1/2 bg-[var(--color-swiss-light)] h-full"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px] mb-24">

          {/* Left Side (Info) */}
          <div className="w-full md:w-1/2 bg-[var(--color-swiss-dark)] text-white p-12 md:p-16 flex flex-col justify-between">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[var(--color-swiss-gray)] mb-6">
                Contact
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
                Ready to automate your growth?
              </h3>
              <p className="text-[var(--color-swiss-gray)] text-lg leading-relaxed max-w-md">
                Whether you need a lead generation machine or a complete operational overhaul, I bring the Swiss standard of quality to your project.
              </p>
            </div>

            <div className="mt-12 space-y-4 font-mono text-sm">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-[var(--color-swiss-red)] rounded-full"></div>
                <span>contact@leandroferrari.ch</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-[var(--color-swiss-red)] rounded-full"></div>
                <span>Zurich, Switzerland</span>
              </div>
            </div>
          </div>

          {/* Right Side (Form) */}
          <div className="w-full md:w-1/2 bg-white p-12 md:p-16">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-black">First Name</label>
                  <input type="text" className="border-b border-gray-300 focus:border-[var(--color-swiss-red)] outline-none py-2 bg-transparent transition-colors" placeholder="John" />
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-black">Last Name</label>
                  <input type="text" className="border-b border-gray-300 focus:border-[var(--color-swiss-red)] outline-none py-2 bg-transparent transition-colors" placeholder="Doe" />
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-black">Email</label>
                <input type="email" className="border-b border-gray-300 focus:border-[var(--color-swiss-red)] outline-none py-2 bg-transparent transition-colors" placeholder="john@company.com" />
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-black">Service Interest</label>
                <select className="border-b border-gray-300 focus:border-[var(--color-swiss-red)] outline-none py-2 bg-transparent transition-colors">
                  <option>Lead Generation</option>
                  <option>Process Automation</option>
                  <option>AI Consulting</option>
                  <option>Brand Management</option>
                </select>
              </div>

              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-black">Message</label>
                <textarea rows={4} className="border-b border-gray-300 focus:border-[var(--color-swiss-red)] outline-none py-2 bg-transparent transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
              </div>

              <button type="submit" className="group flex items-center justify-between w-full bg-black text-white px-8 py-4 hover:bg-[var(--color-swiss-red)] transition-colors duration-300 cursor-pointer">
                <span className="uppercase tracking-widest font-bold text-sm">Send Request</span>
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;