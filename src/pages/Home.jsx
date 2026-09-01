function Home({ setPage }) {
  return (
    <div className="hero">
      <h1>Delicious Food Delivered Fast</h1>
      <p>Order your favorite meals online.</p>
      <button onClick={() => setPage('menu')}>Explore Menu</button>
    </div>
  );
}

export default Home;
