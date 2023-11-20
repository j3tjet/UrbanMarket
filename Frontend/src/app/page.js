'use client'
import Image from 'next/image'
import styles from './page.module.css'
import axiosInterceptorInstance from './axios/interceptor'
import { useEffect, useState } from 'react'
import FAQ from './preguntas';
import BasicModal from './components/soporte-cliente/agregar-pregunta';
import SearchBar from "./components/SearchBar";
import { Box } from "@mui/material";

const faqData = [
  { question: '¿Pregunta 1?', answer: 'Respuesta 1' },
  { question: '¿Pregunta 2?', answer: 'Respuesta 2' },
  { question: '¿Pregunta 3?', answer: 'Respuesta 3' },
  { question: '¿Pregunta 4?', answer: 'Respuesta 4' },
  { question: '¿Pregunta 5?', answer: 'Respuesta 5' },
  { question: '¿Pregunta 6?', answer: 'Respuesta 6' },
  { question: '¿Pregunta 7?', answer: 'Respuesta 7' },
  
];


export default function Home() {
  const [message, setMessage] = useState('')

  // useEffect(() => {
  //   axiosInterceptorInstance.get('/hello')
  //     .then(res => setMessage(res.data.message))
  //     .catch(err => console.error(err))
  // },);

  return (
    <Box sx={ {margin: "10rem"  }}>
    <BasicModal></BasicModal>
    <SearchBar />
    <FAQ data={faqData} />
   </Box>
   
  )
}
