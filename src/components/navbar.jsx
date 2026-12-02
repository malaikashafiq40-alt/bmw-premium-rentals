import { useEffect, useState } from "react";
import bmwLogo from "../assets/bmw-logo.jpeg";

function Navbar({ darkMode, setDarkMode }) {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = ["home", "collection", "about", "contact"];

    const handleScroll = () => {
      let currentSection = "home";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= 150) {
          currentSection = id;
        }
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        <img src={bmwLogo} alt="BMW Logo" className="bmw-logo" />

        <div className="brand-text">
          <strong>BMW</strong>
          <small>PREMIUM RENTALS</small>
        </div>
      </a>

      <div className={`nav-links ${menuOpen ? "menu-open" : ""}`}>
        <a
          href="#home"
          onClick={closeMenu}
          className={activeSection === "home" ? "active" : ""}
        >
          Home
        </a>

        <a
          href="#collection"
          onClick={closeMenu}
          className={activeSection === "collection" ? "active" : ""}
        >
          Our Cars
        </a>

        <a
          href="#about"
          onClick={closeMenu}
          className={activeSection === "about" ? "active" : ""}
        >
          About
        </a>

        <a
          href="#contact"
          onClick={closeMenu}
          className={activeSection === "contact" ? "active" : ""}
        >
          Contact
        </a>
      </div>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Change website theme"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        <a href="#collection" className="nav-button">
          Explore Cars
        </a>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
