// src/pages/HomePage.jsx
import React from "react";
import SpiceCard from "../components/SpiceCard";

function HomePage() {
  return (
    <div>
      <header>
        <h1>Hello...</h1>
        <h3>This website is about spices, and I wish to do changes here</h3>
      </header>

      <SpiceCard
        image="/celery.jpeg"
        title="Celery"
        description="It is commonly eaten raw in salads, dipped in sauces, or cooked in soups, adding a mild flavor and crunch."
      />

      <SpiceCard
        image="/cinnamon.jpg"
        title="Cinnamon"
        description="A warm, aromatic spice obtained from the inner bark of certain trees. Used in both sweet and savory dishes."
      />

      <SpiceCard
        image="/pepper.jpg"
        title="Pepper"
        description="Adds a sharp, spicy flavor to food. One of the most widely used spices in the world."
      />

      <SpiceCard
        image="/ginger.jpeg"
        title="Ginger"
        description="A pungent root used in cooking and medicine for its distinctive aroma and flavor."
      />
    </div>
  );
}

export default HomePage;
