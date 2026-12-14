import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChefHat, Clock3, Leaf, MapPin, Menu as MenuIcon, Search, ShoppingBag, Utensils, X } from "lucide-react";
import MenuCard from "./components/MenuCard.jsx";
import CartPanel from "./components/CartPanel.jsx";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const categories = ["All", "Pizza", "Burgers", "Pasta", "Desserts", "Drinks"];

export default function App() {
  const [menu, setMenu] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    fetch(`${API}/api/menu`)
      .then(response => {
        if (!response.ok) throw new Error("Could not connect to the restaurant server.");
        return response.json();
      })
      .then(result => setMenu(result.data || []))
      .catch(() => setError("Cannot connect to the backend. Please start the server in the server folder."))
      .finally(() => setLoading(false));
  }, []);

  const filteredMenu = useMemo(() => menu.filter(item => {
    const categoryMatch = category === "All" || item.category === category;
    const term = search.trim().toLowerCase();
    const searchMatch = !term || `${item.name} ${item.description}`.toLowerCase().includes(term);
    return categoryMatch && searchMatch;
  }), [menu, category, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(item) {
    setCart(current => {
      const found = current.find(row => row.id === item.id);
      return found
        ? current.map(row => row.id === item.id ? { ...row, quantity: row.quantity + 1 } : row)
        : [...current, { ...item, quantity: 1 }];
    });
    setNotice(`${item.name} added to cart`);
    window.setTimeout(() => setNotice(""), 2200);
  }

  function changeQty(id, amount) {
    setCart(current => current.map(item => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter(item => item.quantity > 0));
  }

  async function placeOrder(event) {
    event.preventDefault();
    setPlacing(true);
    setError("");
    try {
      const response = await fetch(`${API}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          items: cart.map(item => ({ menuItemId: item.id, quantity: item.quantity }))
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not place order.");
      setNotice(`Order placed successfully! Order ID: ${result.data._id}`);
      setCart([]);
      setCheckoutOpen(false);
      setCartOpen(false);
      setCustomer({ name: "", email: "", phone: "" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <header className="site-header">
        <a className="brand" href="#"><span className="brand-mark"><ChefHat size={23} /></span><span>olive <b>&</b> ember<small>FRESH FROM OUR KITCHEN</small></span></a>
        <nav className="desktop-nav"><a href="#home">Home</a><a href="#menu">Our menu</a><a href="#about">Our story</a></nav>
        <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={18} /> <span>Cart</span><b>{cartCount}</b></button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot"></span> GOOD FOOD, GOOD MOOD</span>
            <h1>A little taste<br />of <em>happiness.</em></h1>
            <p>Made with fresh ingredients, a generous helping of love, and a passion for bringing people together.</p>
            <a href="#menu" className="primary-button hero-button">Explore our menu <ArrowRight size={17} /></a>
            <div className="hero-points"><span><Clock3 size={16} /> Freshly prepared</span><span><Leaf size={16} /> Quality ingredients</span></div>
          </div>
          <div className="hero-photo">
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1200" alt="Freshly prepared restaurant food" />
            <div className="photo-note"><span className="note-icon"><Utensils size={19} /></span><span><b>Made fresh daily</b><small>From our kitchen to you</small></span></div>
          </div>
          <div className="hero-stamp">FRESH<br />& TASTY</div>
        </section>

        <section className="feature-strip" id="about">
          <div><span className="feature-icon"><ChefHat /></span><span><b>Made with love</b><small>Every single order</small></span></div>
          <div><span className="feature-icon"><Leaf /></span><span><b>Fresh ingredients</b><small>Only the good stuff</small></span></div>
          <div><span className="feature-icon"><Clock3 /></span><span><b>Quick service</b><small>Good food, no wait</small></span></div>
          <div><span className="feature-icon"><MapPin /></span><span><b>Made for you</b><small>Right here, every day</small></span></div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-heading">
            <div><span className="eyebrow">A MENU TO MAKE YOU SMILE</span><h2>Find your <em>favourite.</em></h2><p>Good things are cooking. Pick something delicious.</p></div>
            <div className="search-box"><Search size={18} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search dishes..." /></div>
          </div>
          <div className="category-list">
            {categories.map(item => <button key={item} className={category === item ? "category-chip active" : "category-chip"} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          {loading ? <div className="message-state">Preparing our menu...</div> :
            error ? <div className="message-state error-state">{error}</div> :
            filteredMenu.length === 0 ? <div className="message-state">No dishes found. Try another search.</div> :
            <div className="menu-grid">{filteredMenu.map(item => <MenuCard key={item.id} item={item} onAdd={addToCart} />)}</div>}
        </section>

        <section className="closing-banner">
          <div><span className="eyebrow">YOUR TABLE IS WAITING</span><h2>Good food. Great company.<br /><em>That's our kind of day.</em></h2></div>
          <a href="#menu" className="light-button">Order something lovely <ArrowRight size={17} /></a>
        </section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><ChefHat size={22} /></span><span>olive <b>&</b> ember<small>FRESH FROM OUR KITCHEN</small></span></a><p>Made with care. Served with a smile.</p><small>© {new Date().getFullYear()} Olive & Ember. Learning project.</small></footer>

      {notice && <div className="toast">{notice}</div>}
      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onChangeQty={changeQty}
        onRemove={id => setCart(current => current.filter(item => item.id !== id))}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} />

      {checkoutOpen && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setCheckoutOpen(false); }}>
        <form className="checkout-modal" onSubmit={placeOrder}>
          <div className="drawer-heading"><div><span className="eyebrow">ALMOST THERE</span><h2>Checkout</h2></div><button type="button" className="icon-button" onClick={() => setCheckoutOpen(false)}><X /></button></div>
          <p className="checkout-total">Your order total <strong>₹{total}</strong></p>
          <label>Your name<input required minLength="2" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} placeholder="Enter your name" /></label>
          <label>Email address<input required type="email" value={customer.email} onChange={e => setCustomer({ ...customer, email: e.target.value })} placeholder="you@example.com" /></label>
          <label>Phone number<input required type="tel" pattern="[0-9+ ()-]{8,18}" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} placeholder="Enter your phone number" /></label>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-button full-button" type="submit" disabled={placing}>{placing ? "Placing order..." : "Place order · ₹" + total}</button>
          <small className="demo-note">Demo checkout — no online payment is collected.</small>
        </form>
      </div>}
    </div>
  );
}
