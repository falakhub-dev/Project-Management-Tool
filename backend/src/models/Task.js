import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['backlog', 'todo', 'in_progress', 'review', 'done'], default: 'backlog' },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    startDate: Date,
    dueDate: Date,
    estimates: { type: Number, default: 0 } // hours
  },
  { timestamps: true }
);

export default mongoose.model('Task', taskSchema);
