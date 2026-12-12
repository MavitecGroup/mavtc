const express = require('express');
const router = express.Router();
const shortcutController = require('../controllers/shortcutController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.get('/favicon', shortcutController.getFavicon);

router.use(authenticate);

router.get('/', shortcutController.listShortcuts);
router.get('/analytics', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), shortcutController.getAnalytics);
router.get('/suggestions', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), shortcutController.listSuggestions);
router.post('/suggestions', shortcutController.createSuggestion);
router.post('/suggestions/:id/approve', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), shortcutController.approveSuggestion);
router.post('/suggestions/:id/reject', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), shortcutController.rejectSuggestion);
router.post('/', shortcutController.createShortcut);
router.post('/import', shortcutController.importShortcuts);
router.put('/reorder', shortcutController.reorderShortcuts);
router.post('/refresh-favicons', shortcutController.refreshFaviconsBatch);
router.post('/:id/click', shortcutController.trackClick);
router.post('/:id/check-health', shortcutController.checkLinkHealth);
router.put('/:id', shortcutController.updateShortcut);
router.delete('/:id', shortcutController.deleteShortcut);

module.exports = router;
