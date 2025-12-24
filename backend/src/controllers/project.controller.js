import Project from '../models/Project.js';

export const createProject = async (req, res, next) => {
  try {
    const project = await Project.create({ ...req.body, members: [req.user._id] });
    res.status(201).json(project);
  } catch (err) { next(err); }
};

export const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({ members: req.user._id }).populate('members', 'name email');
    res.json(projects);
  } catch (err) { next(err); }
};

export const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).populate('members', 'name email');
    res.json(project);
  } catch (err) { next(err); }
};

export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch (err) { next(err); }
};

export const addMember = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { members: userId } },
      { new: true }
    ).populate('members', 'name email');
    res.json(project);
  } catch (err) { next(err); }
};
