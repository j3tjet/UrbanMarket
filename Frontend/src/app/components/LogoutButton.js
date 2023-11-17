
import React from 'react';
import axios from 'axios';
import Button from '@mui/material/Button';

const LogoutButton = () => {
  const buttonStyle = {
        backgroundColor: '#6788C3',
        border: '2px solid #6788C3',
        color: 'white',
        textTransform: 'none'
      };
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      await axios.post('http://localhost:8000/api/logout', {}, { headers });
      console.log('Logout successful');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <Button
      variant="outlined"
      style={buttonStyle}
      onClick={handleLogout}
    >
      Cerrar Sesión
    </Button>
  );
};

export default LogoutButton;
