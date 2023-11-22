import { MenuItem } from "@mui/material"
import axiosInterceptorInstance from '../axios/interceptor';
import { ENDPOINTS } from "../constants/endpoints";
import { useRouter } from "next/navigation";


const LogoutButton = () => {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await axiosInterceptorInstance.post(ENDPOINTS.logout);
      router.push('/login');
    } catch (error) {
    }
  };

  return (
    <MenuItem onClick={handleLogout}>Cerrar Sesión</MenuItem>
  );
};

export default LogoutButton;
