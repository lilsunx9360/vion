import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Users, Zap, ShieldCheck, HeartHandshake } from 'lucide-react';

const highlights = [
  {
    title: '100% customized datasets',
    description: 'No generic lists. Every contact is researched specifically for your project requirements.',
    icon: <CheckCircle2 />,
  },
  {
    title: 'Clean verified campaign-ready data',
    description: 'Data that works immediately. No bounce backs, no outdated info, just results.',
    icon: <ShieldCheck />,
  },
  {
    title: 'Flexible project sizes',
    description: 'Whether you need 50 leads or 50,000, we have the capacity to deliver at any scale.',
    icon: <Zap />,
  },
  {
    title: 'Fast delivery timelines',
    description: 'We understand the speed of business. Our efficient process ensures quick turnarounds.',
    icon: <Clock />,
  },
  {
    title: 'Dedicated project support',
    description: 'You\'ll have a direct line to our research team for updates and refinements.',
    icon: <Users />,
  },
  {
    title: 'Long-term partnership mindset',
    description: 'We succeed when you succeed. We aim to be your long-term data intelligence partner.',
    icon: <HeartHandshake />,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-100 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-100 rounded-full blur-[100px] opacity-40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base font-bold text-brand-600 tracking-wide uppercase mb-3"
          >
            The Vion Advantage
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900"
          >
            Why Leading Sales Teams <span className="text-gradient">Trust Us</span>
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-white shadow-xl shadow-slate-200/50 hover:shadow-brand-600/10 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-brand-600/20 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {item.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
