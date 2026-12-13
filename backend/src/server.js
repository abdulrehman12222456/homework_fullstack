const app = require('./app');
const connectDB = require('./config/db');
const { port } = require('./config/env');

async function start() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`[api] Home-Work API running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('[api] Could not start the server:', err.message);
    console.error('[api] Is MongoDB running, and is MONGODB_URI in backend/.env correct?');
    process.exit(1);
  }
}

start();
