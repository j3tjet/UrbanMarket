'use client'
import React, { useState, useEffect } from "react";
import { useRouter } from 'next/router';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { PRODUCT_SELECT_OPTIONS } from '@/app/constants/productSelectOptions';
import ProductCard from '../../components/ProductCard';
import { CartProvider } from "@/app/contexts/CartContext";
import axiosInterceptorInstance from "@/app/axios/interceptor";
import { ENDPOINTS } from "@/app/constants/endpoints";

function ProductsCatalog() {
  const [products, setProducts] = useState([]);
  const [selectValue, setSelectValue] = useState(PRODUCT_SELECT_OPTIONS.all);

 useEffect(() => {
   const getProducts = async () => {
     try {
         const response = await axiosInterceptorInstance.get(
           `${ENDPOINTS.products}/${20}/${selectValue}`
         );
         setProducts(response.data.data);
     } catch (error) {
       console.error("Error al obtener el producto:", error);
     }
   };
   getProducts()
 }, [selectValue]);

return (
  <CartProvider>
  <Grid container spacing={3} sx={{ width: '70%', margin: 'auto', marginTop: 12}}>
    <Grid item xs={12}>
      <TextField 
        label="Productos" 
        select 
        variant="filled" 
        fullWidth 
        value={selectValue}
        onChange={(e) => setSelectValue(e.target.value)}
      >
        <MenuItem value={PRODUCT_SELECT_OPTIONS.all}>Todos</MenuItem>
        <MenuItem value={PRODUCT_SELECT_OPTIONS.inOffer}>En Oferta</MenuItem>
        <MenuItem value={PRODUCT_SELECT_OPTIONS.noOffer}>Sin Oferta</MenuItem>
      </TextField>
    </Grid>
    {products.map((product) => (
      <ProductCard 
        key={product.id} 
        product={product}
      />
    ))}
  </Grid>
  </CartProvider>
);
}

export default ProductsCatalog;



