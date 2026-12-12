import { Link } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import {
  ShoppingCart, CalendarDays, Truck, Headphones,
  Star, ChevronRight, CheckCircle2, Building2,
  Home as HomeIcon, MapPin, MessageCircle, Phone, ArrowRight,
  ChevronLeft, ChevronRight as ChevronRightIcon
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { getFeaturedProducts, categories } from '../data/products';
import './Home.css';

const featured = getFeaturedProducts();

// ── 4 Hero Slides ──
const heroSlides = [
  {
    id: 1,
    label: 'Hospital Beds',
    title: 'Quality Hospital Beds',
    titleAccent: 'For Home & Hospital',
    subtitle: 'Electric, manual, semi-Fowler and ICU beds available for purchase and rental. Delivered across Vijayawada, Rajahmundry, Guntur & Khammam.',
    ctaPrimary: { label: 'Buy Hospital Beds', href: '/categories/hospital-beds' },
    ctaSecondary: { label: 'Rent a Bed', href: '/medical-equipment-on-rent' },
    bg: 'linear-gradient(135deg, #0D1B3E 0%, #1A56C4 60%, #1AAB8A 100%)',
    image: null, // uses CSS gradient
    stat1: { value: '6+', label: 'Bed Types' },
    stat2: { value: '4', label: 'Locations' },
    stat3: { value: '24/7', label: 'Support' },
  },
  {
    id: 2,
    label: 'Oxygen Equipment',
    title: 'Oxygen Concentrators',
    titleAccent: '& Cylinders on Rent',
    subtitle: '5 LPM and 10 LPM oxygen concentrators, cylinders with regulators and accessories — available for home use and hospitals.',
    ctaPrimary: { label: 'View Oxygen Equipment', href: '/categories/oxygen-equipment' },
    ctaSecondary: { label: 'Rent Now', href: '/medical-equipment-on-rent' },
    bg: 'linear-gradient(135deg, #064E3B 0%, #047857 50%, #1A56C4 100%)',
    stat1: { value: '5', label: 'LPM & 10 LPM' },
    stat2: { value: '₹180', label: 'Rent/Day' },
    stat3: { value: 'Home', label: 'Delivery' },
  },
  {
    id: 3,
    label: 'Wheelchairs & Mobility',
    title: 'Wheelchairs &',
    titleAccent: 'Mobility Aids',
    subtitle: 'Manual, electric and commode wheelchairs, walker frames and mobility aids for patients recovering at home or in hospitals.',
    ctaPrimary: { label: 'View Wheelchairs', href: '/categories/wheelchairs' },
    ctaSecondary: { label: 'Rent a Wheelchair', href: '/medical-equipment-on-rent' },
    bg: 'linear-gradient(135deg, #1E1B4B 0%, #4338CA 55%, #0EA5E9 100%)',
    stat1: { value: '4+', label: 'Wheelchair Types' },
    stat2: { value: '₹60', label: 'Rent/Day' },
    stat3: { value: 'All', label: '4 Cities' },
  },
  {
    id: 4,
    label: 'Home Healthcare',
    title: 'Complete Medical',
    titleAccent: 'Equipment Solutions',
    subtitle: 'From thermometers and BP monitors to patient monitors and suction machines — buy or rent the right equipment for home patient care.',
    ctaPrimary: { label: 'Browse All Equipment', href: '/medical-equipment-for-sale' },
    ctaSecondary: { label: 'Contact Our Team', href: '/contact-us' },
    bg: 'linear-gradient(135deg, #0D1B3E 0%, #1A56C4 50%, #7C3AED 100%)',
    stat1: { value: '500+', label: 'Products' },
    stat2: { value: 'Buy', label: '& Rent' },
    stat3: { value: '4', label: 'Locations' },
  },
];

const whyUs = [
  { icon: <Star size={22} />,        title: 'Quality Equipment',        desc: 'Carefully sourced from trusted manufacturers for safety and durability.' },
  { icon: <ShoppingCart size={22} />, title: 'Buy or Rent Flexibly',     desc: 'Purchase outright or rent daily, weekly and monthly — your choice.' },
  { icon: <CalendarDays size={22} />, title: 'Flexible Rental Periods',  desc: 'Short-term or long-term rentals with transparent pricing.' },
  { icon: <Truck size={22} />,        title: 'Delivery Support',         desc: 'Doorstep delivery across Vijayawada, Rajahmundry, Guntur & Khammam.' },
  { icon: <Building2 size={22} />,    title: 'Hospital & Home Care',     desc: 'Serving individuals, families, hospitals and nursing homes.' },
  { icon: <Headphones size={22} />,   title: 'Dedicated Support',        desc: 'WhatsApp and phone support for enquiries, orders and rentals.' },
];

const locations = [
  {
    name: 'Vijayawada',
    tag: 'Primary Location',
    desc: 'Full equipment range covering the Krishna district.',
    path: '/locations/vijayawada',
    img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80',
    color: '#1A56C4',
  },
  {
    name: 'Rajahmundry',
    tag: 'Service Location',
    desc: 'Sales and rentals across the East Godavari district.',
    path: '/locations/rajahmundry',
    img: 'https://images.unsplash.com/photo-1567473030492-533b30c5494e?w=600&q=80',
    color: '#1AAB8A',
  },
  {
    name: 'Guntur',
    tag: 'Service Location',
    desc: 'Affordable solutions for patients and hospitals in Guntur.',
    path: '/locations/guntur',
    img: 'https://images.unsplash.com/photo-1590080875852-4a506ac48ed7?w=600&q=80',
    color: '#7C3AED',
  },
  {
    name: 'Khammam',
    tag: 'Service Location',
    desc: 'Medical equipment sales and rentals serving Khammam district.',
    path: '/locations/khammam',
    img: 'https://images.unsplash.com/photo-1619468129361-605ebea04b44?w=600&q=80',
    color: '#DC2626',
  },
];

const homeCarItems = [
  'Hospital Beds', 'Oxygen Concentrators', 'Wheelchairs',
  'Air Mattresses', 'Suction Machines', 'Patient Monitors',
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback((index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(index);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating]);

  const next = useCallback(() => goTo((current + 1) % heroSlides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + heroSlides.length) % heroSlides.length), [current, goTo]);

  // Auto-play every 5 seconds
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = heroSlides[current];

  return (
    <div className="page-enter">

      {/* ════════════════ HERO SLIDER ════════════════ */}
      <section className="hero-slider" style={{ background: slide.bg }}>
        <div className="hero-slider-bg-overlay" />

        {/* Slide content */}
        <div className={`container hero-slide-content${isAnimating ? ' animating' : ''}`} key={slide.id}>
          <div className="hero-text">
            <div className="hero-label">
              <span className="hero-label-dot" />
              {slide.label}
            </div>
            <h1 className="hero-title">
              {slide.title}
              <span className="hero-title-accent"> {slide.titleAccent}</span>
            </h1>
            <p className="hero-subtitle">{slide.subtitle}</p>
            <div className="hero-ctas">
              <Link to={slide.ctaPrimary.href} className="btn btn-primary btn-lg">
                <ShoppingCart size={18} /> {slide.ctaPrimary.label}
              </Link>
              <Link to={slide.ctaSecondary.href} className="btn btn-teal btn-lg">
                <CalendarDays size={18} /> {slide.ctaSecondary.label}
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>{slide.stat1.value}</strong>
                <span>{slide.stat1.label}</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <strong>{slide.stat2.value}</strong>
                <span>{slide.stat2.label}</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <strong>{slide.stat3.value}</strong>
                <span>{slide.stat3.label}</span>
              </div>
            </div>
          </div>

          {/* Quick Enquiry card */}
          <div className="hero-card-wrap">
            <div className="hero-card">
              <div className="hero-card-title">Quick Enquiry</div>
              <p className="hero-card-desc">Get availability and pricing within minutes</p>
              <div className="hero-card-actions">
                <a href="tel:+919666566881" className="hero-card-btn phone-btn">
                  <Phone size={16} /> Call Us
                </a>
                <a href="https://wa.me/919666566881" target="_blank" rel="noopener noreferrer" className="hero-card-btn wa-btn">
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
              <div className="hero-card-locations">
                <div className="hero-card-loc-title">Serving:</div>
                {['Vijayawada', 'Rajahmundry', 'Guntur', 'Khammam'].map(c => (
                  <span key={c} className="hero-card-loc-chip">
                    <MapPin size={11} /> {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Slider controls ── */}
        <button className="slider-arrow slider-arrow-prev" onClick={prev} aria-label="Previous slide">
          <ChevronLeft size={22} />
        </button>
        <button className="slider-arrow slider-arrow-next" onClick={next} aria-label="Next slide">
          <ChevronRightIcon size={22} />
        </button>

        {/* ── Dot indicators ── */}
        <div className="slider-dots">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              className={`slider-dot${i === current ? ' active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* ── Slide counter ── */}
        <div className="slider-counter">
          <span className="slider-counter-current">{String(current + 1).padStart(2, '0')}</span>
          <span className="slider-counter-sep"> / </span>
          <span className="slider-counter-total">{String(heroSlides.length).padStart(2, '0')}</span>
        </div>

        {/* ── Progress bar ── */}
        <div className="slider-progress">
          <div className="slider-progress-fill" key={`${current}-progress`} />
        </div>
      </section>

      {/* ════════════════ SERVICES STRIP ════════════════ */}
      <section className="services-strip">
        <div className="container">
          <div className="services-strip-grid">
            {[
              { icon: <ShoppingCart size={22} />, label: 'Equipment for Sale',  desc: 'Purchase outright' },
              { icon: <CalendarDays size={22} />, label: 'Equipment on Rent',   desc: 'Daily · Weekly · Monthly' },
              { icon: <HomeIcon size={22} />,     label: 'Home Healthcare',     desc: 'Patient care at home' },
              { icon: <Building2 size={22} />,    label: 'Hospitals & Clinics', desc: 'Bulk & institutional' },
            ].map(s => (
              <div key={s.label} className="service-pill">
                <div className="service-pill-icon">{s.icon}</div>
                <div className="service-pill-text">
                  <div className="service-pill-label">{s.label}</div>
                  <div className="service-pill-desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ CATEGORIES ════════════════ */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Equipment Categories</h2>
            <p className="section-subtitle">
              Six categories of medical equipment available for purchase and rental across all locations.
            </p>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.id} to={`/categories/${cat.slug}`} className="cat-card card">
                <div className="cat-img-wrap">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                  <div className="cat-gradient" />
                  <span className="cat-emoji">{cat.icon}</span>
                </div>
                <div className="cat-body">
                  <h3 className="cat-name">{cat.name}</h3>
                  <p className="cat-desc">{cat.description}</p>
                  <span className="cat-link">
                    View products <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ FEATURED PRODUCTS ════════════════ */}
      <section className="section bg-grey">
        <div className="container">
          <div className="featured-header">
            <div>
              <span className="section-label">Popular Picks</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Featured Equipment</h2>
            </div>
            <div className="featured-header-actions">
              <Link to="/medical-equipment-for-sale" className="btn btn-outline btn-sm">
                All Products
              </Link>
              <Link to="/medical-equipment-on-rent" className="btn btn-teal btn-sm">
                Rent Equipment
              </Link>
            </div>
          </div>
          <div className="grid grid-4" style={{ marginTop: '24px' }}>
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ════════════════ WHY US ════════════════ */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">Your Trusted Equipment Partner</h2>
            <p className="section-subtitle">
              Quality, affordability and dependable service across all four locations.
            </p>
          </div>
          <div className="why-grid">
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

      {/* ════════════════ LOCATIONS ════════════════ */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center">
            <span className="section-label">Service Coverage</span>
            <h2 className="section-title">Our Service Locations</h2>
            <p className="section-subtitle">
              We serve customers across four cities in Andhra Pradesh &amp; Telangana.
            </p>
          </div>
          <div className="locations-grid">
            {locations.map(loc => (
              <Link key={loc.name} to={loc.path} className="location-card">
                <div className="location-img-wrap">
                  <img src={loc.img} alt={loc.name} loading="lazy" />
                  <div className="location-img-overlay" />
                  <div className="location-img-content">
                    <span className="location-tag">{loc.tag}</span>
                    <h3 className="location-city">{loc.name}</h3>
                  </div>
                </div>
                <div className="location-body">
                  <p className="location-desc">{loc.desc}</p>
                  <span className="location-cta">
                    <MapPin size={14} /> View Equipment <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ HOME CARE ════════════════ */}
      <section className="section">
        <div className="container">
          <div className="home-care-wrap">
            <div className="home-care-img-col">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
                alt="Home patient care"
              />
              <div className="home-care-img-badge">
                <CheckCircle2 size={18} />
                Home Delivery Available
              </div>
            </div>
            <div className="home-care-text-col">
              <span className="section-label">Home Patient Care</span>
              <h2 className="section-title">Equipment for Home Use</h2>
              <p className="home-care-body">
                Whether a family member is recovering after surgery, needs mobility
                assistance or requires respiratory support — we help you find the
                right solution with flexible purchase and rental options.
              </p>
              <ul className="home-care-checklist">
                {homeCarItems.map(item => (
                  <li key={item}>
                    <CheckCircle2 size={16} className="check-icon" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="home-care-actions">
                <Link to="/home-healthcare-equipment" className="btn btn-primary">
                  Explore Home Care
                </Link>
                <Link to="/contact-us" className="btn btn-outline">
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ CTA BANNER ════════════════ */}
      <section className="cta-section">
        <div className="cta-bg-shape" />
        <div className="container cta-inner">
          <div className="cta-text">
            <h2 className="cta-title">Ready to Find the Right Equipment?</h2>
            <p className="cta-sub">
              Browse our catalogue or contact our team — we respond within minutes on WhatsApp.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/medical-equipment-for-sale" className="btn btn-white btn-lg">
              <ShoppingCart size={18} /> Browse Equipment
            </Link>
            <a href="https://wa.me/919666566881" target="_blank" rel="noopener noreferrer" className="btn btn-outline-white btn-lg">
              <MessageCircle size={18} /> WhatsApp Now
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
