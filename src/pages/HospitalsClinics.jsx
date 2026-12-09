import { Link } from 'react-router-dom';
import { Building2, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import './HospitalsClinics.css';

const facilityTypes = [
  'Hospitals', 'Clinics', 'Nursing Homes', 'Diagnostic Centres',
  'Home Healthcare Agencies', 'Elderly Care Facilities', 'Rehabilitation Centres'
];

const services = [
  { icon: '📦', title: 'Bulk Equipment Supply', desc: 'Large-volume equipment orders for hospital wards, ICUs and nursing facilities.' },
  { icon: '🪑', title: 'Hospital Furniture Supply', desc: 'Overbed tables, bedside lockers, IV stands, examination tables and screens.' },
  { icon: '📅', title: 'Equipment Rental', desc: 'Flexible rental arrangements for temporary requirements and project-based needs.' },
  { icon: '📋', title: 'Institutional Quotations', desc: 'Formal quotations for procurement departments and purchase committees.' },
  { icon: '🔍', title: 'Product Demonstrations', desc: 'Equipment demonstrations for evaluation prior to bulk purchase where available.' },
  { icon: '🛠️', title: 'After-Sales Support', desc: 'Maintenance and after-sales assistance for equipment purchased from us.' },
];

export default function HospitalsClinics() {
  return (
    <div className="page-enter">
      <div className="hc-hero">
        <div className="hc-hero-overlay" />
        <div className="container hc-hero-content">
          <span className="section-label">Institutional & B2B Solutions</span>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'white', margin: '8px 0 16px', maxWidth: '640px' }}>
            Medical Equipment Solutions for Hospitals &amp; Healthcare Facilities
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', maxWidth: '540px', lineHeight: 1.65, marginBottom: '24px' }}>
            We cater to equipment requirements from hospitals, clinics, nursing homes
            and other healthcare facilities with bulk supply, rental and institutional solutions.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="https://wa.me/919999999999" className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> Request a Quote
            </a>
            <Link to="/contact-us" className="btn btn-outline-white btn-lg">Contact Our Team</Link>
          </div>
        </div>
      </div>

      {/* Facility types */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Who We Serve</span>
            <h2 className="section-title">Healthcare Facilities We Support</h2>
          </div>
          <div className="facility-grid" style={{ marginTop: '28px' }}>
            {facilityTypes.map(f => (
              <div key={f} className="facility-pill">
                <Building2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                {f}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Our Institutional Services</span>
            <h2 className="section-title">What We Offer to Healthcare Facilities</h2>
          </div>
          <div className="grid grid-3" style={{ marginTop: '32px' }}>
            {services.map(s => (
              <div key={s.title} className="service-card card" style={{ padding: '24px' }}>
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{s.icon}</div>
                <h3 style={{ fontWeight: 700, marginBottom: '8px' }}>{s.title}</h3>
                <p style={{ color: 'var(--grey-600)', fontSize: '0.9rem', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products available */}
      <section className="section bg-grey">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Equipment Range</span>
            <h2 className="section-title">Equipment Available for Institutions</h2>
          </div>
          <div className="inst-products-grid" style={{ marginTop: '28px' }}>
            {[
              { name: 'Hospital Beds', items: ['Electric hospital beds', 'Manual hospital beds', 'ICU beds (5-function)', 'Semi-Fowler beds'], link: '/categories/hospital-beds' },
              { name: 'Oxygen Equipment', items: ['5 LPM concentrators', '10 LPM concentrators', 'Oxygen cylinders', 'Flow meters & regulators'], link: '/categories/oxygen-equipment' },
              { name: 'Patient Care', items: ['Patient monitors', 'Suction machines', 'Air mattresses', 'Nebulizers'], link: '/categories/patient-care' },
              { name: 'Hospital Furniture', items: ['Overbed tables', 'Bedside lockers', 'IV stands', 'Examination tables'], link: '/categories/hospital-furniture' },
            ].map(cat => (
              <div key={cat.name} className="inst-cat-card card" style={{ padding: '20px' }}>
                <h3 style={{ fontWeight: 700, marginBottom: '12px', color: 'var(--navy)' }}>{cat.name}</h3>
                <ul style={{ listStyle: 'none' }}>
                  {cat.items.map(item => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', marginBottom: '7px' }}>
                      <CheckCircle2 size={14} style={{ color: 'var(--teal)', flexShrink: 0 }} /> {item}
                    </li>
                  ))}
                </ul>
                <Link to={cat.link} className="btn btn-outline btn-sm" style={{ marginTop: '12px', width: '100%', justifyContent: 'center' }}>
                  View Products
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="hc-cta-box">
            <div>
              <h2 style={{ fontWeight: 800, fontSize: '1.6rem', marginBottom: '8px' }}>
                Need a Bulk Quotation or Institutional Enquiry?
              </h2>
              <p style={{ color: 'var(--grey-600)', lineHeight: 1.65 }}>
                Contact our team with your requirements and we will respond with pricing,
                availability and delivery details.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexShrink: 0, flexWrap: 'wrap' }}>
              <a href="https://wa.me/919999999999" className="btn btn-teal" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a href="tel:+919999999999" className="btn btn-primary"><Phone size={16} /> Call Us</a>
              <Link to="/contact-us" className="btn btn-outline">Send Enquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
