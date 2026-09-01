export default function FoodCard({ food, onAdd, onView }) {
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img src={food.image} alt={food.name} className="food-image" />
        {food.popular && <span className="popular-badge">Popular</span>}
        <button className="quick-add" onClick={() => onAdd(food)}>+</button>
      </div>
      <div className="food-content">
        <div className="food-title-row">
          <h3>{food.name}</h3>
          <span className="rating">★ {food.rating}</span>
        </div>
        <p className="restaurant-name">{food.restaurant}</p>
        <p className="food-description">{food.description}</p>
        <div className="food-bottom">
          <strong>₹{food.price}</strong>
          <button className="view-btn" onClick={() => onView(food)}>View</button>
        </div>
      </div>
    </article>
  );
}