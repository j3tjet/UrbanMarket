"use client"
import { useEffect, useState } from 'react';
import { Typography, Box, Button } from '@mui/material';
import TextAvatar from '../../components/TextAvatar';
import { useRouter } from 'next/navigation';
import axiosInterceptorInstance from '../../axios/interceptor';


function Profile() {
	const [userData, setUserData] = useState(null);
	const router = useRouter();
	useEffect(() => {
		axiosInterceptorInstance.get('/user').then((res) => {
			setUserData(res.data);
		}).catch((err) => {
		})

	}, []);

	const redirectToVerifyEmail = () => {
		router.push('/verifyEmail');
	}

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
					<Box sx={{ height: '1rem', display: "flex", flexDirection: "row" }} >
						<Typography sx={{ color: 'black', paddingBottom: 4 }}>
							{userData.email}
						</Typography>
						<Typography sx={{ color: '#98436C', fontWeight: 600, marginLeft: "0.5rem" }}>
							{userData.email_verified_at && 'Verificado'}
						</Typography>
					</Box>
					{!userData.email_verified_at && <Button sx={{ color: "white", marginTop: "2rem" }} variant='contained' onClick={redirectToVerifyEmail}>
						Verificar correo
					</Button>}
				</>
			)
			}
		</Box>
	);
}
export default Profile;