// src/api/productApi.js
import API from "./axios";

export const getAllProducts = () => API.get("/products");

export const getProductById = (id) => API.get(`/products/${id}`);