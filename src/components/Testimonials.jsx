import { PML_BRAND_DATA } from '../data/brandData';
import './Testimonials.css';

export default function Testimonials() {
  const { testimonials } = PML_BRAND_DATA;

  return (
    <section id="testimonials">
      <div className="container">
        <div className="section-header reveal">
          <div className="tag">Client Stories</div>
          <h2>What Our Clients Say</h2>
          <p>Real experiences from homebuyers, investors, and guests who trust PML Properties.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card reveal" key={t.id}>
              <div className="stars">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
              <p>"{t.text}"</p>
              <div className="reviewer">
                <div className="reviewer-avatar">{t.initials}</div>
                <div>
                  <div className="reviewer-name">{t.name}</div>
                  <div className="reviewer-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
