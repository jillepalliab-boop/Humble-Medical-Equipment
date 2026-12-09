import { Link } from 'react-router-dom';
import { Trash2, ShoppingCart, ArrowRight, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import './Cart.css';

export default function Cart() {
  const { items, dispatch, totalPrice, getItemPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="page-enter empty-cart">
        <div className="container text-center" style={{ padding: '80px 20px' }}>
          <ShoppingCart size={64} style={{ color: 'var(--grey-200)', margin: '0 auto 20px' }} />
          <h2 style={{ marginBottom: '10px' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--grey-600)', marginBottom: '24px' }}>
            Browse our equipment and add items to get started.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/medical-equipment-for-sale" className="btn btn-primary">Browse Equipment for Sale</Link>
            <Link to="/medical-equipment-on-rent" className="btn btn-teal">Browse Equipment for Rent</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <div className="page-header bg-light">
        <div className="container">
          <h1 className="page-title">Your Cart</h1>
          <p className="page-subtitle">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 20px' }}>
        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.mode}`} className="cart-item card">
                <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <div className="cart-item-mode">
                    <span className={`badge ${item.mode === 'buy' ? 'badge-sale' : 'badge-rent'}`}>
                      {item.mode === 'buy' ? 'Purchase' : 'Rental'}
                    </span>
                    {item.mode === 'rent' && (
                      <select
                        className="form-select"
                        style={{ padding: '4px 10px', fontSize: '0.8rem', width: 'auto' }}
                        value={item.rentalDuration}
                        onChange={e => dispatch({
                          type: 'UPDATE_RENTAL_DURATION',
                          id: item.product.id,
                          duration: e.target.value
                        })}
                      >
                        {item.product.rentPriceDaily && <option value="daily">Daily</option>}
                        {item.product.rentPriceWeekly && <option value="weekly">Weekly</option>}
                        {item.product.rentPriceMonthly && <option value="monthly">Monthly</option>}
                      </select>
                    )}
                  </div>
                  <h3 className="cart-item-name">{item.product.name}</h3>
                  <div className="cart-item-locations">
                    Available: {item.product.locations.join(' · ')}
                  </div>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-control">
                    <button
                      className="qty-btn"
                      onClick={() => dispatch({ type: 'UPDATE_QUANTITY', id: item.product.id, mode: item.mode, quantity: item.quantity - 1 })}
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => dispatch({ type: 'UPDATE_QUANTITY', id: item.product.id, mode: item.mode, quantity: item.quantity + 1 })}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="cart-item-price text-primary">
                    {formatPrice(getItemPrice(item))}
                    {item.mode === 'rent' && <span className="price-per">/{item.rentalDuration}</span>}
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => dispatch({ type: 'REMOVE_FROM_CART', id: item.product.id, mode: item.mode })}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary card">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-rows">
              {items.map(item => (
                <div key={`${item.product.id}-${item.mode}`} className="summary-row">
                  <span className="summary-row-name">
                    {item.product.name}
                    <span className="summary-row-meta">
                      {item.mode === 'rent' ? ` (Rent/${item.rentalDuration})` : ' (Buy)'}
                      {item.quantity > 1 && ` × ${item.quantity}`}
                    </span>
                  </span>
                  <span>{formatPrice(getItemPrice(item))}</span>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div className="summary-total">
              <span>Estimated Total</span>
              <span className="summary-total-price text-primary">{formatPrice(totalPrice)}</span>
            </div>
            <div className="summary-note">
              <p>✓ Delivery charges calculated at checkout</p>
              <p>✓ Rental security deposit applicable</p>
              <p>✓ Prices include GST</p>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginBottom: '10px' }}>
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Enquire via WhatsApp
            </a>
            <button
              className="btn"
              style={{ width: '100%', justifyContent: 'center', color: 'var(--grey-600)', marginTop: '8px' }}
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
