import { dbPizzas } from "../utils/dbFicticia";
import CardPizza from "./CardPizza";

export const CardsPizzas = () => {
  const allCards = dbPizzas.map((pizza) => (
    <CardPizza
      key={pizza.id}
      nombre={pizza.name}
      precio={pizza.price}
      ingredientes={pizza.ingredients}
      img_url={pizza.img}
    />
  ));

  return <>{allCards}</>;
};

