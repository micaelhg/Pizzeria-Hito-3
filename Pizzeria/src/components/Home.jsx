import Header from "./Header";
import CardPizza from "./CardPizza";
import { pizzas } from "../utils/pizzas";

function Home() {
  const allCards = pizzas.map((pizza) => (
    <CardPizza
    //Estas son las props que le pasamos a CardPizza.jsx para que se rendericen en cada card, el metodo .map recorre el arreglo pizzas y por cada pizza crea una card con sus respectivas props
      key={pizza.id}
      nombre={pizza.name}
      precio={pizza.price}
      ingredientes={pizza.ingredients}
      img_url={pizza.img}
    />
  ));

  return (
    <>
      <div>
        <Header></Header>
        <div className="m-5 d-flex flex-wrap justify-content-center gap-5">

          {allCards}
        </div>
      </div>
    </>
  );
}
export default Home;
