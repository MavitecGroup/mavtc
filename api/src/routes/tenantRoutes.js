const express = require('express');
const router = express.Router();
const tenantController = require('../controllers/tenantController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.use(authenticate);

router.get('/', tenantController.listTenants);
router.post('/', requireRole(['SUPER_ADMIN']), tenantController.createTenant);
router.put('/:id', requireRole(['SUPER_ADMIN']), tenantController.updateTenant);

module.exports = router;
