import { FormEvent, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Hammer,
  Mail,
  Minus,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { PRODUCTS, Product } from './data/products';

interface CartItem {
  product: Product;
  quantity: number;
}

const SALES_EMAIL = 'sales.diehltools@gmail.com';

interface OrderConfirmation {
  reference: string;
  company: string;
  totalUsd: number;
  itemCount: number;
  mailtoUrl: string;
  emailBody: string;
}

const formatUsd = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [form, setForm] = useState({
    company: '',
    contactName: '',
    email: '',
    phone: '',
    destination: '',
    notes: '',
  });

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.category)))],
    []
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = category === 'All' || p.category === category;
      const matchesQuery =
        !q ||
        `${p.name} ${p.sku} ${p.category} ${p.description} ${p.specs.join(' ')}`
          .toLowerCase()
          .includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, category, sortBy]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalUsd = cart.reduce((sum, item) => sum + item.product.priceUsd * item.quantity, 0);

  function notify(msg: string) {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? '' : current));
    }, 3000);
  }

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setConfirmation(null);
    notify(`Added ${product.name} (${formatUsd(product.priceUsd)}) to order`);
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  }

  function handleSubmitOrder(e: FormEvent) {
    e.preventDefault();
    const ref = `DT-PO-${Math.floor(100000 + Math.random() * 900000)}`;
    const lines = cart.map(
      (item) =>
        `- ${item.product.name} (${item.product.sku}) x ${item.quantity} @ ${formatUsd(
          item.product.priceUsd
        )} = ${formatUsd(item.product.priceUsd * item.quantity)}`
    );
    const emailBody = [
      `Hello DIEHLTOOLS Sales Desk,`,
      ``,
      `Please process the following purchase request:`,
      `Reference: ${ref}`,
      `Company: ${form.company}`,
      `Contact Name: ${form.contactName}`,
      `Business Email: ${form.email}`,
      `Phone / WhatsApp: ${form.phone}`,
      `Delivery Destination: ${form.destination}`,
      ``,
      `Order Items:`,
      ...lines,
      ``,
      `Estimated Subtotal: ${formatUsd(totalUsd)} USD`,
      form.notes ? `Notes: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const subject = encodeURIComponent(`DIEHLTOOLS Purchase Request ${ref} - ${form.company}`);
    const body = encodeURIComponent(emailBody);
    const mailtoUrl = `mailto:${SALES_EMAIL}?subject=${subject}&body=${body}`;

    setConfirmation({
      reference: ref,
      company: form.company,
      totalUsd,
      itemCount: totalItems,
      mailtoUrl,
      emailBody,
    });
    setCart([]);
    setCheckoutOpen(false);
    setForm({ company: '', contactName: '', email: '', phone: '', destination: '', notes: '' });
    window.location.href = mailtoUrl;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-mark">
              <Hammer size={22} />
            </div>
            <div>
              <span className="brand-name">DIEHLTOOLS</span>
              <span className="brand-sub">Heavy Equipment &amp; Precision Tooling</span>
            </div>
          </div>

          <div className="topbar-actions">
            <a
              href={`mailto:${SALES_EMAIL}`}
              className="tier-pill"
              style={{ textDecoration: 'none' }}
            >
              <Mail size={14} /> {SALES_EMAIL}
            </a>
            <button
              className="cart-btn"
              onClick={() => {
                setCartOpen(true);
                setCheckoutOpen(false);
              }}
            >
              <ShoppingCart size={18} />
              <span>Order List</span>
              <span className="cart-count">{totalItems}</span>
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow">
              <ShieldCheck size={16} />
              DIRECT INDUSTRIAL PROCUREMENT
            </div>
            <h1>Heavy-Duty Machinery &amp; Precision Assemblies.</h1>
            <p>
              Source certified valves, downhole drilling stabilizers, V12 marine &amp; industrial
              diesel engines, extrusion barrels, and rack cabling systems. All equipment lots start
              at <strong>$10,000 USD</strong> with full factory inspection.
            </p>
            <div className="hero-badges">
              <span className="hero-badge">
                <ClipboardCheck size={16} /> ISO &amp; API Certified Specs
              </span>
              <span className="hero-badge">
                <Truck size={16} /> Crated Global Freight
              </span>
              <span className="hero-badge">
                <Package size={16} /> 11 Ready-to-Order Units
              </span>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <strong>$10,000+</strong>
              <span>Starting unit &amp; lot pricing in USD</span>
            </div>
            <div className="stat-card">
              <strong>11</strong>
              <span>Verified industrial tools &amp; assemblies</span>
            </div>
            <div className="stat-card">
              <strong>7</strong>
              <span>Specialized engineering categories</span>
            </div>
            <div className="stat-card">
              <strong>48h</strong>
              <span>Formal purchase order turnaround</span>
            </div>
          </div>
        </div>
      </section>

      <main className="main-content">
        <div className="controls-bar">
          <div className="search-box">
            <Search size={18} color="#64748b" />
            <input
              type="text"
              placeholder="Search by tool name, SKU, valve class, or specification..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High ($10,000+)</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        <div className="categories-row">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="results-meta">
          <span>
            Showing <strong>{filteredProducts.length}</strong> of {PRODUCTS.length} industrial tools
          </span>
          <span>All prices in USD · Starting from $10,000</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div
            style={{
              background: '#fff',
              border: '1px solid var(--border)',
              borderRadius: '14px',
              padding: '48px 24px',
              textAlign: 'center',
              color: 'var(--ink-muted)',
            }}
          >
            No industrial equipment matched your filter. Try clearing your search query.
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="card-media">
                  <img src={product.imageUrl} alt={product.name} loading="lazy" />
                  <span className="sku-tag">{product.sku}</span>
                  <span className="stock-tag">In Stock</span>
                </div>

                <div className="card-body">
                  <span className="card-cat">{product.category}</span>
                  <h3 className="card-title">{product.name}</h3>
                  <p className="card-desc">{product.description}</p>

                  <ul className="card-specs">
                    {product.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>

                  <div className="card-footer">
                    <div className="price-block">
                      <small>Unit / Lot Price</small>
                      <strong>{formatUsd(product.priceUsd)}</strong>
                    </div>
                    <div className="card-actions">
                      <button
                        className="btn btn-ghost"
                        onClick={() => setSelectedProduct(product)}
                      >
                        Specs
                      </button>
                      <button className="btn btn-amber" onClick={() => addToCart(product)}>
                        <Plus size={15} /> Add
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>
            <strong>DIEHLTOOLS</strong> — Heavy Equipment &amp; Precision Tooling
          </span>
          <span>
            Direct Sales &amp; Reception:{' '}
            <a
              href={`mailto:${SALES_EMAIL}`}
              style={{ color: '#fcd34d', fontWeight: 600, textDecoration: 'none' }}
            >
              {SALES_EMAIL}
            </a>
          </span>
          <span>All catalogue pricing starts from $10,000 USD · Freight &amp; inspection on request</span>
        </div>
      </footer>

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} color="#34d399" />
          <span>{toast}</span>
        </div>
      )}

      {selectedProduct && (
        <div className="overlay center" onClick={() => setSelectedProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-media">
              <img src={selectedProduct.imageUrl} alt={selectedProduct.name} />
            </div>
            <div className="modal-body">
              <div className="modal-head">
                <div>
                  <span className="card-cat">{selectedProduct.category}</span>
                  <h2 style={{ margin: '4px 0 0', fontSize: '1.35rem' }}>
                    {selectedProduct.name}
                  </h2>
                </div>
                <button
                  className="icon-btn"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                SKU: <strong>{selectedProduct.sku}</strong> · {selectedProduct.leadTime}
              </div>

              <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--ink-muted)' }}>
                {selectedProduct.description}
              </p>

              <div>
                <strong style={{ fontSize: '0.85rem', display: 'block', marginBottom: '8px' }}>
                  Technical Highlights
                </strong>
                <ul className="card-specs">
                  {selectedProduct.specs.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div className="price-block">
                  <small>Price (USD)</small>
                  <strong>{formatUsd(selectedProduct.priceUsd)}</strong>
                </div>
                <button
                  className="btn btn-amber"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                >
                  <Plus size={16} /> Add to Order List
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h2>Procurement Order ({totalItems})</h2>
              <button
                className="icon-btn"
                onClick={() => setCartOpen(false)}
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            {confirmation ? (
              <div className="confirmation-box">
                <strong style={{ display: 'block', fontSize: '1.05rem', marginBottom: '6px' }}>
                  Purchase Request Ready — {confirmation.reference}
                </strong>
                <p style={{ margin: '0 0 8px', fontSize: '0.9rem' }}>
                  Thank you, <strong>{confirmation.company}</strong>. Your request for{' '}
                  {confirmation.itemCount} unit(s) totaling{' '}
                  <strong>{formatUsd(confirmation.totalUsd)}</strong> is directed to our sales
                  receptionist at{' '}
                  <a
                    href={confirmation.mailtoUrl}
                    style={{ color: '#065f46', fontWeight: 700 }}
                  >
                    {SALES_EMAIL}
                  </a>
                  .
                </p>
                <p style={{ margin: '0 0 12px', fontSize: '0.84rem' }}>
                  If your email app did not open automatically, click below to send your order or
                  copy the summary to email us directly.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a
                    href={confirmation.mailtoUrl}
                    className="btn btn-amber"
                    style={{ textDecoration: 'none', width: '100%' }}
                  >
                    <Mail size={16} /> Email {SALES_EMAIL}
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ width: '100%' }}
                    onClick={() => {
                      navigator.clipboard.writeText(confirmation.emailBody);
                      notify('Order summary copied to clipboard');
                    }}
                  >
                    <Copy size={15} /> Copy Order Summary
                  </button>
                </div>
              </div>
            ) : cart.length === 0 ? (
              <div style={{ color: 'var(--ink-muted)', padding: '32px 0', textAlign: 'center' }}>
                Your order list is empty. Add equipment from the catalogue (starting at $10,000
                USD).
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.product.id}>
                      <img src={item.product.imageUrl} alt={item.product.name} />
                      <div>
                        <strong style={{ fontSize: '0.92rem', display: 'block' }}>
                          {item.product.name}
                        </strong>
                        <small style={{ color: 'var(--ink-muted)' }}>
                          {formatUsd(item.product.priceUsd)} each
                        </small>
                        <div className="qty-controls">
                          <button
                            onClick={() => updateQty(item.product.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => updateQty(item.product.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="icon-btn"
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} color="#dc2626" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Estimated Subtotal</span>
                    <strong>{formatUsd(totalUsd)}</strong>
                  </div>

                  {!checkoutOpen ? (
                    <button
                      className="btn btn-amber"
                      style={{ width: '100%', padding: '12px' }}
                      onClick={() => setCheckoutOpen(true)}
                    >
                      Request Purchase Order
                    </button>
                  ) : (
                    <form className="quote-form" onSubmit={handleSubmitOrder}>
                      <div
                        style={{
                          background: '#fffbeb',
                          border: '1px solid #fde68a',
                          borderRadius: '10px',
                          padding: '10px 12px',
                          fontSize: '0.83rem',
                          color: '#92400e',
                        }}
                      >
                        Your purchase request will be sent directly to our receptionist at{' '}
                        <strong>{SALES_EMAIL}</strong>.
                      </div>
                      <label>
                        Company / Organization
                        <input
                          required
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="e.g. Meridian Energy Corp."
                        />
                      </label>
                      <label>
                        Contact Name
                        <input
                          required
                          value={form.contactName}
                          onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                          placeholder="Full name"
                        />
                      </label>
                      <label>
                        Business Email
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="procurement@company.com"
                        />
                      </label>
                      <label>
                        Phone / WhatsApp
                        <input
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+1 (555) 010-2000"
                        />
                      </label>
                      <label>
                        Delivery Destination
                        <input
                          required
                          value={form.destination}
                          onChange={(e) => setForm({ ...form, destination: e.target.value })}
                          placeholder="Port / City / Facility"
                        />
                      </label>
                      <label>
                        Technical / Freight Notes
                        <textarea
                          rows={2}
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          placeholder="Inspection requirements, crating, Incoterms..."
                        />
                      </label>
                      <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', padding: '12px' }}
                      >
                        Submit Purchase Request ({formatUsd(totalUsd)})
                      </button>
                    </form>
                  )}
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
