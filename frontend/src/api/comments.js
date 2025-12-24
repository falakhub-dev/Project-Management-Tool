import client from './client';

export const addComment = (taskId, body) => client.post(`/comments/${taskId}`, { body });
export const fetchComments = (taskId) => client.get(`/comments/${taskId}`);
