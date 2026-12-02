import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const plantCategories = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", price: 15, image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=300" },
      { name: "Spider Plant", price: 12, image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=300" },
      { name: "Peace Lily", price: 18, image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=300" },
      { name: "Boston Fern", price: 16, image: "https://images.unsplash.com/photo-1587334274328-64186a80a94f?w=300" },
      { name: "Aloe Vera", price: 14, image: "https://images.unsplash.com/photo-1509423350716-9f2f960e2089?w=300" },
      { name: "Rubber Plant", price: 22, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300" },
    ],
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      { name: "Lavender", price: 13, image: "https://images.unsplash.com/photo-1528756568292-43779d3876c8?w=300" },
      { name: "Jasmine", price: 17, image: "https://images.unsplash.com/photo-1592729645009-b2b0c06094e8?w=300" },
      { name: "Rosemary", price: 11, image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=300" },
      { name: "Mint", price: 9, image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=300" },
      { name: "Eucalyptus", price: 20, image: "https://images.unsplash.com/photo-1589244159943-460088ed5c92?w=300" },
      { name: "Lemon Balm", price: 10, image: "https://images.unsplash.com/photo-1599598425947-5202edd56cdb?w=300" },
    ],
  },
  {
    category: "Low Maintenance Plants",
    plants: [
      { name: "ZZ Plant", price: 19, image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=300" },
      { name: "Pothos", price: 12, image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=300" },
      { name: "Jade Plant", price: 14, image: "https://images.unsplash.com/photo-1509587584826-7933a7e28765?w=300" },
      { name: "Cast Iron Plant", price: 24, image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=300" },
      { name: "Chinese Evergreen", price: 21, image: "https://images.unsplash.com/photo-1614594895304-fe7116ac3b22?w=300" },
      { name: "Haworthia", price: 11, image: "https://images.unsplash.com/photo-1459411552884-841db9b35cc3?w=300" },
    ],
  },
];

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  return (
    <div>
      <nav className="navbar">
        <button onClick={() => onNavigate && onNavigate("home")}>Home</button>
        <button onClick={() => onNavigate && onNavigate("plants")}>Plants</button>
        <button onClick={() => onNavigate && onNavigate("cart")}>
          Cart ({totalCartItems})
        </button>
      </nav>

      {plantCategories.map((cat) => (
        <section key={cat.category}>
          <h2>{cat.category}</h2>
          <div className="plants-grid">
            {cat.plants.map((plant) => {
              const added = isInCart(plant.name);
              return (
                <div key={plant.name} className="plant-card">
                  <img src={plant.image} alt={plant.name} width="150" />
                  <h3>{plant.name}</h3>
                  <p>${plant.price}</p>
                  <button
                    disabled={added}
                    onClick={() => dispatch(addItem(plant))}
                  >
                    {added ? "Added to Cart" : "Add to Cart"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
