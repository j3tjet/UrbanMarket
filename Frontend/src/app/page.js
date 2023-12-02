'use client'
import Image from 'next/image'
import styles from './page.module.css'
import axiosInterceptorInstance from './axios/interceptor'
import { useEffect, useState } from 'react'
import { CartProvider } from './contexts/CartContext';
import ProductCard from './components/ProductCard'; 
import { products } from './constants/products';

export default function Home() {
  const [message, setMessage] = useState('')
  
  useEffect(() => {
    axiosInterceptorInstance.get('/hello')
      .then(res => setMessage(res.data.message))
      .catch(err => console.error(err))
  },);

  return (
    <CartProvider>
      <main className={styles.main}>

        // harcodeo de la vista de productos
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
