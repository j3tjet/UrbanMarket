import React from 'react';
import { Typography, Button, Box } from '@mui/material';
import NavigationBar from '../components/NavigationBar';
import TextAvatar from '../components/TextAvatar';

function Profile() {
    return (
        <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column'}}>
            <NavigationBar />
            <TextAvatar />
            <Typography variant="h6">
                Nombre:
            </Typography>
            <Typography variant="h6">
                Correo electrónico:
            </Typography>
            <Typography variant="h6">
                Número de teléfono:
            </Typography>
            <Typography variant="h6">
                Dirección:
            </Typography>
        </Box>
    );
}
export default Profile;