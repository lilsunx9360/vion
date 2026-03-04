import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Market and audience research',
    description: 'We analyze your market landscape and identify the key segments with the highest potential.',
  },
  {
    number: '02',
    title: 'ICP definition',
    description: 'We work with you to refine your Ideal Customer Profile based on firmographics and technographics.',
  },
  {
    number: '03',
    title: 'Multi-source data collection',
    description: 'Our researchers gather data from premium sources, social platforms, and public records.',
  },
  {
    number: '04',
    title: 'Advanced email verification',
    description: 'Every email address goes through our rigorous validation engine to ensure deliverability.',
  },
  {
    number: '05',
    title: 'Manual quality assurance',
    description: 'A human researcher reviews the final dataset to catch nuances that automated tools miss.',
  },
  {
    number: '06',
    title: 'Secure data delivery',
    description: 'Your verified dataset is delivered in your preferred format, ready for your CRM or outreach tool.',
  },
];

export default function Process() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base font-bold text-brand-400 tracking-wide uppercase mb-3"
          >
            Our Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold mb-6"
          >
            Our 6-Step Data Quality Framework
          </motion.p>
        </div>

        <div className="relative">
          {/* Timeline line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                {/* Step Circle */}
                <div className="relative z-10 flex items-center justify-center mb-8">
                  <div className="w-16 h-16 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center text-brand-400 font-bold text-xl group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                    {step.number}
                  </div>
                </div>

                <div className="text-center lg:text-left">
                  <h3 className="text-xl font-bold mb-4 group-hover:text-brand-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
