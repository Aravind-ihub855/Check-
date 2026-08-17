import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import ScrollToTop from '../components/ScrollToTop';
import { Zap, Twitter, Linkedin, Github, Mail } from 'lucide-react';

const HOW_IT_WORKS_STEPS = [
  {
    title: 'Connect',
    description: 'Link your existing tools like Slack, Notion, or GitHub in minutes.',
  },
  {
    title: 'Configure',
    description: 'Define your logic using our intuitive visual builder. No coding required.',
  },
  {
    title: 'Deploy',
    description: 'Launch your automated workflows instantly and watch the magic happen.',
  },
];

/**
 * LandingPage Component
 * Orchestrates the sections of the landing page.
 */
const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      <Navbar />

      <main>
        <Hero />
        <TrustBar />

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16 md:py-24 bg-white dark:bg-slate-900 scroll-mt-nav">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Three steps to total automation</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
                Stop wrestling with disconnected tools. Set up your first workflow in minutes.
              </p>
            </div>

            <div className="relative flex flex-col md:flex-row items-start justify-between gap-12 md:gap-8">
              {/* Connecting Line (Desktop Only) */}
              <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-0.5 bg-slate-200 dark:bg-slate-700 -z-0" />

              {HOW_IT_WORKS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12, duration: 0.5 }}
                  className="relative z-10 flex-1 flex flex-col items-center text-center group"
                >
                  <div className="bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full h-12 w-12 flex items-center justify-center text-lg font-bold mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                    {idx + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">{step.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Features id="features" />
        <Testimonials id="testimonials" />
        <Pricing id="pricing" />
        <FAQ id="faq" />

        {/* Final CTA */}
        <section className="py-16 md:py-24 px-4 bg-white dark:bg-slate-900">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto bg-indigo-600 dark:bg-indigo-700 rounded-[2.5rem] py-16 md:py-24 text-center text-white px-6 shadow-2xl relative overflow-hidden"
          >
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-400 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Ready to find your flow?</h2>
              <p className="text-indigo-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                Join 2,000+ companies automating their operations with FlowSync.
              </p>
              <button className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600">
                Start Free Trial
              </button>
              <p className="mt-6 text-sm text-indigo-200">No credit card required. 14-day free trial.</p>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-indigo-600 p-1 rounded-md">
                  <Zap className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <span className="text-xl font-bold text-slate-900 dark:text-white">FlowSync</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                The modern workflow engine for high-performance teams. Automate everything, sync everything.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Integrations</a></li>
                <li><a href="#pricing" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</a></li>
                <li><a href="#faq" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-6">Connect</h4>
              <div className="flex gap-4">
                <a href="#" aria-label="Follow FlowSync on Twitter" className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-700 transition-all">
                  <Twitter className="w-5 h-5" aria-hidden="true" />
                </a>
                <a href="#" aria-label="Follow FlowSync on LinkedIn" className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-700 transition-all">
                  <Linkedin className="w-5 h-5" aria-hidden="true" />
                </a>
                <a href="#" aria-label="View FlowSync on GitHub" className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-700 transition-all">
                  <Github className="w-5 h-5" aria-hidden="true" />
                </a>
                <a href="#" aria-label="Email FlowSync" className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-700 transition-all">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} FlowSync Inc. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
              <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      <ScrollToTop />
    </div>
  );
};

export default LandingPage;
