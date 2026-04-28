import { PML_BRAND_DATA } from '../data/brandData';
import './Hero.css';

export default function Hero() {
  const { hero } = PML_BRAND_DATA;

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-pattern"></div>
      <img
        className="hero-img"
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=80"
        alt="Luxury Ibadan home"
      />
      <div className="hero-overlay"></div>

      <div className="hero-content container">
        <div className="tag">Ibadan's Premier Real Estate</div>
        <h1>
          Premium Real Estate<br />
          Solutions in the <em>Heart</em><br />
          of Ibadan
        </h1>
        <p>{hero.description}</p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => scrollTo('#listings')}>
            <i className="fa fa-building"></i> {hero.ctaPrimary}
          </button>
          <button className="btn-outline" onClick={() => scrollTo('#contact')}>
            <i className="fa fa-calendar-check"></i> {hero.ctaSecondary}
          </button>
        </div>
      </div>

      <div className="hero-stats">
        <div className="hero-stats-inner container">
          {[
            { num: '200+', label: 'Properties Sold' },
            { num: '8+', label: 'Years Experience' },
            { num: '98%', label: 'Client Satisfaction' },
            { num: '50+', label: 'Verified Estates' },
          ].map((s, i) => (
            <div className="stat-item" key={i}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
