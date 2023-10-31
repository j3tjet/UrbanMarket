import { useState } from 'react';
import { TextField, FormControl, Select, InputLabel, MenuItem, Checkbox, FormControlLabel, Typography } from '@mui/material';
import { DateRangePicker } from 'react-dates';
import 'react-dates/initialize';
import 'react-dates/lib/css/_datepicker.css';
import CrearPromocion from './promociones/CrearPromocion'; 

function MiComponente() {
  const [fechas, setFechas] = useState({ startDate: null, endDate: null });
  const [focusedInput, setFocusedInput] = useState(null);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [limiteUsos, setLimiteUsos] = useState('');
  const [producto, setProducto] = useState('');
  const [tipoDescuento, setTipoDescuento] = useState('');
  const [moneda, setMoneda] = useState('');
  const [tipoPromocion, setTipoPromocion] = useState(null);
  const [codigo, setCodigo] = useState('');

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>CREAR PROMOCION</Typography>
      <TextField label="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
      <TextField label="Descripción" multiline value={descripcion} onChange={e => setDescripcion(e.target.value)} />
      <TextField label="Límite de usos" type="number" value={limiteUsos} onChange={e => setLimiteUsos(e.target.value)} />

      <FormControl>
        <InputLabel>Producto</InputLabel>
        <Select value={producto} onChange={e => setProducto(e.target.value)}>
          <MenuItem value=""><em>Selecciona un producto</em></MenuItem>
          {/* agregar los productos */}
        </Select>
      </FormControl>

      <TextField label="Tipo de descuento" type="number" value={tipoDescuento} onChange={e => setTipoDescuento(e.target.value)} />

      <FormControl>
        <InputLabel>Moneda</InputLabel>
        <Select value={moneda} onChange={e => setMoneda(e.target.value)}>
          <MenuItem value=""><em>Selecciona una moneda</em></MenuItem>
          <MenuItem value="Bs">Bs</MenuItem>
          <MenuItem value="%">%</MenuItem>
        </Select>
      </FormControl>

      <FormControlLabel
        control={<Checkbox checked={tipoPromocion === 'descuento'} onChange={e => setTipoPromocion(e.target.checked ? 'descuento' : null)} />}
        label="Descuento"
      />
      <FormControlLabel
        control={<Checkbox checked={tipoPromocion === 'cupon'} onChange={e => setTipoPromocion(e.target.checked ? 'cupon' : null)} />}
        label="Cupón"
      />

      {tipoPromocion === 'cupon' && (
        <TextField label="Código" value={codigo} onChange={e => setCodigo(e.target.value)} />
      )}

      <DateRangePicker
        startDate={fechas.startDate}
        startDateId="tu_id_inicio"
        endDate={fechas.endDate}
        endDateId="tu_id_fin"
        onDatesChange={({ startDate, endDate }) => setFechas({ startDate, endDate })}
        focusedInput={focusedInput}
        onFocusChange={focusedInput => setFocusedInput(focusedInput)}
      />
    </div>
  );
}

export default MiComponente;