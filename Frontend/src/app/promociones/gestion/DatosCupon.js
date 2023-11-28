import  useState from 'react'
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box'
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import Backdrop from '@mui/material/Backdrop';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import axiosInterceptorInstance from '../axios/interceptor';


const  DatosCupon = ({isOpen,onClose,id})=> {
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
  marginBottom: '20px',
  fontWeight: 'bolder',
    color: 'black',
};

const botonStyle = {
  marginRight: "25px",
  color: "#000",
  '&:hover':{
    backgroundColor:'#31649E ',
    color: '#fff',
  }
};

    return (
            <Modal
                open={isOpen}
                onClose={onClose}
                BackdropComponent={Backdrop}
                BackdropProps={{
                  timeout: 900,
                  style: { backgroundColor: 'rgba(0, 0, 0, 0.2)' }
                }}
            >
             <Box sx={modalStyle}>
                     <Typography marginBottom='15px' align='center'  variant='h4' fontWeight="bold">Datos de la promocion</Typography>

                     <InputLabel sx={inputLabelStyle}>Descripción: {id} </InputLabel>
                     <InputLabel sx={inputLabelStyle}>Categoria:</InputLabel>
                     <InputLabel sx={inputLabelStyle}>Marca:</InputLabel>
                     <InputLabel sx={inputLabelStyle}>Tipo de descuento:</InputLabel>
                     <InputLabel sx={inputLabelStyle}>Límite de precio:</InputLabel>
                     <InputLabel sx={inputLabelStyle}>Validez:</InputLabel>
                     <InputLabel sx={inputLabelStyle}>Tipo de promoción:</InputLabel>
                     <InputLabel sx={inputLabelStyle}>Código de cupon:</InputLabel>

                     <Typography marginBottom='15px' align='center'  variant='h6' fontWeight="bold">¿Esta seguro de eliminar esta promocion?</Typography>

                     <Stack direction={'row'} justifyContent={'center'}>
                       <Button sx={botonStyle} onClick={onClose}>Si</Button>
                       <Button sx={botonStyle} onClick={onClose}>No</Button>
                      </Stack>

               </Box>
      </Modal>
  );
}

export default DatosCupon
