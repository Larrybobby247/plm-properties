import { PML_BRAND_DATA } from '../data/brandData';
import './Listings.css';

export default function Listings() {
  const { listings } = PML_BRAND_DATA;

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="listings" id="listings">
      <div className="container">
        <div className="section-header reveal">
          <div className="tag">Featured Properties</div>
          <h2>Exclusive Listings</h2>
          <p>Handpicked luxury properties across Ibadan's most coveted neighbourhoods.</p>
        </div>
        <div className="listings-grid">
          {listings.map((l) => (
            <div className="listing-card reveal" key={l.id}>
              <div className="listing-img-wrap">
                <img src={l.image} alt={l.title} />
                <span className={`listing-badge ${l.category === 'Short-let' ? 'short' : ''}`}>
                  {l.category}
                </span>
              </div>
              <div className="listing-body">
                <h3>{l.title}</h3>
                <div className="listing-loc">
                  <i className="fa fa-location-dot"></i> {l.location}
                </div>
                <div className="listing-price">{l.price}</div>
                <div className="listing-footer">
                  <span className="listing-meta">
                    <i className="fa fa-bed"></i> {l.beds} Bed{l.beds > 1 ? 's' : ''} &nbsp;
                    <i className="fa fa-bath"></i> {l.baths} Bath{l.baths > 1 ? 's' : ''}
                  </span>
                  <button
                    className="listing-btn"
                    onClick={() => scrollTo('#contact')}
                  >
                    {l.category === 'Short-let' ? 'Book Now' : 'Enquire'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
