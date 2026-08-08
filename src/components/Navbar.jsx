export default function Navbar({ page, setPage, cartCount, user, onLogout }) {
  const links = [
    ["home", "Home"],
    ["restaurants", "Restaurants"],
    ["orders", "My Orders"]
  ];

  return (
    <header className="navbar">
      <button className="brand" onClick={() => setPage("home")}>
        <span className="brand-mark">Q</span>
        <span>Quick<span>Bite</span></span>
      </button>

      <nav className="nav-links">
        {links.map(([id, label]) => (
          <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}>
            {label}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        {user ? (
          <button className="profile-mini" onClick={() => setPage("profile")}>
            <span>👤</span> {user.name.split(" ")[0]}
          </button>
        ) : (
          <button className="login-nav" onClick={() => setPage("login")}>Login</button>
        )}
        <button className="cart-button" onClick={() => setPage("cart")}>
          🛒 <span>Cart</span>
          {cartCount > 0 && <b>{cartCount}</b>}
        </button>
      </div>
    </header>
  );
}