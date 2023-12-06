'use client'
import { useRouter } from 'next/navigation';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useState, useEffect } from "react";
import axiosInterceptorInstance from "@/app/axios/interceptor";
import { ENDPOINTS } from "@/app/constants/endpoints";
import BasicModal from '../marketing/cuponDescuento/page';

function ProductsCatalog(){
    const router = useRouter();

const [Products, setProducts] =useState([]);

useEffect(() => {
    const getProducts = async () => {
      try {
          const response = await axiosInterceptorInstance.get(
            ENDPOINTS.getProducts
          );
          setProducts(response.data);
      } catch (error) {
        console.error("Error al obtener el producto:", error);
      }
    };
    getProducts()
  }, []);

  const handleCardClick = (productId) => {
    router.push(`/product/${productId}`);
  };


    return (
      <>
        <BasicModal />
        <Grid container spacing={3} sx={{width: '70%' , margin: 'auto', marginTop: 12, }}>
          {Products.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4} >
              <Card >
                
                <CardMedia onClick={() => handleCardClick(product.id)}
                  component="img"
                  height="200"
                  width='100'
                  image={`data:image/${product.image.split('.').pop()};base64, ${product.imagen_base64}`}
                  alt={product.name}
                />
                <CardContent >
                  <Typography variant="h5" component="div" sx={{textAlign:'center'}}>
                    {product.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{textAlign:'center'}}>
                    {product.price} Bs.
                  </Typography>
                  <div style={{width: '100%', textAlign: 'center',  display: 'flex', justifyContent: 'center' }}>
                  <Button
                        variant="contained"
                        color="primary"
                        sx={{
                            margin: 'auto',
                            marginTop: 2,
                            backgroundColor: "#6788C3",
                            borderRadius: '5px',
                            '&:hover': {
                            backgroundColor: '#6788D9',
                            },
                        }}
                        >
                        Añadir al carrito
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        </>
      );    
}

export default ProductsCatalog;