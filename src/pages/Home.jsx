import { Link } from "react-router-dom";
import RestaurantCard from "../components/RestaurantCard";
import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import restaurants from "../data/restaurants";

function Home() {
  const featured = restaurants.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <span className="eyebrow light">DOBRODOŠLI V GASTROHUB</span>
          <h1>Odkrij svojo naslednjo <span>najljubšo</span> restavracijo.</h1>
          <p>Na enem mestu razišči restavracije, spoznaj njihove menije in najdi nove okuse.</p>
          <div className="hero-actions">
            <Link to="/restavracije"><Button>Razišči restavracije</Button></Link>
            <Link className="hero-secondary" to="/dodaj-restavracijo">Dodaj restavracijo →</Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="IZBRANA PONUDBA" title="Priljubljene restavracije" description="Oglej si nekaj zanimivih mest za naslednje kosilo ali večerjo." />
        <div className="restaurant-grid">
          {featured.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}
        </div>
        <div className="center-action">
          <Link to="/restavracije"><Button variant="outline">Vse restavracije</Button></Link>
        </div>
      </section>

      <section className="feature-band">
        <div className="container feature-inner">
          <div><span className="eyebrow light">PREPROSTO IN PREGLEDNO</span><h2>Vse, kar potrebuješ za odkrivanje dobrih okusov.</h2></div>
          <p>Prebrskaj kategorije, poišči restavracijo in si oglej ponudbo jedi na enem mestu.</p>
        </div>
      </section>
    </>
  );
}

export default Home;