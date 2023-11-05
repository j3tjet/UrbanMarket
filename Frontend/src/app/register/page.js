'use client'
import { Container, Typography, TextField, Button, Box } from "@mui/material"
export default function RegisterPage() {
    return (
        <Container fixed sx={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'flex-start', backgroundColor: 'white', minHeight: '100vh', paddingTop: '10%',
            minWidth: '100vw'
        }}>
            <Typography variant="h3" sx={{ color: 'black', marginBottom: '2rem' }}>Registro de Cuenta</Typography>
            <TextField id="registerName" label="Nombre" variant="outlined" margin="dense" />
            <TextField id="registerEmail" label="Correo electrónico" variant="outlined" margin="normal" />
            <TextField id="registerPassword" label="Contraseña" variant="outlined" margin="normal" type="password" />
            <TextField id="registerRepeatPassword" label="Repetir Contraseña" variant="outlined" margin="normal" type="password" />
            <Typography variant="body1" sx={{ color: '#E4D8D8', margin: '1rem' }} >Ya tienes una cuenta?
                <Button variant="text" sx={{ "&:hover": { backgroundColor: 'white' } }}>Click aqui</Button>
            </Typography>
            <Button variant="contained" sx={{ backgroundColor: '#6788C3' }}>Continuar</Button>
        </Container>
    )

}