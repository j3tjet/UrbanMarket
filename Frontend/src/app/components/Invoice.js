import {useMemo } from 'react';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

const Invoice = () => {
  const { cartItems } = useCart();
  const { userInfo } = useUser();

  const totalAmount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cartItems]);

  const taxRate = 0.19;
  const taxes = useMemo(() => {
    return totalAmount * taxRate;
  }, [totalAmount]);

  const totalPrice = totalAmount + taxes;

  const styles = {
    paperContainer: {
        padding: 20,
        fontSize: '0.875rem',
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        width: '60%',
        margin: 'auto',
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
      backgroundColor: '#f6f6f7',
    },
    tableCell: {
      border: '1px solid #ddd',
      padding: '8px',
    },
    bold: {
      fontWeight: 'bold',
    },
    totalsRow: {
      borderTop: '2px solid black',
    },
  };

  return (
    <Paper style={styles.paperContainer}>
      <div style={styles.header}>FACTURA</div>
      <div style={styles.section}>
        <div style={styles.bold}>Información de facturacion:</div>
        <div>{userInfo.name}</div>
        <div>{userInfo.address}</div>
      </div>
      <TableContainer component={Paper} style={styles.table}>
        <Table>
          <TableHead>
            <TableRow style={styles.tableRow}>
              <TableCell style={styles.tableCell}>Cantidad</TableCell>
              <TableCell style={styles.tableCell}>Descripcion</TableCell>
              <TableCell style={styles.tableCell}>Precio (Unitario)</TableCell>
              <TableCell style={styles.tableCell}>IVA</TableCell>
              <TableCell style={styles.tableCell}>Total c/IVA</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cartItems.map((item, index) => (
              <TableRow key={index}>
                <TableCell style={styles.tableCell}>{item.quantity}</TableCell>
                <TableCell style={styles.tableCell}>{item.name}</TableCell>
                <TableCell style={styles.tableCell}>{`${item.price.toFixed(2)} €`}</TableCell>
                <TableCell style={styles.tableCell}>{`${(taxRate * 100).toFixed(0)}%`}</TableCell>
                <TableCell style={styles.tableCell}>{`${(item.price * (1 + taxRate)).toFixed(2)} €`}</TableCell>
              </TableRow>
            ))}
            <TableRow style={styles.totalsRow}>
              <TableCell colSpan={4} style={styles.tableCell}>Subtotal (sin IVA)</TableCell>
              <TableCell style={styles.tableCell}>{`${totalAmount.toFixed(2)} €`}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={4} style={styles.tableCell}>IVA Total</TableCell>
              <TableCell style={styles.tableCell}>{`${taxes.toFixed(2)} €`}</TableCell>
            </TableRow>
            <TableRow style={styles.totalsRow}>
              <TableCell colSpan={4} style={styles.tableCell}>Total</TableCell>
              <TableCell style={styles.tableCell}>{`${totalPrice.toFixed(2)} €`}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default Invoice;
