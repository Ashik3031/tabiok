// src/features/products/productAPI.js
import axios from 'axios';

export const fetchAllProducts = async () => {
  const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"}/api/products/all`);
  return res.data;
};
