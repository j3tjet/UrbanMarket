import {useEffect, useState} from 'react'
import { Modal} from '@mui/material';
import {Box} from '@mui/system'
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import Backdrop from '@mui/material/Backdrop';
import axiosInterceptorInstance from '../axios/interceptor';


const  DatosCupon = ({isOpen,onClose,id})=> {

  const [cupon, setCupon] = useState([]);

  useEffect(() => {
    axiosInterceptorInstance.get(`http`)
        .then(response => {
            setCupon(response.data);
        })
        .catch(error => {
            console.error('Error al obtener nombres de los productos', error);
        });
  }, []);

   const modalStyle={
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    bgcolor: 'background.paper',
    borderRadius: '8px',
    border:'2px solid #fff',
    backgroundColor:'#fff',
    boxShadow: 24,
    padding: '16px 32px 24px',
};

const inputLabelStyle = {
    color: 'black'
};

const botonStyle = {
  color: "#000",
  '&:hover':{
    backgroundColor:'#31649E ',
    color: '#fff',
  }
};

const eliminarDatosCupon = async (idEliminar) =>{
  try{
    await axiosInterceptorInstance.delete(`http:..../${idEliminar}`);
    onClose();
  }catch (error){
    console.error('Error al eliminar el cupon', error);
  }
}

    return (
        <div>
            <Modal
                open={isOpen}
                onClose={onClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                BackdropComponent={Backdrop}
                BackdropProps={{
                  timeout: 500,
                  style: { backgroundColor: 'rgba(0, 0, 0, 0.3)' }
                }}
            >
             <Box sx={modalStyle}>
                     <div align='center'>
                       <h2>Datos de la promoción</h2>
                     </div>
                     <InputLabel sx={inputLabelStyle}>Id: {id} </InputLabel>
                     <br/>
                     <InputLabel sx={inputLabelStyle}>Descripción: </InputLabel>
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
