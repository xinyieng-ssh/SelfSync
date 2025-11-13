import api from './axios';

export const csrf = () => api.get('/sanctum/csrf-cookie');

export const register = (payload) => csrf().then(()=> api.post('/register', payload));
export const login = (payload) => csrf().then(()=> api.post('/login', payload));
export const logout = () => api.post('/logout');
export const me = () => api.get('/me');
