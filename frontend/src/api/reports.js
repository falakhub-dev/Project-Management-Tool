import client from './client';

export const fetchProjectMetrics = (projectId) => client.get(`/reports/project/${projectId}`);
