import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-col footer-brand">
            <img src="/logo.jpeg" alt="Humble Medical Equipment" className="footer-logo" />
            <p className="footer-tagline">
              Quality Medical Equipment.<br />Affordable Sales &amp; Rentals.
            </p>
            <p className="footer-desc">
              Serving patients, families and healthcare facilities across
              Vijayawada, Rajahmundry and Guntur with reliable medical equipment
              for purchase and rent.
            </p>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-teal btn-sm"
              style={{ marginTop: '12px', display: 'inline-flex' }}
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/medical-equipment-for-sale">Buy Equipment</Link></li>
              <li><Link to="/medical-equipment-on-rent">Rent Equipment</Link></li>
              <li><Link to="/home-healthcare-equipment">Home Healthcare</Link></li>
              <li><Link to="/hospitals-and-clinics">Hospitals &amp; Clinics</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-col">
            <h4 className="footer-heading">Equipment Categories</h4>
            <ul className="footer-links">
              <li><Link to="/categories/hospital-beds">Hospital Beds</Link></li>
              <li><Link to="/categories/oxygen-equipment">Oxygen Equipment</Link></li>
              <li><Link to="/categories/wheelchairs">Wheelchairs &amp; Mobility</Link></li>
              <li><Link to="/categories/patient-care">Patient Care Equipment</Link></li>
              <li><Link to="/categories/hospital-furniture">Hospital Furniture</Link></li>
              <li><Link to="/categories/home-healthcare">Home Healthcare</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Locations</h4>
            <ul className="footer-locations">
              <li>
                <MapPin size={15} className="footer-icon" />
                <div>
                  <strong>Vijayawada</strong>
                  <Link to="/locations/vijayawada">View Details →</Link>
                </div>
              </li>
              <li>
                <MapPin size={15} className="footer-icon" />
                <div>
                  <strong>Rajahmundry</strong>
                  <Link to="/locations/rajahmundry">View Details →</Link>
                </div>
              </li>
              <li>
                <MapPin size={15} className="footer-icon" />
                <div>
                  <strong>Guntur</strong>
                  <Link to="/locations/guntur">View Details →</Link>
                </div>
              </li>
            </ul>

            <h4 className="footer-heading" style={{ marginTop: '20px' }}>Contact</h4>
            <ul className="footer-contact-list">
              <li>
                <Phone size={14} />
                <a href="tel:+919999999999">+91 99999 99999</a>
              </li>
              <li>
                <MessageCircle size={14} />
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <Mail size={14} />
                <a href="mailto:info@humblemedical.in">info@humblemedical.in</a>
              </li>
              <li>
                <Clock size={14} />
                <span>Mon–Sat: 9 AM – 7 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 Humble Medical Equipment. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/faqs">FAQs</Link>
            <Link to="/contact-us">Contact</Link>
            <span>Vijayawada · Rajahmundry · Guntur · Andhra Pradesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
