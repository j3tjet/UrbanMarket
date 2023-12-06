'use client'
import React, { useState, useEffect } from "react";
import { useRouter } from 'next/router';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { PRODUCT_SELECT_OPTIONS } from '@/app/constants/productSelectOptions';
import ProductCard from '../../components/ProductCard';

const defaultProducts = [
  {
    "id": 1,
    "name": "Camiseta Deportiva",
    "code": "SPRT123",
    "description": "Camiseta deportiva transpirable, ideal para correr",
    "price": "39.99",
    "stock": 50,
    "brand": "Sporty",
    "provider": "Athletic Gear Co.",
    "image": "https://example.com/camiseta-deportiva.jpg",
    "category_id": 9,
    "created_at": "2023-01-01T00:00:00",
    "updated_at": "2023-01-10T00:00:00",
    "promotions": [
      {
        "id": 478,
        "product_id": 1,
        "discount_id": 147,
        "created_at": "2023-01-01T00:00:00",
        "updated_at": "2023-01-10T00:00:00",
        "discount": {
          "id": 147,
          "name": "discount146",
          "description": "Descuento de lanzamiento",
          "type_discount": 1,
          "value": "5.00",
          "date_start": "2023-01-01",
          "date_end": "2023-01-31",
          "use_max": 87,
          "discount": 0,
          "cupon": 0,
          "code": null,
          "created_at": "2023-01-01T00:00:00",
          "updated_at": "2023-01-10T00:00:00"
        }
      }
    ]
  },
  {
    "id": 2,
    "name": "Zapatillas Running",
    "code": "RUN789",
    "description": "Zapatillas ligeras para corredores",
    "price": "89.99",
    "stock": 30,
    "brand": "FastFeet",
    "provider": "Shoe Makers Inc.",
    "image": "https://example.com/zapatillas-running.jpg",
    "category_id": 10,
    "created_at": "2023-02-01T00:00:00",
    "updated_at": "2023-02-10T00:00:00",
    "promotions": []
  }
];


function ProductsCatalog() {
  const [products, setProducts] = useState([]);
  const [selectValue, setSelectValue] = useState(PRODUCT_SELECT_OPTIONS.all);

//  useEffect(() => {
//    const getProducts = async () => {
//      try {
//          const response = await axiosInterceptorInstance.get(
//            `${ENDPOINTS.products}/${20}/${selectValue}`
//          );
//          setProducts(response.data.data);
//      } catch (error) {
//        console.error("Error al obtener el producto:", error);
//      }
//    };
//    getProducts()
//  }, [selectValue]);
useEffect(() => {
  // Establece los productos predeterminados
  setProducts(defaultProducts);
}, []);

return (
  <Grid container spacing={3} sx={{ width: '70%', margin: 'auto', marginTop: 12 }}>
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
);
}

export default ProductsCatalog;