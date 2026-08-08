import { categories, foods, restaurants } from "../data/foodData";
import FoodCard from "../components/FoodCard";
import RestaurantCard from "../components/RestaurantCard";

export default function Home({ setPage, selectedCategory, setSelectedCategory, search, setSearch, onAdd, onView }) {
  const visibleFoods = foods
    .filter((food) => selectedCategory === "all" || food.category === selectedCategory)
    .filter((food) => `${food.name} ${food.restaurant}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">FAST • FRESH • AT YOUR DOOR</span>
          <h1>Good food.<br /><span>Good mood.</span></h1>
          <p>Discover delicious meals from your favourite restaurants and get them delivered hot and fresh.</p>
          <div className="hero-search">
            <span>⌕</span>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search for food or restaurant..." />
            <button onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}>Search</button>
          </div>
          <div className="hero-stats">
            <span><b>500+</b> Restaurants</span>
            <span><b>30 min</b> Average delivery</span>
            <span><b>4.8★</b> Customer rating</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-circle"></div>
          <img src={foods[0].image} alt="Chicken Biryani" />
          <div className="floating-card top">🔥 <b>20% OFF</b><small>on your first order</small></div>
          <div className="floating-card bottom">⭐ <b>4.9/5</b><small>Top rated food</small></div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">EXPLORE</span><h2>What are you craving?</h2></div>
          <button className="text-btn" onClick={() => setPage("restaurants")}>View all →</button>
        </div>
        <div className="category-row">
          {categories.map((cat) => (
            <button key={cat.id} className={`category ${selectedCategory === cat.id ? "selected" : ""}`} onClick={() => setSelectedCategory(cat.id)}>
              <span>{cat.icon}</span><b>{cat.name}</b>
            </button>
          ))}
        </div>
      </section>

      <section className="section" id="menu">
        <div className="section-heading">
          <div><span className="eyebrow">TOP PICKS</span><h2>Popular near you</h2></div>
          <span className="muted">{visibleFoods.length} items</span>
        </div>
        <div className="food-grid">
          {visibleFoods.map((food) => <FoodCard key={food.id} food={food} onAdd={onAdd} onView={onView} />)}
        </div>
        {visibleFoods.length === 0 && <div className="empty-box">No food found. Try another search.</div>}
      </section>

      <section className="section soft-section">
        <div className="section-heading">
          <div><span className="eyebrow">DISCOVER</span><h2>Popular restaurants</h2></div>
          <button className="text-btn" onClick={() => setPage("restaurants")}>See all →</button>
        </div>
        <div className="restaurant-grid">
          {restaurants.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} onBrowse={() => setPage("restaurants")} />)}
        </div>
      </section>
    </main>
  );
}