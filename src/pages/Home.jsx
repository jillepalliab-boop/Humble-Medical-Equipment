import { Link } from 'react-router-dom';
import {
  ShoppingCart, CalendarDays, Truck, HeadphonesIcon,
  Star, ChevronRight, CheckCircle2, Building2, Home as HomeIcon, MapPin
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { getFeaturedProducts, categories } from '../data/products';
import './Home.css';

const featured = getFeaturedProducts();

const whyUs = [
  { icon: <Star size={22} />, title: 'Quality-Focused Selection', desc: 'Carefully sourced medical equipment from trusted manufacturers.' },
  { icon: <ShoppingCart size={22} />, title: 'Flexible Purchase Options', desc: 'Buy outright or rent for daily, weekly or monthly periods.' },
  { icon: <CalendarDays size={22} />, title: 'Flexible Rental Periods', desc: 'Daily, weekly and monthly rental plans to suit your needs.' },
  { icon: <Truck size={22} />, title: 'Delivery Support', desc: 'Delivery assistance across Vijayawada, Rajahmundry and Guntur.' },
  { icon: <Building2 size={22} />, title: 'Hospital & Home Care', desc: 'Solutions for hospitals, nursing homes and home patients.' },
  { icon: <HeadphonesIcon size={22} />, title: 'Customer Assistance', desc: 'Dedicated support for enquiries, orders and rentals.' },
];

const locations = [
  {
    name: 'Vijayawada',
    desc: 'Primary service location serving the Krishna district with the full range of medical equipment.',
    path: '/locations/vijayawada',
    img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80',
  },
  {
    name: 'Rajahmundry',
    desc: 'Regional service location covering the East Godavari district with equipment sales and rentals.',
    path: '/locations/rajahmundry',
    img: 'https://images.unsplash.com/photo-1567473030492-533b30c5494e?w=600&q=80',
  },
  {
    name: 'Guntur',
    desc: 'Serving patients and healthcare providers in the Guntur district with affordable solutions.',
    path: '/locations/guntur',
    img: 'https://images.unsplash.com/photo-1590080875852-4a506ac48ed7?w=600&q=80',
  },
];

export default function Home() {
  return (
    <div className="page-enter">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="section-label">Andhra Pradesh's Trusted Medical Equipment Partner</span>
          <h1 className="hero-title">
            Complete Medical Equipment<br />
            <span className="hero-highlight">Solutions – Buy or Rent</span>
          </h1>
          <p className="hero-subtitle">
            Your trusted partner for medical equipment in Vijayawada, Rajahmundry &amp; Guntur.
            Hospital beds, oxygen concentrators, wheelchairs and home healthcare equipment —
            purchase or rent for the duration you need.
          </p>
          <div className="hero-ctas">
            <Link to="/medical-equipment-for-sale" className="btn btn-primary btn-lg">
              <ShoppingCart size={18} /> Buy Equipment
            </Link>
            <Link to="/medical-equipment-on-rent" className="btn btn-teal btn-lg">
              <CalendarDays size={18} /> Rent Equipment
            </Link>
            <Link to="/contact-us" className="btn btn-outline-white btn-lg">
              Contact Our Team
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><strong>500+</strong><span>Products Available</span></div>
            <div className="hero-stat"><strong>3</strong><span>Service Locations</span></div>
            <div className="hero-stat"><strong>24/7</strong><span>WhatsApp Support</span></div>
          </div>
        </div>
      </section>

      {/* ── Service badges ── */}
      <section className="services-strip bg-light">
        <div className="container services-strip-inner">
          {[
            { icon: <ShoppingCart size={20} />, label: 'Equipment for Sale', desc: 'Purchase outright' },
            { icon: <CalendarDays size={20} />, label: 'Equipment on Rent', desc: 'Daily · Weekly · Monthly' },
            { icon: <HomeIcon size={20} />, label: 'Home Healthcare', desc: 'Patient care at home' },
            { icon: <Building2 size={20} />, label: 'Hospitals & Clinics', desc: 'Bulk & institutional' },
          ].map(s => (
            <div key={s.label} className="service-badge">
              <div className="service-badge-icon">{s.icon}</div>
              <div>
                <div className="service-badge-label">{s.label}</div>
                <div className="service-badge-desc">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Equipment Categories</h2>
            <p className="section-subtitle">
              Browse our complete range across six equipment categories, available for purchase and rental.
            </p>
          </div>
          <div className="grid grid-3 categories-grid">
            {categories.map(cat => (
              <Link key={cat.id} to={`/categories/${cat.slug}`} className="cat-card card">
                <div className="cat-img-wrap">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                  <div className="cat-overlay" />
                </div>
                <div className="cat-body">
                  <span className="cat-icon">{cat.icon}</span>
                  <h3 className="cat-name">{cat.name}</h3>
                  <p className="cat-desc">{cat.description}</p>
                  <span className="cat-link text-primary">
                    View products <ChevronRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="section bg-grey">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Popular Picks</span>
            <h2 className="section-title">Featured Equipment</h2>
            <p className="section-subtitle">
              Most-requested products available for sale and rent.
            </p>
          </div>
          <div className="grid grid-4">
            {featured.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '36px' }}>
            <Link to="/medical-equipment-for-sale" className="btn btn-outline" style={{ marginRight: '12px' }}>
              View All Products
            </Link>
            <Link to="/medical-equipment-on-rent" className="btn btn-teal">
              Rent Equipment
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Why Humble Medical Equipment</span>
            <h2 className="section-title">Your Trusted Equipment Partner</h2>
            <p className="section-subtitle">
              We focus on quality, affordability and dependable service across all three locations.
            </p>
          </div>
          <div className="grid grid-3 why-grid">
            {whyUs.map(item => (
              <div key={item.title} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Locations ── */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Service Coverage</span>
            <h2 className="section-title">Our Service Locations</h2>
            <p className="section-subtitle">
              We serve customers across three major cities in Andhra Pradesh.
            </p>
          </div>
          <div className="grid grid-3">
            {locations.map(loc => (
              <Link key={loc.name} to={loc.path} className="location-card card">
                <div className="location-img-wrap">
                  <img src={loc.img} alt={loc.name} loading="lazy" />
                  <div className="location-overlay">
                    <MapPin size={20} />
                    <span>{loc.name}</span>
                  </div>
                </div>
                <div className="location-body">
                  <h3 className="location-name">{loc.name}</h3>
                  <p className="location-desc">{loc.desc}</p>
                  <span className="btn btn-outline btn-sm" style={{ marginTop: '12px' }}>
                    View Equipment in {loc.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Home Healthcare banner ── */}
      <section className="home-care-banner section">
        <div className="container">
          <div className="home-care-inner">
            <div className="home-care-text">
              <span className="section-label">Home Patient Care</span>
              <h2 className="section-title">Equipment for Home Use</h2>
              <p style={{ color: 'var(--grey-600)', marginBottom: '20px', lineHeight: 1.7 }}>
                Whether a family member is recovering after surgery, needs mobility assistance
                or requires respiratory support — Humble Medical Equipment helps you find the
                right solution with flexible purchase and rental options.
              </p>
              <ul className="home-care-list">
                {['Hospital Beds', 'Oxygen Concentrators', 'Wheelchairs', 'Air Mattresses', 'Suction Machines', 'Patient Monitors'].map(item => (
                  <li key={item}><CheckCircle2 size={16} className="text-teal" /> {item}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
                <Link to="/home-healthcare-equipment" className="btn btn-primary">
                  Explore Home Care Equipment
                </Link>
                <Link to="/contact-us" className="btn btn-outline">
                  Get a Quote
                </Link>
              </div>
            </div>
            <div className="home-care-img">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=80"
                alt="Home patient care equipment"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container text-center">
          <h2 className="cta-title">Ready to Find the Right Equipment?</h2>
          <p className="cta-sub">
            Browse our catalogue or contact our team for guidance on the right
            equipment for your requirements.
          </p>
          <div className="cta-buttons">
            <Link to="/medical-equipment-for-sale" className="btn btn-primary btn-lg">
              <ShoppingCart size={18} /> Browse All Equipment
            </Link>
            <Link to="/contact-us" className="btn btn-outline-white btn-lg">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
