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
    <div style={{ margin: '12vh' }}>
      <Typography variant="h4" component="h1" gutterBottom style={{ marginBottom: '6vh' }}>
        CREAR PROMOCIÓN
      </Typography>
      <Grid container>
        <Grid item xs={6}>
          <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
            <Grid item xs={4}>
              <Typography variant="subtitle1">Nombre:</Typography>
            </Grid>
            <Grid item xs={6}>
              <TextField fullWidth size="small" placeholder="Ingrese nombre"/>
            </Grid>
          </Grid>

          <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
            <Grid item xs={4}>
              <Typography variant="subtitle1">Producto:</Typography>
            </Grid>            
            <Grid item xs={6}>
              <FormControl fullWidth>
                <Select>
                  <MenuItem value=""><em>Selecciona un producto</em></MenuItem>
                  {/* Agregar las opciones de productos */}
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
            <Grid item xs={4}>
            <Typography variant="subtitle1">Tipo de descuento:</Typography>
            </Grid>
            <Grid item xs={4} style={{ marginRight: '4vh'}}>
              <TextField
                fullWidth
                size="small"
                placeholder="Ingrese cantidad"
                type="number"
              />
            </Grid>
            <Grid item xs={1.5}>
              <FormControl fullWidth>
                <Select style={{ height: '40px' }}>
                  <MenuItem value=""><em>Selecciona un tipo de descuento</em></MenuItem>
                  <MenuItem value="Bs">Bs</MenuItem>
                  <MenuItem value="%">%</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Grid container alignItems="center" style={{ marginBottom: '2vh' }}>
            <Typography variant="subtitle1">Tiempo de validez:</Typography>
          </Grid>

          <Grid container alignItems="center">
            <Grid item xs={2}>
              <Typography variant="subtitle1">Desde:</Typography>
            </Grid>
            <Grid item xs={3}>
              <TextField
                fullWidth
                size="small"
                type="date"
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item xs={2}>
              <Typography variant="subtitle1">Hasta:</Typography>
            </Grid>
            <Grid item xs={3}>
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
          <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
            <Grid item xs={4}>
              <Typography variant="subtitle1">Descripción:</Typography>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                size="small"
                placeholder="Ingrese descripción"
                multiline
                rows={5}
              />
            </Grid>
          </Grid>

          <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
            <Grid item xs={4}>
              <Typography variant="subtitle1">Límite de usos:</Typography>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                size="small"
                placeholder="Ingrese límite"
                type="number"
              />
            </Grid>
          </Grid>

          <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
            <Grid item xs={4}>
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
            <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
              <Grid item xs={4}>
                <Typography variant="subtitle1">Código:</Typography>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Ingrese código de cupón"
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
