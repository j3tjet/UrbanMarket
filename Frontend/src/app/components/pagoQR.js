'use client'
import { useEffect, useState } from 'react'
import { QRCode } from 'react-qr-code';
import { useState } from 'react';
import { Box, Grid, Typography, Button } from "@mui/material";
import { useCart } from '../contexts/CartContext';
import { ENDPOINTS } from "../constants/endpoints";
import axiosInterceptorInstance from "../axios/interceptor";
import { Snackbar, Alert } from '@mui/material';
import emailjs from '@emailjs/browser';// Librería para enviar correos electrónicos
import { getInvoiceData } from './Invoice';
import { useState,useEffect } from 'react';

const PagoQR = () => {
  const [idOrder, setIdOrder] = useState(0);
  const { totalDiscount, totalPrice, userInfo, cartItems } = getInvoiceData();
  const [emailStatus, setEmailStatus] = useState(null); // null, 'success', 'error'
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const apiURL = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
  const { shippingItems, transferToShipping} = useCart();
  const user = JSON.parse(localStorage.getItem("user"));

  const mail=user.user.email;
  const cart = JSON.parse(localStorage.getItem("cartItems"));
  let totalPricedetails = 0;
  let productAmount = 0;
  const details = cart.map((item) => {
    const subtotal = item.quantity * item.price;
    const discount = 0; 
    totalPricedetails += subtotal;
    productAmount += item.quantity;
    return {
      product_id: item.id,
      quantity: item.quantity,
      price_unit: item.price,
      subtotal,
      discount,
    };
  })
  const handleConfirmQR = async ()=> {
    try {
      const response = await axiosInterceptorInstance.get(`${ENDPOINTS.validar}/${idOrder}`);
      console.log('Respuesta de validación:', response.data.pago);
      if(response.data.pago === 0){
        alert('No se ha realizado el pago');
      }
      else{
        alert('Se ha realizado correctamente el pago');
        transferToShipping();
        window.location.href = '/cart';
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
        setIdOrder(response.data.id);
      } catch (error) {
        console.error('Error al guardar:', error);
      }
    };
  
    sendData();
  }, []);
  const sendEmail = async (purchaseInfo) => {
    var templateParams = {
      to_name: userInfo.name,
      to_email: 'bobvo5736@gmail.com',
      from_name: 'Urban Market',
      message: `
      Hola ${userInfo.name},

  Gracias por tu compra. Aquí está el resumen de tu factura:

  Total Descuentos: ${totalDiscount.toFixed(2)} $
  Total Final: ${totalPrice.toFixed(2)} $

  Detalles de la compra:
  ${cartItems.map(item => `
    Cantidad: ${item.quantity}
    Descripción: ${item.name}
    Precio Unitario: ${item.price.toFixed(2)} $
    Descuento: ${item.discout.toFixed(0)} %
    Total con Descuento: ${(item.price * item.quantity * (1 - item.discout / 100)).toFixed(2)} $
    -------------------------
  `).join('')}

  ¡Gracias por tu compra!
    `,
    };

    // Enviar el mensaje de correo electrónico
    emailjs.init("j-FOsKJtMblgFlfVu");

    try {
      await emailjs.send('service_6wp5vj8', 'template_pnyak6q', templateParams);
      console.log('Correo electrónico enviado correctamente');
      setEmailStatus('success');
      setOpenSnackbar(true);
    } catch (error) {
      console.error('Error al enviar el correo electrónico:', error);
      setEmailStatus('error');
      setOpenSnackbar(true);
    }
  };

  function verifyPurchaseData() {
    // Aquí va la lógica para verificar los datos de compra del usuario
    // Devuelve true si la verificación es exitosa, false en caso contrario
    return true;
  }
  
  
  function transferToShipping() {
    // Verificar los datos de compra del usuario
    const isVerified = verifyPurchaseData();
  
    if (isVerified) {
      // Preparar la información de compra para ser enviada por correo electrónico
      const purchaseInfo = "Aquí va la información de compra";
  
      // Enviar la información de compra a un correo de prueba
      sendEmail(purchaseInfo);
    } else {
      console.error("La verificación de los datos de compra ha fallado");
    }
  }

  return (
    <Box sx={{ marginTop: "10vh", marginLeft: "26vh" }}>
      <Grid container sx={{ width: '100%' }} alignItems="center" justifyContent="center">
        <Grid item sm={6} align="center">
          <Typography variant="h4">Paga con QR</Typography>
          <Box mt={4}>
            <Typography variant="body1" sx={{ marginTop: "10vh", marginLeft: "5vh", marginRight: "5vh" }}>
              Por favor, verifique si el correo electrónico {mail} es correcto para el envío de su factura. En caso de error, presione el botón Cancelar, corrija su correo y vuelva a generar el código QR.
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
          <Box sx={{ marginTop: "10vh", marginLeft: "26vh" }}>
            {/* ... */}
            <Snackbar
              open={openSnackbar}
              autoHideDuration={6000}
              onClose={() => setOpenSnackbar(false)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
              <Alert
                onClose={() => setOpenSnackbar(false)}
                severity={emailStatus === 'success' ? 'success' : 'error'}
                sx={{ width: '100%' }}
              >
                {emailStatus === 'success'
                  ? '¡Correo electrónico enviado con éxito!'
                  : 'Error al enviar el correo electrónico.'}
              </Alert>
            </Snackbar>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PagoQR;
