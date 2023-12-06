'use client'
import { useEffect, useState } from 'react'
import FAQ from '../components/soporte-cliente/preguntas-frecuentes/preguntas';
import BasicModal from '../components/soporte-cliente/agregar-pregunta';
import SearchBar from "../components/soporte-cliente/SearchBar";
import { Box } from "@mui/material";
import axios from '../axios/interceptor'



export default function Page() {
  
  const [data, setData] = useState([]);
  const [faqs, setFaqs] = useState([]);
  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
        const response = await axios.get(apiUrl+'/faqs');
        setFaqs(response.data.faqs);
        setData(response.data.faqs);
      } catch (error) {
        console.log("data",faqs)
        console.error('Error fetching data:', error);
      }
    };

    fetchFaqs();
  }, []);

  return (
    <Box sx={ {margin: "10rem"  }}>
    <BasicModal></BasicModal>
      <SearchBar faqs={faqs} setFaqs={setFaqs} initialData={data} />
      <FAQ faqs={faqs} />
      
      
      
   </Box>
   
  )
}
