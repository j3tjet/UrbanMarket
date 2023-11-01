"use client"
import React, { useEffect, useState } from 'react';
import { Typography, Button, Box } from '@mui/material';
import NavigationBar from '../components/NavigationBar';
import TextAvatar from '../components/TextAvatar';
import axiosInterceptorInstance from '../axios/interceptor';

function Profile() {
    axiosInterceptorInstance.get('/users')
    .then(response => {
        console.log(response.data);
    })
    .catch(error => {
        console.error(error);
    })
    return (
        <Box sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', backgroundColor:'white' }}>
            <NavigationBar />
            <TextAvatar />
            <Typography sx={{color: 'black'}}>
                Nombre: 
            </Typography>
            <Typography sx={{color: 'black'}}>
                {/*{data.name}*/}
            </Typography>
            <Typography sx={{color: 'black'}}>
                Correo electrónico:
            </Typography>
            <Typography sx={{color: 'black'}}>
                {/*{data.email}*/}
            </Typography>
            <Typography sx={{color: 'black'}}>
                Dirección:
            </Typography>
            <Typography sx={{color: 'black'}}>
                {/*{data.direccion}*/}
            </Typography>
            <Typography sx={{color: 'black'}}>
                Teléfono:
            </Typography>
            <Typography sx={{color: 'black'}}>
                {/*{data.phone}*/}
            </Typography>
        </Box>
    );
}
export default Profile;