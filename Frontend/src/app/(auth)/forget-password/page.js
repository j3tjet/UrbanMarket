'use client'
import React, { useState } from 'react';
import { recoverSchema } from '../../constants/schemas/recover';
import { Typography, TextField, Button, Box } from "@mui/material"
import axiosInterceptorInstance from "../../axios/interceptor";
import { ENDPOINTS } from "../../constants/endpoints";
import { useRouter } from "next/navigation";

function PasswordRecoveryPage() {
    const router = useRouter();
    const [error, setError] = useState(false);
    const [data, setData] = useState({ email: '' });

    const handlePasswordRecovery = async (event) => {
        event.preventDefault();
        console.log(ENDPOINTS.forget+'?email='+data.email);
        axiosInterceptorInstance.post(ENDPOINTS.forget+'?email='+data.email)
        // router.push(ENDPOINTS.restore);
    };
    const handleChange = (event) => {
        validateField(event);
        setData({
            ...data,
            [event.target.name]: event.target.value
        });
    }
    const validateField = (event) => {
        const actualData = { ...data, [event.target.name]: event.target.value }
        recoverSchema.validateAt(event.target.name, actualData)
            .then(() => {
                setError({
                    ...error,
                    [event.target.name]: false,
                    [event.target.name + 'Message']: ''
                })
            })
            .catch((err) => {
                setError({
                    ...error,
                    [event.target.name]: true,
                    [event.target.name + 'Message']: err.message
                })
            })
    }

    return (
        <Box component="form" onSubmit={handlePasswordRecovery} sx={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'flex-start', backgroundColor: 'white', minHeight: '100vh', paddingTop: '10%',
            minWidth: '100vw'
        }}>
            <Typography variant="h3" sx={{ color: 'black', marginBottom: '2rem', textAlign: 'center' }}>Recuperar Contreseña</Typography>
            <TextField
                id="recoverEmail"
                name="email"
                label="Ingrese su Correo"
                variant="outlined"
                margin="normal"
                helperText={error.emailMessage}
                type="email"
                onChange={handleChange}
                error={error.email}
                value={data.email}
                sx={{ width: '20%', marginBottom: '1rem' }}
            />
            <Button variant="contained" type="submit" sx={{ backgroundColor: '#6788C3', marginTop: '2rem' }}>Continuar</Button>
        </Box>
    );
}

export default PasswordRecoveryPage;
