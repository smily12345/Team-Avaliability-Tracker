import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000'});
export const fetchMembers=async()=> (await api.get('/members')).data;
export const fetchMember=async(id)=> (await api.get(`/members/${id}`)).data;
export const setAvailability=async(id,available)=> (await api.patch(`/members/${id}`,{available})).data;
export const errorMessage=(e)=>e.response?.data?.error||'Could not reach the server. Check the API connection and try again.';
