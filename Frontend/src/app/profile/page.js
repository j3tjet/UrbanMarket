"use client"
import React, { useEffect, useState } from 'react';
import { Typography, Button, Box } from '@mui/material';
import NavigationBar from '../components/NavigationBar';
import TextAvatar from '../components/TextAvatar';
import axiosInterceptorInstance from '../axios/interceptor';

function Profile() {
	const [userData, setUserData] = useState(null);

	useEffect(() => {
		axiosInterceptorInstance.get('/user')
			.then(res => {
				setUserData(res.data[0]);  // it will have the current user, depending on login
			})
			.catch(err => console.error(err))
	}, []);

	if (!userData) {
		return null;
	}

	return (
		<Box sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', backgroundColor: 'white' }}>
			<NavigationBar />
			<TextAvatar name={userData.name}/>
			<Typography sx={{ color: 'black', fontWeight: 600 }}>
				Nombre:
			</Typography>
			<Typography sx={{ color: 'black', paddingBottom: 4 }}>
				{userData.name}
			</Typography>
			<Typography sx={{ color: 'black', fontWeight: 600 }}>
				Correo electrónico:
			</Typography>
			<Typography sx={{ color: 'black', paddingBottom: 4 }}>
				{userData.email}
			</Typography>
		</Box>
	);
}
export default Profile;