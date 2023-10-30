'use client'
import React from 'react';
import { Paper, Card, Box, Grid, Typography, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Link from 'next/link';
import ProductQuantityButtons from "./productQuantityButtons";

const ShoppingCart = ({ products, onQuantityChange }) => {
    return (
<Paper elevation={3} sx={{ padding: 10, maxWidth: '900px', margin: '0 auto'}}>
    <Link href="/" passHref>
        <Button variant="outlined" color="primary" startIcon={<ArrowBackIcon />}>
            BACK TO SHOPPING
        </Button>
    </Link>
    <Grid container justifyContent="space-between" alignItems="center">
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#000000', marginBottom:3}}>
            Tu Carrito de Compras
        </Typography>
    </Grid>

    <Grid container justify="space-between" alignItems="center" sx={{ mt: 0, mb: 0 }}>
        <Grid item xs={5}>
            <Typography variant="h7" sx={{ fontWeight: 'bold', color: '#868585' }}>
                PRODUCTO
            </Typography>            
        </Grid>
        <Grid item xs={4} container justifyContent="center">
            <Typography variant="h7" sx={{ fontWeight: 'bold', color: '#868585' }}>
                CANTIDAD
            </Typography>
        </Grid>
        <Grid item xs={3} container justifyContent="flex-end">
            <Typography variant="h7" sx={{ fontWeight: 'bold', color: '#868585' }}>
                PRECIO
            </Typography>
        </Grid>
    </Grid>

    {products.map(item => (
    <Box sx={{ mt: 1 }}>
        <Card variant="outlined" sx={{ transition: "0.3s",'&:hover': { backgroundColor: 'rgba(0,0,0,0.00)', transform: 'scale(1.03)' } }}>
           <Grid container key={item.id} justify="space-between" alignItems="center" sx={{ padding: 1.2 }}> 
                <Grid item xs={5}>
                    <Box display="flex" flexDirection="row" alignItems="center">
                        <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', marginRight:20, borderRadius: '7px'}} />
                        <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#4B4B4B' }}>
                                {item.name}
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                                {item.provider}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>
                <Grid item xs={4} container justifyContent="center">
                    <ProductQuantityButtons product={item} onQuantityChange={onQuantityChange} />
                </Grid>
                <Grid item xs={3} container justifyContent="flex-end">
                    <Typography>{'$ '}{item.price}</Typography>
                </Grid>
            </Grid>
        </Card>
    </Box>
    ))}
</Paper>
);
};

export default function CarritoPage() {
    const [products, setProducts] = React.useState([
        {
            id: 1,
            name: "PineCrafted Storage Crate",
            productCode: "PSC001",
            description: "Handcrafted with a rustic finish",
            price: 79.99,
            stockAmount: 50,
            productBrand: "PineCrafted",
            provider: "EcoSupplier Ltd.",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 101,
            quantity: 4
        },
        {
            id: 2,
            name: "EcoBamboo Cutting Board",
            productCode: "EBCB001",
            description: "Sustainable and Durable",
            price: 32.49,
            stockAmount: 120,
            productBrand: "EcoBamboo",
            provider: "GreenWood Suppliers",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 102,
            quantity: 6
        },
        {
            id: 3,
            name: "PineCrafted Storage Crate",
            productCode: "PSC001",
            description: "Handcrafted with a rustic finish",
            price: 79.99,
            stockAmount: 50,
            productBrand: "PineCrafted",
            provider: "EcoSupplier Ltd.",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 101,
            quantity: 4
        },
        {
            id: 4,
            name: "EcoBamboo Cutting Board",
            productCode: "EBCB001",
            description: "Sustainable and Durable",
            price: 32.49,
            stockAmount: 120,
            productBrand: "EcoBamboo",
            provider: "GreenWood Suppliers",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 102,
            quantity: 6
        },
        {
            id: 5,
            name: "PineCrafted Storage Crate",
            productCode: "PSC001",
            description: "Handcrafted with a rustic finish",
            price: 79.99,
            stockAmount: 50,
            productBrand: "PineCrafted",
            provider: "EcoSupplier Ltd.",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 101,
            quantity: 4
        },
        {
            id: 6,
            name: "EcoBamboo Cutting Board",
            productCode: "EBCB001",
            description: "Sustainable and Durable",
            price: 32.49,
            stockAmount: 120,
            productBrand: "EcoBamboo",
            provider: "GreenWood Suppliers",
            image: "https://i.pinimg.com/474x/fc/33/54/fc335416308e75362661703a86b54f40.jpg",
            categoryId: 102,
            quantity: 6
        }
    ]);
    
    const onQuantityChange = (id, newQuantity) => {
        setProducts(prevProducts => 
            prevProducts.map(product => 
                product.id === id ? { ...product, quantity: newQuantity } : product
            )
        );
    };
    
    return (
        <ShoppingCart products={products} onQuantityChange={onQuantityChange} />
        );
}
