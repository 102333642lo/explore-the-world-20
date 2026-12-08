
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navigation.css";

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="navigation-container">
      <button
        className="navigation__toggle"
        type="button"
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        aria-controls="navigation-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        id="navigation-menu"
        className={`navigation ${menuOpen ? "navigation--open" : ""}`}
      >
        <NavLink to="/" onClick={closeMenu}>Inicio</NavLink>
        <NavLink to="/countries" onClick={closeMenu}>Países</NavLink>
        <NavLink to="/about" onClick={closeMenu}>Acerca de</NavLink>
      </nav>
    </div>
  );
}

export default Navigation;
