'use client'
import { useState, useEffect } from 'react';
import { CartProvider } from '../../contexts/CartContext';
import { UserProvider } from '../../contexts/UserContext';
import ProductCard from '../../components/ProductCard';
import { products } from '../../constants/products';

export default function Store() {
    const gridStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px',
    };

    const cardStyle = {
        width: 'calc(25% - 20px)',
        margin: '10px',
    };

    return (
        <CartProvider>
            <UserProvider>
                <main style={{ display: 'flex', justifyContent: 'center' }}>
                    <div style={gridStyle}>
                        {products.map((product) => (
                            <div key={product.id} style={cardStyle}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </main>
            </UserProvider>
        </CartProvider>
    );
}
