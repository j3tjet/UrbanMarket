"use client"
import { useEffect, useState } from 'react';
import { Typography, Box } from '@mui/material';
import TextAvatar from '../../components/TextAvatar';

function Profile() {
	const [userData, setUserData] = useState(null);

	useEffect(() => {
		const { user } = JSON.parse(localStorage.getItem('user'));
		setUserData(user?.id ? user : null);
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