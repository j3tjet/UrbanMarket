"use client"
import { useEffect, useState } from 'react';
import { Typography, Box } from '@mui/material';
import TextAvatar from '../../components/TextAvatar';
import axiosInterceptorInstance from '@/app/axios/interceptor';
import { ENDPOINTS } from '@/app/constants/endpoints'; 

function Profile() {
	const [userData, setUserData] = useState();
	const [points,setpoints]=useState({});
	
	useEffect(() => {
		const { user } = JSON.parse(localStorage.getItem('user'));
		setUserData(user?.id ? user : null);
	}, []);
	
	const fetchData = async () => {
		
		try {
		  
		  const response = await axiosInterceptorInstance.get(`${ENDPOINTS.points}/${userData.id}`);
		  
		 setpoints(response.data); 
		 

		} catch (error) {
		  console.error('Error al obtener datos:', error);
		}
	  };
	 useEffect(()=>{
		fetchData();
	 },[userData]) ; 

	   
	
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
					<Typography sx={{ color: 'black', fontWeight: 600 }}>
						Puntos de fidelidad:
					</Typography>
					<Typography sx={{ color: 'black', paddingBottom: 4 }}>
						{points.puntos}
					</Typography>
				</>
			)
			}
		</Box>
	);
}
export default Profile;