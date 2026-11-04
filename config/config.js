import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

// reads MONGODB_URI / JWT_SECRET from the .env file in the project root
dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'change_this_secret_key',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/Portfolio',
};

export default config;
