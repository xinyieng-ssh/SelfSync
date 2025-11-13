import api from './axios';
export const fetchBorrowings = (params) => api.get('/borrowings', { params });
export const createBorrowing = (payload) => api.post('/borrowings', payload);
export const updateBorrowing = (id, payload) => api.put(`/borrowings/${id}`, payload);
export const deleteBorrowing = (id) => api.delete(`/borrowings/${id}`);
