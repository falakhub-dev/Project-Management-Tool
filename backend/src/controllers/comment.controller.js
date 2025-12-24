import Comment from '../models/Comment.js';

export const addComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      task: req.params.taskId,
      author: req.user._id,
      body: req.body.body
    });
    res.status(201).json(comment);
  } catch (err) { next(err); }
};

export const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ task: req.params.taskId })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) { next(err); }
};
