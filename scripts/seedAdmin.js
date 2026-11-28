// Creates (or promotes) the admin account in MongoDB.
// Usage:  ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=secret123 node scripts/seedAdmin.js
import mongoose from 'mongoose';
import config from '../config/config.js';
import User from '../server/models/user.model.js';

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
if (!email || !password) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD before running this script.');
  process.exit(1);
}

await mongoose.connect(config.mongoUri);
let user = await User.findOne({ email });
if (!user) user = new User({ name: 'Admin', email });
user.password = password;
user.role = 'admin';
await user.save();
console.log(`Admin ready: ${email}`);
await mongoose.disconnect();
