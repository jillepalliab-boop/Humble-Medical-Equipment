import { Link } from 'react-router-dom';
import { Target, Eye, Heart, Award } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <div className="page-enter">
      <div className="page-header bg-light">
        <div className="container">
          <span className="section-label">About Us</span>
          <h1 className="page-title">About Humble Medical Equipment</h1>
          <p className="page-subtitle">
            Making essential medical equipment accessible and affordable across Andhra Pradesh.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container about-intro-grid">
          <div className="about-text">
            <p>
              Humble Medical Equipment is focused on making essential medical equipment
              accessible to individuals, families and healthcare institutions through
              convenient sales and rental services.
            </p>
            <p>
              We understand that patients recovering from surgery, elderly individuals
              and people requiring ongoing medical support may need reliable equipment
              at home. We aim to simplify this process by offering a range of medical
              equipment for different healthcare requirements.
            </p>
            <p>
              With service coverage focused on Vijayawada, Rajahmundry, Guntur and Khammam,
              we aim to support customers with convenient equipment enquiries,
              flexible rental arrangements and customer assistance.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
              <Link to="/medical-equipment-for-sale" className="btn btn-primary">
                Browse Equipment
              </Link>
              <Link to="/contact-us" className="btn btn-outline">
                Contact Our Team
              </Link>
            </div>
          </div>
          <div className="about-img">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=700&q=80"
              alt="Medical equipment"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-2 mv-grid">
            <div className="mv-card">
              <div className="mv-icon"><Target size={28} /></div>
              <h2 className="mv-title">Our Mission</h2>
              <p className="mv-desc">
                To make quality medical equipment accessible and affordable through
                dependable sales and rental solutions. We aim to reduce the barriers
                patients and families face when sourcing essential healthcare equipment.
              </p>
            </div>
            <div className="mv-card">
              <div className="mv-icon"><Eye size={28} /></div>
              <h2 className="mv-title">Our Vision</h2>
              <p className="mv-desc">
                To become a trusted medical equipment provider across Andhra Pradesh
                by delivering customer-focused healthcare equipment solutions. We plan
                to expand our reach and product range to serve more communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-label">What We Stand For</span>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="grid grid-3" style={{ marginTop: '32px' }}>
            {[
              { icon: <Award size={22} />, title: 'Quality', desc: 'Carefully selected equipment from reliable manufacturers to ensure patient safety and durability.' },
              { icon: <Heart size={22} />, title: 'Compassion', desc: 'We understand the stress patients and families face and offer empathetic, patient-focused service.' },
              { icon: <Target size={22} />, title: 'Affordability', desc: 'Flexible purchase and rental options designed to suit different budgets and durations.' },
            ].map(v => (
              <div key={v.title} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-light">
        <div className="container text-center">
          <h2 className="section-title">Ready to Get Started?</h2>
          <p className="section-subtitle">
            Browse our equipment or contact our team for personalised assistance.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/medical-equipment-for-sale" className="btn btn-primary btn-lg">Browse Equipment</Link>
            <Link to="/contact-us" className="btn btn-outline btn-lg">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
