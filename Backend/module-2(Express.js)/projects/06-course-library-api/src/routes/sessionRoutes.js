// These routes demonstrate cookie handling only; they do NOT authenticate a real user.
const express = require('express');
const config = require('../config/env');
const router = express.Router();

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: config.nodeEnv === 'production',
  signed: true,
  maxAge: 30 * 60 * 1000,
  path: '/'
};

router.post('/demo', (_req, res) => {
  res.cookie('learning_session', 'demo-user', cookieOptions);
  res.status(200).json({ message: 'Demo cookie set. This is not a login system.' });
});

router.get('/', (req, res) => {
  const sessionValue = req.signedCookies.learning_session;
  res.status(200).json({ authenticated: sessionValue === 'demo-user', sessionType: 'learning-demo' });
});

router.delete('/', (_req, res) => {
  res.clearCookie('learning_session', {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.nodeEnv === 'production',
    path: '/'
  });
  res.status(200).json({ message: 'Demo cookie cleared.' });
});

module.exports = router;
