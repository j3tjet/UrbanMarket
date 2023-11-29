import { useState, useEffect } from 'react';
import { Stepper, Step, StepLabel } from '@mui/material';

const pasosEnvio = ["Pendiente", "Procesando", "En camino", "Entregado"];

function BarraProgresoEnvio({ estadoActual }) {
  const [estadoActivo, setEstadoActivo] = useState(0);

  useEffect(() => {
    const indice = pasosEnvio.indexOf(estadoActual);
    setEstadoActivo(indice >= 0 ? indice : 0);
  }, [estadoActual]);

  return (
    <Stepper alternativeLabel activeStep={estadoActivo}>
      {pasosEnvio.map((label) => (
        <Step key={label}>
          <StepLabel>{label}</StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}

export default BarraProgresoEnvio;
