import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Industries from './components/Industries';
import WhyChooseUs from './components/WhyChooseUs';
import Metrics from './components/Metrics';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <About />
        <Services />
        <Process />
        <Industries />
        <WhyChooseUs />
        <Metrics />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

