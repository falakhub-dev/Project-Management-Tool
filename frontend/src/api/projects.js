import client from './client';

export const fetchProjects = () => client.get('/projects');
export const createProject = (payload) => client.post('/projects', payload);
export const fetchProject = (id) => client.get(`/projects/${id}`);
export const addMember = (id, userId) => client.post(`/projects/${id}/members`, { userId });
