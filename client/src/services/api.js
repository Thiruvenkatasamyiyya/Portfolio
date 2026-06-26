import axios from 'axios';

const api = axios.create({
  baseURL: 'https://portfolio-c6se.onrender.com/api',
  timeout: 8000,
});

export const fetchProjects = async () => {
  const { data } = await api.get('/projects');
  return data;
};

export const fetchFeaturedProjects = async () => {
  const { data } = await api.get('/projects/featured');
  return data;
};

export const fetchSkills = async () => {
  const { data } = await api.get('/skills');
  return data;
};

export const sendContact = async (formData) => {
  const { data } = await api.post('/contact', formData);
  return data;
};

export const getContact = async () => {
  const { data } = await api.get('/contact');
  return data;
};

export default api;
