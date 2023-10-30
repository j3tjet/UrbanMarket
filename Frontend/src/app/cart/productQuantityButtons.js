import React, { useState } from "react";

const ProductQuantityButtons = ({ product, onQuantityChange }) => {
    const [quantity, setQuantity] = useState(product.quantity);
  
      const handleIncreaseQuantity = () => {
          const newQuantity = quantity + 1;
          setQuantity(newQuantity);
          onQuantityChange(product.id, newQuantity);
      };
  
      const handleDecreaseQuantity = () => {
          const newQuantity = quantity - 1;
          setQuantity(newQuantity);
          onQuantityChange(product.id, newQuantity);
      };
  
    return (
      <div>
        <button onClick={handleIncreaseQuantity}>+</button>
        <input type="number" value={quantity} />
        <button onClick={handleDecreaseQuantity}>-</button>
      </div>
    );
  };
  
  export default ProductQuantityButtons;