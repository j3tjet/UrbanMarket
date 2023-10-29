import React from 'react';
import { Typography, Button } from '@mui/material';
import NavigationBar from '../components/NavigationBar';

function Profile() {
    return (
        <div>
            <NavigationBar />
            <Typography variant="h1">
                Material UI Test Page
            </Typography>
            <Button variant="contained" color="primary" >
                Click Me!
            </Button>
        </div>
    );
}
export default Profile;