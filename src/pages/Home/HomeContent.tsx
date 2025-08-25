import React from "react";
import "./style.css";
import img1 from "../../assets/img1.png";
const HomeContent = ({ id }) => {
  return (
    <div
      className="content-container"
      id={id}
      style={{ scrollMarginTop: "160px" }}
    >
      <div className="left">
        <h3>
          Learn from the coolest coding platform of <span>India</span>
        </h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur
          ducimus dicta necessitatibus ipsa quae consequatur nam tempora ipsam
          ad, animi vel alias officiis, sit explicabo? Optio soluta atque
          mollitia ipsa.
        </p>
        <button>Explore Now</button>
      </div>
      <div className="right">
        <img src={img1} alt="Landing_Image" />
      </div>
    </div>
  );
};

export default HomeContent;
