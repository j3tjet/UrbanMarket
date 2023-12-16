'use client'
import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useMemo } from 'react';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';
import { Paper, Table, TableBody, TableCell, TableContainer, Button, TableHead, TableRow } from '@mui/material';
import emailjs from 'emailjs-com';

const Invoice = () => {
  const { cartItems } = useCart();
  const { userInfo, updateUserInfo } = useUser();
  const [isEmailScriptLoaded, setIsEmailScriptLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://smtpjs.com/v3/smtp.js";
    script.onload = () => setIsEmailScriptLoaded(true);
    document.body.appendChild(script);
  }, []);
// 2525
const sendEmail = () => {
  const emailParams = {
    to_name: userInfo.name, // Por ejemplo, 'John Doe'
    from_name: 'Urban-Market', // Este es el nombre que aparecerá como el remitente
    message: 'Este es el cuerpo de tu mensaje de correo electrónico.', // El cuerpo del mensaje
    to_email: 'callaowilliamhumberto@gmail.com', // La dirección de correo electrónico a la que quieres enviar el correo
    reply_to: 'callaowilliamhumberto@gmail.com', // La dirección de correo electrónico para las respuestas
  };

    emailjs.send('service_dcb11vx', 'template_8wwav66', emailParams, 'K4SUrYtPfHDIG7vqN')
    .then((result) => {
      alert("Correo enviado con éxito: " + result.text);
    }, (error) => {
      console.error("Error al enviar el correo:", error);
    });
};



  const generateEmailBody = () => {
    let body = `<h1>Factura de Compra</h1>`;
    body += `<p>Nombre: ${userInfo.name}</p>`;
    body += `<p>Email: ${userInfo.email}</p>`;
    body += `<p>Dirección: ${userInfo.address}</p>`;
    body += `<table>`;
    body += `<tr><th>Cantidad</th><th>Descripción</th><th>Precio Unitario</th><th>Descuento</th><th>Total c/Descuento</th></tr>`;
    cartItems.forEach(item => {
      body += `<tr>`;
      body += `<td>${item.quantity}</td>`;
      body += `<td>${item.name}</td>`;
      body += `<td>${item.price.toFixed(2)} $</td>`;
      body += `<td>${calculateDiscountForItem(item).toFixed(2)} $</td>`;
      body += `<td>${(item.price * item.quantity - calculateDiscountForItem(item)).toFixed(2)} $</td>`;
      body += `</tr>`;
    });
    body += `</table>`;
    body += `<p>Total Descuentos: ${totalDiscount.toFixed(2)} $</p>`;
    body += `<p>Total Final: ${totalPrice.toFixed(2)} $</p>`;
    return body;
  };

  useEffect(() => {
    const userString = localStorage.getItem('user');
    if (userString) {
      const userObject = JSON.parse(userString);
      const userData = userObject.user;
      updateUserInfo({
        name: userData.name,
        email: userData.email,
        address: userData.address,
      });
    }
  }, [updateUserInfo]);

  const calculateDiscountForItem = (item) => {
    const currentDate = new Date();
  
    return item.discout.reduce((totalDiscount, discountDetail) => {
      const { discount } = discountDetail;
      if (new Date(discount.date_start) <= currentDate && currentDate <= new Date(discount.date_end)) {
        switch(discount.type_discount) {
          case 1:
            return totalDiscount + parseFloat(discount.value);
          default:
            return totalDiscount;
        }
      }
      return totalDiscount;
    }, 0);
  };

  const totalAmount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  const totalDiscount = useMemo(() => {
    return cartItems.reduce((total, item) => {
      const discountAmount = calculateDiscountForItem(item);
      return total + discountAmount;
    }, 0);
  }, [cartItems]);

  const handleCart = () => {
    window.location.href = '/cart';
  };

  const totalPrice = totalAmount - totalDiscount;

  const styles = {
    paperContainer: {
      padding: 20,
      fontSize: '0.875rem',
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      width: '60%',
      margin: 'auto',
      padding: '20px',
      height: '100vh'
    },
    header: {
      fontWeight: 'bold',
      padding: '16px 0',
      textAlign: 'center',
    },
    section: {
      margin: '20px 0',
    },
    table: {
      width: '100%',
      marginBottom: '20px',
    },
    tableRow: {
      backgroundColor: '#dedcdc',
    },
    tableCell: {
      border: '1px solid #ddd',
      padding: '8px',
    },
    bold: {
      fontWeight: 'bold',
    },
    totalsRow: {
      backgroundColor: '#dedcdc',
    },
  };

  return (

    <>
            <Head>
                <script src="https://smtpjs.com/v3/smtp.js"></script>
            </Head>

    <Paper style={styles.paperContainer}>
      <div style={styles.header}>FACTURA</div>
      <div style={styles.section}>
        <div style={styles.bold}>Información de facturación:</div>
        <div>{userInfo.name}</div>
        <div>{userInfo.email}</div>
        <div>{userInfo.address}</div>
        
      </div>
      <TableContainer component={Paper} style={styles.table}>
        <Table>
          <TableHead>
            <TableRow style={styles.tableRow}>
              <TableCell style={styles.tableCell}>Cantidad</TableCell>
              <TableCell style={styles.tableCell}>Descripción</TableCell>
              <TableCell style={styles.tableCell}>Precio (Unitario)</TableCell>
              <TableCell style={styles.tableCell}>Descuento</TableCell>
              <TableCell style={styles.tableCell}>Total c/Descuento</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cartItems.map((item, index) => (
              <TableRow key={index}>
                <TableCell style={styles.tableCell}>{item.quantity}</TableCell>
                <TableCell style={styles.tableCell}>{item.name}</TableCell>
                <TableCell style={styles.tableCell}>{`${item.price.toFixed(2)} $`}</TableCell>
                <TableCell style={styles.tableCell}> {`${calculateDiscountForItem(item).toFixed(2)} $`} </TableCell>
                <TableCell style={styles.tableCell}>
                  {`${(item.price * item.quantity - calculateDiscountForItem(item)).toFixed(2)} $`}
                </TableCell>
              </TableRow>
            ))}
            <TableRow style={styles.totalsRow}>
              <TableCell colSpan={4} style={styles.tableCell}>Total Descuentos</TableCell>
              <TableCell style={styles.tableCell}>{`${totalDiscount.toFixed(2)} $`}</TableCell>
            </TableRow>
            <TableRow style={styles.totalsRow}>
              <TableCell colSpan={4} style={styles.tableCell}>Total Final</TableCell>
              <TableCell style={styles.tableCell}>{`${totalPrice.toFixed(2)} $`}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
        <Button
            variant="contained" onClick={handleCart}
            color="primary"
            fullWidth
            sx={{ marginBottom: 2, backgroundColor: '#16193b', color: 'white', ':hover': { backgroundColor: '#32569b' } }}
        >
            regresar
        </Button>
        <Button
        variant="contained"
        onClick={sendEmail}
        color="secondary"
        fullWidth
        sx={{ marginTop: 2, backgroundColor: '#32569b', color: 'white', ':hover': { backgroundColor: '#16193b' } }}
      >
        Enviar Factura por Correo
      </Button>
    </Paper>

    </>
  );
};

export default Invoice;
