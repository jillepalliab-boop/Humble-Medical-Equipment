import { useState } from 'react';
import {
  LayoutDashboard, Package, ShoppingCart, CalendarDays, Users,
  MapPin, Truck, CreditCard, MessageSquare, BarChart3, Settings,
  TrendingUp, AlertCircle, CheckCircle2, Clock, Menu, X
} from 'lucide-react';
import { products, categories, formatPrice } from '../data/products';
import './Admin.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'products', label: 'Products', icon: <Package size={18} /> },
  { id: 'orders', label: 'Sales Orders', icon: <ShoppingCart size={18} /> },
  { id: 'rentals', label: 'Rental Management', icon: <CalendarDays size={18} /> },
  { id: 'customers', label: 'Customers', icon: <Users size={18} /> },
  { id: 'locations', label: 'Locations', icon: <MapPin size={18} /> },
  { id: 'delivery', label: 'Delivery', icon: <Truck size={18} /> },
  { id: 'payments', label: 'Payments', icon: <CreditCard size={18} /> },
  { id: 'enquiries', label: 'Enquiries', icon: <MessageSquare size={18} /> },
  { id: 'reports', label: 'Reports', icon: <BarChart3 size={18} /> },
];

// Dummy data
const dummyOrders = [
  { id: 'ORD-001', customer: 'Ravi Kumar', product: 'Electric Hospital Bed (3 Function)', type: 'Sale', amount: 32000, status: 'Confirmed', city: 'Vijayawada', date: '2026-12-05' },
  { id: 'ORD-002', customer: 'Lakshmi Devi', product: 'Oxygen Concentrator 5 LPM', type: 'Rental', amount: 3500, status: 'Pending', city: 'Guntur', date: '2026-12-06' },
  { id: 'ORD-003', customer: 'Suresh Babu', product: 'Standard Manual Wheelchair', type: 'Sale', amount: 6000, status: 'Delivered', city: 'Rajahmundry', date: '2026-12-04' },
  { id: 'ORD-004', customer: 'Priya Reddy', product: 'Five-Function ICU Bed', type: 'Rental', amount: 8000, status: 'Active', city: 'Vijayawada', date: '2026-12-03' },
  { id: 'ORD-005', customer: 'Anand Sharma', product: 'Patient Monitor (5-Parameter)', type: 'Rental', amount: 8000, status: 'Enquiry', city: 'Guntur', date: '2026-12-07' },
];

const dummyEnquiries = [
  { id: 'ENQ-001', name: 'Govind Rao', phone: '+91 98765 43210', message: 'Need hospital bed on rent for 2 months in Vijayawada', source: 'WhatsApp', status: 'New', city: 'Vijayawada', date: '2026-12-08' },
  { id: 'ENQ-002', name: 'Meena Hospital', phone: '+91 98765 11111', message: 'Bulk enquiry for 10 manual wheelchairs', source: 'Website', status: 'Responded', city: 'Guntur', date: '2026-12-07' },
  { id: 'ENQ-003', name: 'Fatima Begum', phone: '+91 98765 22222', message: 'Oxygen concentrator 5 LPM rental for elderly patient', source: 'Phone', status: 'New', city: 'Rajahmundry', date: '2026-12-08' },
];

const statusColor = {
  'Confirmed': 'badge-teal', 'Delivered': 'badge-teal', 'Active': 'badge-teal',
  'Pending': 'badge-sale', 'Enquiry': 'badge-blue',
  'New': 'badge-sale', 'Responded': 'badge-teal', 'Closed': 'badge-blue',
};

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar${sidebarOpen ? '' : ' collapsed'}`}>
        <div className="admin-sidebar-header">
          <img src="/logo.jpeg" alt="Humble Medical Equipment" className="admin-logo" />
          {sidebarOpen && <span className="admin-panel-label">Admin Panel</span>}
          <button className="admin-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
        <nav className="admin-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`admin-nav-item${activeTab === item.id ? ' active' : ''}`}
              onClick={() => setActiveTab(item.id)}
              title={!sidebarOpen ? item.label : ''}
            >
              {item.icon}
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>
        {sidebarOpen && (
          <div className="admin-sidebar-footer">
            <a href="/" className="admin-nav-item" style={{ width: '100%' }}>
              <Settings size={18} /> <span>View Website</span>
            </a>
          </div>
        )}
      </aside>

      {/* Main */}
      <main className="admin-main">
        <div className="admin-topbar">
          <h1 className="admin-page-title">
            {navItems.find(n => n.id === activeTab)?.icon}
            {navItems.find(n => n.id === activeTab)?.label}
          </h1>
          <div className="admin-topbar-right">
            <span className="admin-date">December 8, 2026</span>
          </div>
        </div>

        <div className="admin-content">
          {activeTab === 'dashboard' && <DashboardTab />}
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'orders' && <OrdersTab orders={dummyOrders} />}
          {activeTab === 'rentals' && <RentalsTab orders={dummyOrders.filter(o => o.type === 'Rental')} />}
          {activeTab === 'enquiries' && <EnquiriesTab enquiries={dummyEnquiries} />}
          {activeTab === 'customers' && <CustomersTab />}
          {activeTab === 'locations' && <LocationsTab />}
          {activeTab === 'delivery' && <DeliveryTab orders={dummyOrders} />}
          {activeTab === 'payments' && <PaymentsTab orders={dummyOrders} />}
          {activeTab === 'reports' && <ReportsTab />}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, change, color }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: color || 'var(--light-bg)' }}>{icon}</div>
      <div className="stat-info">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {change && <div className="stat-change">{change}</div>}
      </div>
    </div>
  );
}

function DashboardTab() {
  return (
    <div>
      <div className="admin-stats-grid">
        <StatCard icon={<ShoppingCart size={20} />} label="Total Orders" value="47" change="↑ 12 this week" color="var(--light-bg)" />
        <StatCard icon={<CalendarDays size={20} />} label="Active Rentals" value="18" change="3 returning soon" color="#D1FAF0" />
        <StatCard icon={<TrendingUp size={20} />} label="Revenue (Dec)" value="₹2,84,000" change="↑ 8% vs Nov" color="#FEF3C7" />
        <StatCard icon={<MessageSquare size={20} />} label="New Enquiries" value="6" change="Today" color="#EDE9FE" />
      </div>

      <div className="admin-grid-2" style={{ marginTop: '24px' }}>
        <div className="admin-card">
          <h3 className="admin-card-title">Recent Orders</h3>
          <table className="admin-table">
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Type</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              {dummyOrders.map(o => (
                <tr key={o.id}>
                  <td className="font-mono">{o.id}</td>
                  <td>{o.customer}</td>
                  <td className="truncate">{o.product}</td>
                  <td><span className={`badge ${o.type === 'Sale' ? 'badge-sale' : 'badge-rent'}`}>{o.type}</span></td>
                  <td>{formatPrice(o.amount)}</td>
                  <td><span className={`badge ${statusColor[o.status] || 'badge-blue'}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="admin-card">
          <h3 className="admin-card-title">Recent Enquiries</h3>
          {dummyEnquiries.map(e => (
            <div key={e.id} className="enquiry-item">
              <div className="enquiry-top">
                <strong>{e.name}</strong>
                <span className={`badge ${statusColor[e.status]}`}>{e.status}</span>
              </div>
              <p className="enquiry-msg">{e.message}</p>
              <div className="enquiry-meta">{e.phone} · {e.city} · {e.source} · {e.date}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="admin-grid-3" style={{ marginTop: '24px' }}>
        <div className="admin-card">
          <h3 className="admin-card-title">By Location</h3>
          {[{ city: 'Vijayawada', count: 22, pct: 47 }, { city: 'Guntur', count: 15, pct: 32 }, { city: 'Rajahmundry', count: 10, pct: 21 }].map(l => (
            <div key={l.city} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '4px' }}>
                <span>{l.city}</span><span>{l.count} orders</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${l.pct}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="admin-card">
          <h3 className="admin-card-title">Top Categories</h3>
          {categories.slice(0, 4).map(c => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <span style={{ fontSize: '1.2rem' }}>{c.icon}</span>
              <span style={{ fontSize: '0.88rem', flex: 1 }}>{c.name}</span>
              <span className="badge badge-blue">{Math.floor(Math.random() * 15) + 3}</span>
            </div>
          ))}
        </div>
        <div className="admin-card">
          <h3 className="admin-card-title">Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {['Add New Product', 'View New Enquiries', 'Check Rentals Due', 'Generate Report'].map(action => (
              <button key={action} className="btn btn-outline btn-sm" style={{ justifyContent: 'flex-start' }}>
                {action}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const dummyOrdersFull = [
  { id: 'ORD-001', customer: 'Ravi Kumar', product: 'Electric Hospital Bed (3 Function)', type: 'Sale', amount: 32000, status: 'Confirmed', city: 'Vijayawada', date: '2026-12-05' },
  { id: 'ORD-002', customer: 'Lakshmi Devi', product: 'Oxygen Concentrator 5 LPM', type: 'Rental', amount: 3500, status: 'Pending', city: 'Guntur', date: '2026-12-06' },
  { id: 'ORD-003', customer: 'Suresh Babu', product: 'Standard Manual Wheelchair', type: 'Sale', amount: 6000, status: 'Delivered', city: 'Rajahmundry', date: '2026-12-04' },
  { id: 'ORD-004', customer: 'Priya Reddy', product: 'Five-Function ICU Bed', type: 'Rental', amount: 8000, status: 'Active', city: 'Vijayawada', date: '2026-12-03' },
  { id: 'ORD-005', customer: 'Anand Sharma', product: 'Patient Monitor (5-Parameter)', type: 'Rental', amount: 8000, status: 'Enquiry', city: 'Guntur', date: '2026-12-07' },
];

function ProductsTab() {
  return (
    <div className="admin-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 className="admin-card-title" style={{ margin: 0 }}>Product Inventory</h3>
        <button className="btn btn-primary btn-sm">+ Add Product</button>
      </div>
      <table className="admin-table">
        <thead>
          <tr><th>ID</th><th>Product Name</th><th>Category</th><th>Sale Price</th><th>Rent/Month</th><th>Sale</th><th>Rent</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="font-mono">{p.id}</td>
              <td style={{ maxWidth: 220 }}><strong>{p.name}</strong></td>
              <td>{categories.find(c => c.id === p.categoryId)?.name}</td>
              <td>{p.salePrice ? formatPrice(p.salePrice) : '—'}</td>
              <td>{p.rentPriceMonthly ? formatPrice(p.rentPriceMonthly) : '—'}</td>
              <td><span className={`badge ${p.forSale ? 'badge-teal' : 'badge-blue'}`}>{p.forSale ? 'Yes' : 'No'}</span></td>
              <td><span className={`badge ${p.forRent ? 'badge-teal' : 'badge-blue'}`}>{p.forRent ? 'Yes' : 'No'}</span></td>
              <td>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button className="btn btn-outline btn-sm">Edit</button>
                  <button className="btn btn-sm" style={{ color: 'var(--danger)', border: '1px solid var(--danger)', borderRadius: 'var(--radius-sm)' }}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OrdersTab({ orders }) {
  return (
    <div className="admin-card">
      <h3 className="admin-card-title">Sales Orders</h3>
      <table className="admin-table">
        <thead>
          <tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Type</th><th>Amount</th><th>City</th><th>Date</th><th>Status</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td className="font-mono">{o.id}</td>
              <td>{o.customer}</td>
              <td style={{ maxWidth: 200 }}>{o.product}</td>
              <td><span className={`badge ${o.type === 'Sale' ? 'badge-sale' : 'badge-rent'}`}>{o.type}</span></td>
              <td>{formatPrice(o.amount)}</td>
              <td>{o.city}</td>
              <td>{o.date}</td>
              <td><span className={`badge ${statusColor[o.status] || 'badge-blue'}`}>{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RentalsTab({ orders }) {
  return (
    <div className="admin-card">
      <h3 className="admin-card-title">Active & Recent Rentals</h3>
      <table className="admin-table">
        <thead>
          <tr><th>Order ID</th><th>Customer</th><th>Equipment</th><th>City</th><th>Start Date</th><th>Return Due</th><th>Monthly Rent</th><th>Status</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td className="font-mono">{o.id}</td>
              <td>{o.customer}</td>
              <td>{o.product}</td>
              <td>{o.city}</td>
              <td>{o.date}</td>
              <td style={{ color: 'var(--warning)', fontWeight: 600 }}>2027-01-05</td>
              <td>{formatPrice(o.amount)}</td>
              <td><span className={`badge ${statusColor[o.status] || 'badge-blue'}`}>{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EnquiriesTab({ enquiries }) {
  return (
    <div className="admin-card">
      <h3 className="admin-card-title">Customer Enquiries</h3>
      <table className="admin-table">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Phone</th><th>City</th><th>Source</th><th>Message</th><th>Date</th><th>Status</th></tr>
        </thead>
        <tbody>
          {enquiries.map(e => (
            <tr key={e.id}>
              <td className="font-mono">{e.id}</td>
              <td><strong>{e.name}</strong></td>
              <td><a href={`tel:${e.phone}`} style={{ color: 'var(--primary)' }}>{e.phone}</a></td>
              <td>{e.city}</td>
              <td><span className="badge badge-blue">{e.source}</span></td>
              <td style={{ maxWidth: 220, fontSize: '0.82rem' }}>{e.message}</td>
              <td>{e.date}</td>
              <td><span className={`badge ${statusColor[e.status]}`}>{e.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CustomersTab() {
  const customers = [...new Set(dummyOrdersFull.map(o => o.customer))].map((name, i) => ({
    name, city: dummyOrdersFull.find(o => o.customer === name)?.city,
    orders: dummyOrdersFull.filter(o => o.customer === name).length,
    total: dummyOrdersFull.filter(o => o.customer === name).reduce((s, o) => s + o.amount, 0),
  }));
  return (
    <div className="admin-card">
      <h3 className="admin-card-title">Customer Directory</h3>
      <table className="admin-table">
        <thead><tr><th>#</th><th>Customer Name</th><th>City</th><th>Orders</th><th>Total Value</th></tr></thead>
        <tbody>
          {customers.map((c, i) => (
            <tr key={c.name}>
              <td>{i + 1}</td>
              <td><strong>{c.name}</strong></td>
              <td>{c.city}</td>
              <td><span className="badge badge-blue">{c.orders}</span></td>
              <td className="text-primary" style={{ fontWeight: 700 }}>{formatPrice(c.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LocationsTab() {
  const locs = [
    { name: 'Vijayawada', type: 'Primary', orders: 22, rentals: 9, enquiries: 14 },
    { name: 'Rajahmundry', type: 'Regional', orders: 10, rentals: 4, enquiries: 7 },
    { name: 'Guntur', type: 'Regional', orders: 15, rentals: 5, enquiries: 11 },
  ];
  return (
    <div className="admin-card">
      <h3 className="admin-card-title">Location Performance</h3>
      <div className="admin-grid-3" style={{ marginTop: '8px' }}>
        {locs.map(l => (
          <div key={l.name} style={{ background: 'var(--light-bg)', borderRadius: 'var(--radius-md)', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h4 style={{ fontWeight: 700 }}>{l.name}</h4>
              <span className={`badge ${l.type === 'Primary' ? 'badge-teal' : 'badge-blue'}`}>{l.type}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span>Total Orders</span><strong>{l.orders}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span>Active Rentals</span><strong>{l.rentals}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span>Enquiries</span><strong>{l.enquiries}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeliveryTab({ orders }) {
  return (
    <div className="admin-card">
      <h3 className="admin-card-title">Delivery Assignments</h3>
      <table className="admin-table">
        <thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>City</th><th>Date</th><th>Delivery Status</th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td className="font-mono">{o.id}</td>
              <td>{o.customer}</td>
              <td>{o.product}</td>
              <td>{o.city}</td>
              <td>{o.date}</td>
              <td>
                <span className={`badge ${o.status === 'Delivered' ? 'badge-teal' : o.status === 'Confirmed' ? 'badge-sale' : 'badge-blue'}`}>
                  {o.status === 'Delivered' ? 'Delivered' : o.status === 'Confirmed' ? 'Out for Delivery' : 'Pending'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PaymentsTab({ orders }) {
  const total = orders.reduce((s, o) => s + o.amount, 0);
  return (
    <div className="admin-card">
      <h3 className="admin-card-title">Payment Records</h3>
      <div style={{ background: 'var(--light-bg)', borderRadius: 'var(--radius-md)', padding: '16px 20px', marginBottom: '16px', display: 'flex', gap: '32px' }}>
        <div><div style={{ fontSize: '0.78rem', color: 'var(--grey-600)' }}>Total Revenue (Shown)</div><div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>{formatPrice(total)}</div></div>
        <div><div style={{ fontSize: '0.78rem', color: 'var(--grey-600)' }}>Transactions</div><div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{orders.length}</div></div>
      </div>
      <table className="admin-table">
        <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Type</th><th>Date</th><th>Payment Status</th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td className="font-mono">{o.id}</td>
              <td>{o.customer}</td>
              <td style={{ fontWeight: 700 }}>{formatPrice(o.amount)}</td>
              <td><span className={`badge ${o.type === 'Sale' ? 'badge-sale' : 'badge-rent'}`}>{o.type}</span></td>
              <td>{o.date}</td>
              <td><span className={`badge ${o.status === 'Delivered' ? 'badge-teal' : 'badge-sale'}`}>{o.status === 'Delivered' ? 'Paid' : 'Pending'}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReportsTab() {
  return (
    <div>
      <div className="admin-grid-2">
        <div className="admin-card">
          <h3 className="admin-card-title">Sales Summary – December 2026</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { label: 'Hospital Beds', value: '₹85,000', pct: 70 },
              { label: 'Oxygen Equipment', value: '₹48,000', pct: 40 },
              { label: 'Wheelchairs', value: '₹32,000', pct: 26 },
              { label: 'Patient Care', value: '₹65,000', pct: 54 },
            ].map(r => (
              <div key={r.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '4px' }}>
                  <span>{r.label}</span><strong>{r.value}</strong>
                </div>
                <div className="progress-bar"><div className="progress-fill progress-fill-teal" style={{ width: `${r.pct}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="admin-card">
          <h3 className="admin-card-title">Rental Inventory Status</h3>
          {categories.map(cat => {
            const rentable = products.filter(p => p.categoryId === cat.id && p.forRent);
            return rentable.length > 0 ? (
              <div key={cat.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', fontSize: '0.88rem' }}>
                <span>{cat.icon} {cat.name}</span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span className="badge badge-teal">{rentable.length} items</span>
                </div>
              </div>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}
