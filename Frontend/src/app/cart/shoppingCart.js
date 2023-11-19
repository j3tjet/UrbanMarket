import React from 'react';
import PropTypes from 'prop-types';
import { Paper, Card, Box, Grid, Typography, Container, Button, IconButton } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import HomeIcon from '@mui/icons-material/Home';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import ProductQuantityButtons from "./productQuantityButtons";
import { useCart } from './CartContext';

const ShoppingCart = ({ onQuantityChange }) => {
    const { cartItems, addToCart, removeFromCart, clearCart } = useCart();

    const handleRemoveProduct = (productId) => {
        removeFromCart(productId);
    };

    const handleEmptyCart = () => {
        clearCart(); // Implementa esta función en tu CartContext
        alert('Carrito vaciado.');
    };

    const handleBackToHome = () => {
        window.location.href = '/';
    };

    return (
        <Paper elevation={3} sx={{ padding: 10, maxWidth: '900px', margin: '0 auto'}}>            
            <Grid container alignItems="center">
                <Grid item xs={0}>
                    <ShoppingCartOutlinedIcon sx={{ fontSize: 50 }} />
                </Grid>
                <Grid item xs={5}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#000000', marginLeft: 1 }}>
                        Tu Carrito de Compras
                    </Typography>
                </Grid>
                <Grid item xs={3} container justifyContent="center">
                    <Button
                        variant="contained"
                        startIcon={<HomeIcon />}
                        onClick={handleBackToHome}
                        sx={{ backgroundColor: '#16193b', color: 'white', ':hover': { backgroundColor: '#32569b' } }}
                    >
                    Volver al inicio
                    </Button>
                </Grid>
                <Grid item xs={3} container justifyContent="flex-end">
                    <Button
                        variant="contained"
                        startIcon={<DeleteSweepIcon />}
                        onClick={handleEmptyCart}
                        sx={{ backgroundColor: '#16193b', color: 'white', ':hover': { backgroundColor: '#32569b' } }}
                    >
                        Vaciar carrito
                    </Button>
                </Grid>
            </Grid>

            <Container sx={{ width: '95%', mx: 'auto', mt: 5, mb: 0 }}>
                <Grid container justifyContent="space-between" alignItems="center">
                    <Grid item xs={5}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#868585' }}>
                            PRODUCTO
                        </Typography>            
                    </Grid>
                    <Grid item xs={4} container justifyContent="center">
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#868585' }}>
                            PRECIO
                        </Typography>
                    </Grid>
                    <Grid item xs={3} container justifyContent="center">
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#868585' }}>
                            CANTIDAD
                        </Typography>
                    </Grid>                    
                </Grid>
            </Container>

            {cartItems.map(item => (
                <Box key={item.id} sx={{ mt: 1 }}>
                    <Card variant="outlined" sx={{ transition: "0.3s",'&:hover': { backgroundColor: 'rgba(0,0,0,0.00)', transform: 'scale(1.03)' }, borderRadius: '10px', borderWidth:2,}}>
                        <Grid container alignItems="center" sx={{ padding: 1.2 }}> 
                            <Grid item xs={5}>
                                <Box display="flex" flexDirection="row" alignItems="center">
                                    <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', marginRight:20, borderRadius: '7px'}} />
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
                                <Typography>{'$ '}{item.price}</Typography>                
                            </Grid>
                            <Grid item xs={2} container justifyContent="center">
                                <ProductQuantityButtons product={item} onQuantityChange={onQuantityChange} />
                            </Grid>

                            <Grid item xs={1} container justifyContent="flex-end">
                                <IconButton onClick={() => handleRemoveProduct(item.id)} aria-label="delete" sx={{ color: 'black', '&:hover': { color: '#32569b'} }}>
                                    <DeleteIcon sx={{ fontSize: '2rem' }} />
                                </IconButton>
                            </Grid>
                        </Grid>
                    </Card>
                </Box>
            ))}
        </Paper>
    );
};

ShoppingCart.propTypes = {
    products: PropTypes.array.isRequired,
    onQuantityChange: PropTypes.func.isRequired
};

export default ShoppingCart;
