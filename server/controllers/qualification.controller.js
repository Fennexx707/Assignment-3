import Qualification from '../models/qualification.model.js';

const create = async (req, res) => {
  try {
    const doc = await Qualification.create(req.body);
    return res.status(201).json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const list = async (req, res) => {
  try {
    const docs = await Qualification.find();
    return res.json(docs);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const read = async (req, res) => {
  try {
    const doc = await Qualification.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Qualification not found' });
    return res.json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const doc = await Qualification.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) return res.status(404).json({ error: 'Qualification not found' });
    return res.json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const doc = await Qualification.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Qualification not found' });
    return res.json({ message: 'Qualification deleted successfully', deleted: doc });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const removeAll = async (req, res) => {
  try {
    const result = await Qualification.deleteMany({});
    return res.json({ message: 'All records removed', deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export default { create, list, read, update, remove, removeAll };
