'use client'
import { useEffect, useState } from 'react'
import FAQ from '../../components/soporte-cliente/preguntas-frecuentes/preguntas';
import BasicModal from '../../components/soporte-cliente/agregar-pregunta';
import SearchBar from "../../components/soporte-cliente/SearchBar";
import { Box } from "@mui/material";
import axiosInterceptorInstance from '../../axios/interceptor'
import { ENDPOINTS } from '../../constants/endpoints'
import styles from './page.module.css'

export default function SupportPage() {
  const [data, setData] = useState([]);
  const [faqs, setFaqs] = useState([]);
  useEffect(() => {
    
    const fetchFaqs = async () => {
      try {
        const response = await axiosInterceptorInstance.get(ENDPOINTS.FAQS);
        setUser(JSON.parse(localStorage.getItem('user')));
        setFaqs(response.data.faqs);
        setData(response.data.faqs);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchFaqs();
  }, []);

  return (
    <Box sx={ {margin: "10rem"  }}>
      <BasicModal user_id={1}></BasicModal>
      <SearchBar faqs={faqs} setFaqs={setFaqs} initialData={data} />
      <FAQ admin={1} faqs={faqs} />
   </Box>
   
  )
}
