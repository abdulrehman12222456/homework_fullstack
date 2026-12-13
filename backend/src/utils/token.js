const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpiresIn, isProduction, cookieSameSite } = require('../config/env');

const COOKIE_NAME = 'hw_token';
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

function signToken(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, jwtSecret, {
    expiresIn: jwtExpiresIn,
  });
}

// The token lives in an httpOnly cookie, so page scripts can never read it
function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: isProduction || cookieSameSite === 'none',
    sameSite: cookieSameSite,
    maxAge: SEVEN_DAYS,
    path: '/',
  });
}

function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: isProduction || cookieSameSite === 'none',
    sameSite: cookieSameSite,
    path: '/',
  });
}

function verifyToken(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = { COOKIE_NAME, signToken, setAuthCookie, clearAuthCookie, verifyToken };
