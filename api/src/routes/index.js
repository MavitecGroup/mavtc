const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const shortcutRoutes = require('./shortcutRoutes');
const userRoutes = require('./userRoutes');
const profileRoutes = require('./profileRoutes');
const tenantRoutes = require('./tenantRoutes');
const webhookRoutes = require('./webhookRoutes');
const credentialRoutes = require('./credentialRoutes');

router.use('/auth', authRoutes);
router.use('/shortcuts', shortcutRoutes);
router.use('/users', userRoutes);
router.use('/profiles', profileRoutes);
router.use('/tenants', tenantRoutes);
router.use('/webhooks', webhookRoutes);
router.use('/credentials', credentialRoutes);

router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'MAVTC API', timestamp: new Date() });
});

module.exports = router;
