const express = require('express');
const router = express.Router();
const credentialController = require('../controllers/credentialController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.use(authenticate);

router.get('/shortcut/:shortcutId', credentialController.getShortcutCredentials);
router.put('/shortcut/:shortcutId', credentialController.upsertShortcutCredential);
router.delete('/shortcut/:shortcutId', credentialController.deleteShortcutCredential);
router.post('/audit-copy', credentialController.logCredentialCopy);
router.get('/audit', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), credentialController.listAuditLogs);

module.exports = router;
