import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Card, CardMedia, CardContent, CardActions, Button, Typography } from '@mui/material';

const ProductCard = ({ product }) => {
    const { cartItems, addToCart } = useCart();

    const handleAddToCart = () => {
        const existingProduct = cartItems.find(item => item.id === product.id);
        
        if (existingProduct) {
            if (existingProduct.quantity < product.stockAmount) {
                addToCart(product);
            } else {
                alert("No hay suficiente stock disponible");
            }
        } else {
            addToCart(product);
        }
    };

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
                    Precio: ${product.price}
                </Typography>
                <Typography variant="h6">
                    Descuento: %{product.discout}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small" onClick={handleAddToCart}>
                    Añadir al Carrito
                </Button>
            </CardActions>
        </Card>
    );
};

export default ProductCard;
