import User from '../models/user.model.js';

const cleanBody = (body) => {
  const data = { ...body };
  delete data.hashed_password;
  delete data.salt;
  delete data.role; // role can only be set directly in the database
  return data;
};

const errorMessage = (err) =>
  err.code === 11000 ? 'Email already exists' : err.message;

const create = async (req, res) => {
  try {
    const user = new User(cleanBody(req.body));
    await user.save();
    return res.status(201).json({ message: 'Successfully signed up!', user });
  } catch (err) {
    return res.status(400).json({ error: errorMessage(err) });
  }
};

const list = async (req, res) => {
  try {
    const users = await User.find();
    return res.json(users);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const read = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json(user);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const update = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    user.set(cleanBody(req.body));
    user.updated = Date.now();
    await user.save();
    return res.json(user);
  } catch (err) {
    return res.status(400).json({ error: errorMessage(err) });
  }
};

const remove = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json({ message: 'User deleted successfully', deleted: user });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

const removeAll = async (req, res) => {
  try {
    const result = await User.deleteMany({});
    return res.json({ message: 'All users removed', deletedCount: result.deletedCount });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

export default { create, list, read, update, remove, removeAll };
