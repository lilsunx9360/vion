import { motion } from 'framer-motion';
import { ChevronRight, Database, Users, Target, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-brand-50 via-white to-white opacity-70"></div>
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-brand-200 rounded-full blur-3xl opacity-30"
        ></motion.div>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-1/2 -right-24 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-20"
        ></motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-brand-100 text-brand-700 mb-6">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-600"></span>
                </span>
                Trusted by 500+ Revenue Teams
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
                Accelerate Your Sales Pipeline with <span className="text-gradient">Verified Decision-Maker Data</span> Built for Your ICP
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Vion Data Solutions helps revenue teams reach real decision-makers faster through custom B2B prospect research and high-precision contact intelligence.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-2xl text-white bg-brand-600 hover:bg-brand-700 shadow-xl shadow-brand-600/20 transition-all transform hover:-translate-y-1"
                >
                  Get Free Sample
                  <ChevronRight size={20} className="ml-2" />
                </a>
                <a
                  href="#services"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-slate-200 text-base font-bold rounded-2xl text-slate-700 bg-white hover:bg-slate-50 transition-all transform hover:-translate-y-1"
                >
                  View Services
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 text-slate-400"
            >
              <div className="flex items-center space-x-2">
                <CheckCircle size={18} className="text-brand-500" />
                <span className="text-sm font-medium">98%+ Accuracy</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle size={18} className="text-brand-500" />
                <span className="text-sm font-medium">GDPR Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle size={18} className="text-brand-500" />
                <span className="text-sm font-medium">Manual Verification</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 mt-16 lg:mt-0 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10"
            >
              {/* Main Data Card Mockup */}
              <div className="glass rounded-3xl p-6 shadow-2xl border-white/40 overflow-hidden relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  </div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Prospect Intelligence</div>
                </div>
                
                <div className="space-y-4">
                  {[
                    { name: 'Sarah Jenkins', role: 'VP of Engineering', company: 'TechFlow Inc.', icon: <Users size={16} /> },
                    { name: 'Michael Chen', role: 'Chief Data Officer', company: 'Nexus Systems', icon: <Database size={16} /> },
                    { name: 'Elena Rodriguez', role: 'Director of Growth', company: 'ScaleUp AI', icon: <Target size={16} /> },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4"
                    >
                      <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-slate-900">{item.name}</div>
                        <div className="text-xs text-slate-500">{item.role} @ {item.company}</div>
                      </div>
                      <div className="px-2 py-1 rounded-md bg-emerald-50 text-[10px] font-bold text-emerald-600 uppercase">Verified</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 glass p-4 rounded-2xl shadow-xl border-white/40 z-20 hidden sm:block"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">98.4%</div>
                    <div className="text-[10px] text-slate-500">Data Accuracy</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-10 -left-10 glass p-4 rounded-2xl shadow-xl border-white/40 z-20 hidden sm:block"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white">
                    <Target size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">12k+</div>
                    <div className="text-[10px] text-slate-500">Leads Generated</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-100 rounded-full -z-10"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-slate-50 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
