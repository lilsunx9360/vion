import { motion } from 'framer-motion';
import { MapPin, Award, Users2, Building2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-base font-bold text-brand-600 tracking-wide uppercase mb-3">About Us</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6">
              Your Strategic Partner in <span className="text-gradient">B2B Growth</span>
            </h3>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                Vion Data Solutions is a U.S.-based B2B prospect research company headquartered in Wilmington, Delaware. We specialize in helping high-growth companies bridge the gap between their sales teams and their ideal customers.
              </p>
              <p>
                In an era of generic databases and outdated contact lists, we take a different approach. We believe that precision beats volume every time. Our team of expert researchers builds customized datasets from scratch, ensuring that every contact is verified, relevant, and ready for outreach.
              </p>
              <p>
                Whether you're a startup looking for your first 100 customers or an enterprise scaling your ABM strategy, we provide the intelligence you need to win.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="mt-1 bg-brand-50 p-2 rounded-lg text-brand-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Headquarters</div>
                  <div className="text-sm text-slate-500">Wilmington, DE</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1 bg-brand-50 p-2 rounded-lg text-brand-600">
                  <Award size={20} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Quality First</div>
                  <div className="text-sm text-slate-500">98%+ Data Accuracy</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 lg:mt-0 relative"
          >
            <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-brand-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-brand-600/20 transform hover:-rotate-2 transition-transform">
                  <Building2 size={32} className="mb-4 opacity-80" />
                  <div className="text-3xl sm:text-4xl font-bold mb-1">500+</div>
                  <div className="text-sm sm:text-base font-medium opacity-90">Companies Served</div>
                </div>
                <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-slate-900/20 transform hover:rotate-2 transition-transform">
                  <Users2 size={32} className="mb-4 opacity-80" />
                  <div className="text-3xl sm:text-4xl font-bold mb-1">1M+</div>
                  <div className="text-sm sm:text-base font-medium opacity-90">Verified Contacts</div>
                </div>
              </div>
              <div className="pt-8 sm:pt-12 space-y-4 sm:space-y-6">
                <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-900 shadow-xl border border-slate-100 transform hover:rotate-2 transition-transform">
                  <div className="text-3xl sm:text-4xl font-bold text-brand-600 mb-1">95%</div>
                  <div className="text-sm sm:text-base font-medium text-slate-500">Retention Rate</div>
                </div>
                <div className="bg-brand-50 rounded-3xl p-6 sm:p-8 text-slate-900 shadow-xl border border-brand-100 transform hover:-rotate-2 transition-transform">
                  <div className="text-3xl sm:text-4xl font-bold text-brand-700 mb-1">24/7</div>
                  <div className="text-sm sm:text-base font-medium text-slate-600">Project Support</div>
                </div>
              </div>
            </div>

            {/* Decorative background shape */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-50 rounded-full -z-10 blur-3xl opacity-50"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
