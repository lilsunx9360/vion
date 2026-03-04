import { motion } from 'framer-motion';
import { 
  Cpu, 
  Megaphone, 
  Code2, 
  Stethoscope, 
  Home, 
  Wallet, 
  GraduationCap, 
  Factory, 
  ShoppingCart, 
  Store 
} from 'lucide-react';

const industries = [
  { name: 'SaaS & Technology', icon: <Cpu /> },
  { name: 'Digital Marketing Agencies', icon: <Megaphone /> },
  { name: 'IT & Software Services', icon: <Code2 /> },
  { name: 'Healthcare', icon: <Stethoscope /> },
  { name: 'Real Estate', icon: <Home /> },
  { name: 'Financial Services', icon: <Wallet /> },
  { name: 'Education & EdTech', icon: <GraduationCap /> },
  { name: 'Manufacturing', icon: <Factory /> },
  { name: 'E-commerce', icon: <ShoppingCart /> },
  { name: 'Retail', icon: <Store /> },
];

export default function Industries() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base font-bold text-brand-600 tracking-wide uppercase mb-3"
          >
            Industries We Serve
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900"
          >
            Global Expertise Across <span className="text-gradient">Diverse Sectors</span>
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, backgroundColor: '#f8fafc' }}
              className="flex flex-col items-center justify-center p-8 rounded-3xl border border-slate-100 shadow-sm transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                {industry.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-900 text-center leading-tight">
                {industry.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
