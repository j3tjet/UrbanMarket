import React from 'react';
import { Typography, Button } from '@mui/material';
import NavigationMenu from '../components/NavigationMenu';

function Profile() {
    return (
        <div>
            <Typography variant="h1">
                Material UI Test Page
            </Typography>
            <Button variant="contained" color="primary" >
                Click Me!
            </Button>
            <NavigationMenu />
        </div>
    );
}
export default Profile;