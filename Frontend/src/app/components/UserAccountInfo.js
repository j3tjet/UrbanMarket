import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useUser } from '../contexts/UserContext';

const UserAccountInfo = () => {
    const { userInfo } = useUser(); 

    return (
        <Box sx={{ paddingBottom: '20px', paddingRight: '20px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'white', maxWidth: '400px', margin: 'auto' }}>
            <Typography sx={{ color: 'black', marginBottom: '8px' }}>
                <strong>Nombre:</strong> {userInfo.name}
            </Typography>
            <Typography sx={{ color: 'black', marginBottom: '8px' }}>
                <strong>Correo electrónico:</strong> {userInfo.email}
            </Typography>
            <Typography sx={{ color: 'black', marginBottom: '8px' }}>
                <strong>Dirección:</strong> {userInfo.address}
            </Typography>
            <Typography sx={{ color: 'black', marginBottom: '8px' }}>
                <strong>Teléfono:</strong> {userInfo.phone}
            </Typography>
        </Box>
    );
};

export default UserAccountInfo;
