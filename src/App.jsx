import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Modal from "./components/Modal";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

export default function App() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFood, setSelectedFood] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState(() => readStorage("quickbite-cart", []));
  const [orders, setOrders] = useState(() => readStorage("quickbite-orders", []));
  const [user, setUser] = useState(() => readStorage("quickbite-user", null));
  const [toast, setToast] = useState("");

  useEffect(() => localStorage.setItem("quickbite-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("quickbite-orders", JSON.stringify(orders)), [orders]);
  useEffect(() => {
    if (user) localStorage.setItem("quickbite-user", JSON.stringify(user));
    else localStorage.removeItem("quickbite-user");
  }, [user]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(() => setToast(""), 2200);
  };

  const addToCart = (food) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === food.id);
      if (existing) return current.map((item) => item.id === food.id ? { ...item, qty: item.qty + 1 } : item);
      return [...current, { ...food, qty: 1 }];
    });
    notify(`${food.name} added to cart`);
  };

  const changeQty = (id, amount) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter((item) => item.qty > 0));
  };

  const removeItem = (id) => setCart((current) => current.filter((item) => item.id !== id));

  const checkout = (total) => {
    if (!user) {
      notify("Please login before checkout");
      setPage("login");
      return;
    }
    const restaurant = cart[0]?.restaurant || "QuickBite Restaurant";
    const order = {
      id: String(Math.floor(100000 + Math.random() * 900000)),
      restaurant,
      items: cart,
      total,
      status: "Preparing",
      date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    };
    setOrders((current) => [order, ...current]);
    setCart([]);
    notify("Order placed successfully!");
    setPage("orders");
  };

  const login = (account) => {
    setUser(account);
    notify(`Welcome, ${account.name}!`);
    setPage("home");
  };

  const logout = () => {
    setUser(null);
    setPage("home");
    notify("Logged out successfully");
  };

  return (
    <div className="app">
      <Navbar page={page} setPage={setPage} cartCount={cartCount} user={user} onLogout={logout} />

      {page === "home" && (
        <Home
          setPage={setPage}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          search={search}
          setSearch={setSearch}
          onAdd={addToCart}
          onView={setSelectedFood}
        />
      )}
      {page === "restaurants" && (
        <Restaurants
          setPage={setPage}
          onAdd={addToCart}
          onView={setSelectedFood}
          selectedRestaurant={selectedRestaurant}
          setSelectedRestaurant={setSelectedRestaurant}
        />
      )}
      {page === "cart" && (
        <Cart cart={cart} onChangeQty={changeQty} onRemove={removeItem} setPage={setPage} onCheckout={checkout} />
      )}
      {page === "orders" && <Orders orders={orders} setPage={setPage} />}
      {page === "login" && <Login onLogin={login} setPage={setPage} />}
      {page === "profile" && <Profile user={user} onLogout={logout} setPage={setPage} />}

      <Modal food={selectedFood} onClose={() => setSelectedFood(null)} onAdd={addToCart} />

      {toast && <div className="toast">{toast}</div>}

      <footer className="footer">
        <div><b className="footer-brand">QuickBite</b><p>Delicious food, delivered with love.</p></div>
        <div><b>Quick Links</b><button onClick={() => setPage("home")}>Home</button><button onClick={() => setPage("restaurants")}>Restaurants</button></div>
        <div><b>Support</b><span>Help Center</span><span>Contact Us</span></div>
        <div><b>Download App</b><span>📱 Coming soon</span></div>
      </footer>
    </div>
  );
}