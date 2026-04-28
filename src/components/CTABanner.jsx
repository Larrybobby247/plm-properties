import { PML_BRAND_DATA } from '../data/brandData';
import './CTABanner.css';

export default function CTABanner() {
  const { contact } = PML_BRAND_DATA;
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="cta-section">
      <div className="cta-pattern"></div>
      <div className="container">
        <div className="cta-content reveal">
          <div className="tag cta-tag">Get Started Today</div>
          <h2>Your Dream Property<br />Awaits in Ibadan</h2>
          <p>Whether you're buying, investing, or looking for a luxury short-let, our expert team is ready to guide you every step of the way.</p>
          <div className="cta-actions">
            <button className="btn-primary" onClick={() => scrollTo('#contact')}>
              <i className="fa fa-envelope"></i> Send an Enquiry
            </button>
            {contact.phones.map((p) => (
              <div className="cta-phone" key={p}><i className="fa fa-phone"></i> {p}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
