const API_BASE_URL = 'http://localhost:5001';

export const getProducts = async (page = 1) => {
  const res = await fetch(`${API_BASE_URL}/api/products?page=${page}`);
  return res.json();
};
