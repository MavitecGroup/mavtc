const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.use(authenticate);

router.get('/', userController.listUsers);
router.post('/', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), userController.createUser);
router.put('/:id', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), userController.updateUser);
router.delete('/:id', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), userController.deleteUser);

module.exports = router;
