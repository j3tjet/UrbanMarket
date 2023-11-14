import React from "react";
import { Container, Typography, Paper, Button, Box } from '@mui/material';import Image from 'next/image'


function Product(){
    return(
    <div style={{width: '80%', margin: 'auto'}}>
        <Container maxWidth="100%" sx={{ padding: 0, marginTop: 4, backgroundColor: '#f0f0f0', textAlign: 'center' }}>
      <Paper sx={{ padding: 0, display: 'flex', gap: 3, margin: 'auto', textAlign: 'center' }}>
        <img src="/images/producto.jpg" alt="Imagen del producto" style={{ maxWidth: '45%', flex: '0 0 auto' }} />

        <Box sx={{ flex: '1 1 auto', padding: '3%' }}>
          <Box maxWidth="100%" sx={{padding: '6px' ,backgroundColor: '#D9D9D9', textAlign: 'center', marginBottom:'20px'}}>
            <Typography variant="h4" gutterBottom>
                Nombre del producto
            </Typography>
          </Box>
          <Box maxWidth="100%" sx={{padding: '6px' ,backgroundColor: '#D9D9D9', textAlign: 'center', marginBottom:'20px'}}>
            <Typography variant="h6" sx={{ }}>
                Precio: 50Bs
            </Typography>
          </Box>
          <Box maxWidth="100%" height="170px" sx={{padding: '6px' ,backgroundColor: '#D9D9D9', textAlign: 'center', marginBottom:'20px'}}>
            <Typography variant="body1" sx={{  }}>
                Descripcion del producto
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
    </div>
    )
}

export default Product;