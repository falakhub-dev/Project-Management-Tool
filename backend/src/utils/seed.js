import User from '../models/User.js';
import Project from '../models/Project.js';
import Task from '../models/Task.js';

export const seed = async () => {
  await Promise.all([User.deleteMany({}), Project.deleteMany({}), Task.deleteMany({})]);

  const admin = await User.create({ name: 'Falaknaaz', email: 'admin@example.com', password: 'Admin@123', role: 'admin' });
  const member = await User.create({ name: 'Teammate', email: 'member@example.com', password: 'Member@123', role: 'member' });

  const project = await Project.create({
    name: 'E-commerce Platform',
    description: 'End-to-end MERN build',
    members: [admin._id, member._id],
    startDate: new Date(),
  });

  await Task.create([
    { project: project._id, title: 'Auth Setup', status: 'todo', assignee: admin._id, priority: 'high', estimates: 6 },
    { project: project._id, title: 'UI Layout', status: 'in_progress', assignee: member._id, priority: 'medium', estimates: 4 },
    { project: project._id, title: 'API Integration', status: 'backlog', priority: 'high', estimates: 8 }
  ]);

  console.log('Seeded');
};
