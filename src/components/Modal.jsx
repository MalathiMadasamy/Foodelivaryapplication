export default function Modal({ food, onClose, onAdd }) {
  if (!food) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <img src={food.image} alt={food.name} />
        <div className="modal-body">
          <span className="eyebrow">{food.restaurant}</span>
          <h2>{food.name}</h2>
          <div className="modal-rating">★ {food.rating} · Highly rated</div>
          <p>{food.description}</p>
          <div className="modal-price">₹{food.price}</div>
          <button className="primary-btn full" onClick={() => { onAdd(food); onClose(); }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}