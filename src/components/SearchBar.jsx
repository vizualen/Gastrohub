function SearchBar({ value, onChange, placeholder = "Išči restavracijo..." }) {
  return (
    <div className="search-box">
      <span aria-hidden="true">⌕</span>
      <label className="sr-only" htmlFor="restaurant-search">Iskanje restavracij</label>
      <input
        id="restaurant-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export default SearchBar;