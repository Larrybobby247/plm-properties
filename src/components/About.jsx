import { useEffect, useRef } from 'react';
import { PML_BRAND_DATA } from '../data/brandData';
import './About.css';

export default function About() {
  const { about } = PML_BRAND_DATA;
  const refs = [useRef(), useRef()];

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    refs.forEach((r) => r.current && obs.observe(r.current));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-img-wrap reveal" ref={refs[0]}>
            <img
              className="about-img"
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"
              alt="Luxury Ibadan property interior"
            />
            <div className="about-badge">
              <div className="num">8+</div>
              <div className="lbl">Years of Excellence</div>
            </div>
          </div>

          <div className="about-content reveal" ref={refs[1]}>
            <div className="tag">About PML Properties</div>
            <h2>Ibadan's Most Trusted Real Estate Partner</h2>
            <p>{about.shortDescription}</p>
            <p>
              <strong>Our Mission:</strong> {about.mission}
            </p>
            <div className="values">
              {about.values.map((v) => (
                <div className="value-pill" key={v}>
                  <i className="fa fa-star"></i> {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
