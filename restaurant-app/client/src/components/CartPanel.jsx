import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

export default function CartPanel({ open, onClose, cart, onChangeQty, onRemove, onCheckout }) {
  const total = cart.reduce((sum, row) => sum + row.price * row.quantity, 0);
  if (!open) return null;

  return (
    <div className="drawer-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="cart-drawer">
        <div className="drawer-heading">
          <div><span className="eyebrow">YOUR SELECTION</span><h2>Your cart</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close cart"><X /></button>
        </div>
        {cart.length === 0 ? (
          <div className="empty-cart"><ShoppingBag size={42} /><h3>Your cart is empty</h3><p>Add something delicious from our menu.</p></div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div className="cart-row" key={item.id}>
                  <img src={item.image} alt="" />
                  <div className="cart-info"><strong>{item.name}</strong><span>₹{item.price} each</span>
                    <div className="quantity-control">
                      <button onClick={() => onChangeQty(item.id, -1)} aria-label="Decrease quantity"><Minus size={13} /></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onChangeQty(item.id, 1)} aria-label="Increase quantity"><Plus size={13} /></button>
                    </div>
                  </div>
                  <div className="cart-end"><strong>₹{item.price * item.quantity}</strong><button className="remove-button" onClick={() => onRemove(item.id)} aria-label="Remove item"><Trash2 size={15} /></button></div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div className="summary-line"><span>Subtotal</span><strong>₹{total}</strong></div>
              <div className="summary-line"><span>Delivery</span><strong className="free">FREE</strong></div>
              <div className="summary-line total-line"><span>Total</span><strong>₹{total}</strong></div>
              <button className="primary-button full-button" onClick={onCheckout}>Continue to checkout</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
