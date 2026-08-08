export default function Orders({ orders, setPage }) {
  return (
    <main className="page-main">
      <div className="page-title"><span className="eyebrow">HISTORY</span><h1>My Orders</h1><p>Track your recent food orders.</p></div>
      {orders.length === 0 ? (
        <div className="empty-box large"><h2>No orders yet</h2><p>Your completed and active orders will appear here.</p><button className="primary-btn" onClick={() => setPage("home")}>Order Now</button></div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-head"><div><span className="order-id">ORDER #{order.id}</span><h3>{order.restaurant}</h3></div><span className="status">{order.status}</span></div>
              <div className="order-items">{order.items.map((item) => <span key={item.id}>{item.name} × {item.qty}</span>)}</div>
              <div className="order-foot"><span>{order.date}</span><b>₹{order.total}</b><button className="outline-btn">Track Order</button></div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}