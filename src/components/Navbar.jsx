import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Glavna navigacija">
        <NavLink to="/" className="logo" onClick={closeMenu}>Gastro<span>Hub</span><i>.</i></NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Zapri meni" : "Odpri meni"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span><span></span><span></span>
        </button>
        <div id="main-navigation" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Domov</NavLink>
          <NavLink to="/restavracije" onClick={closeMenu}>Restavracije</NavLink>
          <NavLink to="/dodaj-restavracijo" onClick={closeMenu}>Dodaj restavracijo</NavLink>
          <NavLink to="/prijava" onClick={closeMenu}>Prijava</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;