'use client'
import { useRouter } from 'next/navigation';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Box } from '@mui/material';
import { useState, useEffect } from "react";
import axiosInterceptorInstance from "@/app/axios/interceptor";
import { ENDPOINTS } from "@/app/constants/endpoints";

function ProductsCatalog(){
  const [products, setProducts] =useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const router = useRouter();

useEffect(() => {
    const getProducts = async () => {
      try {
          const response = await axiosInterceptorInstance.get(
            `${ENDPOINTS.products}/${rowsPerPage}`
          );
          setProducts(response.data.data);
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
        <Grid container spacing={3} sx={{width: '70%' , margin: 'auto', marginTop: 12, }}>
          {products.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4} >
              <Card sx={{position:'relative'}}>
                
                <CardMedia onClick={() => handleCardClick(product.id)}
                  component="img"
                  height="200"
                  width='100'
                  image={product.image}
                  alt={product.name}
                />
                { product.promotions.length > 0 &&
                  <Box sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  zIndex: 99,
                    backgroundColor: '#ff8f00',
                  padding: '2px 30px',
                  margin:'10px',
                  borderRadius: '30px',
                  }}
                  >
                    <Typography>Oferta limitada</Typography>
                  </Box>
                }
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
      );    
}

export default ProductsCatalog;