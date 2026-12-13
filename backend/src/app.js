const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const mongoSanitize = require('express-mongo-sanitize');
const { clientUrl, isProduction } = require('./config/env');
const { apiLimiter } = require('./middleware/rateLimit');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const routes = require('./routes');
const connectDB = require('./config/db');

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

// Security headers
app.use(helmet());

// Only our own frontend may call the API with cookies
app.use(
  cors({
    origin: clientUrl.split(',').map((url) => url.trim()),
    credentials: true,
  })
);

app.use(express.json({ limit: '20kb' }));
app.use(cookieParser());

// Removes $ and . from user input to block MongoDB operator injection
app.use(mongoSanitize());

if (!isProduction) app.use(morgan('dev'));

// On Vercel only this file runs (not server.js), so connect before each API request
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use('/api', apiLimiter, routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
