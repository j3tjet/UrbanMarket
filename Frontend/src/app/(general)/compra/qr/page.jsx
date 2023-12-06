'use client'
import { QRCode } from 'react-qr-code';
import createTheme from '@mui/material';
import {
  Container,
  Typography,
  Button,
  TextField,
  Card,
  Box,
  Grid
} from "@mui/material";
import { useCart } from '../../../contexts/CartContext';

const pagoQR = () => {
  const idOrder = 1;
  const apiURL = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
  const { cartItems, removeFromCart, clearCart } = useCart();
  const { shippingItems, addToShipping } = useShipping();

  return (
    <Box name="qr" style={{ marginTop: "10vh", marginLeft: "26vh" }}>
      <Grid container sx={{ width: '100%' }} alignItems="center" justify="center" >
        <Grid item sm={6} align="center" >
          <Typography variant="h4" align="center" >Paga con QR</Typography>
          <Box mt={4}>
            <Typography variant="body1" style={{ marginTop: "10vh", marginLeft: "5vh", marginRight: "5vh" }}>
              Por favor, verifique si el correo electrónico  es correcto para el envío de su factura. En caso de error, presione el botón Cancelar, corrija su correo y vuelva a generar el código QR.
            </Typography>
            <Typography variant="body1" style={{ marginTop: "10vh", marginLeft: "5vh", marginRight: "5vh" }}>
              Escanee el codigo QR, luego verifique con el boton “Verificar Pago QR” para validar su transaccion</Typography>
          </Box>

        </Grid>
        <Grid item sm={6} align="center">
          <QRCode style={{ marginTop: "10vh" }} value={`${apiURL}/compra/validar/${idOrder}`} />


        </Grid>
      </Grid>
      <Grid container sx={{ width: '100%' ,marginTop: "10vh"}} alignItems="center" justify="center" >
        <Grid item sm={6} align="center" >
          <Button
            style={{
              backgroundColor: "#98436C", marginTop: "5vh"
            }}
            variant="contained"
          >
            Cancelar
          </Button>
        </Grid>
        <Grid item sm={6} align="center" >
          <Box mt={4}>
            <Button
              style={{ backgroundColor: "#16193b" }}
              variant="contained"
            >
              Verificar Pago QR
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default pagoQR;