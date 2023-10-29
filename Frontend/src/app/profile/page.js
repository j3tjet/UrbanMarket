"use client"
import React from 'react';
import { Typography, Button, Box } from '@mui/material';
import NavigationBar from '../components/NavigationBar';
import TextAvatar from '../components/TextAvatar';
import { useQuery } from 'react-query';

function Profile({ name, email, phone, address }) {
    const { isLoading, error, data } = useQuery('profile', () =>
        fetch(`/api/profile?name=${name}&email=${email}&phone=${phone}&address=${address}`).then((res) => res.json())
    );

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <NavigationBar />
            <TextAvatar />
            <Typography >
                Nombre: {data.name}
            </Typography>
            <Typography>
                Correo electrónico: {data.email}
            </Typography>
            <Typography>
                Número de teléfono: {data.phone}
            </Typography>
            <Typography>
                Dirección: {data.address}
            </Typography>
        </Box>
    );
}
export default Profile;