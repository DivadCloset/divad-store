import React, { useState, useEffect } from "react";
import "./NavBar.css";
import { MdOutlineCalendarToday } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { FiShoppingCart } from "react-icons/fi";
import AppIcon from "../appIcon/AppIcon";
import { NavLink } from "react-router";

const NavBar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar__container">
        <div className="navbar__logo">
          <AppIcon />
        </div>

        <button
          className="navbar__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <ul className={`navbar__menu ${menuOpen ? "open" : ""}`}>
          <li>
            <NavLink to="/" end className="nav-link">
              <MdOutlineCalendarToday size={20} />
              Event Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className="nav-link">
              <BsBoxSeam size={20} />
              Product Catalog
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className="nav-link">
              <FiShoppingCart size={20} />
              Smart Cart
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
