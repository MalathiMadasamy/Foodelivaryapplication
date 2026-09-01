function Navbar({ setPage, cartCount }) {
  return (
    <div className="navbar">
      <h2>FoodExpress</h2>
      <div className="nav-links">
        <button onClick={() => setPage('home')}>Home</button>
        <button onClick={() => setPage('menu')}>Menu</button>
        <button onClick={() => setPage('cart')}>Cart ({cartCount})</button>
        <button onClick={() => setPage('login')}>Login</button>
      </div>
    </div>
  );
}

export default Navbar;
