import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Phone, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const navLinks = [
  { label: 'Home', path: '/' },
  {
    label: 'Products',
    children: [
      { label: 'Buy Equipment', path: '/medical-equipment-for-sale' },
      { label: 'Rent Equipment', path: '/medical-equipment-on-rent' },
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
    ],
  },
  { label: 'Hospitals & Clinics', path: '/hospitals-and-clinics' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about-us' },
  { label: 'Contact', path: '/contact-us' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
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
  }, [location]);

  return (
    <>
      {/* Top bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-text">
            📍 Serving Vijayawada · Rajahmundry · Guntur
          </span>
          <a href="tel:+919999999999" className="topbar-phone">
            <Phone size={14} />
            +91 99999 99999
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <img src="/logo.jpeg" alt="Humble Medical Equipment" height="44" />
          </Link>

          {/* Desktop links */}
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
                    {link.label} <ChevronDown size={14} />
                  </span>
                  {activeDropdown === link.label && (
                    <ul className="dropdown">
                      {link.children.map((child) => (
                        <li key={child.path}>
                          <Link to={child.path} className="dropdown-link">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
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

          {/* Actions */}
          <div className="navbar-actions">
            <Link to="/cart" className="cart-btn">
              <ShoppingCart size={20} />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </Link>
            <Link to="/medical-equipment-on-rent" className="btn btn-teal btn-sm">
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

        {/* Mobile menu */}
        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="mobile-group">
                  <div className="mobile-group-label">{link.label}</div>
                  {link.children.map((child) => (
                    <Link key={child.path} to={child.path} className="mobile-link indent">
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={link.path} to={link.path} className="mobile-link">
                  {link.label}
                </Link>
              )
            )}
            <div className="mobile-cta">
              <Link to="/contact-us" className="btn btn-primary" style={{ flex: 1 }}>
                Contact Us
              </Link>
              <Link to="/medical-equipment-on-rent" className="btn btn-teal" style={{ flex: 1 }}>
                Rent Equipment
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
