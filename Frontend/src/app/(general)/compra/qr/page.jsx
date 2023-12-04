'use client'
import { useEffect, useState } from 'react'
import { QRCode } from 'react-qr-code';
import createTheme from '@mui/material';
import { ENDPOINTS } from "../../../constants/endpoints";
import axiosInterceptorInstance from "../../../axios/interceptor";
import {
  Container,
  Typography,
  Button,
  TextField,
  Card,
  Box,
  Grid
} from "@mui/material";

const pagoQR = () => {
  const [idOrder, setIdOrder] = useState(0);
  const user = JSON.parse(localStorage.getItem("user"));
  const id=user.user.id;
  const mail=user.user.email;
  const cart = JSON.parse(localStorage.getItem("cartItems"));
  let totalPrice = 0;
  let productAmount = 0;
  const details = cart.map((item) => {
    const subtotal = item.quantity * item.price;
    const discount = 0; 
    totalPrice += subtotal;
    productAmount += item.quantity;
    return {
      product_id: item.id,
      quantity: item.quantity,
      price_unit: item.price,
      subtotal,
      discount,
    };
  })

  const validarPagoQR = async () => {
    try {
      const response = await axiosInterceptorInstance.get(`${ENDPOINTS.validar}/${idOrder}`);
      console.log('Respuesta de validación:', response.data.pago);
      if(response.data.pago === 0){
        alert('No se ha podido realizar el pago');
      }
      else{
        alert('Se ha realizado correctamente el pago');
      }
    } catch (error) {
      console.error('Error al validar el pago:', error);
    }
  };
  useEffect(() => {
           
    const sendData = async () => {
      try {
        const response = await axiosInterceptorInstance.post(ENDPOINTS.saveSale,
          {
            total: totalPrice,
            user_id: 3,
            product_amount: productAmount,
            details: details,
          });
        console.log('Respuesta del servidor:', response);
        setIdOrder(response.data.id);
      } catch (error) {
        console.error('Error al guardar:', error);
      }
    };
  
    sendData();
  }, []);
  const apiURL = process.env.NEXT_PUBLIC_LARAVEL_API_URL;



  return (
    <Box name="qr" style={{ marginTop: "10vh", marginLeft: "26vh" }}>
      <Grid container sx={{ width: '100%' }} alignItems="center" justify="center" >
        <Grid item sm={6} align="center" >
          <Typography variant="h4" align="center" >Paga con QR</Typography>
          <Box mt={4}>
            <Typography variant="body1" style={{ marginTop: "10vh", marginLeft: "5vh", marginRight: "5vh" }}>
              Por favor, verifique si el correo electrónico {mail} es correcto para el envío de su factura. En caso de error, presione el botón Cancelar, corrija su correo y vuelva a generar el código QR.
            </Typography>
            <Typography variant="body1" style={{ marginTop: "10vh", marginLeft: "5vh", marginRight: "5vh" }}>
              Escanee el codigo QR, luego verifique con el boton “Verificar Pago QR” para validar su transaccion</Typography>
          </Box>

        </Grid>
        <Grid item sm={6} align="center">
          <QRCode style={{ marginTop: "10vh" }} value={`${apiURL}/compra/payment/${idOrder}`} />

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
              style={{

                backgroundColor: "#16193b"
              }}
              variant="contained"
              onClick={validarPagoQR}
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