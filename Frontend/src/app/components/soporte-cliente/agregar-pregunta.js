import * as React from 'react';
import axiosInterceptorInstance from '../../axios/interceptor'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Modal from '@mui/material/Modal';
import { TextareaAutosize as BaseTextareaAutosize } from '@mui/base/TextareaAutosize';
import { styled } from '@mui/system';
import AddIcon from '@mui/icons-material/Add';

const style = {
    color: "black",
    display: "block",
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  border: '2px solid black',
  boxShadow: 24,
  p: 4,
  
};

export default function BasicModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const blue = {
    100: '#DAECFF',
    200: '#b6daff',
    400: '#3399FF',
    500: '#007FFF',
    600: '#0072E5',
    900: '#003A75',
  };

  const grey = {
    50: '#F3F6F9',
    100: '#E5EAF2',
    200: '#DAE2ED',
    300: '#C7D0DD',
    400: '#B0B8C4',
    500: '#9DA8B7',
    600: '#6B7A90',
    700: '#434D5B',
    800: '#303740',
    900: '#1C2025',
  };

  const Textarea = styled(BaseTextareaAutosize)(
    ({ theme }) => `
    width: 320px;
    font-family: IBM Plex Sans, sans-serif;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 8px 12px;
    border-radius: 8px;
    color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
    background: ${theme.palette.mode === 'dark' ? grey[900] : '#fff'};
    border: 1px solid ${theme.palette.mode === 'dark' ? grey[700] : grey[200]};
    box-shadow: 0px 2px 2px ${theme.palette.mode === 'dark' ? grey[900] : grey[50]};

    &:hover {
      border-color: ${blue[400]};
    }

    &:focus {
      border-color: ${blue[400]};
      box-shadow: 0 0 0 3px ${theme.palette.mode === 'dark' ? blue[600] : blue[200]};
    }

    // firefox
    &:focus-visible {
      outline: 0;
    }
  `,
  );

  return (
    <div>
      <Button onClick={handleOpen} startIcon={<AddIcon />}>
        Agregar
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
        <h1 >Pregunta frecuente</h1>
        <br/>
        <TextField id='titulo' label="Titulo de la pregunta"/>
        <br/>
        <br/>
        <Textarea id='respuesta' aria-label="minimum height" minRows={6} placeholder="Respuesta" />
        <br/>
        <br/>
        <div>
            <Button sx={"margin-left:30px;"} variant="contained" onClick={handleClose}>Cancelar</Button>
            <Button sx={"margin-left:30px;"} variant="outlined" onClick={()=>{
              let title= document.getElementById("titulo").value;
              let answer=document.getElementById("respuesta").value;
              const questionData = {
                title: title,
                answer: answer,
            };
            
            axiosInterceptorInstance.post('http://127.0.0.1:8000/api/agregar-pregunta', questionData)
                .then(response => {
                    // Aquí puedes manejar la respuesta si es necesario
                    console.log('Pregunta frecuente creada exitosamente:', response.data);
                })
                .catch(error => {
                    // Aquí manejas los errores en caso de que la solicitud falle
                    console.error('Error al crear la pregunta frecuente:', error);
                });
            }}>Agregar</Button>
        </div>
        </Box>
      </Modal>
    </div>
  );
}