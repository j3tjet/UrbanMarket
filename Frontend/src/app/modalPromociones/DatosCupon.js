import React, {useState} from 'react';
import {Modal} from '@material-ui/core';
import { StylesProvider, makeStyles } from '@material-ui/core/styles';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';

async function loadList(){
  const bodyJSON = {"id": 8, "name": ""}
  const res = await fetch('',{
    body: JSON.stringify(bodyJSON),
    headers: {"Content-type": "application/json",},
    method: "POST"
  })
  const data = await res.json()
  return data
}

const useStyles=makeStyles((theme)=>({
    modal: {
        position: 'absolute',
        width: 400,
        borderRadius: '8px',
        backgroundColor: '#fff',
        border:'2px solid #fff',
        boxShadow: theme.shadows[5],
        padding: '16px 32px 24px',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
    },
    inputLabel:{
        color: 'black'
    },
    boton:{
      color: "#000",
      '&:hover':{
        backgroundColor:'#A02433',
        color: '#fff',
      }
    }
}))

const DatosCupon = ({isOpen,onClose}) => {
  const styles = useStyles();

  const body=(
    
    <div className={styles.modal}>
        <div align='center'>
            <h2>Mostramos datos del cupon</h2>
        </div>
        <InputLabel className={styles.inputLabel}>Descripción:</InputLabel>
        <br/>
        <InputLabel className={styles.inputLabel}>Categoria:</InputLabel>
        <br/>
        <InputLabel className={styles.inputLabel}>Marca:</InputLabel>
        <br/>
        <InputLabel className={styles.inputLabel}>Tipo de descuento:</InputLabel>
        <br/>
        <InputLabel className={styles.inputLabel}>Límite de precio:</InputLabel>
        <br/>
        <InputLabel className={styles.inputLabel}>Validez:</InputLabel>
        <br/>
        <InputLabel className={styles.inputLabel}>Tipo de promoción:</InputLabel>
        <br/>
        <InputLabel className={styles.inputLabel}>Código de cupon:</InputLabel>
        <br/>
        <h3 align='center'>¿Esta seguro de eliminar esta promocion?</h3>
        <br/>
        <div align='center'>
                    <Button className={styles.boton} onClick={onClose}>Si</Button>
                    <Button  className={styles.boton} onClick={onClose} >No</Button>
        </div>
    </div>
  )

  return (
    <>
        <Modal 
        open={isOpen}
        onClose={onClose}
        >{body}
        
          </Modal>
    </>
  )
    
}

export default DatosCupon
