import React from "react";
import "../styles/Menu.css";
import espressoImg from "../assets/Espresso.jpg";
import cappImg from "../assets/Cappuccino.jpg";
import icedImg from "../assets/Iced Latte.jpg";
import frappeImg from "../assets/CaramelFrappé.jpg";
import cakeImg from "../assets/ChocolateCake.jpg";

const Menu = () => {
  const items = [
    {
      id: 1,
      name: "Espresso",
      price: "$2.50",
      image:espressoImg,
      description: "Strong and rich Italian espresso served in a small cup.",
    },
    {
      id: 2,
      name: "Cappuccino",
      price: "$3.50",
      image:cappImg,
      description: "Espresso with steamed milk and a smooth foam layer.",
    },
    {
      id: 3,
      name: "Iced Latte",
      price: "$3.80",
      image:icedImg,
      description: "Chilled espresso with fresh milk and ice cubes.",
    },
    {
      id: 4,
      name: "Caramel Frappé",
      price: "$4.20",
      image:frappeImg,
      description: "Blended coffee with caramel syrup and crushed ice.",
    },
    {
      id: 5,
      name: "Chocolate Cake",
      price: "$4.00",
      image:cakeImg,
      description: "Moist homemade chocolate cake topped with cream.",
    },
  ];

  return (
    <section>
      <h1 className="page-title">Our Menu</h1>
      <p className="page-subtitle">
        Enjoy our selection of coffee and desserts freshly prepared every day.
      </p>

      <div className="grid grid-3 menu-grid">
        {items.map((item) => (
          <div key={item.id} className="card menu-card">
            <img src={item.image} alt={item.name} className="menu-image" />

            <h2 className="menu-title">{item.name}</h2>

            <p className="menu-price">{item.price}</p>

            <p className="menu-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
