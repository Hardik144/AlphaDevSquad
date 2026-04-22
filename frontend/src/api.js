import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5001/api',
});

export const addMember = (formData) =>
  API.post('/members', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const getAllMembers = () => API.get('/members');

export const getMemberById = (id) => API.get(`/members/${id}`);

export const deleteMember = (id) => API.delete(`/members/${id}`);

export const getImageUrl = (filename) => {
  const base = process.env.REACT_APP_API_URL
    ? process.env.REACT_APP_API_URL.replace('/api', '')
    : 'http://localhost:5001';
  return `${base}/uploads/${filename}`;
};

export default API;
