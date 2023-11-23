import React,{useEffect, useState} from 'react'
import { Modal} from '@mui/material';
import {Box} from '@mui/system'

import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
/* import { serverHooks } from 'next/dist/server/app-render/entry-base';

 async function cargarList(id){
    const url = "" + id
    const res = await fetch(url)
    const data = await res.json()
    return data
}  */

const modalStyle={
        position: 'absolute',
        width: 400,
        borderRadius: '8px',
        backgroundColor: '#fff',
        border:'2px solid #fff',
        boxShadow: 5,
        padding: '16px 32px 24px',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
};

const inputLabelStyle = {
        color: 'black'
};

const botonStyle = {
      color: "#000",
      '&:hover':{
        backgroundColor:'#A02433',
        color: '#fff',
      }
};


const  DatosCupon = ({isOpen,onClose,id})=> {
   /* const list = await cargarList(id);  */

    return (
        <div>
            <Modal
                open={isOpen}
                onClose={onClose}
            >
             <Box sx={modalStyle}>
                     <div align='center'>
                       <h2>Mostramos datos del cupon</h2>
                     </div>
                     <InputLabel sx={inputLabelStyle}>Descripción: {id} </InputLabel>
                     <br/>
                     <InputLabel sx={inputLabelStyle}>Categoria:</InputLabel>
                     <br/>
                     <InputLabel sx={inputLabelStyle}>Marca:</InputLabel>
                     <br/>
                     <InputLabel sx={inputLabelStyle}>Tipo de descuento:</InputLabel>
                     <br/>
                     <InputLabel sx={inputLabelStyle}>Límite de precio:</InputLabel>
                     <br/>
                     <InputLabel sx={inputLabelStyle}>Validez:</InputLabel>
                     <br/>
                     <InputLabel sx={inputLabelStyle}>Tipo de promoción:</InputLabel>
                     <br/>
                     <InputLabel sx={inputLabelStyle}>Código de cupon:</InputLabel>
                     <br/>
                     <h3 align='center'>¿Esta seguro de eliminar esta promocion?</h3>
                     <br/>
                     <div align='center'>
                       <Button sx={botonStyle} onClick={onClose}>Si</Button>
                       <Button sx={botonStyle} onClick={onClose}>No</Button>
                     </div>
               </Box>
      </Modal>
    </div>
  );
}

export default DatosCupon
