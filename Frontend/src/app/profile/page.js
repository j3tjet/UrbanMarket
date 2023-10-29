"use client"
import React from 'react';
import { Typography, Button, Box } from '@mui/material';
import NavigationBar from '../components/NavigationBar';
import TextAvatar from '../components/TextAvatar';
import { useQuery } from 'react-query';

{/*function Profile({ name, email, phone, address }) {
    const { isLoading, error, data } = useQuery('profile', () =>
        fetch(`/api/profile?name=${name}&email=${email}&phone=${phone}&address=${address}`).then((res) => res.json())
    );

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }*/}
const data = {
    name: "Jazmín HardCode",
    email: "jazmin@gmail.com",
    phone: "1234567890",
    address: "Calle 123"
};
function Profile() {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <NavigationBar />
            <TextAvatar />
            <Typography >
                Nombre: 
            </Typography>
            <Box sx={{border:1,borderRadius:8, backgroundColor: 'white', borderColor:'black',color: 'black', padding:1, width:400}}>
                {data.name}
            </Box>
            <Typography>
                Correo electrónico:
            </Typography>
            <Box sx={{border:1,borderRadius:8, backgroundColor: 'white',borderColor:'black', color: 'black', padding:1, width:400}}>
                {data.email}
            </Box>
            <Typography>
                Número de teléfono: 
            </Typography>
            <Box sx={{border:1,borderRadius:8, backgroundColor: 'white', borderColor:'black',color: 'black', padding:1, width:400}}>
                {data.phone}
            </Box>
            <Typography>
                Dirección:
            </Typography>
            <Box sx={{border:1,borderRadius:8, backgroundColor: 'white', borderColor:'black',color: 'black', padding:1, width:400}}>
                {data.address}
            </Box>
        </Box>
    );
}
export default Profile;