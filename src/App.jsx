import { useState } from "react";
import PLANTS from "./data";
import PlantsList from "./PlantsList";
import Cart from "./Cart";

export default function App() {
  const [allPlants, setAllPlants] = useState(PLANTS);
  const [cart, setCart] = useState([]);
  return (
    <>
      <h1>Proper Plants</h1>
      <section>
        <PlantsList allPlants={allPlants} cart={cart} setCart={setCart} />
        <Cart cart={cart} setCart={setCart} />
      </section>
    </>
  );
}
