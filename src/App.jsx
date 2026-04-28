import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Listings from './components/Listings';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import './index.css';

export default function App() {
  useEffect(() => {
    const revealAll = () => {
      document.querySelectorAll('.reveal').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80) {
          el.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', revealAll);
    setTimeout(revealAll, 200);
    return () => window.removeEventListener('scroll', revealAll);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Listings />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
