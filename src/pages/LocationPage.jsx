import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './LocationPage.css';

const locationData = {
  vijayawada: {
    name: 'Vijayawada',
    desc: 'Humble Medical Equipment provides medical equipment for sale and rent in Vijayawada. Explore hospital beds, oxygen concentrators, wheelchairs, suction machines and essential home healthcare equipment for patients, caregivers, hospitals and nursing homes.',
    keywords: ['Medical equipment in Vijayawada', 'Medical equipment rental in Vijayawada', 'Hospital bed rental Vijayawada', 'Oxygen concentrator rental Vijayawada', 'Wheelchair rental Vijayawada'],
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200&q=80',
    address: 'Vijayawada, Andhra Pradesh',
    type: 'Primary Service Location',
  },
  rajahmundry: {
    name: 'Rajahmundry',
    desc: 'Looking for reliable medical equipment in Rajahmundry? Humble Medical Equipment offers sales and rental options for hospital beds, oxygen equipment, mobility aids and patient-care products. Contact our team to enquire about product availability and rental arrangements.',
    keywords: ['Medical equipment in Rajahmundry', 'Medical equipment rental Rajahmundry', 'Hospital bed rental Rajahmundry', 'Oxygen concentrator on rent Rajahmundry', 'Wheelchair for rent Rajahmundry'],
    image: 'https://images.unsplash.com/photo-1567473030492-533b30c5494e?w=1200&q=80',
    address: 'Rajahmundry, Andhra Pradesh',
    type: 'Regional Service Location',
  },
  guntur: {
    name: 'Guntur',
    desc: 'Humble Medical Equipment supports patients and healthcare providers in Guntur with medical equipment sales and rental solutions. Browse our range of hospital beds, oxygen concentrators, wheelchairs, patient-care equipment and home healthcare products.',
    keywords: ['Medical equipment in Guntur', 'Medical equipment rental in Guntur', 'Hospital bed rental Guntur', 'Oxygen cylinder rental Guntur', 'Wheelchair rental Guntur'],
    image: 'https://images.unsplash.com/photo-1590080875852-4a506ac48ed7?w=1200&q=80',
    address: 'Guntur, Andhra Pradesh',
    type: 'Regional Service Location',
  },
  khammam: {
    name: 'Khammam',
    desc: 'Humble Medical Equipment now serves patients and healthcare providers in Khammam with quality medical equipment for sale and rent. From hospital beds and oxygen concentrators to wheelchairs and home healthcare products — we help you access the right equipment with flexible options.',
    keywords: ['Medical equipment in Khammam', 'Medical equipment rental Khammam', 'Hospital bed rental Khammam', 'Oxygen concentrator rental Khammam', 'Wheelchair rental Khammam'],
    image: 'https://images.unsplash.com/photo-1619468129361-605ebea04b44?w=1200&q=80',
    address: 'Khammam, Telangana',
    type: 'Service Location',
  },
};

export default function LocationPage() {
  const { city } = useParams();
  const data = locationData[city];

  if (!data) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Location not found</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '16px' }}>Back to Home</Link>
      </div>
    );
  }

  const localProducts = products.filter(p => p.locations.includes(data.name)).slice(0, 8);

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="location-hero" style={{ backgroundImage: `url(${data.image})` }}>
        <div className="location-hero-overlay" />
        <div className="container location-hero-content">
          <span className="section-label">{data.type}</span>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'white', margin: '8px 0 16px' }}>
            Medical Equipment in {data.name}
          </h1>
          <div className="location-hero-badges">
            <span className="badge badge-blue"><MapPin size={12} /> {data.address}</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
            <Link to="/medical-equipment-for-sale" className="btn btn-primary btn-lg">Browse Equipment</Link>
            <Link to="/medical-equipment-on-rent" className="btn btn-teal btn-lg">Rent Equipment</Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="location-content-grid">
            <div className="location-desc-col">
              <h2 className="section-title">Medical Equipment in {data.name}</h2>
              <p style={{ color: 'var(--grey-600)', lineHeight: 1.75, marginBottom: '24px' }}>{data.desc}</p>

              <h3 style={{ fontWeight: 700, marginBottom: '12px', fontSize: '1rem' }}>
                Equipment Available in {data.name}:
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['Hospital Beds (Manual, Electric, ICU)', 'Oxygen Concentrators (5 LPM & 10 LPM)', 'Wheelchairs & Mobility Aids', 'Patient Care Equipment', 'Hospital Furniture', 'Home Healthcare Products'].map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--teal)', flexShrink: 0 }} /> {item}
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: '24px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a href="https://wa.me/919666566881" className="btn btn-teal" target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={16} /> WhatsApp Enquiry
                </a>
                <a href="tel:+919666566881" className="btn btn-outline">
                  <Phone size={16} /> Call Us
                </a>
              </div>
            </div>

            <div className="location-keywords-col">
              <div className="keywords-card">
                <h3 className="keywords-title">People Also Search For</h3>
                <ul className="keywords-list">
                  {data.keywords.map(kw => (
                    <li key={kw}># {kw}</li>
                  ))}
                </ul>
              </div>
              <div className="contact-card">
                <h3>Contact for {data.name}</h3>
                <p><Phone size={14} /> <a href="tel:+919666566881">+91 96665 66881</a></p>
                <p><MessageCircle size={14} /> <a href="https://wa.me/919666566881" target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
                <p><MapPin size={14} /> {data.address}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      {localProducts.length > 0 && (
        <section className="section bg-grey">
          <div className="container">
            <h2 className="section-title">Equipment Available in {data.name}</h2>
            <div className="grid grid-4" style={{ marginTop: '24px' }}>
              {localProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
            <div className="text-center" style={{ marginTop: '32px' }}>
              <Link to="/medical-equipment-for-sale" className="btn btn-primary">View All Equipment</Link>
            </div>
          </div>
        </section>
      )}

      {/* Other locations */}
      <section className="section">
        <div className="container text-center">
          <h2 className="section-title">Other Service Locations</h2>
          <div className="other-locs">
            {Object.entries(locationData).filter(([key]) => key !== city).map(([key, loc]) => (
              <Link key={key} to={`/locations/${key}`} className="other-loc-card card">
                <MapPin size={20} style={{ color: 'var(--primary)' }} />
                <h3>{loc.name}</h3>
                <p>{loc.type}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
