import React from 'react';
import Button from '@mui/material/Button';
// import { useHistory } from 'react-router-dom';

function logout() {
  const buttonStyle = {
    backgroundColor: '#6788C3',
    border: '2px solid #6788C3',
    color: 'white',
    textTransform: 'none'
  };

  // let history = useHistory();

  // const handleLogout = async () => {
  //   try {
  //     localStorage.removeItem('token');
  //     history.push('/');
  //     window.location.reload();
      
  //   } catch (error) {
  //     console.error('Error al cerrar sesión:', error);
  //   }
  // };

  return (
    <Button
      variant="outlined"
      style={buttonStyle}
      // onClick={handleLogout}
    >Cerrar Sesión</Button>
  );
}

export default logout;