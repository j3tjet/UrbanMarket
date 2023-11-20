
import React from 'react';
import {MenuItem } from "@mui/material"
import axiosInterceptorInstance from '../axios/interceptor';

const LogoutButton = () => {
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      await axiosInterceptorInstance.post('/logout', {}, { headers });
      console.log('Logout successful');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <MenuItem onClick={handleLogout}>Cerrar Sesión</MenuItem>
  );
};

export default LogoutButton;
