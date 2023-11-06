"use client"
import React, { useEffect, useState } from 'react';
import { Typography, Button, Box } from '@mui/material';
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
        </Box>
    );
}
export default Profile;