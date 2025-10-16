import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import "./cart.css";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleOrder = () => {
    // Check if user is logged in (dummy check)
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      alert("Please login to confirm your order.");
      navigate("/login");
    } else {
      alert("🎉 Order Confirmed!");
      // yahan backend ko call karna hoga
    }
  };

  return (
    <div className="cart-page">
      <h2>Your Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty 🛒</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>
                  <div className="qty-controls">
                    <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ${totalPrice}</h3>
            <button className="order-btn" onClick={handleOrder}>
              Confirm Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
