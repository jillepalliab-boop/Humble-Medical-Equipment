import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Phone, ChevronDown, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const navLinks = [
  { label: 'Home', path: '/' },
  {
    label: 'Products',
    children: [
      { label: 'Buy Equipment', path: '/medical-equipment-for-sale' },
      { label: 'Rent Equipment', path: '/medical-equipment-on-rent' },
      { label: '— Categories —', disabled: true },
      { label: 'Hospital Beds', path: '/categories/hospital-beds' },
      { label: 'Oxygen Equipment', path: '/categories/oxygen-equipment' },
      { label: 'Wheelchairs & Mobility', path: '/categories/wheelchairs' },
      { label: 'Patient Care', path: '/categories/patient-care' },
      { label: 'Hospital Furniture', path: '/categories/hospital-furniture' },
      { label: 'Home Healthcare', path: '/home-healthcare-equipment' },
    ],
  },
  {
    label: 'Locations',
    children: [
      { label: 'Vijayawada', path: '/locations/vijayawada' },
      { label: 'Rajahmundry', path: '/locations/rajahmundry' },
      { label: 'Guntur', path: '/locations/guntur' },
      { label: 'Khammam', path: '/locations/khammam' },
    ],
  },
  { label: 'Hospitals & Clinics', path: '/hospitals-and-clinics' },
  { label: 'About', path: '/about-us' },
  { label: 'Contact', path: '/contact-us' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
    setMobileExpanded({});
  }, [location]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const toggleMobileSection = (label) => {
    setMobileExpanded(prev => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      {/* ── Top bar ── */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-locations">
            <span className="topbar-pin">📍</span>
            Vijayawada · Rajahmundry · Guntur · Khammam
          </span>
          <div className="topbar-actions">
            <a href="https://wa.me/919666566881" target="_blank" rel="noopener noreferrer" className="topbar-wa">
              <MessageCircle size={13} /> WhatsApp
            </a>
            <a href="tel:+919666566881" className="topbar-phone">
              <Phone size={13} />
              +91 96665 66881
            </a>
          </div>
        </div>
      </div>

      {/* ── Main nav ── */}
      <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
        <div className="container navbar-inner">

          {/* ── MOBILE LAYOUT: WA | LOGO (center) | Phone | Cart | Menu ── */}
          {/* WhatsApp - left on mobile */}
          <a href="https://wa.me/919666566881" target="_blank" rel="noopener noreferrer"
            className="navbar-wa-btn" aria-label="WhatsApp">
            <MessageCircle size={17} />
            <span className="navbar-contact-text">WhatsApp</span>
          </a>

          {/* Logo - always centered on mobile */}
          <Link to="/" className="navbar-logo">
            <img src="/logo.jpeg" alt="Humble Medical Equipment" />
          </Link>

          {/* Phone - right on mobile */}
          <a href="tel:+919666566881" className="navbar-phone-btn" aria-label="Call us">
            <Phone size={15} />
            <span className="navbar-contact-text">96665 66881</span>
          </a>

          {/* Desktop links (hidden on mobile) */}
          <ul className="navbar-links">
            {navLinks.map((link) =>
              link.children ? (
                <li
                  key={link.label}
                  className="navbar-item has-dropdown"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <span className="navbar-link">
                    {link.label} <ChevronDown size={13} className={`chevron${activeDropdown === link.label ? ' open' : ''}`} />
                  </span>
                  <ul className={`dropdown${activeDropdown === link.label ? ' visible' : ''}`}>
                    {link.children.map((child) =>
                      child.disabled ? (
                        <li key={child.label} className="dropdown-divider">{child.label}</li>
                      ) : (
                        <li key={child.path}>
                          <Link to={child.path} className="dropdown-link">{child.label}</Link>
                        </li>
                      )
                    )}
                  </ul>
                </li>
              ) : (
                <li key={link.path} className="navbar-item">
                  <Link
                    to={link.path}
                    className={`navbar-link${location.pathname === link.path ? ' active' : ''}`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          {/* Cart + Rent + Hamburger */}
          <div className="navbar-actions">
            <Link to="/cart" className="cart-btn" aria-label="Cart">
              <ShoppingCart size={20} />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </Link>
            <Link to="/medical-equipment-on-rent" className="btn btn-teal btn-sm nav-rent-btn">
              Rent Now
            </Link>
            <button
              className="mobile-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </nav>

      {/* ── Mobile menu overlay ── */}
      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {/* Mobile header */}
        <div className="mobile-menu-header">
          <img src="/logo.jpeg" alt="Humble Medical Equipment" height="36" />
          <button onClick={() => setMenuOpen(false)} className="mobile-close-btn">
            <X size={22} />
          </button>
        </div>

        {/* Mobile contact strip */}
        <div className="mobile-contact-strip">
          <a href="tel:+919666566881" className="mobile-contact-btn">
            <Phone size={15} /> +91 96665 66881
          </a>
          <a href="https://wa.me/919666566881" target="_blank" rel="noopener noreferrer" className="mobile-contact-btn whatsapp">
            <MessageCircle size={15} /> WhatsApp
          </a>
        </div>

        <nav className="mobile-nav">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="mobile-section">
                <button
                  className="mobile-section-toggle"
                  onClick={() => toggleMobileSection(link.label)}
                >
                  <span>{link.label}</span>
                  <ChevronDown size={16} className={`chevron${mobileExpanded[link.label] ? ' open' : ''}`} />
                </button>
                {mobileExpanded[link.label] && (
                  <div className="mobile-section-items">
                    {link.children.filter(c => !c.disabled).map((child) => (
                      <Link key={child.path} to={child.path} className="mobile-nav-link sub">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.path} to={link.path} className="mobile-nav-link">
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="mobile-menu-footer">
          <Link to="/medical-equipment-for-sale" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
            Buy Equipment
          </Link>
          <Link to="/medical-equipment-on-rent" className="btn btn-teal" style={{ flex: 1, justifyContent: 'center' }}>
            Rent Equipment
          </Link>
        </div>
      </div>
    </>
  );
}
