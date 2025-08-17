import axios from 'axios';

import { clearAuth } from '../features/auth/authSlice';


const api = axios.create({ 
  baseURL: process.env.REACT_APP_API_URL,
  withCredentials: true,
});


export const setupInterceptors = (store) => {
  api.interceptors.response.use(
   
    (response) => response,
    
    (error) => {
    
      if (
        error.response && 
        error.response.status === 401 && 
        !error.config._retry &&
        !error.config.url.endsWith('/api/auth/profile')  
      ) {
        error.config._retry = true;
       
        store.dispatch(clearAuth());
        document.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );
};

export default api;