import React from "react";
import { FaMicrosoft, FaApple, FaAmazon, FaGoogle } from "react-icons/fa";
import { SiTesla, SiNetflix } from "react-icons/si";

const PopularCompanies = () => {
  const companies = [
    {
      id: 1,
      title: "Microsoft",
      location: "Hyderabad, India",
      openPositions: 12,
      icon: <FaMicrosoft />,
    },
    {
      id: 2,
      title: "Tesla",
      location: "Bangalore, India",
      openPositions: 6,
      icon: <SiTesla />,
    },
    {
      id: 3,
      title: "Apple",
      location: "Cupertino, USA",
      openPositions: 18,
      icon: <FaApple />,
    },
    {
      id: 4,
      title: "Amazon",
      location: "Pune, India",
      openPositions: 25,
      icon: <FaAmazon />,
    },
    {
      id: 5,
      title: "Google",
      location: "MView, USA",
      openPositions: 30,
      icon: <FaGoogle />,
    },
    {
      id: 6,
      title: "Netflix",
      location: "Los Angeles, USA",
      openPositions: 8,
      icon: <SiNetflix />,
    },
  ];
  return (
    <div className="companies">
      <div className="container">
        <h3>TOP COMPANIES</h3>
        <div className="banner">
          {companies.map((element) => {
            return (
              <div className="card" key={element.id}>
                <div className="content">
                  <div className="icon">{element.icon}</div>
                  <div className="text">
                    <p>{element.title}</p>
                    <p>{element.location}</p>
                  </div>
                </div>
                <button>Open Positions {element.openPositions}</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PopularCompanies;
