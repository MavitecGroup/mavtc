const express = require('express');
const router = express.Router();
const shortcutController = require('../controllers/shortcutController');
const { authenticate } = require('../middlewares/auth');

router.use(authenticate);

router.get('/favicon', shortcutController.getFavicon);
router.get('/', shortcutController.listShortcuts);
router.post('/', shortcutController.createShortcut);
router.put('/:id', shortcutController.updateShortcut);
router.delete('/:id', shortcutController.deleteShortcut);

module.exports = router;
