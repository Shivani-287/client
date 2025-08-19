import axios from 'axios';

const API = axios.create({
  baseURL: 'https://serverapi-miio.onrender.com/api',
  withCredentials: true, // agar cookies ka use ho raha hai
});

export default API;
