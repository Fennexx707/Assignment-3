import Project from '../models/project.model.js';

const create = async (req, res) => {
  try {
    const doc = await Project.create(req.body);
    return res.status(201).json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const list = async (req, res) => {
  try {
    const docs = await Project.find();
    return res.json(docs);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const read = async (req, res) => {
  try {
    const doc = await Project.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Project not found' });
    return res.json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const doc = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) return res.status(404).json({ error: 'Project not found' });
    return res.json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const doc = await Project.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Project not found' });
    return res.json({ message: 'Project deleted successfully', deleted: doc });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const removeAll = async (req, res) => {
  try {
    const result = await Project.deleteMany({});
    return res.json({ message: 'All records removed', deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export default { create, list, read, update, remove, removeAll };
