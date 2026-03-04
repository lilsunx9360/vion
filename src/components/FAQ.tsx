import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How do you build your database?',
    answer: 'We don\'t use a static database. Every project starts with fresh research. Our team uses a combination of premium data sources, social platforms, public records, and proprietary tools to identify and research prospects specifically for your Ideal Customer Profile (ICP).',
  },
  {
    question: 'How do you verify email addresses?',
    answer: 'We use a multi-step verification process that includes syntax checking, domain validation, SMTP handshake verification, and catch-all identification. For high-priority projects, we also perform manual verification to ensure the highest possible deliverability.',
  },
  {
    question: 'Is your data compliant?',
    answer: 'Yes, we are fully committed to data privacy and compliance. Our processes are designed to be compliant with GDPR, CCPA, and other relevant data protection regulations. We only collect publicly available business information and professional contact details.',
  },
  {
    question: 'Do you offer sample data?',
    answer: 'Absolutely. We encourage all potential clients to request a free sample. This allows you to verify our data quality and accuracy before committing to a larger project. Contact us today to get your custom sample.',
  },
  {
    question: 'Do you resell the same data?',
    answer: 'No. Every dataset we build is customized for the specific client who ordered it. While there may be overlap in target accounts across different clients, the specific research and data points are tailored to each project\'s unique requirements.',
  },
  {
    question: 'What is your delivery timeline?',
    answer: 'Our standard delivery timeline depends on the project size and complexity. Small to medium projects (500-2,000 leads) are typically delivered within 3-5 business days. We will provide a specific timeline for your project during the initial consultation.',
  },
];

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  key?: number | string;
}

function AccordionItem({ question, answer, isOpen, onClick }: AccordionItemProps) {
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-brand-600' : 'text-slate-900 group-hover:text-brand-600'}`}>
          {question}
        </span>
        <div className={`flex-shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-slate-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base font-bold text-brand-600 tracking-wide uppercase mb-3"
          >
            FAQ
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900"
          >
            Frequently Asked Questions
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 rounded-[2.5rem] p-8 sm:p-12 shadow-sm border border-slate-100"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
