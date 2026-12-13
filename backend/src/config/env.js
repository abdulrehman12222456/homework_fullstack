const crypto = require('crypto');
require('dotenv').config();

const isProduction = process.env.NODE_ENV === 'production';

let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || jwtSecret === 'change_this_to_a_long_random_secret') {
  if (isProduction) {
    throw new Error('JWT_SECRET must be set to a long random value in production.');
  }
  // Development fallback: a random secret for this run only.
  jwtSecret = crypto.randomBytes(48).toString('hex');
  console.warn('[env] JWT_SECRET is not set. Using a temporary secret; logins reset when the server restarts.');
}

module.exports = {
  isProduction,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/homework',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  // 'lax' when frontend and API share one domain; 'none' when they are on different domains (needs HTTPS)
  cookieSameSite: process.env.COOKIE_SAME_SITE || 'lax',
  seedPassword: process.env.SEED_PASSWORD || 'HomeWork@123',
};
