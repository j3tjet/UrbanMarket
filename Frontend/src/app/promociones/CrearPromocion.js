import React from 'react';
import {
  TextField,
  FormControl,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Typography,
  Button,
  Grid,
} from '@mui/material';

function MiComponente() {
  const [mostrarCodigo, setMostrarCodigo] = React.useState(false);
  const [tipoPromocion, setTipoPromocion] = React.useState(null);

  const handleTipoPromocionChange = (event) => {
    const selectedValue = event.target.value;
    setTipoPromocion(selectedValue);
    setMostrarCodigo(selectedValue === 'cupon');
  };

  return (
    <div style={{ margin: '14vh' }}>
      <Typography variant="h4" component="h1" gutterBottom style={{ marginBottom: '6vh' }}>
        CREAR PROMOCIÓN
      </Typography>
      <Grid container>
        <Grid item xs={6}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={6}>
              <Typography variant="subtitle1" style={{ marginBottom: '3vh' }}>Nombre:</Typography>
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth size="small" placeholder="Ingrese nombre" style={{ marginBottom: '3vh' }} />
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={6}>
              <Typography variant="subtitle1" style={{ marginBottom: '3vh' }}>Producto:</Typography>
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <Select style={{ marginBottom: '3vh' }}>
                  <MenuItem value=""><em>Selecciona un producto</em></MenuItem>
                  {/* Agregar los productos */}
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={6}>
              <Typography variant="subtitle1" style={{ marginBottom: '3vh' }}>Tipo de descuento:</Typography>
            </Grid>
            <Grid item xs={4}>
              <TextField
                fullWidth
                size="small"
                placeholder="Ingrese cantidad"
                type="number"
                style={{ marginBottom: '3vh' }}
              />
            </Grid>
            <Grid item xs={2}>
              <FormControl fullWidth>
                <Select style={{ marginBottom: '3vh' }}>
                  <MenuItem value=""><em>Selecciona un tipo de descuento</em></MenuItem>
                  <MenuItem value="Bs">Bs</MenuItem>
                  <MenuItem value="%">%</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>


          <Grid container item xs={12}>
            <Typography variant="subtitle1" style={{ marginBottom: '3vh' }}>Tiempo de validez:</Typography>
          </Grid>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={6}>
              <Typography variant="subtitle1" style={{ marginBottom: '3vh' }}>Desde:</Typography>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                size="small"
                type="date"
                InputLabelProps={{
                  shrink: true,
                }}
                style={{ marginBottom: '3vh' }}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={6}>
              <Typography variant="subtitle1">Hasta:</Typography>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                size="small"
                type="date"
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={6}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={6}>
              <Typography variant="subtitle1" style={{ marginBottom: '3vh' }}>Descripción:</Typography>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                size="small"
                placeholder="Ingrese descripción"
                multiline
                rows={5}
                style={{ marginBottom: '3vh' }}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={6}>
              <Typography variant="subtitle1" style={{ marginBottom: '3vh' }}>Límite de usos:</Typography>
            </Grid>
            <Grid item xs={3}>
              <TextField
                fullWidth
                size="small"
                placeholder="Ingrese límite"
                type="number"
                style={{ marginBottom: '3vh' }}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={6}>
              <Typography variant="subtitle1">Tipo de promoción:</Typography>
            </Grid>
            <Grid item xs={6} container flexDirection="row">
              <FormControl component="fieldset">
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={tipoPromocion === 'descuento'}
                      onChange={handleTipoPromocionChange}
                      value="descuento"
                    />
                  }
                  label="Descuento"
                />
              </FormControl>
              <FormControl component="fieldset">
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={tipoPromocion === 'cupon'}
                      onChange={handleTipoPromocionChange}
                      value="cupon"
                    />
                  }
                  label="Cupón"
                />
              </FormControl>
            </Grid>
          </Grid>

          {mostrarCodigo && (
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={6}>
                <Typography variant="subtitle1" style={{ marginBottom: '5vh' }}>Código:</Typography>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Ingrese código"
                  style={{ marginBottom: '5vh' }}
                />
              </Grid>
            </Grid>
          )}
          <Grid item xs={12}>
            <Grid container justifyContent="flex-end" spacing={2} alignItems="center">
              <Grid item>
                <Button variant="text">Cancelar</Button>
              </Grid>
              <Grid item>
                <Button variant="contained">Confirmar</Button>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
}

export default MiComponente;
