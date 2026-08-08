import { restaurants, foods } from "../data/foodData";
import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";

export default function Restaurants({ setPage, onAdd, onView, selectedRestaurant, setSelectedRestaurant }) {
  const restaurantFoods = selectedRestaurant
    ? foods.filter((f) => f.restaurant === selectedRestaurant.name)
    : [];

  return (
    <main className="page-main">
      <div className="page-title">
        <div><span className="eyebrow">DISCOVER</span><h1>Restaurants</h1><p>Find the best places to eat around you.</p></div>
      </div>
      <div className="restaurant-grid">
        {restaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} onBrowse={() => setSelectedRestaurant(r)} />
        ))}
      </div>
      {selectedRestaurant && (
        <section className="section menu-panel">
          <div className="section-heading">
            <div><span className="eyebrow">MENU</span><h2>{selectedRestaurant.name}</h2></div>
            <button className="text-btn" onClick={() => setSelectedRestaurant(null)}>Close ×</button>
          </div>
          <div className="food-grid">
            {restaurantFoods.map((food) => <FoodCard key={food.id} food={food} onAdd={onAdd} onView={onView} />)}
          </div>
        </section>
      )}
    </main>
  );
}