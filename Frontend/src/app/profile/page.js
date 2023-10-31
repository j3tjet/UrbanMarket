"use client"
import React, { useEffect, useState } from 'react';
import { Typography, Button, Box } from '@mui/material';
import NavigationBar from '../components/NavigationBar';
import TextAvatar from '../components/TextAvatar';
import axios from 'axios';

function Profile() {
    const [data, setData] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            const result = await axios.get('/api/user');
            setData(result.data);
        };
        fetchData();
    }, []);

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <NavigationBar />
            <TextAvatar />
            <Typography >
                Nombre: 
            </Typography>
            <Typography>
                {data.name}
            </Typography>
            <Typography>
                Correo electrónico:
            </Typography>
            <Typography>
                {data.email}
            </Typography>
        </Box>
    );
}
export default Profile;