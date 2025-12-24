import Task from '../models/Task.js';

export const projectMetrics = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const tasks = await Task.find({ project: projectId });

    const total = tasks.length;
    const byStatus = tasks.reduce((acc, t) => {
      acc[t.status] = (acc[t.status] || 0) + 1; return acc;
    }, {});
    const completed = byStatus['done'] || 0;
    const progress = total ? Math.round((completed / total) * 100) : 0;

    const avgEstimate = total ? Math.round(tasks.reduce((s, t) => s + (t.estimates || 0), 0) / total) : 0;

    res.json({ total, byStatus, progress, avgEstimate });
  } catch (err) { next(err); }
};
