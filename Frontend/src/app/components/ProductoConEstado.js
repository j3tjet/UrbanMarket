import { useState } from 'react';
import { Card, CardMedia, CardContent, Typography } from '@mui/material';
import EnvioStepper from './BarraProgresoEnvio';

function ProductoConEstado({ producto }) {
  const estadosEnvio = ["Pendiente", "Procesando", "En camino", "Entregado"];
  const [estadoEnvio, setEstadoEnvio] = useState(estadosEnvio[0]);

  const avanzarEstadoEnvio = () => {
    const indiceActual = estadosEnvio.indexOf(estadoEnvio);
    const nuevoEstado = estadosEnvio[(indiceActual + 1) % estadosEnvio.length];
    setEstadoEnvio(nuevoEstado);
  };

  return (
    <Card sx={{
        display: 'flex',
        background: 'red',
        justifyContent: 'start',
        alignItems: 'center',
        boxShadow: '0 2px 5px 0 rgba(0,0,0,0.2)',
        borderRadius: '10px',
        overflow: 'hidden',
        maxWidth: '100%',
        mb: 2 // Margen en la parte inferior para separar de otros elementos si es necesario
      }} onClick={avanzarEstadoEnvio}>
        <CardMedia
          component="img"
          sx={{ width: '80px', height: '80px', marginRight:20, borderRadius: '7px'}}
          image={producto.image}
          alt={producto.name}
        />
        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Typography gutterBottom variant="h6" component="div">
            {producto.name}
          </Typography>
          <EnvioStepper estadoActual={estadoEnvio} />
        </CardContent>
      </Card>
      
  );
}

export default ProductoConEstado;
