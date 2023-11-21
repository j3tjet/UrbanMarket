import { MenuItem } from "@mui/material"
import axiosInterceptorInstance from '../axios/interceptor';
import { ENDPOINTS } from "../constants/endpoints";


const LogoutButton = () => {
  const handleLogout = async () => {
    try {
      axiosInterceptorInstance.post(ENDPOINTS.logout);
    } catch (error) {

    }
  };

  return (
    <MenuItem onClick={handleLogout}>Cerrar Sesión</MenuItem>
  );
};

export default LogoutButton;
