import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { ShoppingCart, CalendarDays, CheckCircle2, MapPin, ChevronRight, MessageCircle } from 'lucide-react';
import { getProductById, formatPrice, getProductsByCategory } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProductById(id);
  const { dispatch } = useCart();
  const [rentalDuration, setRentalDuration] = useState('monthly');
  const [added, setAdded] = useState(null);

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/medical-equipment-for-sale" className="btn btn-primary" style={{ marginTop: '16px' }}>
          Browse All Products
        </Link>
      </div>
    );
  }

  const related = getProductsByCategory(product.categoryId)
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  const getRentalPrice = () => {
    switch (rentalDuration) {
      case 'daily':   return product.rentPriceDaily;
      case 'weekly':  return product.rentPriceWeekly;
      case 'monthly': return product.rentPriceMonthly;
      default: return product.rentPriceMonthly;
    }
  };

  const handleAdd = (mode) => {
    dispatch({ type: 'ADD_TO_CART', product, mode, rentalDuration });
    setAdded(mode);
    setTimeout(() => setAdded(null), 2000);
  };

  return (
    <div className="page-enter">
      {/* Breadcrumb */}
      <div className="breadcrumb-bar bg-light">
        <div className="container breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/medical-equipment-for-sale">Products</Link>
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 20px' }}>
        <div className="product-detail-grid">
          {/* Images */}
          <div className="product-detail-img-col">
            <div className="product-detail-img">
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          {/* Info */}
          <div className="product-detail-info">
            <div className="detail-badges">
              {product.forSale && <span className="badge badge-sale">Available for Sale</span>}
              {product.forRent && <span className="badge badge-rent">Available for Rent</span>}
            </div>

            <h1 className="detail-name">{product.name}</h1>
            <p className="detail-desc">{product.description}</p>

            {/* Locations */}
            <div className="detail-locations">
              <MapPin size={15} />
              <span>Available in: <strong>{product.locations.join(', ')}</strong></span>
            </div>

            {/* Specs */}
            <div className="detail-specs">
              <h3 className="detail-specs-title">Specifications</h3>
              <ul>
                {product.specs.map(s => (
                  <li key={s}><CheckCircle2 size={14} /> {s}</li>
                ))}
              </ul>
            </div>

            <div className="divider" />

            {/* Pricing + Buy */}
            {product.forSale && (
              <div className="pricing-block">
                <div className="pricing-row">
                  <div>
                    <div className="price-tag-label">Purchase Price</div>
                    <div className="price-tag text-primary">{formatPrice(product.salePrice)}</div>
                    <div className="price-note">Includes GST · Delivery charges extra</div>
                  </div>
                  <button
                    className={`btn btn-primary btn-lg${added === 'buy' ? ' btn-added' : ''}`}
                    onClick={() => handleAdd('buy')}
                  >
                    <ShoppingCart size={18} />
                    {added === 'buy' ? 'Added to Cart ✓' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            )}

            {/* Rental */}
            {product.forRent && product.rentPriceMonthly && (
              <div className="pricing-block rental-block">
                <h3 className="rental-title">Rental Options</h3>
                <div className="rental-duration-tabs">
                  {[
                    { key: 'daily', label: 'Daily', price: product.rentPriceDaily },
                    { key: 'weekly', label: 'Weekly', price: product.rentPriceWeekly },
                    { key: 'monthly', label: 'Monthly', price: product.rentPriceMonthly },
                  ].filter(d => d.price).map(d => (
                    <button
                      key={d.key}
                      className={`duration-tab${rentalDuration === d.key ? ' active' : ''}`}
                      onClick={() => setRentalDuration(d.key)}
                    >
                      <span className="duration-period">{d.label}</span>
                      <span className="duration-price">{formatPrice(d.price)}</span>
                    </button>
                  ))}
                </div>
                <div className="rental-notes">
                  <p>✓ Security deposit applicable &nbsp;·&nbsp; ✓ Delivery charges extra</p>
                  <p>✓ Confirm availability with our team before booking</p>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    className={`btn btn-teal btn-lg${added === 'rent' ? ' btn-added' : ''}`}
                    onClick={() => handleAdd('rent')}
                  >
                    <CalendarDays size={18} />
                    {added === 'rent' ? 'Added to Cart ✓' : 'Add Rental to Cart'}
                  </button>
                  <a
                    href="https://wa.me/919999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <MessageCircle size={18} />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop: '60px' }}>
            <h2 className="section-title">Related Products</h2>
            <div className="grid grid-4" style={{ marginTop: '20px' }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
