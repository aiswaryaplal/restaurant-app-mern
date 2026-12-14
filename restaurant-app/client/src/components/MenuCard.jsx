import { Plus, Star } from "lucide-react";

export default function MenuCard({ item, onAdd }) {
  return (
    <article className="menu-card">
      <div className="food-image-wrap">
        <img src={item.image} alt={item.name} className="food-image"
          onError={event => { event.currentTarget.src = "https://placehold.co/600x400?text=Food"; }} />
        {item.popular && <span className="popular-tag">Popular</span>}
      </div>
      <div className="menu-card-content">
        <div className="food-title-row">
          <h3>{item.name}</h3>
          <span className="rating"><Star size={14} fill="currentColor" /> {item.rating}</span>
        </div>
        <p>{item.description}</p>
        <div className="food-bottom">
          <strong>₹{item.price}</strong>
          <button className="add-button" onClick={() => onAdd(item)} aria-label={`Add ${item.name} to cart`}>
            <Plus size={17} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
