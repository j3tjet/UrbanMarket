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
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0px' }}>
    <button
        onClick={handleDecreaseQuantity}
        disabled={quantity <= 0}
        style={{
            backgroundColor: 'transparent',
            color: 'black',
            border: '2px solid black',
            borderRadius: '50%',
            padding: '4px 6px',
            cursor: quantity <= 0 ? 'not-allowed' : 'pointer',
            minWidth: '30px',
            height: '30px',
            fontSize: '17px',
            lineHeight: '1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}
    >
        –
    </button>
    <input
        type="text"
        value={quantity}
        readOnly
        style={{
            width: '30px',
            textAlign: 'center',
            border: '0px solid #ccc',
            padding: '4px 8px',
            fontSize: '17px',
            color: '#4B4B4B'
        }}
    />
    <button
        onClick={handleIncreaseQuantity}
        style={{
            backgroundColor: 'black', 
            color: 'white', 
            border: '2px solid black',
            borderRadius: '50%',
            padding: '4px 6px',
            cursor: 'pointer',
            minWidth: '30px',
            height: '30px',
            fontSize: '20px',
            lineHeight: '1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}
    >
        +
    </button>          
  </div>
    );
};
  
  export default ProductQuantityButtons;