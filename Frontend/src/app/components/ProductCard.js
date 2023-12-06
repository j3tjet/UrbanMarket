'use client'
import React from 'react';
import { useRouter } from 'next/router';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Box, Stack } from '@mui/material';

const ProductCard = ({ product }) => {
  //const router = useRouter();

  const handleCardClick = () => {
  //  router.push(`/product/${product.id}`);
  };

  const handleAddToCart = () => {
  //  console.log("Producto añadido al carrito:", product.id);
  };

  const hasPromotion = product.promotions && product.promotions.length > 0;

  return (
    <Card sx={{ position: 'relative' }} onClick={handleCardClick}>
      <CardMedia
        component="img"
        height="200"
        image={product.image}
        alt={product.name}
      />

      {hasPromotion && (
        <>
          <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 99,
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            padding: '2px 20px',
          }}>
            <Typography>Oferta limitada</Typography>
          </Box>
          <Box sx={{
            width: '100%',
            position: 'absolute',
            top: '40%',
            left: 0,
            zIndex: 99,
            padding: '2px 15px',
            backgroundColor: 'rgba(255, 255, 255, 0.7)'
          }}>
            <Typography>{product.promotions[0].discount.name}</Typography>
          </Box>
        </>
      )}

      <CardContent>
        <Typography variant="h5" component="div" sx={{ textAlign: 'center' }}>
          {product.name}
        </Typography>

        {hasPromotion ? (
          <Stack direction={'row'} justifyContent={'space-around'}>
            <Box>
              <Typography variant="body2">Antes:</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                {product.price} Bs.
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2">Ahora:</Typography>
              <Typography variant="body2" color="text.secondary">
                {Number(product.price) - Number(product.promotions[0].discount.value)} Bs.
              </Typography>
            </Box>
          </Stack>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
            {product.price} Bs.
          </Typography>
        )}

        <div style={{ width: '100%', textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={handleAddToCart}
            variant="contained"
            color="primary"
            sx={{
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
  );
};

export default ProductCard;
