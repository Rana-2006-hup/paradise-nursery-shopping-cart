import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert("Checkout: Coming Soon");
  };

  return (
    <div>
      <nav className="navbar">
        <button onClick={() => onNavigate && onNavigate("home")}>Home</button>
        <button onClick={() => onNavigate && onNavigate("plants")}>Plants</button>
        <button onClick={() => onNavigate && onNavigate("cart")}>
          Cart ({totalCount})
        </button>
      </nav>

      <h2>Shopping Cart</h2>
      <p>Total Plants in Cart: {totalCount}</p>
      <p>Total Cart Cost: ${totalCartAmount}</p>

      {cartItems.length === 0 ? (
        <p>Your cart is currently empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.name} className="cart-item">
            <img src={item.image} alt={item.name} width="120" />
            <h3>{item.name}</h3>
            <p>Unit Price: ${item.price}</p>
            <p>Total Cost: ${item.price * item.quantity}</p>
            <div>
              <button
                onClick={() =>
                  dispatch(
                    updateQuantity({ name: item.name, quantity: item.quantity - 1 })
                  )
                }
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() =>
                  dispatch(
                    updateQuantity({ name: item.name, quantity: item.quantity + 1 })
                  )
                }
              >
                +
              </button>
            </div>
            <button onClick={() => dispatch(removeItem(item.name))}>
              Delete
            </button>
          </div>
        ))
      )}

      <div>
        <button onClick={() => onNavigate && onNavigate("plants")}>
          Continue Shopping
        </button>
        <button onClick={handleCheckout}>Checkout</button>
      </div>
    </div>
  );
}

export default CartItem;
