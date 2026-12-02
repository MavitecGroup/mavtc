const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate } = require('../middlewares/auth');
const { createRateLimiter } = require('../middlewares/rateLimit');

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 25,
  keyPrefix: 'auth-login',
  message: 'Muitas tentativas de login. Aguarde alguns minutos e tente novamente.',
});

const registerLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  max: 12,
  keyPrefix: 'auth-register',
  message: 'Muitas tentativas de cadastro. Tente novamente mais tarde.',
});

const resetLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  keyPrefix: 'auth-reset',
  message: 'Muitas solicitações de recuperação de senha. Aguarde alguns minutos.',
});

router.post('/register', registerLimiter, authController.register);
router.post('/login', loginLimiter, authController.login);
router.post('/forgot-password', resetLimiter, authController.requestPasswordReset);
router.post('/reset-password', resetLimiter, authController.resetPassword);

router.post('/logout', authenticate, authController.logout);
router.get('/me', authenticate, authController.me);
router.post('/change-password', authenticate, authController.changePassword);
router.post('/2fa/setup', authenticate, authController.setup2FA);
router.post('/2fa/verify', authenticate, authController.verify2FA);
router.post('/2fa/disable', authenticate, authController.disable2FA);

module.exports = router;
