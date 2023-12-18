import { useState, useEffect } from 'react';
import axiosInterceptorInstance from '../axios/interceptor';
import { ENDPOINTS } from '../constants/endpoints';

const useVerifyAuth = (router, pathname) => {
    const [redirecTo, setRedirecTo] = useState(null);

    useEffect(() => {
        axiosInterceptorInstance.get(ENDPOINTS.verifyAuthUser).then((res) => {
            if (pathname === '/login' || pathname === '/register') {
                setRedirecTo('/profile');
            }
        }).catch((err) => {
            setRedirecTo('/login');
        })
    }, []);

    useEffect(() => {
        if (redirecTo && router) {
            router.push(redirecTo);
        }
    }, [redirecTo, router]);

    return redirecTo;
}

export default useVerifyAuth;