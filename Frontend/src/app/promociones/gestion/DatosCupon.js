/*import React,{useEffect, useState} from 'react'
import {ClickAwayListener, Modal} from '@material-ui/core';
import { StylesProvider, makeStyles } from '@material-ui/core/styles';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import { serverHooks } from 'next/dist/server/app-render/entry-base';

 async function cargarList(id){
    const url = "" + id
    const res = await fetch(url)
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


const  DatosCupon = ({isOpen,onClose,id})=> {
   const list = await cargarList(id); 
    const styles = useStyles();{

    return (
        <div>
    <Modal
        open={isOpen}
        onClose={onClose}
        >
         <div className={styles.modal}>
            <div align='center'>
                <h2>Mostramos datos del cupon</h2>
            </div>
            <InputLabel className={styles.inputLabel}>Descripción: {id} </InputLabel>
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
    </Modal>
    </div>
  );
}}

export default DatosCupon*/
