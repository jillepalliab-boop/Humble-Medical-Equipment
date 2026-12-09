import { Link } from 'react-router-dom';
import './Blog.css';

const posts = [
  { id: 1, title: 'How to Choose the Right Hospital Bed for Home Use', excerpt: 'Manual, electric or semi-Fowler — understanding the differences helps you pick the right bed for home recovery.', category: 'Hospital Beds', date: 'November 2026', readTime: '5 min read', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80' },
  { id: 2, title: 'Oxygen Concentrator vs Oxygen Cylinder: Which Is Right for You?', excerpt: 'Compare the two most common home oxygen therapy options and find out which suits your patient\'s needs.', category: 'Oxygen Equipment', date: 'October 2026', readTime: '6 min read', img: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80' },
  { id: 3, title: 'Renting Medical Equipment for Post-Surgery Recovery at Home', excerpt: 'A complete guide for families preparing for a loved one\'s discharge. What to rent, how long to rent it, and what to expect.', category: 'Home Care', date: 'October 2026', readTime: '8 min read', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80' },
  { id: 4, title: 'How to Prevent Bedsores in Bedridden Patients at Home', excerpt: 'Practical tips on positioning, air mattresses and skincare routines to prevent pressure ulcers in home-care patients.', category: 'Patient Care', date: 'September 2026', readTime: '7 min read', img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80' },
  { id: 5, title: 'Wheelchair Selection Guide: Manual vs Electric vs Commode', excerpt: 'Different patient conditions call for different wheelchair types. Learn which features matter for your situation.', category: 'Wheelchairs', date: 'August 2026', readTime: '5 min read', img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80' },
  { id: 6, title: 'Medical Equipment Rental: A Complete Guide for Caregivers', excerpt: 'Everything you need to know about renting medical equipment — from enquiry to delivery, deposits and returns.', category: 'Rentals', date: 'August 2026', readTime: '6 min read', img: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80' },
];

export default function Blog() {
  return (
    <div className="page-enter">
      <div className="page-header bg-light">
        <div className="container">
          <span className="section-label">Healthcare Guides & Tips</span>
          <h1 className="page-title">Blog</h1>
          <p className="page-subtitle">
            Guides on medical equipment, home patient care and healthcare tips for patients and caregivers.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {posts.map(post => (
              <div key={post.id} className="blog-card card">
                <div className="blog-img-wrap">
                  <img src={post.img} alt={post.title} loading="lazy" />
                  <span className="blog-category badge badge-blue">{post.category}</span>
                </div>
                <div className="blog-body">
                  <div className="blog-meta">{post.date} · {post.readTime}</div>
                  <h2 className="blog-title">{post.title}</h2>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <button className="btn btn-outline btn-sm" style={{ marginTop: '12px' }}>
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
