const PlantsList = ({ allPlants, cart, setCart }) => {
  const addToCart = (addedPlant) => {
    //Find if the item already exists in the cart
    const foundCartItem = cart.find((cartItem) => {
      return addedPlant.id === cartItem.id;
    });

    //Add to cart logic:
    //1. If that plant is not yet in the cart → add it with quantity: 1
    // foundCartItem initial value is undefined = false
    if (!foundCartItem) {
      // create new obj inside cart
      const newCartItem = { ...addedPlant, quantity: 1 };
      //setCart, creates array by adding cart object and also adds newly added
      setCart([...cart, newCartItem]);
    } else {
      //2. If the plant already exists in the cart → increase its quantity
      setCart(
        cart.map((cartItem) => {
          //if added item is mathching to the item that is present in a cart then:
          if (cartItem.id === foundCartItem.id) {
            //update cart quanity by adding 1 to it
            return { ...cartItem, quantity: cartItem.quantity + 1 };
          } else {
            //if we adding other item then return cartItem
            return cartItem;
          }
        })
      );
    }
  };

  return (
    <div>
      <h2>Plants</h2>
      <div className="plant-list">
        {allPlants.map((plantItem) => {
          return (
            <div>
              <span role="plant-image">{plantItem.image}</span>
              <h3>{plantItem.name}</h3>
              <button
                id="add-to-cart"
                onClick={() => {
                  addToCart(plantItem);
                }}
              >
                Add to cart
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PlantsList;
