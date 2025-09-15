import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Backend API URL
  withCredentials: true, // Include cookies for authentication
});

export default api;