'use client'
import Image from 'next/image'
import styles from './page.module.css'
import axiosInterceptorInstance from './axios/interceptor'
import { useEffect, useState } from 'react'

export default function Home() {
  const [message, setMessage] = useState('')
  
  useEffect(() => {
    axiosInterceptorInstance.get('/hello')
      .then(res => setMessage(res.data.message))
      .catch(err => console.error(err))
  },);

  return (
      <main className={styles.main}>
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
  )
}
