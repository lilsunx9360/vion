import { motion } from 'framer-motion';
import { Search, Database, ShieldCheck, BarChart4, CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Custom B2B Prospect Research & Lead Generation',
    description: 'We identify and research your ideal prospects based on granular criteria like technology stack, recent funding, or specific job responsibilities.',
    bullets: [
      'Deep-dive account research',
      'Decision-maker identification',
      'Customized data points',
      'Social profile mapping'
    ],
    icon: <Search className="w-8 h-8" />,
    color: 'from-blue-600 to-brand-500',
  },
  {
    title: 'Email List Building & Data Enrichment',
    description: 'Transform your existing partial data into complete, actionable records with our high-precision enrichment services.',
    bullets: [
      'Missing field population',
      'CRM data cleansing',
      'Technographic enrichment',
      'Firmographic updates'
    ],
    icon: <Database className="w-8 h-8" />,
    color: 'from-brand-600 to-indigo-500',
  },
  {
    title: 'Email Verification & Data Validation',
    description: 'Protect your sender reputation and ensure maximum deliverability with our rigorous multi-step verification process.',
    bullets: [
      'SMTP handshake verification',
      'Catch-all identification',
      'Spam trap detection',
      'Syntax & domain validation'
    ],
    icon: <ShieldCheck className="w-8 h-8" />,
    color: 'from-emerald-600 to-teal-500',
  },
  {
    title: 'Targeted Market Research & Account Intelligence',
    description: 'Gain a competitive edge with deep insights into your target accounts and broader market trends.',
    bullets: [
      'Competitive landscape analysis',
      'Buying trigger monitoring',
      'Organizational chart mapping',
      'Market opportunity sizing'
    ],
    icon: <BarChart4 className="w-8 h-8" />,
    color: 'from-purple-600 to-brand-500',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base font-bold text-brand-600 tracking-wide uppercase mb-3"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6"
          >
            Precision Data Solutions for <span className="text-gradient">Modern Revenue Teams</span>
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-slate-600"
          >
            We provide the intelligence you need to reach the right people at the right time with the right message.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative group bg-white rounded-[2.5rem] p-8 sm:p-10 shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
            >
              {/* Glow Effect */}
              <div className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-8 shadow-lg shadow-brand-600/20`}>
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-brand-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.bullets.map((bullet, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <CheckCircle2 size={18} className="text-brand-500 flex-shrink-0" />
                      <span className="text-sm font-medium text-slate-700">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
