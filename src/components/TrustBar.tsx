import React from 'react';
import { motion } from 'framer-motion';

const COMPANIES = ['Nexora', 'Bramble', 'Vertex Labs', 'Northwind', 'Solace', 'Quantify'];

/**
 * TrustBar Component
 * A lightweight social-proof strip shown just below the hero.
 */
const TrustBar: React.FC = () => {
  return (
    <section className="py-10 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-8">
          Trusted by fast-growing teams worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {COMPANIES.map((name, idx) => (
            <motion.span
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="text-lg sm:text-xl font-bold text-slate-300 dark:text-slate-600 hover:text-slate-400 dark:hover:text-slate-500 transition-colors select-none"
            >
              {name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
