const mongoose = require('mongoose');
const { mongoUri } = require('./env');

mongoose.set('strictQuery', true);

// Keeps one shared connection. Safe to call on every request (serverless hosts).
let connecting = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  if (!connecting) {
    connecting = mongoose
      .connect(mongoUri)
      .then(() => {
        console.log(`[db] Connected to MongoDB: ${mongoose.connection.name}`);
      })
      .catch((err) => {
        connecting = null;
        throw err;
      });
  }

  await connecting;
}

module.exports = connectDB;
