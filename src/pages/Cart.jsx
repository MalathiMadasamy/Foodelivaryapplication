export default function Cart({ cart, onChangeQty, onRemove, setPage, onCheckout }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 499 || subtotal === 0 ? 0 : 40;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;

  if (cart.length === 0) {
    return (
      <main className="page-main">
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h1>Your cart is empty</h1>
          <p>Add some delicious food and it will appear here.</p>
          <button className="primary-btn" onClick={() => setPage("home")}>Browse Food</button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-main">
      <div className="page-title"><span className="eyebrow">ORDER</span><h1>Your Cart</h1><p>{cart.reduce((s, i) => s + i.qty, 0)} items ready to order.</p></div>
      <div className="cart-layout">
        <section className="cart-list">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3><p>{item.restaurant}</p>
                <strong>₹{item.price}</strong>
              </div>
              <div className="qty-control">
                <button onClick={() => onChangeQty(item.id, -1)}>−</button>
                <b>{item.qty}</b>
                <button onClick={() => onChangeQty(item.id, 1)}>+</button>
              </div>
              <button className="remove-btn" onClick={() => onRemove(item.id)}>Remove</button>
            </div>
          ))}
        </section>
        <aside className="summary-card">
          <h2>Order Summary</h2>
          <div className="summary-row"><span>Subtotal</span><b>₹{subtotal}</b></div>
          <div className="summary-row"><span>Delivery fee</span><b>{delivery ? `₹${delivery}` : "FREE"}</b></div>
          <div className="summary-row"><span>Tax (5%)</span><b>₹{tax}</b></div>
          <hr />
          <div className="summary-row total"><span>Total</span><b>₹{total}</b></div>
          <button className="primary-btn full" onClick={() => onCheckout(total)}>Proceed to Checkout</button>
          <p className="secure-note">🔒 Safe & secure checkout</p>
        </aside>
      </div>
    </main>
  );
}