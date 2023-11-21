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
  width:"500px",
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

let ans = 'a'

export default function BasicModal(props) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () =>{ 
    console.log(props.id);
    setOpen(true);}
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
    width: 500px;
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
      <Button sx={'color:#ffffff'} onClick={handleOpen} startIcon={<AddIcon />}>
        Editar
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
        <h1 >Editar pregunta frecuente frecuente</h1>
        <br/>
        <TextField sx={{width:"100%"}} id='title' label="Titulo Pregunta" placeholder={props.title} />
        <br/>
        <br/>
        <Textarea sx={{width:'95%'}} id='answer' aria-label="minimum height" minRows={6} placeholder={props.answer} />
        <br/>
        <br/>
        <div>
            <Button sx={"margin-left:30px;"} variant="contained" onClick={handleClose}>Cancelar</Button>
            <ChildModal id={props.id} sx={"margin-right:40px;"} handleClose={handleClose} />
        </div>
        </Box>
      </Modal>
    </div>
  );
}

function ChildModal(props) {
  const [open, setOpen] = React.useState(false);
  const [message,setmessage]= React.useState("");
  const [error,setError] = React.useState(true);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const agregarPregunta=()=>{
    
    let title= document.getElementById("title").value;
    let answer=document.getElementById("answer").value;
    const apiUrl = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
    const questionData = {
      title: title,
      answer: answer,
      //cambiar con props.id_usuario
      user_id: "1",
     
  };
  
  axiosInterceptorInstance.post(apiUrl+'/editar-pregunta/'+props.id, questionData)
      .then(response => {
          setError(false);
          console.log('Pregunta frecuente editada exitosamente:', response.data);
          handleOpen();
      })
      .catch(error => {
        setError(true);
          console.error('Error al editar la pregunta frecuente:', error);
          handleOpen();
      });
  }

  return (
    <React.Fragment>
      <Button sx={"margin-left:30px;"} variant="outlined" onClick={agregarPregunta}>Editar</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
      >
        <Box sx={{ width: "250px",
    position: "absolute",
    top: '40%',
  left: '40%',
    padding: "5px 20px 13px 20px",
    background: "#fff",
    borderRadius:"5px"}}>
          <h2 id="child-modal-title">{error?"Error":"Editado Exitosamente"}</h2>

          <Button variant="contained" color={error?"error":"success"}onClick={()=>{
            window.location.reload();
          }}>ok</Button>
        </Box>
      </Modal>
    </React.Fragment>
  );
}