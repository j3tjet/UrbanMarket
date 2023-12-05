"use client"
import { useEffect, useState } from 'react';
import { Typography, Box, Button } from '@mui/material';
import TextAvatar from '../../components/TextAvatar';
import AlertDialogDelete from './alertDialog';
import axiosInterceptorInstance from "../../axios/interceptor";
import { DELETE_MESSAGES } from "../../constants/deletemessages";
import { ENDPOINTS } from "../../constants/endpoints";
import { useRouter } from 'next/navigation';

function Profile() {
	const router = useRouter();
	const [userData, setUserData] = useState(null);
	const [openDialog, setOpenDialog] = useState(false);
	const [text, setText] = useState();
	const userIdToDelete = userData?.id;

	useEffect(() => {
		const { user } = JSON.parse(localStorage.getItem('user'));
		setUserData(user?.id ? user : null);
	}, []);

	const handleCloseDialog = () => {
		setOpenDialog(false);
		setText('');
	}

	const handleConfirm = () => {
		deleteAccount();
		setOpenDialog(false);
		setText('');
		if (text === DELETE_MESSAGES.question) {
			router.push('/login');
		}
	}

	const deleteAccount = () => {
		axiosInterceptorInstance.delete(`${ENDPOINTS.user}/${userIdToDelete}`)
			.then(() => {
				localStorage.removeItem('user');
			})
			.catch((error) => {
				setText(error.response.data.errors.email[0]);
			})
			.finally(() => {
				setOpenDialog(true);
			});
	}

	const handleAlert = (event) => {
		event.preventDefault();
		setText(DELETE_MESSAGES.question);
		setOpenDialog(true);
	}

	return (
		<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', backgroundColor: 'white', }}>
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

					<AlertDialogDelete handleClose={handleCloseDialog} handleConfirm={handleConfirm} openDialog={openDialog} text={text} />
					<Button variant="contained" onClick={handleAlert} sx={{ backgroundColor: '#D33838', '&:hover': { backgroundColor: '#98436C' } }}>
						Eliminar cuenta
					</Button>
				</>
			)
			}
		</Box >
	);
}
export default Profile;
