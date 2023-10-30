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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
    <button
      onClick={handleIncreaseQuantity}
      style={{
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        padding: '4px 8px',
        cursor: 'pointer',
      }}
    >
      +
    </button>
    <input
      type="number"
      value={quantity}
      readOnly
      style={{
        width: '30px',
        textAlign: 'center',
        border: 'none',
        borderBottom: '1px solid #ccc',
        fontWeight: 'bold',
      }}
    />
    <button
      onClick={handleDecreaseQuantity}
      disabled={quantity <= 0}
      style={{
        backgroundColor: quantity <= 0 ? '#ccc' : '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        padding: '4px 8px',
        cursor: quantity <= 0 ? 'not-allowed' : 'pointer',
      }}
    >
      -
    </button>
  </div>
    );
};
  
  export default ProductQuantityButtons;