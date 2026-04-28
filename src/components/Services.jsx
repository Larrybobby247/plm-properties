import { PML_BRAND_DATA } from '../data/brandData';
import './Services.css';

export default function Services() {
  const { services } = PML_BRAND_DATA;

  return (
    <section id="services">
      <div className="container">
        <div className="section-header reveal">
          <div className="tag">What We Offer</div>
          <h2>Our Core Services</h2>
          <p>Comprehensive real estate solutions designed to meet your property goals, from acquisition to management.</p>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card reveal" key={s.id}>
              <div className="service-icon">
                <i className={`fa-solid ${s.icon}`}></i>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
