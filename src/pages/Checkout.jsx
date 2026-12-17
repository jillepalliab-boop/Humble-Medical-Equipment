import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import './Checkout.css';

export default function Checkout() {
  const { items, totalPrice, getItemPrice, dispatch } = useCart();
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '',
    city: 'Vijayawada', pincode: '', notes: '', payment: 'cod'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    dispatch({ type: 'CLEAR_CART' });
  };

  if (submitted) {
    return (
      <div className="page-enter">
        <div className="container order-success">
          <div className="success-icon"><CheckCircle2 size={56} /></div>
          <h1>Order Enquiry Submitted!</h1>
          <p>
            Thank you, <strong>{form.name}</strong>. Our team will contact you at{' '}
            <strong>{form.phone}</strong> to confirm your order and arrange delivery.
          </p>
          <p style={{ marginTop: '8px', color: 'var(--grey-600)' }}>
            For faster response, WhatsApp us directly.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
            <a href="https://wa.me/919999999999" className="btn btn-teal" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} /> WhatsApp Us
            </a>
            <Link to="/" className="btn btn-outline">Back to Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <div className="page-header bg-light">
        <div className="container">
          <h1 className="page-title">Checkout</h1>
          <p className="page-subtitle">Enter your delivery details to place your order enquiry.</p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 20px' }}>
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-section-title">Delivery Details</div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input name="name" className="form-input" required value={form.name} onChange={handleChange} placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone / WhatsApp *</label>
                <input name="phone" className="form-input" required value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input name="email" type="email" className="form-input" value={form.email} onChange={handleChange} placeholder="info@humblemedicalequipment.com" />
            </div>

            <div className="form-group">
              <label className="form-label">Delivery Address *</label>
              <textarea name="address" className="form-textarea" required value={form.address} onChange={handleChange} placeholder="House/flat number, street, area…" style={{ minHeight: '80px' }} />
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">City *</label>
                <select name="city" className="form-select" required value={form.city} onChange={handleChange}>
                  <option>Vijayawada</option>
                  <option>Rajahmundry</option>
                  <option>Guntur</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Pincode</label>
                <input name="pincode" className="form-input" value={form.pincode} onChange={handleChange} placeholder="520001" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Special Notes</label>
              <textarea name="notes" className="form-textarea" value={form.notes} onChange={handleChange} placeholder="Delivery timing preference, medical requirements, floor number…" style={{ minHeight: '80px' }} />
            </div>

            <div className="form-section-title">Payment Method</div>
            <div className="payment-options">
              {[
                { value: 'cod', label: 'Cash on Delivery / At Delivery', icon: '💵' },
                { value: 'upi', label: 'UPI / Online Payment', icon: '📱' },
                { value: 'enquiry', label: 'Enquiry Only (Team will contact)', icon: '📞' },
              ].map(opt => (
                <label key={opt.value} className={`payment-option${form.payment === opt.value ? ' active' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={form.payment === opt.value}
                    onChange={handleChange}
                  />
                  <span className="payment-icon">{opt.icon}</span>
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
              Place Order Enquiry
            </button>
          </form>

          {/* Order summary */}
          <div className="checkout-summary card" style={{ padding: '24px', height: 'fit-content' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>Order Summary</h2>
            {items.map(item => (
              <div key={`${item.product.id}-${item.mode}`} className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '10px' }}>
                <span>
                  {item.product.name}
                  <br />
                  <span style={{ color: 'var(--grey-400)', fontSize: '0.78rem' }}>
                    {item.mode === 'rent' ? `Rent/${item.rentalDuration}` : 'Purchase'}
                    {item.quantity > 1 ? ` × ${item.quantity}` : ''}
                  </span>
                </span>
                <span style={{ fontWeight: 600 }}>{formatPrice(getItemPrice(item))}</span>
              </div>
            ))}
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem' }}>
              <span>Total</span>
              <span className="text-primary">{formatPrice(totalPrice)}</span>
            </div>
            <div style={{ marginTop: '12px', fontSize: '0.78rem', color: 'var(--grey-600)', lineHeight: 1.6 }}>
              + Delivery charges applicable<br />
              + Rental security deposit where applicable<br />
              Team will confirm final pricing on call.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
