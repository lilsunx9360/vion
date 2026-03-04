import { motion } from 'framer-motion';
import { Target, ShieldCheck, Zap, Mail, Globe, Layers, BarChart3 } from 'lucide-react';

const features = [
  {
    title: 'Fully customized ICP-driven targeting',
    description: 'We build lists specifically for your Ideal Customer Profile, ensuring every lead is a perfect fit.',
    icon: <Target className="w-6 h-6" />,
    color: 'bg-blue-500',
  },
  {
    title: 'Verified decision-makers inside target accounts',
    description: 'Stop wasting time on gatekeepers. We find the people with the power to say yes.',
    icon: <Globe className="w-6 h-6" />,
    color: 'bg-indigo-500',
  },
  {
    title: '98%+ data accuracy',
    description: 'Our multi-step verification process ensures the highest quality data in the industry.',
    icon: <ShieldCheck className="w-6 h-6" />,
    color: 'bg-emerald-500',
  },
  {
    title: 'Verified business email addresses',
    description: 'Every email is tested and validated to ensure maximum deliverability for your campaigns.',
    icon: <Mail className="w-6 h-6" />,
    color: 'bg-brand-500',
  },
  {
    title: 'Fast and reliable project turnaround',
    description: 'Get your data when you need it. We pride ourselves on meeting tight deadlines.',
    icon: <Zap className="w-6 h-6" />,
    color: 'bg-amber-500',
  },
  {
    title: 'Global B2B coverage',
    description: 'Reach decision-makers across any industry and any geography worldwide.',
    icon: <BarChart3 className="w-6 h-6" />,
    color: 'bg-purple-500',
  },
  {
    title: 'Built-from-scratch datasets',
    description: 'We don\'t resell old databases. Every dataset is built fresh for your specific project.',
    icon: <Layers className="w-6 h-6" />,
    color: 'bg-rose-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Features() {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base font-bold text-brand-600 tracking-wide uppercase mb-3"
          >
            Core Capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900"
          >
            Why Vion Data Solutions Stands Out
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-brand-600/5 transition-all group"
            >
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-brand-600/10 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
