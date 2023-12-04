'use client'
import * as React from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import CloseIcon from '@mui/icons-material/Close';
import { IconButton } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #FFF',
  boxShadow: 24,
  p: 4,
  borderRadius: '20px',
};

export default function BasicModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };  
  const [codigo, setCodigo] = useState('DESARROLLADOR123');

  return (
    <Box style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}>
      <Button onClick={handleOpen} >Open modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <IconButton 
            onClick={handleClose} 
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
          <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ textAlign: 'center'}}>
            Cupon
          </Typography>
          <Typography sx={{ mt: 2, textAlign: 'center' }}>
            Dia del programador
          </Typography>
          <Typography sx={{ mt: 2, textAlign: 'center' }}>
            Codigo: {codigo}
            <IconButton onClick={() => handleCopy(codigo)}>
              <ContentCopyIcon />
            </IconButton>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2, textAlign: 'center' }}>
            23/12/2023 - 31/12/2023
          </Typography>
          <Typography sx={{ mt: 2, textAlign: 'center' }}>
            Valido solo para productos seleccionados.
          </Typography>
        </Box>
      </Modal>
    </Box>
  );
}
