import { Link } from 'react-router-dom';
import { ShoppingCart, CalendarDays, MapPin } from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product, showRent = true, showBuy = true }) {
  const { dispatch } = useCart();

  const handleAddToCart = (mode, e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ type: 'ADD_TO_CART', product, mode });
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card card">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} className="product-img" loading="lazy" />
        <div className="product-badges">
          {product.forSale && <span className="badge badge-sale">Sale</span>}
          {product.forRent && <span className="badge badge-rent">Rent</span>}
        </div>
      </div>
      <div className="product-body">
        <div className="product-category-label">
          {product.categoryId.replace(/-/g, ' ')}
        </div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description.slice(0, 90)}…</p>

        <div className="product-locations">
          <MapPin size={12} />
          {product.locations.join(' · ')}
        </div>

        <div className="product-pricing">
          {product.forSale && showBuy && (
            <div className="price-block">
              <span className="price-label">Buy from</span>
              <span className="price-value text-primary">
                {formatPrice(product.salePrice)}
              </span>
            </div>
          )}
          {product.forRent && showRent && product.rentPriceMonthly && (
            <div className="price-block">
              <span className="price-label">Rent/month</span>
              <span className="price-value text-teal">
                {formatPrice(product.rentPriceMonthly)}
              </span>
            </div>
          )}
        </div>

        <div className="product-actions">
          {product.forSale && showBuy && (
            <button
              className="btn btn-primary btn-sm"
              onClick={(e) => handleAddToCart('buy', e)}
            >
              <ShoppingCart size={14} />
              Buy
            </button>
          )}
          {product.forRent && showRent && (
            <button
              className="btn btn-teal btn-sm"
              onClick={(e) => handleAddToCart('rent', e)}
            >
              <CalendarDays size={14} />
              Rent
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
