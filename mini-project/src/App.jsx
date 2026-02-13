import React, { useState } from "react";
import "./App.css";
import necklace from "./images/necklace.jpg";
import ring from "./images/ring.jpg";
import silverbracelet from "./images/silverbracelet.jpg";

function App() {
  // State for cart
  const [cart, setCart] = useState([]);

  // List of products
  const jewelries = [
    { id: 1, name: "Gold Necklace", price: 150, image: necklace },
    { id: 2, name: "Diamond Ring", price: 250, image: ring },
    { id: 3, name: "Silver Bracelet", price: 100, image: silverbracelet },
  ];

  // Add item to cart
  const addToCart = (item) => {
    const found = cart.find((cartItem) => cartItem.id === item.id);

    if (found) {
      // Increase qty if already in cart
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, qty: cartItem.qty + 1 }
            : cartItem
        )
      );
    } else {
      // Add new item with qty 1
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  // Remove item from cart
  const removeFromCart = (item) => {
    const found = cart.find((cartItem) => cartItem.id === item.id);
    if (!found) return; // prevent error if item not in cart

    if (found.qty === 1) {
      // Remove completely if qty is 1
      setCart(cart.filter((cartItem) => cartItem.id !== item.id));
    } else {
      // Decrease qty by 1
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, qty: cartItem.qty - 1 }
            : cartItem
        )
      );
    }
  };

  // Calculate total items in cart
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div>
      <header className="navbar">
        <h2>💎 Jewelry Store</h2>
        <h3>Cart ({totalItems})</h3>
      </header>

      <h1 className="title">Featured Jewelries</h1>

      <div className="container">
        {jewelries.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>${item.price}</p>

            <button onClick={() => addToCart(item)}>Add to Cart  </button>
            <button className="remove" onClick={() => removeFromCart(item)}>
              Remove from Cart
            </button>

            {cart.find((cartItem) => cartItem.id === item.id) && (
              <p>
                Quantity:{" "}
                {cart.find((cartItem) => cartItem.id === item.id).qty}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;