'use client'
import React from 'react';
import ShoppingCart from "./shoppingCart.js";


export default function CarritoPage() {
    const [products, setProducts] = React.useState([
        {
            id: 1,
            name: "PineCrafted Storage Crate",
            productCode: "PSC001",
            description: "Handcrafted with a rustic finish",
            price: 79.99,
            stockAmount: 50,
            productBrand: "PineCrafted",
            provider: "EcoSupplier Ltd.",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 101,
            quantity: 4
        },
        {
            id: 2,
            name: "EcoBamboo Cutting Board",
            productCode: "EBCB001",
            description: "Sustainable and Durable",
            price: 32.49,
            stockAmount: 120,
            productBrand: "EcoBamboo",
            provider: "GreenWood Suppliers",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 102,
            quantity: 6
        },
        {
            id: 3,
            name: "PineCrafted Storage Crate",
            productCode: "PSC001",
            description: "Handcrafted with a rustic finish",
            price: 79.99,
            stockAmount: 50,
            productBrand: "PineCrafted",
            provider: "EcoSupplier Ltd.",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 101,
            quantity: 4
        },
        {
            id: 4,
            name: "EcoBamboo Cutting Board",
            productCode: "EBCB001",
            description: "Sustainable and Durable",
            price: 32.49,
            stockAmount: 120,
            productBrand: "EcoBamboo",
            provider: "GreenWood Suppliers",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 102,
            quantity: 6
        },
        {
            id: 5,
            name: "PineCrafted Storage Crate",
            productCode: "PSC001",
            description: "Handcrafted with a rustic finish",
            price: 79.99,
            stockAmount: 50,
            productBrand: "PineCrafted",
            provider: "EcoSupplier Ltd.",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 101,
            quantity: 4
        },
        {
            id: 6,
            name: "EcoBamboo Cutting Board",
            productCode: "EBCB001",
            description: "Sustainable and Durable",
            price: 32.49,
            stockAmount: 120,
            productBrand: "EcoBamboo",
            provider: "GreenWood Suppliers",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 102,
            quantity: 6
        }
    ]);
    
    const onQuantityChange = (id, newQuantity) => {
        setProducts(prevProducts => 
            prevProducts.map(product => 
                product.id === id ? { ...product, quantity: newQuantity } : product
            )
        );
    };
    
    return (
        <ShoppingCart products={products} onQuantityChange={onQuantityChange} />
        );
}
