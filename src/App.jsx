import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import CategoryPage from './pages/CategoryPage';
import LocationPage from './pages/LocationPage';
import HomeHealthcare from './pages/HomeHealthcare';
import HospitalsClinics from './pages/HospitalsClinics';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import FAQs from './pages/FAQs';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Layout wrapper (excludes admin)
function Layout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/medical-equipment-for-sale" element={<ProductList mode="sale" />} />
        <Route path="/medical-equipment-on-rent" element={<ProductList mode="rent" />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/categories/:slug" element={<CategoryPage />} />
        <Route path="/locations/:city" element={<LocationPage />} />
        <Route path="/home-healthcare-equipment" element={<HomeHealthcare />} />
        <Route path="/hospitals-and-clinics" element={<HospitalsClinics />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        {/* Catch-all */}
        <Route path="*" element={
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <h2>Page not found</h2>
            <a href="/" className="btn btn-primary" style={{ marginTop: '16px', display: 'inline-flex' }}>
              Back to Home
            </a>
          </div>
        } />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ScrollToTop />
        <AppRoutes />
      </CartProvider>
    </BrowserRouter>
  );
}
