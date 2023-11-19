'use client'
import React from 'react';
import ShoppingCart from "./shoppingCart.js";
import { CartProvider } from './CartContext.js';

export default function CarritoPage() {
        
    const onQuantityChange = (id, newQuantity) => {
        setProducts(prevProducts => 
            prevProducts.map(product => 
                product.id === id ? { ...product, quantity: newQuantity } : product
            )
        );
    };
    
    return (
        <CartProvider>
            <ShoppingCart onQuantityChange={onQuantityChange} />
        </CartProvider>
        );
}
