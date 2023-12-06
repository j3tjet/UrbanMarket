"use client"
import { useEffect, useState } from 'react';
import { Typography, Box, Button, TextField, FormControl } from '@mui/material';
import TextAvatar from '../../../components/TextAvatar';
import { useRouter } from 'next/navigation';
import axiosInterceptorInstance from "../../../axios/interceptor";


function ModifyProfile() {
    const router = useRouter();
    const [userData, setUserData] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [editModeCorreo, setEditModeCorreo] = useState(userData?.name || '');
    const [editModeNombre, setEditModeNombre] = useState(userData?.email || '');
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
    /* export default function FormattedInputs() {
         const classes = useStyles();
         const [values, setValues] = React.useState({
           textmask: '(591)     -    ',
           numberformat: '1320',
         }); */

    return (
        <Box component="form" sx={{
            display: 'flex', alignItems: 'center',
            flexDirection: 'column', backgroundColor: 'white',
        }}>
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
                        margin="normal"
                    />
                    <TextField
                        id="outlined-city"
                        label="Ciudad"
                        defaultValue=" "
                        variant="outlined"
                        margin="normal"
                    />
                 
                    <TextField
                        id="address-user"
                        label="Direccion"
                        defaultValue= ""
                        variant="outlined"
                        margin="normal"
                    />
                    <TextField
                        id="phone-user"
                        label="Telefono"
                        defaultValue= ""
                        variant="outlined"
                        margin="normal"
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
