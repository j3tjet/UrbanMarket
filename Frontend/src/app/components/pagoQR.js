import { QRCode } from 'react-qr-code';
import { Box, Grid, Typography, Button } from "@mui/material";
import { useCart } from '../contexts/CartContext';

const PagoQR = () => {
  const idOrder = 1;
  const apiURL = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
  const { shippingItems, cartItems, transferToShipping} = useCart();
  
  const handleConfirmQR = () => {
    transferToShipping();
    window.location.href = '/cart';
  };

  return (
    <Box sx={{ marginTop: "10vh", marginLeft: "26vh" }}>
      <Grid container sx={{ width: '100%' }} alignItems="center" justifyContent="center">
        <Grid item sm={6} align="center">
          <Typography variant="h4">Paga con QR</Typography>
          <Box mt={4}>
            <Typography variant="body1" sx={{ marginTop: "10vh", marginLeft: "5vh", marginRight: "5vh" }}>
              Por favor, verifique si el correo electrónico es correcto para el envío de su factura. En caso de error, presione el botón Cancelar, corrija su correo y vuelva a generar el código QR.
            </Typography>
            <Typography variant="body1" sx={{ marginTop: "10vh", marginLeft: "5vh", marginRight: "5vh" }}>
              Escanee el código QR, luego verifique con el botón “Verificar Pago QR” para validar su transacción
            </Typography>
          </Box>
        </Grid>
        <Grid item sm={6} align="center">
          <QRCode value={`${apiURL}/compra/validar/${idOrder}`} style={{ marginTop: "10vh" }} />
        </Grid>
      </Grid>
      <Grid container sx={{ width: '100%', marginTop: "10vh" }} alignItems="center" justifyContent="center">
        <Grid item sm={6} align="center">
          <Button
            sx={{
              backgroundColor: "#98436C", 
              marginTop: "5vh", 
              '&:hover': { 
                backgroundColor: "#7a2a4d"
              }
            }}
            variant="contained"
          >
            Cancelar
          </Button>
        </Grid>
        <Grid item sm={6} align="center">
          <Box mt={4}>
            <Button
              sx={{
                backgroundColor: "#16193b", 
                '&:hover': { 
                  backgroundColor: "#0f1129"
                }
              }}
              variant="contained"
              onClick={handleConfirmQR}
            >
              Verificar Pago QR
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PagoQR;
