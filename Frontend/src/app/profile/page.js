"use client"
import { useEffect, useState } from 'react';
import { Typography, Box } from '@mui/material';
import TextAvatar from '../components/TextAvatar';
import axiosInterceptorInstance from '../axios/interceptor';


function Profile() {
	const [userData, setUserData] = useState(null);

	useEffect(() => {
		axiosInterceptorInstance.get('/profile')
			.then(res => {
				setUserData(res.data[1]); // it will have the current user, depending on login
			})
			.catch(err => console.error(err))
	}, []);

	return (
		<Box sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', backgroundColor: 'white', }}>
			{userData && (
				<>
					<TextAvatar name={userData.name} />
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
					
				</>
			)
			}
			
			
		</Box>
	);
}
export default Profile;