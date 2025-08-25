import React from "react";
import "./style.css";
import about from "../../assets/about.png";
import services from "../../assets/services.png";
import work from "../../assets/work.png";
const cardData = [
  {
    id: 1,
    title: "About us.",
    subTitle:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem",
    cardImg: about,
  },
  {
    id: 2,
    title: "Services.",
    subTitle:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem",
    cardImg: services,
  },
  {
    id: 3,
    title: "Our Works.",
    subTitle:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem",
    cardImg: work,
  },
];
const About = ({ id }) => {
  return (
    <div
      className="aboutContainer autoShow"
      id={id}
      style={{ scrollMarginTop: "160px" }}
    >
      <h3>About Us</h3>
      <h4>Know more about us.</h4>

      <div className="card-section ">
        {cardData.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>
            <img src={item.cardImg} alt=" " className="cardImg" />
            <p>{item.subTitle}</p>
            <a href="#">Learn more &gt;&gt;</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
