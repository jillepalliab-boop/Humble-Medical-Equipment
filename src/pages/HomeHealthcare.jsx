import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './HomeHealthcare.css';

const homeCategories = ['hospital-beds', 'oxygen-equipment', 'wheelchairs', 'patient-care', 'home-healthcare'];
const homeProducts = products.filter(p => homeCategories.includes(p.categoryId));

export default function HomeHealthcare() {
  return (
    <div className="page-enter">
      <div className="hh-hero">
        <div className="hh-hero-overlay" />
        <div className="container hh-hero-content">
          <span className="section-label">Home Patient Care</span>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'white', margin: '8px 0 16px', maxWidth: '640px' }}>
            Medical Equipment for Home Patient Care
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', maxWidth: '540px', lineHeight: 1.65, marginBottom: '24px' }}>
            Make home patient care more convenient with essential medical equipment.
            Whether a family member is recovering after surgery, needs mobility assistance
            or requires respiratory support, we help you explore suitable options.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/medical-equipment-on-rent" className="btn btn-teal btn-lg">Rent for Home Use</Link>
            <Link to="/contact-us" className="btn btn-outline-white btn-lg">Get a Recommendation</Link>
          </div>
        </div>
      </div>

      {/* Popular home care items */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Most Requested</span>
            <h2 className="section-title">Popular Home-Care Equipment</h2>
          </div>
          <div className="hh-popular-grid" style={{ marginTop: '32px' }}>
            {[
              { emoji: '🛏️', name: 'Hospital Beds', desc: 'Manual, electric and semi-Fowler beds for comfortable home recovery.', link: '/categories/hospital-beds' },
              { emoji: '🫁', name: 'Oxygen Concentrators', desc: '5 LPM and 10 LPM concentrators for respiratory therapy at home.', link: '/categories/oxygen-equipment' },
              { emoji: '♿', name: 'Wheelchairs', desc: 'Manual, commode and electric wheelchairs for mobility assistance.', link: '/categories/wheelchairs' },
              { emoji: '🛡️', name: 'Air Mattresses', desc: 'Alternating pressure air mattresses to prevent bedsores.', link: '/categories/patient-care' },
              { emoji: '🩺', name: 'Suction Machines', desc: 'Portable electric suction machines for home nursing care.', link: '/categories/patient-care' },
              { emoji: '📊', name: 'Patient Monitors', desc: 'Bedside monitors for vital sign tracking at home.', link: '/categories/patient-care' },
            ].map(item => (
              <Link key={item.name} to={item.link} className="hh-item-card card">
                <span className="hh-item-emoji">{item.emoji}</span>
                <h3 className="hh-item-name">{item.name}</h3>
                <p className="hh-item-desc">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How rental works */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Simple Process</span>
            <h2 className="section-title">How Equipment Rental Works</h2>
          </div>
          <div className="hh-steps" style={{ marginTop: '32px' }}>
            {[
              { step: '01', title: 'Browse & Select', desc: 'Browse our equipment categories and select the item you need for home use.' },
              { step: '02', title: 'Choose Duration', desc: 'Select daily, weekly or monthly rental duration based on your requirement.' },
              { step: '03', title: 'Submit Enquiry', desc: 'Add to cart and submit your enquiry, or contact us directly via WhatsApp.' },
              { step: '04', title: 'Confirm & Deliver', desc: 'Our team confirms availability, pricing and arranges delivery to your location.' },
            ].map(s => (
              <div key={s.step} className="hh-step">
                <div className="hh-step-num">{s.step}</div>
                <h3 className="hh-step-title">{s.title}</h3>
                <p className="hh-step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section bg-grey">
        <div className="container">
          <h2 className="section-title">Home Healthcare Equipment</h2>
          <div className="grid grid-4" style={{ marginTop: '24px' }}>
            {homeProducts.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="text-center" style={{ marginTop: '32px' }}>
            <Link to="/medical-equipment-for-sale" className="btn btn-primary">View All Equipment</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
