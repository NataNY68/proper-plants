const Cart = ({ cart, setCart }) => {
  //method to click on plus button in cart item
  const clickOnPlusButton = (itemClicked) => {
    //set cart
    setCart(
      cart.map((cartItem) => {
        //if cart item id is same as clicked item id
        if (cartItem.id === itemClicked.id) {
          //then return cart item obj with quantity +1
          return { ...cartItem, quantity: cartItem.quantity + 1 };
        } else {
          //else return same cart item obj with no updates to quantity
          return cartItem;
        }
      })
    );
  };

  //method to click on minus button in cart item
  const clickOnMinusButton = (itemClicked) => {
    const updatedCartQuantity = cart.map((cartItem) => {
      if (cartItem.id === itemClicked.id) {
        return { ...cartItem, quantity: cartItem.quantity - 1 };
        // if cart item id is not same as clicked item, return same cart item obj
      } else {
        return cartItem;
      }
    });

    //filter the cart items list to remove item which quanitity is < 1
    const updateCartList = updatedCartQuantity.filter((cartItem) => {
      return cartItem.quantity > 0;
    });

    setCart(updateCartList);
  };

  if (cart.length === 0) {
    return (
      <div>
        <h2>Cart</h2>
        <p>Your cart is empty</p>
      </div>
    );
  }
  return (
    <div>
      <h2>Cart</h2>
      <div className="cart">
        {cart.map((cartItem) => {
          return (
            <div className="cart-item">
              <span role="plant-icon">
                {cartItem.image} {cartItem.name}
              </span>
              <div className="cart-plant">
                <button
                  onClick={() => {
                    clickOnMinusButton(cartItem);
                  }}
                >
                  -
                </button>
                <p>{cartItem.quantity}</p>
                <button
                  onClick={() => {
                    clickOnPlusButton(cartItem);
                  }}
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Cart;
