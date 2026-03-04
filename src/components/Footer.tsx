import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#home" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">V</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                Vion<span className="text-brand-500">Data</span>
              </span>
            </a>
            <p className="text-slate-400 leading-relaxed">
              Accelerating sales pipelines through custom B2B prospect research and high-precision contact intelligence.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-slate-400 hover:text-brand-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-slate-400">
              <li>
                Vion Data Solutions LLC<br />
                1209 Orange Street<br />
                Wilmington, DE 19801
              </li>
              <li>
                <a href="mailto:info@viondatasolutions.com" className="hover:text-brand-400 transition-colors">
                  info@viondatasolutions.com
                </a>
              </li>
              <li>
                <a href="mailto:sales@viondatasolutions.com" className="hover:text-brand-400 transition-colors">
                  sales@viondatasolutions.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Policies</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms & Conditions', 'Data Usage Policy', 'Disclaimer'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-brand-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-slate-500 text-sm">
            © {currentYear} Vion Data Solutions LLC. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {/* Social links could go here */}
          </div>
        </div>
      </div>
    </footer>
  );
}
