import { useState } from "react";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <h2 className="h2">
        Alert <span className="sp">{isMenuOpen ? "Hidden" : "Shown"}</span>
      </h2>
      <div className="menu-toggle" onClick={toggleMenu}>
        <button className="h">Show message</button>
      </div>

      {isMenuOpen && (
        <div className="menu">
          <h3 className="h3" onClick={toggleMenu}>
            Close
          </h3>
          <span className="close-btn" onClick={toggleMenu}></span>
          <p className="p">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
            deleniti alias cum quasi quod ea facilis tempore voluptate sunt
            earum consequatur nisi, magnam harum? Omnis id eos consequatur vel
            corrupti.
          </p>
        </div>
      )}
    </header>
  );
};

export default Header;
