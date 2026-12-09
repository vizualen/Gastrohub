import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  return (
    <article className="restaurant-card">
      <img src={restaurant.imageUrl} alt={`Ponudba restavracije ${restaurant.name}`} loading="lazy" />
      <div className="restaurant-card-body">
        <div className="card-meta">
          <span className="category-tag">{restaurant.category}</span>
          <span className="rating">★ {restaurant.rating}</span>
        </div>
        <h3>{restaurant.name}</h3>
        <p className="muted">{restaurant.location} · {restaurant.price}</p>
        <p>{restaurant.description}</p>
        <Link className="text-link" to={`/restavracije/${restaurant.id}`}>Oglej si restavracijo →</Link>
      </div>
    </article>
  );
}

export default RestaurantCard;