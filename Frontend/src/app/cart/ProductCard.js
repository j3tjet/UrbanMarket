import React from 'react';
import { useCart } from './CartContext';
import { Card, CardMedia, CardContent, CardActions, Button, Typography } from '@mui/material';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <Card className="product-card" sx={{ maxWidth: 345, m: 2 }}>
            <CardMedia
                component="img"
                height="140"
                image={product.image}
                alt={product.name}
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {product.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {product.description}
                </Typography>
                <Typography variant="h6">
                    ${product.price}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small" onClick={() => addToCart(product)}>
                    Añadir al Carrito
                </Button>
            </CardActions>
        </Card>
    );
};

export default ProductCard;
