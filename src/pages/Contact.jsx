import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, CheckCircle2 } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', city: 'Vijayawada', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-enter">
      <div className="page-header bg-light">
        <div className="container">
          <span className="section-label">Get in Touch</span>
          <h1 className="page-title">Contact Humble Medical Equipment</h1>
          <p className="page-subtitle">
            Reach out for product enquiries, rental information or delivery questions.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container contact-layout">
          {/* Contact info */}
          <div className="contact-info-col">
            <h2 className="contact-info-title">How to Reach Us</h2>

            <div className="contact-info-cards">
              <a href="tel:+919666566881" className="contact-info-card">
                <div className="ci-icon"><Phone size={20} /></div>
                <div>
                  <div className="ci-label">Phone</div>
                  <div className="ci-value">+91 96665 66881</div>
                </div>
              </a>
              <a href="https://wa.me/919666566881" target="_blank" rel="noopener noreferrer" className="contact-info-card">
                <div className="ci-icon teal"><MessageCircle size={20} /></div>
                <div>
                  <div className="ci-label">WhatsApp</div>
                  <div className="ci-value">+91 96665 66881</div>
                  <div className="ci-note">Quickest response</div>
                </div>
              </a>
              <a href="mailto:info@humblemedicalequipment.com" className="contact-info-card">
                <div className="ci-icon"><Mail size={20} /></div>
                <div>
                  <div className="ci-label">Email</div>
                  <div className="ci-value">info@humblemedicalequipment.com</div>
                </div>
              </a>
              <div className="contact-info-card">
                <div className="ci-icon"><Clock size={20} /></div>
                <div>
                  <div className="ci-label">Working Hours</div>
                  <div className="ci-value">Monday – Saturday</div>
                  <div className="ci-note">9:00 AM – 7:00 PM</div>
                </div>
              </div>
            </div>

            <div className="contact-locations">
              <h3 className="contact-locations-title">Our Locations</h3>
              {[
                { city: 'Vijayawada', desc: 'Primary Service Location, Andhra Pradesh' },
                { city: 'Rajahmundry', desc: 'Regional Service Location, Andhra Pradesh' },
                { city: 'Guntur', desc: 'Regional Service Location, Andhra Pradesh' },
                { city: 'Khammam', desc: 'Service Location, Telangana' },
              ].map(loc => (
                <div key={loc.city} className="contact-loc">
                  <MapPin size={16} style={{ color: 'var(--teal)', flexShrink: 0 }} />
                  <div>
                    <strong>{loc.city}</strong>
                    <p>{loc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-col">
            {submitted ? (
              <div className="form-success">
                <CheckCircle2 size={48} style={{ color: 'var(--teal)' }} />
                <h2>Message Sent!</h2>
                <p>Thank you for reaching out. Our team will contact you within one business day.</p>
                <a href="https://wa.me/919666566881" className="btn btn-teal" target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={16} /> Also WhatsApp Us for Faster Response
                </a>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h2 className="form-title">Send an Enquiry</h2>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input name="name" className="form-input" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone / WhatsApp *</label>
                    <input name="phone" className="form-input" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input name="email" type="email" className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="info@humblemedicalequipment.com" />
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Your Location *</label>
                    <select name="city" className="form-select" required value={form.city} onChange={e => setForm({...form, city: e.target.value})}>
                      <option>Vijayawada</option>
                      <option>Rajahmundry</option>
                      <option>Guntur</option>
                      <option>Other in AP</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <select name="subject" className="form-select" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}>
                      <option value="">Select…</option>
                      <option>Equipment for Purchase</option>
                      <option>Equipment for Rent</option>
                      <option>Rental Return / Pickup</option>
                      <option>Institutional / Bulk Order</option>
                      <option>Delivery Enquiry</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea name="message" className="form-textarea" required value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Describe your requirement — equipment needed, duration, delivery address, etc." />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
