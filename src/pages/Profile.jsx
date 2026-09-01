export default function Profile({ user, onLogout, setPage }) {
  return (
    <main className="page-main">
      <div className="profile-card">
        <div className="avatar">👤</div>
        <span className="eyebrow">MY ACCOUNT</span>
        <h1>{user?.name || "Food Lover"}</h1>
        <p>{user?.email || "user@example.com"}</p>
        <div className="profile-options">
          <button onClick={() => setPage("orders")}>📦 <span>My Orders</span> →</button>
          <button onClick={() => alert("Address management can be connected to a backend.")}>📍 <span>Saved Addresses</span> →</button>
          <button onClick={() => alert("Payment settings can be connected to a payment gateway.")}>💳 <span>Payment Methods</span> →</button>
        </div>
        <button className="danger-btn" onClick={onLogout}>Logout</button>
      </div>
    </main>
  );
}