const express = require('express');
const router = express.Router();
const shortcutController = require('../controllers/shortcutController');
const { authenticate } = require('../middlewares/auth');

router.get('/favicon', shortcutController.getFavicon);

router.use(authenticate);

router.get('/', shortcutController.listShortcuts);
router.post('/', shortcutController.createShortcut);
router.post('/import', shortcutController.importShortcuts);
router.put('/reorder', shortcutController.reorderShortcuts);
router.post('/refresh-favicons', shortcutController.refreshFaviconsBatch);
router.put('/:id', shortcutController.updateShortcut);
router.delete('/:id', shortcutController.deleteShortcut);

module.exports = router;
