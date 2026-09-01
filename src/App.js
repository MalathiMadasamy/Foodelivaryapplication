import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Login from './pages/Login';
import { foodItems } from './data/foodData';

function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div>
      <Navbar setPage={setPage} cartCount={cart.length} />
      {page === 'home' && <Home setPage={setPage} />}
      {page === 'menu' && <Menu items={foodItems} addToCart={addToCart} />}
      {page === 'cart' && <Cart cart={cart} />}
      {page === 'login' && <Login />}
    </div>
  );
}

export default App;
