import mongoose from 'mongoose';
import config from './config/config.js';
import app from './server/express.js';

mongoose.Promise = global.Promise;

mongoose
  .connect(config.mongoUri)
  .then(() => console.log('Connected to the Portfolio database!'))
  .catch((err) => console.error('Database connection error:', err.message));

app.listen(config.port, (err) => {
  if (err) console.log(err);
  console.info('Server started on port %s.', config.port);
});
