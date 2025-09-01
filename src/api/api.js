import axios from "axios";

const base_url = 'https://fakestoreapi.com';

export const fetchProducts = () => axios.get(`${base_url}/products`);

export const addProduct = (product) => axios.post(`${base_url}/products`, product);