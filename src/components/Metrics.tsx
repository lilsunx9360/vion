import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

const metrics = [
  {
    label: 'Data Accuracy',
    value: 98,
    suffix: '%+',
    description: 'Industry-leading precision through manual verification.',
  },
  {
    label: 'Email Deliverability',
    value: 95,
    suffix: '%+',
    description: 'Minimal bounce rates for your outreach campaigns.',
  },
  {
    label: 'Client Retention',
    value: 90,
    suffix: '%+',
    description: 'Long-term partnerships built on consistent results.',
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-5xl sm:text-6xl font-extrabold text-brand-600">
      {count}{suffix}
    </span>
  );
}

export default function Metrics() {
  return (
    <section className="py-24 bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="mb-4">
                <Counter value={metric.value} suffix={metric.suffix} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{metric.label}</h3>
              <p className="text-slate-600 max-w-xs">{metric.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
