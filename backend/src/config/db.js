const mongoose = require('mongoose');
const { mongoUri } = require('./env');

mongoose.set('strictQuery', true);

async function connectDB() {
  await mongoose.connect(mongoUri);
  console.log(`[db] Connected to MongoDB: ${mongoose.connection.name}`);
}

module.exports = connectDB;
