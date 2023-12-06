import React, { useState } from 'react';
import './modal.css';
import {IconButton, Tooltip } from '@mui/material'; 
import NotificationAddIcon from '@mui/icons-material/NotificationAdd';
import axiosInterceptorInstance from '@/app/axios/interceptor';  // Agregar esta línea



const Modal = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
  };

  const handleSave = async () => {
    try {
      // axios.defaults.baseURL = 'http://localhost:8000/';
      const emailData = {
        title,
        message,
      };

      await axiosInterceptorInstance.post('api/sendEmailToAllUsers', emailData);

      console.log('Correo electrónico enviado con éxito');
  } catch (error) {
      console.error('Error al enviar el correo electrónico:', error);
  }
  onClose();
  };
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className={`modal ${isOpen ? 'open' : ''}`}onClick={handleModalClick}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <span className="close" onClick={onClose}>&times;</span>
      <h2>Enviar Correo</h2>
        <div>
          <label>Asunto:</label>
          <textarea className='asunto' type="text" value={title} onChange={handleTitleChange} />
        </div>
        <div>
          <label>Mensaje:</label>
          <textarea className='message' value={message} onChange={handleMessageChange} />
        </div>
        <button className='btn-modal' onClick={handleSave}>Enviar</button>
      </div>
    </div>
  );
};

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => {
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div className="App">
        <IconButton onClick={openModal} >
        {/* <Tooltip title="Notificar" arrow> */}
        <NotificationAddIcon sx ={{color:'white'}}/>
      <Modal isOpen={modalOpen} onClose={closeModal} />
      {/* </Tooltip> */}
      </IconButton>
    </div>
  );
  
}

export default App;
