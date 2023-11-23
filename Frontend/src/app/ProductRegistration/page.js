"use client"
import { Container, Typography, Paper, TextField, Button, Grid, Box, Select, MenuItem, InputLabel, Input, FormHelperText } from '@mui/material';
import { useState } from 'react';
import {registroProducto} from '../constants/schemas/validacionProducto';
import { ENDPOINTS } from '../constants/endpoints';
import axiosInterceptorInstance from '../axios/interceptor';

function ProductRegistration() {
  const [product, setProduct] = useState({
    name: '',
    code: '',
    description:'',
    price:0,
    stock:0,
    brand:'',
    provider:'',
    image:'',
    category_id:0,
    updated_at:"2023-10-30",
    created_at:"2023-10-30"
  });

  const errorValues = {
    name: false,
    code: '',
    description:false,
    price:false,
    stock:false,
    brand:false,
    provider:'',
    image:false,
    category_id: '',
    updated_at:'',
    created_at:''
  }

  const [error, setError] = useState(errorValues);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    // Si es un campo de archivo, actualiza la imagenProducto
    if (name === 'image') {
      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onload = function () {
        const base64String = reader.result.split(",")[1];
        
        setProduct((prevProducto) => ({
          ...prevProducto,
          [name]: base64String,
        }));
      };

      reader.readAsDataURL(file);
    } else {
      validateField(e.target.name,e.target.value);
      validateField(e.target.price,e.target.value);
      validateField(e.target.stock,e.target.value);
      validateField(e.target.description,e.target.value);
      validateField(e.target.brand,e.target.value);
      //validateField(e.target.image,e.target.value);
      setProduct((prevProducto) => ({ ...prevProducto, [name]: value }));
    }
  };

  const validateField = async (fieldName, value) => {
    try {
      await registroProducto.validateAt(fieldName, { [fieldName]: value });
      setError((prevError) => ({ ...prevError, [fieldName]: false, [fieldName + 'Message']: '' }));
    } catch (err) {
      setError((prevError) => ({ ...prevError, [fieldName]: true, [fieldName + 'Message']: err.message }));
    }
  };



  /*
  const validateField = (event) => {
    const actualData = { ...product, [event.target.name]: event.target.value }
    registroProducto.validateAt(event.target.name, actualData)
        .then(() => {
            setError({
                ...error,
                [event.target.name]: false,
                [event.target.name + 'Message']: ''
            })
        })
        .catch((err) => {
            setError({
                ...error,
                [event.target.name]: true,
                [event.target.name + 'Message']: err.message
            })
        })
    
      actualData = { ...product, [event.target.description]: event.target.value }
      registroProducto.validateAt(event.target.description, actualData)
        .then(() => {
          setError({
              ...error,
              [event.target.description]: false,
              [event.target.description + 'Message']: ''
            })
        })
        .catch((err) => {
            setError({
               ...error,
               [event.target.description]: true,
               [event.target.description + 'Message']: err.message
        })
      })
      

  }
*/
  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes realizar la lógica para enviar los datos del producto al servidor
    console.log('Datos del nuevo producto:', product);
    // También puedes agregar aquí la lógica para redirigir a la página de detalles del producto, etc.
    axiosInterceptorInstance.post(ENDPOINTS.registerProduct, 
      {name: product.name,
      code: product.code,
      description: product.description,
      price: product.price,
      stock:product.stock,
      brand:product.brand,
      provider:product.provider,
      image:"imagen",
      category_id:product.category_id,
      updated_at:"2023-10-30",
      created_at:"2023-10-30"}
      )
    .then(() => {
      alert("Producto registrado exitosamente")
    })
  };

  return (
    <Container maxWidth="80%" sx={{ marginTop: 4, width: '70%' }}>
      <Paper sx={{ padding: '5%', paddingTop: '2%', paddingBottom: '2%' }}>
        <Typography variant="h1" gutterBottom  sx={{color:'#3B5540', fontSize: '32px'}}>
        Registrar producto
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                label="Nombre de producto"
                name="name"
                fullWidth
                margin="normal"
                variant="outlined"
                value={product.name}
                onChange={(e) =>{
                  handleChange(e);
                  validateField(e);
                }}
                error = {error.name}
                helperText = {error.nameMessage}
                sx={{ marginBottom: 0 }}
                

              />
              <TextField
                label="Código de producto"
                name="code"
                fullWidth
                margin="normal"
                variant="outlined"
                value={product.code}
                onChange={handleChange}
                sx={{ marginBottom: 0 }}
              />
              <TextField
                label="Precio de producto"
                name="price"
                fullWidth
                margin="normal"
                variant="outlined"
                value={product.price}
                onChange={(e) =>{
                  handleChange(e);
                  validateField(e);
                }}
                error = {error.price}
                helperText = {error.priceMessage}
                sx={{ marginBottom: 0 }}
              />
              <TextField
                label="Marca de producto"
                name="brand"
                fullWidth
                margin="normal"
                variant="outlined"
                value={product.brand}
                onChange={(e) =>{
                  handleChange(e);
                  validateField(e);
                }}
                error = {error.brand}
                helperText = {error.brandMessage}
                sx={{ marginBottom: 0 }}
              />
              <TextField
                label="Proveedor"
                name="provider"
                fullWidth
                margin="normal"
                variant="outlined"
                value={product.provider}
                onChange={handleChange}
                sx={{ marginBottom: 0 }}
              />
              
              <InputLabel id="categoria-label">Categoría</InputLabel>
              <Select
                labelId="categoria-label"
                id="categoria"
                name="category_id"
                fullWidth
                value={product.category_id}
                onChange={handleChange}
                label="Categoría"
                sx={{ marginBottom: 0 }}
              >
                <MenuItem value="1">Electrónica</MenuItem>
                <MenuItem value="2">Ropa</MenuItem>
                <MenuItem value="3">Hogar</MenuItem>
              </Select>
              
            </Grid>

            {/* Centro: Cuadro para subir imagen */}
            <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', }}>
              <Box sx={{ border:'1px solid #C4C4C4', padding: '5%', height: '365px', borderRadius: '4px'}}>
                <Input
                    type="file"
                    accept="image/*"
                    name="image"
                    onChange={handleChange}
                    /*onChange={(e) =>{
                      handleChange(e);
                      validateField(e);
                    }}
                    error = {error.image}*/
                    sx={{ marginTop: 1, marginBottom: 1 }}
                />
                <Typography variant="caption">
                    Sube la imagen del producto
                </Typography>
              </Box>
              <TextField
                label="Cantidad"
                name="stock"
                fullWidth
                margin="normal"
                variant="outlined"
                value={product.stock}
                onChange={(e) =>{
                  handleChange(e);
                  validateField(e);
                }}
                error = {error.stock}
                helperText = {error.stockMessage}
                sx={{ marginBottom: 0 }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Descripción"
                name="description"
                fullWidth
                multiline
                rows={2}
                margin="normal"
                variant="outlined"
                value={product.description}
                onChange={(e) =>{
                  handleChange(e);
                  validateField(e);
                }}
                error = {error.description}
                helperText = {error.descriptionMessage}
                sx={{ marginTop: 0.5 }}
              />
            </Grid>
          </Grid>

          <Box sx={{ marginTop: 2, width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <Button type="submit" variant="contained" sx={{backgroundColor: '#D33838', borderRadius: '15px',height: '50px', width: '200px', '&:hover': {
                backgroundColor: '#1976D2', // Cambia al color que desees al pasar el mouse
              }, }} >
              Cancelar
            </Button>
            <Button type="submit" variant="contained" sx={{backgroundColor: '#6788C3' , borderRadius: '15px',height: '50px', width: '200px', '&:hover': {
                backgroundColor: '#32569B', // Cambia al color que desees al pasar el mouse
              }, }} >
              Registrar
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default ProductRegistration;