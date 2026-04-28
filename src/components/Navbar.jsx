import { useState, useEffect } from 'react';
import { PML_BRAND_DATA } from '../data/brandData';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <div className="logo">
          <div className="logo-badge">{PML_BRAND_DATA.logo}</div>
          Properties
        </div>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['#about', '#services', '#listings', '#testimonials', '#contact'].map((href, i) => (
            <li key={i}>
              <a href={href} onClick={(e) => { e.preventDefault(); scrollTo(href); }}>
                {href.replace('#', '').charAt(0).toUpperCase() + href.replace('#', '').slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="nav-cta" onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}>
          Book Inspection
        </a>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </div>
      </div>
    </nav>
  );
}
