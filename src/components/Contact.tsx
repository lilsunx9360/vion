import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Send, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 mb-16 lg:mb-0">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-base font-bold text-brand-600 tracking-wide uppercase mb-3"
            >
              Contact Us
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6"
            >
              Ready to Accelerate Your <span className="text-gradient">Sales Pipeline?</span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 mb-10 leading-relaxed"
            >
              Get in touch with our data experts today to discuss your project requirements or request a free custom sample.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-brand-600 border border-slate-100">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Our Office</div>
                  <div className="text-slate-600">
                    Vion Data Solutions LLC<br />
                    1209 Orange Street<br />
                    Wilmington, DE 19801<br />
                    United States
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-brand-600 border border-slate-100">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Email Us</div>
                  <div className="text-slate-600">
                    <a href="mailto:info@viondatasolutions.com" className="hover:text-brand-600 transition-colors">info@viondatasolutions.com</a><br />
                    <a href="mailto:sales@viondatasolutions.com" className="hover:text-brand-600 transition-colors">sales@viondatasolutions.com</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-brand-600 border border-slate-100">
                  <Clock size={24} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Business Hours</div>
                  <div className="text-slate-600">
                    Monday – Friday<br />
                    9:00 AM – 6:00 PM EST
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100">
              <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="first-name" className="text-sm font-bold text-slate-700 ml-1">First Name</label>
                  <input
                    type="text"
                    id="first-name"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="last-name" className="text-sm font-bold text-slate-700 ml-1">Last Name</label>
                  <input
                    type="text"
                    id="last-name"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-bold text-slate-700 ml-1">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all"
                    placeholder="Acme Corp"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">Business Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all"
                    placeholder="john@acme.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="industry" className="text-sm font-bold text-slate-700 ml-1">Industry</label>
                  <select
                    id="industry"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all appearance-none"
                  >
                    <option value="">Select Industry</option>
                    <option value="saas">SaaS & Technology</option>
                    <option value="marketing">Marketing Agency</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="finance">Finance</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="volume" className="text-sm font-bold text-slate-700 ml-1">Required Volume</label>
                  <select
                    id="volume"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all appearance-none"
                  >
                    <option value="">Select Volume</option>
                    <option value="500">500 - 1,000 leads</option>
                    <option value="2500">1,000 - 5,000 leads</option>
                    <option value="10000">5,000 - 10,000 leads</option>
                    <option value="enterprise">10,000+ leads</option>
                  </select>
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label htmlFor="message" className="text-sm font-bold text-slate-700 ml-1">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 outline-none transition-all resize-none"
                    placeholder="Tell us about your target audience and project goals..."
                  ></textarea>
                </div>
                <div className="sm:col-span-2 pt-4">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-2xl text-white bg-brand-600 hover:bg-brand-700 shadow-xl shadow-brand-600/20 transition-all transform hover:-translate-y-1"
                  >
                    Send Message
                    <Send size={20} className="ml-2" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
