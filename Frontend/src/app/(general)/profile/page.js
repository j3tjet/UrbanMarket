"use client"
import { useEffect, useState, useRef, use } from 'react';
import { Typography, Box, Button } from '@mui/material';
import TextAvatar from '../../components/TextAvatar';
import { useRouter } from 'next/navigation';
import AlertDialogDelete from './alertDialog';
import axiosInterceptorInstance from "../../axios/interceptor";
import { DELETE_MESSAGES } from "../../constants/deletemessages";
import { ENDPOINTS } from "../../constants/endpoints";

function Profile() {
	const router = useRouter();
	const [userData, setUserData] = useState(null);
	const [openDialog, setOpenDialog] = useState(false);
	const [text, setText] = useState();
	const [editModeCorreo, setEditModeCorreo] = useState(false);
	const [editModeNombre, setEditModeNombre] = useState(false);
	const userIdToDelete = userData?.id;
	const [selectedFile, setSelectedFile] = useState(null);
	const inputFileRef = useRef(null);
	const [imageUrl, setImageUrl] = useState(null);

	useEffect(() => {
		if (selectedFile !== null)
			handleUpload();
	}, [selectedFile]);

	const handleImageUpload = (event) => {
		const file = event.target.files[0];
		if (file) {
			setSelectedFile(file);
		}
	};

	const handleUpload = async () => {
		try {
			const formData = new FormData();
			formData.append('image', selectedFile);
			const response = await axiosInterceptorInstance.post(`${ENDPOINTS.uploadProfileImage}`, formData);
			setSelectedFile(null);
			setImageUrl(response.data.url);
			window.location.reload();
		} catch (error) {
			console.error('Error al subir la imagen', error);
		}
	};

	useEffect(() => {
		axiosInterceptorInstance.get(ENDPOINTS.user).then((res) => {
			setUserData(res.data);
			setImageUrl(res.data.profile_image);
		}).catch((err) => {
		})

	}, []);

	const redirectToVerifyEmail = () => {
		router.push('/verifyEmail');
	}

	const handleCloseDialog = () => {
		setOpenDialog(false);
		setText('');
	}

	const handleConfirmDeleteAccount = () => {
		deleteAccount();
		setOpenDialog(false);
		setText('');
		if (text === DELETE_MESSAGES.question) {
			router.push('/login');
		}
	}

	const handleConfirmDeleteImage = () => {
		deleteImage();
		setOpenDialog(false);
		setText('');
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

	const handleDeleteImage = () => {
		setText(DELETE_MESSAGES.imageElimination);
		setOpenDialog(true);
	}

	const deleteImage = () => {
		axiosInterceptorInstance.post(`${ENDPOINTS.deleteProfileImage}`)
			.then(() => {
				setImageUrl(null);
				window.location.reload();
			})
			.catch((error) => {

			})
	}

	const handleAlert = () => {
		setText(DELETE_MESSAGES.question);
		setOpenDialog(true);
	}
	return (
		<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', backgroundColor: 'white', }}>
			{userData && (
				<>
					<Box sx={{ width: 200, display: 'flex', flexDirection: 'column', margin: "2rem" }}>
						<Box sx={{ alignSelf: 'center', }}>
							<TextAvatar name={userData.name} imageUrl={imageUrl} />
						</Box>
						<Box sx={{ alignSelf: 'flex-start', width: '100%' }}>
							<input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} ref={inputFileRef} />
							<Button variant="contained" onClick={() => inputFileRef.current.click()}
								sx={{ backgroundColor: '#42A5F5', '&:hover': { backgroundColor: '#1E88E5' }, borderRadius: 5, height: 20, width: 'fit-content', fontSize: 11 }}>
								{imageUrl ? 'Cambiar imagen' : 'Subir imagen'}
							</Button>
							<Button variant="contained"
								sx={{ backgroundColor: '#42A5F5', '&:hover': { backgroundColor: '#1E88E5' }, borderRadius: 5, height: 20, marginRight: 0, width: 'fit-content', fontSize: 11 }}>
								Eliminar imagen
							</Button>
						</Box>
					</Box>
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
					<AlertDialogDelete handleClose={handleCloseDialog} handleConfirm={handleConfirmDeleteAccount} openDialog={openDialog} text={text} title={"Eliminar Cuenta"} />
					<AlertDialogDelete handleClose={handleCloseDialog} handleConfirm={handleConfirmDeleteImage} openDialog={openDialog} text={text} title={"Eliminar foto de Perfil"} />
					<Button variant="contained" onClick={handleAlert} sx={{ backgroundColor: '#D33838', '&:hover': { backgroundColor: '#98436C' }, marginTop: "2rem" }}>
						Eliminar cuenta
					</Button>

				</>
			)
			}
		</Box >
	);
}
export default Profile;
