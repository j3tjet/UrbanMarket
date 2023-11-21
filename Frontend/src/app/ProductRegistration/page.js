"use client"
import { Container, Typography, Paper, TextField, Button, Grid, Box, Select, MenuItem, InputLabel, Input } from '@mui/material';
import { useState } from 'react';

function ProductRegistration() {
  const [producto, setProducto] = useState({
    nombre: '',
    marca: '',
    precio: '',
    categoria: '',
    codigo: '',
    imagenProducto: null,
    descripcion: '',
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    // Si es un campo de archivo, actualiza la imagenProducto
    if (name === 'imagenProducto') {
      setProducto((prevProducto) => ({ ...prevProducto, [name]: files[0] }));
    } else {
      setProducto((prevProducto) => ({ ...prevProducto, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes realizar la lógica para enviar los datos del producto al servidor
    console.log('Datos del nuevo producto:', producto);
    // También puedes agregar aquí la lógica para redirigir a la página de detalles del producto, etc.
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
                name="nombre"
                fullWidth
                margin="normal"
                variant="outlined"
                value={producto.nombre}
                onChange={handleChange}
                sx={{ marginBottom: 0 }}
              />
              <TextField
                label="Código de producto"
                name="codigo"
                fullWidth
                margin="normal"
                variant="outlined"
                value={producto.codigo}
                onChange={handleChange}
                sx={{ marginBottom: 0 }}
              />
              <TextField
                label="Precio de producto"
                name="precio"
                fullWidth
                margin="normal"
                variant="outlined"
                value={producto.precio}
                onChange={handleChange}
                sx={{ marginBottom: 0 }}
              />
              <TextField
                label="Marca de producto"
                name="marca"
                fullWidth
                margin="normal"
                variant="outlined"
                value={producto.marca}
                onChange={handleChange}
                sx={{ marginBottom: 0 }}
              />
              <TextField
                label="Proveedor"
                name="proveedor"
                fullWidth
                margin="normal"
                variant="outlined"
                value={producto.proveedor}
                onChange={handleChange}
                sx={{ marginBottom: 0 }}
              />
              
              <InputLabel id="categoria-label">Categoría</InputLabel>
              <Select
                labelId="categoria-label"
                id="categoria"
                name="categoria"
                fullWidth
                value={producto.categoria}
                onChange={handleChange}
                label="Categoría"
                sx={{ marginBottom: 0 }}
              >
                <MenuItem value="electronica">Electrónica</MenuItem>
                <MenuItem value="ropa">Ropa</MenuItem>
                <MenuItem value="hogar">Hogar</MenuItem>
              </Select>
              
            </Grid>

            {/* Centro: Cuadro para subir imagen */}
            <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', }}>
              <Box sx={{ border:'1px solid #C4C4C4', padding: '5%', height: '365px', borderRadius: '4px'}}>
                <Input
                    type="file"
                    accept="image/*"
                    name="imagenProducto"
                    onChange={handleChange}
                    sx={{ marginTop: 1, marginBottom: 1 }}
                />
                <Typography variant="caption">
                    Sube la imagen del producto
                </Typography>
              </Box>
              <TextField
                label="Cantidad"
                name="cantidad"
                fullWidth
                margin="normal"
                variant="outlined"
                value={producto.proveedor}
                onChange={handleChange}
                sx={{ marginBottom: 0 }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Descripción"
                name="descripcion"
                fullWidth
                multiline
                rows={2}
                margin="normal"
                variant="outlined"
                value={producto.descripcion}
                onChange={handleChange}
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