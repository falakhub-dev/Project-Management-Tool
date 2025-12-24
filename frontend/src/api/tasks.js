import client from './client';

export const createTask = (payload) => client.post('/tasks', payload);
export const fetchTasksByProject = (projectId) => client.get(`/tasks/project/${projectId}`);
export const updateTask = (id, payload) => client.put(`/tasks/${id}`, payload);
export const moveTask = (id, status) => client.patch(`/tasks/${id}/move`, { status });
