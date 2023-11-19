'use client'
import Image from 'next/image'
import styles from './page.module.css'
import axiosInterceptorInstance from './axios/interceptor'
import { useEffect, useState } from 'react'
import { CartProvider } from './cart/CartContext';
import ProductCard from './cart/ProductCard'; 

export default function Home() {
  const [message, setMessage] = useState('')
  const [products] = useState([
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

  useEffect(() => {
    axiosInterceptorInstance.get('/hello')
      .then(res => setMessage(res.data.message))
      .catch(err => console.error(err))
  },);

  return (
    <CartProvider>
      <main className={styles.main}>

        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className={styles.center}>
          <Image
            className={styles.logo}
            src="/next.svg"
            alt="Next.js Logo"
            width={180}
            height={37}
            priority
          />
        </div>
        
      </main>
    </CartProvider>
  )
}
