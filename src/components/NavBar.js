import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/NavBar.css";

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen(!open);
  };

  return (
    <div className="navbar">

     
      <div className="leftSide">
        <Link to="/" className="logo-text">Cedar Café</Link>
      </div>

      
      <div className="menu-btn" onClick={toggleMenu}>
        <span className={open ? "bar open" : "bar"}></span>
        <span className={open ? "bar open" : "bar"}></span>
        <span className={open ? "bar open" : "bar"}></span>
      </div>

    
      <div className={open ? "rightSide openMenu" : "rightSide"}>
        <Link to="/" > Home </Link>
        <Link to="/about" > About </Link>
        <Link to="/menu" > Menu </Link>
        <Link to="/contact" > Contact </Link>
        <Link to="/login" > Login </Link>
      </div>

    </div>
  );
};

export default NavBar;
