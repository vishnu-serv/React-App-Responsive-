import React from "react";
import "./style.css";
import NavBar from "../../component/NavBar/NavBar";
import HomeContent from "./HomeContent";
import About from "../About/About";
const Home = () => {
  return (
    <div style={{ height: "100vh" }}>
      <NavBar />
      <HomeContent id="home-section" />
      <About id="about-section" />
      <HomeContent id="home-section" />
    </div>
  );
};

export default Home;
