"use client"
import { useEffect, useState } from 'react';
import { Typography, Box, Button, TextField } from '@mui/material';
import TextAvatar from '../../../components/TextAvatar';
import { useRouter } from 'next/navigation';
import axiosInterceptorInstance from "../../../axios/interceptor";

function ModifyProfile() {
    const router = useRouter();
    const [userData, setUserData] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [editModeCorreo, setEditModeCorreo] = useState(false);
    const [editModeNombre, setEditModeNombre] = useState(false);
    const userIdToDelete = userData?.id;

    useEffect(() => {
        axiosInterceptorInstance.get('/user').then((res) => {
            setUserData(res.data);
        }).catch((err) => {
        })

    }, []);

    const handleUpdate = () => {
        axiosInterceptorInstance.put('/user', {
            name: userData.name,
            email: userData.email,
        }).then((res) => {
            setUserData(res.data);
        }).catch((err) => {
        })
    }
    
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', backgroundColor: 'white', }}>
            {userData && (
                <>
                    <TextAvatar name={userData.name} />
                    <TextField
                        id="outlined-name"
                        label="Nombre"
                        defaultValue={userData.name}
                        variant="outlined"
                    />
                    
                    <TextField
                        id="outlined-email"
                        label="Correo electrónico"
                        defaultValue={userData.email}
                        variant="outlined"
                    />
                    <Button variant="contained" onClick={handleUpdate} sx={{ backgroundColor: '#D33838', '&:hover': { backgroundColor: '#98436C' }, marginTop: "2rem" }}>
                        Guardar cambios
                    </Button>
                </>
            )
            }
        </Box >
    );
}
export default ModifyProfile;
