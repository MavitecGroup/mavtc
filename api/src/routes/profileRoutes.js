const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.use(authenticate);

router.get('/', profileController.listProfiles);
router.post('/', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), profileController.createProfile);
router.put('/:id', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), profileController.updateProfile);
router.delete('/:id', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), profileController.deleteProfile);

module.exports = router;
