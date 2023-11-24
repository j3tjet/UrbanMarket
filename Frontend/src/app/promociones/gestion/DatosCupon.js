import React,{useEffect, useState} from 'react'
import { Modal} from '@mui/material';
import {Box} from '@mui/system'
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import axiosInterceptorInstance from '../../axios/interceptor';


const  DatosCupon = ({isOpen,onClose,id})=> {
  const [cupon,setcupon]=useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const response = await axiosInterceptorInstance.get(`url/${id}`);
      setcupon(response.data)
    }catch(error){
      console.error("Error al cargar datos de cupon:", error);
    }
};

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

const eliminarDatosCupon = async (idEliminar) =>{
  try{
    const campoEliminar = {
      description:null,
      categoria:null,
      tipoDescuento:null,
      limitePrecio:null,
      validez:null,
      tipoPromocion:null,
      codigoCupon:null,
    };
    await axiosInterceptorInstance.delete(`url/${idEliminar}`,{data: campoEliminar});
    if(cupon){
      setcupon({
        ...cupon,
        ...campoEliminar,
      });
    }
  }catch (error){
    console.error('Error al eliminar el cupon', error);
  }
}

    return (
        <div>
            <Modal
                open={isOpen}
                onClose={onClose}
            >
             <Box sx={modalStyle}>
                     <div align='center'>
                       <h2>Datos del cupon</h2>
                     </div>
                     <InputLabel sx={inputLabelStyle}>Descripción: {cupon.descripcion} </InputLabel>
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
                       <Button sx={botonStyle} onClick={eliminarDatosCupon(id)}>Si</Button>
                       <Button sx={botonStyle} onClick={onClose}>No</Button>
                     </div>
               </Box>
      </Modal>
    </div>
  );
}

export default DatosCupon