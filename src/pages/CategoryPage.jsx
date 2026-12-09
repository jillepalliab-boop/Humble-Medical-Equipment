import { useParams, Link } from 'react-router-dom';
import { categories, getProductsByCategory } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find(c => c.slug === slug);
  const catProducts = category ? getProductsByCategory(category.id) : [];

  if (!category) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Category not found</h2>
        <Link to="/medical-equipment-for-sale" className="btn btn-primary" style={{ marginTop: '16px' }}>
          Browse All Equipment
        </Link>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <div className="page-header bg-light">
        <div className="container">
          <span className="section-label">{category.icon} Equipment Category</span>
          <h1 className="page-title">{category.name}</h1>
          <p className="page-subtitle">{category.description}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 20px' }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
          {categories.map(c => (
            <Link
              key={c.id}
              to={`/categories/${c.slug}`}
              className={`btn btn-sm${c.slug === slug ? ' btn-primary' : ' btn-outline'}`}
            >
              {c.icon} {c.name}
            </Link>
          ))}
        </div>

        {catProducts.length > 0 ? (
          <div className="grid grid-4">
            {catProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p>No products in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
