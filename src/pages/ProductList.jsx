import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './ProductList.css';

export default function ProductList({ mode = 'all' }) {
  // mode: 'all' | 'sale' | 'rent'
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = products;

    if (mode === 'sale') list = list.filter(p => p.forSale);
    if (mode === 'rent') list = list.filter(p => p.forRent && p.rentPriceMonthly);

    if (selectedCat !== 'all') list = list.filter(p => p.categoryId === selectedCat);
    if (selectedLocation !== 'all') list = list.filter(p => p.locations.includes(selectedLocation));
    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );

    switch (sortBy) {
      case 'price-asc':
        list = [...list].sort((a, b) => (a.salePrice || 0) - (b.salePrice || 0));
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => (b.salePrice || 0) - (a.salePrice || 0));
        break;
      case 'name':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  }, [mode, selectedCat, selectedLocation, search, sortBy]);

  const title = mode === 'sale' ? 'Buy Medical Equipment'
    : mode === 'rent' ? 'Rent Medical Equipment'
    : 'All Medical Equipment';

  const subtitle = mode === 'sale'
    ? 'Purchase quality medical equipment for home and hospital use.'
    : mode === 'rent'
    ? 'Flexible rental options — daily, weekly or monthly. Contact us to confirm availability.'
    : 'Browse our complete range of medical equipment for sale and rent.';

  return (
    <div className="page-enter product-list-page">
      {/* Page header */}
      <div className="page-header bg-light">
        <div className="container">
          <span className="section-label">{mode === 'rent' ? 'Flexible Rentals' : 'Quality Equipment'}</span>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 20px' }}>
        {/* Search + filter bar */}
        <div className="filter-bar">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="form-input"
              placeholder="Search equipment…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: '36px' }}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch('')}>
                <X size={14} />
              </button>
            )}
          </div>

          <select
            className="form-select filter-select"
            value={selectedCat}
            onChange={e => setSelectedCat(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            className="form-select filter-select"
            value={selectedLocation}
            onChange={e => setSelectedLocation(e.target.value)}
          >
            <option value="all">All Locations</option>
            <option value="Vijayawada">Vijayawada</option>
            <option value="Rajahmundry">Rajahmundry</option>
            <option value="Guntur">Guntur</option>
          </select>

          <select
            className="form-select filter-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="default">Sort: Featured First</option>
            <option value="name">Sort: A–Z</option>
            <option value="price-asc">Sort: Price Low–High</option>
            <option value="price-desc">Sort: Price High–Low</option>
          </select>
        </div>

        {/* Result count */}
        <div className="result-count">
          Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
          {selectedCat !== 'all' && ` in ${categories.find(c => c.id === selectedCat)?.name}`}
          {selectedLocation !== 'all' && ` for ${selectedLocation}`}
        </div>

        {/* Category chips */}
        <div className="cat-chips">
          <button
            className={`cat-chip${selectedCat === 'all' ? ' active' : ''}`}
            onClick={() => setSelectedCat('all')}
          >
            All
          </button>
          {categories.map(c => (
            <button
              key={c.id}
              className={`cat-chip${selectedCat === c.id ? ' active' : ''}`}
              onClick={() => setSelectedCat(c.id)}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-4" style={{ marginTop: '24px' }}>
            {filteredProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                showBuy={mode !== 'rent'}
                showRent={mode !== 'sale'}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <span style={{ fontSize: '3rem' }}>🔍</span>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters.</p>
            <button className="btn btn-outline" onClick={() => { setSearch(''); setSelectedCat('all'); setSelectedLocation('all'); }}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
