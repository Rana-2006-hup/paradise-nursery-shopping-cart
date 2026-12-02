import React, { useState } from "react";
import { Provider } from "react-redux";
import store from "./CartSlice";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";
import "./App.css";

function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
    setShowCart(false);
  };

  const handleNavigate = (page) => {
    if (page === "home") {
      setShowProductList(false);
      setShowCart(false);
    } else if (page === "plants") {
      setShowProductList(true);
      setShowCart(false);
    } else if (page === "cart") {
      setShowProductList(false);
      setShowCart(true);
    }
  };

  return (
    <Provider store={store}>
      <div className="App">
        {!showProductList && !showCart && (
          <div className="landing-page">
            <div className="landing-content">
              <h1>Welcome To Paradise Nursery</h1>
              <p>Where Green Meets Serenity</p>
              <button className="get-started-btn" onClick={handleGetStarted}>
                Get Started
              </button>
              <AboutUs />
            </div>
          </div>
        )}

        {showProductList && <ProductList onNavigate={handleNavigate} />}
        {showCart && <CartItem onNavigate={handleNavigate} />}
      </div>
    </Provider>
  );
}

export default App;
