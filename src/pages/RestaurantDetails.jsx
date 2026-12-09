import { Link, useParams } from "react-router-dom";
import restaurants from "../data/restaurants";
import Button from "../components/Button";

function RestaurantDetails() {
  const { id } = useParams();
  const restaurant = restaurants.find((item) => item.id === id);

  if (!restaurant) {
    return <section className="section container page-section empty-state"><h1>Restavracija ni najdena</h1><Link to="/restavracije">Nazaj na restavracije</Link></section>;
  }

  return (
    <section className="section container page-section">
      <Link className="back-link" to="/restavracije">← Vse restavracije</Link>
      <div className="details-layout">
        <img className="details-image" src={restaurant.imageUrl} alt={`Prostor ali ponudba restavracije ${restaurant.name}`} />
        <div className="details-content">
          <span className="category-tag">{restaurant.category}</span>
          <h1>{restaurant.name}</h1>
          <p className="muted">{restaurant.location} · {restaurant.price} · <span className="rating">★ {restaurant.rating}</span></p>
          <p>{restaurant.description}</p>
          <h2>Jedilni list</h2>
          <ul className="dish-list">
            {restaurant.dishes.map((dish) => <li key={dish}>{dish}</li>)}
          </ul>
          <Link to="/restavracije"><Button variant="outline">Nazaj na seznam</Button></Link>
        </div>
      </div>
    </section>
  );
}

export default RestaurantDetails;