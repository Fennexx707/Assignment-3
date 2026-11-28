import mongoose from 'mongoose';
import crypto from 'crypto';

const UserSchema = new mongoose.Schema({
  name: { type: String, trim: true, required: 'Name is required' },
  email: {
    type: String,
    trim: true,
    unique: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address'],
    required: 'Email is required',
  },
  hashed_password: { type: String, required: 'Password is required' },
  salt: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  created: { type: Date, default: Date.now },
  updated: { type: Date },
});

UserSchema.virtual('password')
  .set(function (password) {
    this._password = password;
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
  })
  .get(function () {
    return this._password;
  });

UserSchema.path('hashed_password').validate(function () {
  if (this._password && this._password.length < 6) {
    this.invalidate('password', 'Password must be at least 6 characters.');
  }
}, null);

UserSchema.methods = {
  authenticate(plainText) {
    return this.encryptPassword(plainText) === this.hashed_password;
  },
  encryptPassword(password) {
    if (!password || !this.salt) return '';
    return crypto.pbkdf2Sync(password, this.salt, 100000, 64, 'sha512').toString('hex');
  },
  makeSalt() {
    return crypto.randomBytes(16).toString('hex');
  },
};

// never send the password hash back in API responses
UserSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.hashed_password;
    delete ret.salt;
    return ret;
  },
});

export default mongoose.model('User', UserSchema);
