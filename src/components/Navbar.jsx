import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "../data/profile";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        Raj<span>.</span>
      </a>

      <div className={menuOpen ? "nav-links active" : "nav-links"}>
        <a href="#about" onClick={closeMenu}>
          About
        </a>
        <a href="#skills" onClick={closeMenu}>
          Skills
        </a>
        <a href="#experience" onClick={closeMenu}>
          Experience
        </a>
        <a href="#education" onClick={closeMenu}>
          Education
        </a>
        <a href="#projects" onClick={closeMenu}>
          Projects
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>
      </div>

      <div className="nav-actions">
        <a href={profile.resume} className="resume-btn" download>
          <Download size={16} />
          Resume
        </a>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;