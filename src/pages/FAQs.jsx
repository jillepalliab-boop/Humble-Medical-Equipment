import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import './FAQs.css';

const faqs = [
  { q: 'Does Humble Medical Equipment sell and rent medical equipment?', a: 'Yes. Customers can enquire about purchasing or renting available medical equipment. We offer flexible options for both individual and institutional requirements.' },
  { q: 'Which locations do you serve?', a: 'Our primary service locations are Vijayawada, Rajahmundry, Guntur and Khammam in Andhra Pradesh. Contact us for enquiries from other areas.' },
  { q: 'Can I rent a hospital bed for home use?', a: 'Yes. You can enquire about manual, semi-Fowler and electric hospital beds for home-care requirements, subject to availability. Daily, weekly and monthly rental options are available.' },
  { q: 'Can I rent an oxygen concentrator?', a: 'You can enquire about oxygen concentrator rental options. We have 5 LPM and 10 LPM concentrators available, subject to stock. Contact our team to confirm current availability.' },
  { q: 'What rental durations are available?', a: 'Daily, weekly and monthly rental arrangements can be offered depending on equipment availability and rental terms. Contact our team for specific equipment rental periods.' },
  { q: 'How can I place an order?', a: 'Browse the products on our website, select Buy or Rent, and add items to your cart. Submit your order enquiry with delivery details and our team will contact you to confirm the order and arrange delivery.' },
  { q: 'Do you provide delivery?', a: 'Contact our team to confirm delivery availability and charges for your location. We serve Vijayawada, Rajahmundry, Guntur and Khammam primarily.' },
  { q: 'Is a security deposit required for rentals?', a: 'A security deposit is typically applicable for rental equipment and will be communicated clearly before booking confirmation. It is refundable on return of the equipment in good condition.' },
  { q: 'What are your working hours?', a: 'We are available Monday to Saturday, 9:00 AM to 7:00 PM. For urgent requirements, you can also reach us via WhatsApp.' },
  { q: 'Can healthcare facilities place bulk orders?', a: 'Yes. We cater to hospitals, clinics, nursing homes and other healthcare institutions with bulk supply, institutional quotations and equipment rental arrangements. Contact us for a formal quote.' },
  { q: 'How do I return rented equipment?', a: 'Contact our team to arrange pickup or return of rented equipment. Return arrangements, timelines and conditions will be discussed at the time of rental.' },
  { q: 'Do you service or maintain equipment?', a: 'After-sales support and maintenance assistance is available for equipment purchased from us. Contact our team for details regarding specific products.' },
];

export default function FAQs() {
  const [open, setOpen] = useState(null);

  return (
    <div className="page-enter">
      <div className="page-header bg-light">
        <div className="container">
          <span className="section-label">Help Centre</span>
          <h1 className="page-title">Frequently Asked Questions</h1>
          <p className="page-subtitle">
            Answers to common questions about sales, rentals, deposits and delivery.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container faq-container">
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
                <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className="faq-chevron" />
                </button>
                {open === i && (
                  <div className="faq-answer">{faq.a}</div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-cta">
            <h3>Still have a question?</h3>
            <p>Our team is happy to assist with any enquiry about our products, rentals or services.</p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a href="https://wa.me/919999999999" className="btn btn-teal" target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
              <Link to="/contact-us" className="btn btn-outline">Send Enquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
