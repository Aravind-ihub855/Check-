import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: 'How long does it take to set up FlowSync?',
    answer:
      "Most teams are up and running in under 15 minutes. Connect your first tool, pick a template or build your own workflow with our visual editor, and you're live — no code required.",
  },
  {
    question: 'Do I need a developer to build workflows?',
    answer:
      'Not at all. FlowSync is designed for non-technical teams. Our drag-and-drop builder covers 90% of use cases, and for advanced logic we offer custom webhooks and a lightweight scripting layer for power users.',
  },
  {
    question: 'Which apps and tools does FlowSync integrate with?',
    answer:
      'We support 500+ integrations out of the box, including Slack, Notion, GitHub, HubSpot, Salesforce, and Google Workspace. If we don\u2019t have a native integration yet, our REST API and webhooks can connect almost anything.',
  },
  {
    question: 'Can I cancel or change my plan at any time?',
    answer:
      'Yes. You can upgrade, downgrade, or cancel your subscription at any time from your account settings \u2014 no long-term contracts, no cancellation fees.',
  },
  {
    question: 'Is my data secure with FlowSync?',
    answer:
      'Security is core to how we build. All data is encrypted in transit and at rest, we run regular third-party audits, and enterprise plans include SSO, SCIM, and dedicated data residency options.',
  },
];

/**
 * FAQ Component
 * Accessible accordion answering common pre-purchase questions.
 */
const FAQ: React.FC<{ id?: string }> = ({ id }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => setOpenIndex((prev) => (prev === idx ? null : idx));

  return (
    <section id={id} className="py-16 md:py-24 bg-slate-50 dark:bg-slate-950 scroll-mt-nav">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Frequently asked questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Everything you need to know before you get started.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div
                key={faq.question}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset"
                  >
                    <span className="font-semibold text-slate-900 dark:text-white">{faq.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0 text-slate-400 dark:text-slate-500"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-4 sm:pb-5 text-slate-600 dark:text-slate-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
