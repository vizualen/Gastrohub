import { useMemo, useState } from "react";
import RestaurantCard from "../components/RestaurantCard";
import SectionTitle from "../components/SectionTitle";
import SearchBar from "../components/SearchBar";
import restaurants from "../data/restaurants";

function Restaurants() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Vse kategorije");
  const categories = ["Vse kategorije", ...new Set(restaurants.map((item) => item.category))];

  const filteredRestaurants = useMemo(() => restaurants.filter((restaurant) => {
    const matchesSearch = `${restaurant.name} ${restaurant.location} ${restaurant.description}`.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "Vse kategorije" || restaurant.category === category;
    return matchesSearch && matchesCategory;
  }), [search, category]);

  return (
    <section className="section container page-section">
      <SectionTitle eyebrow="RAZIŠČI PONUDBO" title="Vse restavracije" description="Poišči restavracijo po imenu, kraju ali kategoriji." />
      <div className="filter-bar">
        <SearchBar value={search} onChange={setSearch} />
        <div className="form-field filter-select">
          <label htmlFor="category-filter">Kategorija</label>
          <select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </div>
      <p className="result-count">Najdenih restavracij: <strong>{filteredRestaurants.length}</strong></p>
      {filteredRestaurants.length > 0 ? (
        <div className="restaurant-grid">
          {filteredRestaurants.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}
        </div>
      ) : (
        <div className="empty-state"><h3>Ni zadetkov</h3><p>Poskusi z drugim iskalnim izrazom ali kategorijo.</p></div>
      )}
    </section>
  );
}

export default Restaurants;