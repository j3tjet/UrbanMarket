'use client'
import React from "react";
import { Container, Typography, Paper, Button, Box } from '@mui/material';import Image from 'next/image'
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axiosInterceptorInstance from "@/app/axios/interceptor";
import { ENDPOINTS } from "@/app/constants/endpoints";

function Product(){

  const router = useRouter();
  const { id } = router.query;
  const [Product, setProduct]=useState();
  const hello=true;

useEffect(() => {
  const getProduct = async () => {
    try {
      if (id) {
        const response = await axiosInterceptorInstance.get(
          ENDPOINTS.getProduct+id
        );
        setProduct(response.data);
        console.log(response.data);
      }
    } catch (error) {
      console.error("Error al obtener el producto:", error);
    }
  };
  getProduct()
}, [id]);


    return(
    <div style={{width: '80%', margin: 'auto'}}>
      {Product ? (
        <Container maxWidth="100%" sx={{ padding: 0, marginTop: 12, backgroundColor: '#f0f0f0', textAlign: 'center' }}>
      <Paper sx={{ padding: 0, display: 'flex', gap: 3, margin: 'auto', textAlign: 'center' }}>
        <img src="/images/producto.jpg" alt="Imagen del producto" style={{ maxWidth: '45%', flex: '0 0 auto' }} />

        <Box sx={{ flex: '1 1 auto', padding: '3%' }}>
          <Box maxWidth="100%" sx={{padding: '6px' ,backgroundColor: '#D9D9D9', textAlign: 'center', marginBottom:'20px'}}>
            <Typography variant="h4" gutterBottom>
                {Product.name}
            </Typography>
          </Box>
          <Box maxWidth="100%" sx={{padding: '6px' ,backgroundColor: '#D9D9D9', textAlign: 'center', marginBottom:'20px'}}>
            <Typography variant="h6" sx={{ }}>
              {Product.price} Bs.
            </Typography>
          </Box>
          <Box maxWidth="100%" height="170px" sx={{padding: '6px' ,backgroundColor: '#D9D9D9', textAlign: 'center', marginBottom:'20px'}}>
            <Typography variant="body1" sx={{  }}>
             {Product.description}
            </Typography>
          </Box>
          
          <Button variant="contained" color="primary" sx={{ marginTop: 2, backgroundColor: "#3B5540", borderRadius: '20px', '&:hover': {
                backgroundColor: '#2DBA78', 
              },}}>
            Añadir al carrito
          </Button>

        </Box>
      </Paper>
    </Container>
    ) : (
      <p>Loading...</p>
    )}
    </div>
    )
}
function generateStaticParams() {
  // Devolver los parámetros que se utilizarán durante la generación estática
  return [
    { params: { id: '1' } },
    { params: { id: '2' } },
    // ... otros valores de 'id'
  ];
}

export default Product;