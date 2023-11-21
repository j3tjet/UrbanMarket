'use client'
import Image from 'next/image'
import styles from './page.module.css'
import axiosInterceptorInstance from './axios/interceptor'
import { useEffect, useState } from 'react'
import FAQ from './components/soporte-cliente/preguntas-frecuentes/preguntas';
import BasicModal from './components/soporte-cliente/agregar-pregunta';
import SearchBar from "./components/soporte-cliente/SearchBar";
import { Box } from "@mui/material";



export default function Home() {
  const dataQuestions = [
    { question: '¿Pregunta 1?', answer: 'Respuesta 1' },
    { question: '¿Pregunta 2?', answer: 'Respuesta 2' },
    { question: '¿Pregunta 3?', answer: 'Respuesta 3' },
    { question: '¿Pregunta 4?', answer: 'Respuesta 4' },
    { question: '¿Pregunta 5?', answer: 'Respuesta 5' },
    { question: '¿Pregunta 6?', answer: 'Respuesta 6' },
    { question: '¿Pregunta 7?', answer: 'Respuesta 7' },
    
  ]
  
  const [message, setMessage] = useState('')
  const [data, setData] = useState(dataQuestions);


  // useEffect(() => {
  //   axiosInterceptorInstance.get('/hello')
  //     .then(res => setMessage(res.data.message))
  //     .catch(err => console.error(err))
  // },);

  return (
    <Box sx={ {margin: "10rem"  }}>
    <BasicModal></BasicModal>
      <SearchBar data={data} setData={setData} initialData={dataQuestions} />
      <FAQ data={data} />
   </Box>
   
  )
}
