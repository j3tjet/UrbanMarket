'use client'
import {useState, useEffect} from 'react';
import axiosInterceptorInstance from '../../axios/interceptor';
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
  Box
} from '@mui/material';

function CrearPromocion() {
  const handleSubmit = (e) => {
    e.preventDefault();
    axiosInterceptorInstance.post("http://127.0.0.1:8000/api/discount", {
        id,
        name,
        description,
        type_discount,
        use_max,
        date_start,
        value,
        date_end,
        discount,
        cupon,
        code,
    })
    .then(response => {
      setName('');
      setProducts([]);
      setErrorName({ error: false, message: "" });
      setDescription('');
      setErrorDescription({ errorD: false, messageD: "" });
      setLimit('');
      setValue('');
      setSelectType('');
      setInitialDate('');
      setFinalDate('');
      setErrorDate({ error: false, message: "" });
      setMostrarCodigo(false);
      setTipoPromocion(null);
    })
    .catch(error => {
        console.error("Error al crear promocion:", error);
    });
  };
  
  useEffect(() => {
    axiosInterceptorInstance.get('http://127.0.0.1:8000/api/promotions/product')
        .then(response => {
            setProducts(response.data);
        })
        .catch(error => {
            console.error('Error al obtener nombres de los productos', error);
        });
  }, []);
 
  const [name, setName] = useState('');
  const [products, setProducts] = useState([]);
  const [errorName, setErrorName] = useState({error:false,message:"",});
  const [description, setDescription] = useState('');
  const [errorDescription, setErrorDescription] = useState({errorD:false,messageD:""});
  const [tipoPromocion, setTipoPromocion] = useState(null);
  const [mostrarCodigo, setMostrarCodigo] = useState(false);
  const [use_max, setLimit] = useState('');
  const [value, setValue] = useState('');
  const [code, setCode] = useState('');
  const [type_discount, setSelectType] = useState(0);
  const [date_start, setInitialDate] = useState('');
  const [date_end, setFinalDate] = useState('');
  const [errorDate, setErrorDate] = useState({error:false,message:"",});
  const [discount, setDiscount] = useState(0);
  const [cupon, setCupon] = useState(0);
  const [id, setSelectedProductId] = useState("");

  const handleChange = (event) => {
    const inputValue = event.target.value;
    if (/^(?:[1-9]\d*|)$/.test(inputValue)) {
      setLimit(inputValue);
    }
  };
  const handleChangeValue = (event) => {
    const inputValue = event.target.value;
    if (/^(?:[1-9]\d*|)$/.test(inputValue)) {
      setValue(inputValue);
    }
  };

  const handleChangeCode = (event) => {
    const inputValue = event.target.value;
    if (/^[0-9a-zA-Z]+$/.test(inputValue)) {
      setCode(inputValue);
    }
  };  

  const handleChangeTipoDescuento = (event) => {
    setSelectType(event.target.value === "Bs" ? 0 : 1);
  };

  const handleTipoPromocionChange = (event) => {
    const selectedValue = event.target.value;
    setTipoPromocion(selectedValue);
    setMostrarCodigo(selectedValue === 'cupon');
    
    if (selectedValue === 'descuento') {
      setDiscount(1);
      setCupon(0);
    } else if (selectedValue === 'cupon') {
      setCupon(1);
      setDiscount(0);
    }
  };

  const handleInitialDateChange = (event) => {
    setInitialDate(event.target.value);
  };

  const handleFinalDateChange = (event) => {
    setFinalDate(event.target.value);
  };
  return (
    <Box style={{ margin: '12vh' }}>
      <Box display="flex" justifyContent="center" alignItems="center" style={{ height: '8vh', marginBottom: '3vh'}}>
      <Typography variant="h4" component="h1" gutterBottom>
        CREAR PROMOCIÓN
      </Typography>
      </Box>
      <Box component="form" onSubmit={handleSubmit}>
      <Grid container>
        <Grid item xs={6}>
          <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
            <Grid item xs={4}>
              <Typography variant="subtitle1">Nombre:</Typography>
            </Grid>
            <Grid item xs={6}>
            <TextField 
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if(name.length > 50){
                  setErrorName({error:true,message:"EL titulo excede los 50 caracteres"});
                } else {
                  setErrorName({error:false,message:"EL titulo no debe exceder los 50 caracteres"});
                }
              }}
              error={errorName.error}
              helperText={errorName.message}
              required
              fullWidth
              size="small"
              placeholder="Ingrese nombre"
              />
            </Grid>
          </Grid>

          <Grid container alignItems="center" style={{ marginBottom: '4vh' }}>
            <Grid item xs={4}>
              <Typography variant="subtitle1">Producto:</Typography>
            </Grid>            
            <Grid item xs={6}>
              <FormControl fullWidth>
              <Select onChange={(event) => setSelectedProductId(event.target.value)}>
                  <MenuItem value=""><em>Selecciona un producto</em></MenuItem>
                  {products.map((product) => (
                      <MenuItem key={product.id} value={product.id}>{product.name}</MenuItem>
                  ))}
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
                value={value}
                onChange={handleChangeValue}
                required
                fullWidth
                size="small"
                placeholder="Ingrese cantidad"
                type="number"
              />
            </Grid>
            <Grid item xs={1.5}>
              <FormControl fullWidth>
                <Select style={{ height: '40px' }}
                value={type_discount} 
                onChange={handleChangeTipoDescuento}
                >
                  <MenuItem value={0}>Bs</MenuItem>
                  <MenuItem value={1}>%</MenuItem>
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
            <Grid item xs={3} style={{ marginRight: '2vh'}}>
              <TextField
                required
                fullWidth
                size="small"
                type="date"
                InputLabelProps={{
                  shrink: true,
                }}
                inputProps={{
                  min: new Date().toISOString().split('T')[0],
                }}
                value={date_start}
                onChange={handleInitialDateChange}
              />
            </Grid>
            <Grid item xs={2}>
              <Typography variant="subtitle1" >Hasta:</Typography>
            </Grid>
            <Grid item xs={3}>
              <TextField
                required
                fullWidth
                size="small"
                type="date"
                InputLabelProps={{
                  shrink: true,
                }} 
                inputProps={{
                    min: new Date().toISOString().split('T')[0],
                }}
                value={date_end}
                onChange={handleFinalDateChange}
                onBlur = {(e) =>{
                  if (date_end <= date_start) {
                    setErrorDate({error:true,message:"Fecha invalida"});
                  }else{
                    setErrorDate({error:false,message:""});
                  }
                }}
                error={errorDate.error}
                label={errorDate.message}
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
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  if(description.length > 2000){
                    setErrorDescription({errorD:true,messageD:"El titulo excede 2000 caracteres"});
                  } else {
                    setErrorDescription({errorD:false,messageD:"El titulo no debe exceder 2000 caracteres"});
                  }
                }}
                error={errorDescription.errorD}
                helperText={errorDescription.messageD}
                required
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
                value={use_max}
                onChange={handleChange}
                required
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
                  value={code}
                  onChange={handleChangeCode}
                  required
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
                <Button variant="contained" type="submit">Confirmar</Button>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      </Box> 
    </Box>
  );
}

export default CrearPromocion;