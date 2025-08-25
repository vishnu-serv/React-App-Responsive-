import React from "react";
import "./style.css";
import { IoMenu } from "react-icons/io5";

const NavBar = () => {
  return (
    <nav className="navContainer">
      <h2>Logo</h2>
      <div className="navTabContainer">
        <a href="#home-section">
          <h4>Home</h4>
        </a>
        <a href="#about-section">
          <h4>About</h4>
        </a>
        <a href="#blog-section">
          <h4>Blog</h4>
        </a>
        <a href="#career-section">
          <h4>Career</h4>
        </a>
        <a href="#contact-section">
          <h4>Contact</h4>
        </a>
        <IoMenu className="Menu" />
      </div>
    </nav>
  );
};

export default NavBar;
