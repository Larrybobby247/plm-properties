import { useState } from 'react';
import { PML_BRAND_DATA } from '../data/brandData';
import './Contact.css';

export default function Contact() {
  const { contact } = PML_BRAND_DATA;
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', interest: 'Property Purchase', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info reveal">
            <div className="tag">Get In Touch</div>
            <h2>Let's Find Your Perfect Property</h2>
            <p>Reach out to our team for property enquiries, inspection bookings, or investment consultations.</p>

            {[
              { icon: 'fa-location-dot', label: 'Office Address', value: contact.address },
              { icon: 'fa-phone', label: 'Phone Lines', value: contact.phones.join('  |  ') },
              { icon: 'fa-envelope', label: 'Email Address', value: contact.email },
            ].map((item) => (
              <div className="contact-item" key={item.label}>
                <div className="contact-icon"><i className={`fa ${item.icon}`}></i></div>
                <div className="contact-item-text">
                  <strong>{item.label}</strong>{item.value}
                </div>
              </div>
            ))}

            <div className="social-links">
              <a className="social-link" href={contact.socials.instagram} target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
              <a className="social-link" href={contact.socials.facebook} target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>
              <a className="social-link" href={contact.socials.twitter} target="_blank" rel="noreferrer"><i className="fab fa-x-twitter"></i></a>
              <a className="social-link" href={contact.whatsappLink} target="_blank" rel="noreferrer"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>

          <div className="form-card reveal">
            <h3>Send Us a Message</h3>
            {sent ? (
              <div className="form-success">
                <i className="fa fa-circle-check"></i>
                <p>Thank you! We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input name="firstName" type="text" placeholder="Adeola" value={form.firstName} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input name="lastName" type="text" placeholder="Samuel" value={form.lastName} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input name="phone" type="tel" placeholder="+234 800 000 0000" value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Interest</label>
                  <select name="interest" value={form.interest} onChange={handleChange}>
                    {['Property Purchase', 'Short-let Booking', 'Land Banking', 'Facility Management', 'Consulting'].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" placeholder="Tell us about your property needs..." value={form.message} onChange={handleChange}></textarea>
                </div>
                <button type="submit" className="form-submit">
                  <i className="fa fa-paper-plane"></i> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
