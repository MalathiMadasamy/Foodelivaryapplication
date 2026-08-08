export default function RestaurantCard({ restaurant, onBrowse }) {
  return (
    <article className="restaurant-card">
      <img src={restaurant.image} alt={restaurant.name} />
      <div className="restaurant-info">
        <div className="restaurant-head">
          <h3>{restaurant.name}</h3>
          <span className="rating">★ {restaurant.rating}</span>
        </div>
        <p>{restaurant.cuisine}</p>
        <div className="restaurant-meta">
          <span>🕒 {restaurant.time}</span>
          <span>🚴 {restaurant.delivery}</span>
        </div>
        <button className="outline-btn" onClick={() => onBrowse(restaurant)}>View Menu</button>
      </div>
    </article>
  );
}