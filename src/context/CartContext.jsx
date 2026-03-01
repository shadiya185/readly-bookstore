import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartContextProvider = ({ children }) => {
  // Initialize cartItems from localStorage or default to 0
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem('cartItems')) || 0
  );

  // Increment cartItems and store the new value in localStorage
  const handleAddToCart = () => {
    setCartItems(cartItems + 1);
    localStorage.setItem('cartItems', JSON.stringify(cartItems + 1));
  };

  return (
    <CartContext.Provider value={{ cartItems, handleAddToCart }}>
      {children}
    </CartContext.Provider>
  );
};