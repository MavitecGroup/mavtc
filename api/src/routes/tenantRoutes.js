const express = require('express');
const router = express.Router();
const tenantController = require('../controllers/tenantController');
const domainController = require('../controllers/domainController');
const { authenticate, requireRole } = require('../middlewares/auth');

router.use(authenticate);

router.get('/domain', domainController.getTenantDomain);
router.post('/domain/subdomain', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), domainController.saveSubdomain);
router.post('/domain/custom', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), domainController.saveCustomDomain);
router.post('/domain/verify-payment', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), domainController.verifyCustomDomainPayment);

router.get('/announcement', tenantController.getAnnouncement);
router.put('/announcement', requireRole(['SUPER_ADMIN', 'TENANT_ADMIN']), tenantController.updateAnnouncement);

router.get('/', tenantController.listTenants);
router.post('/', requireRole(['SUPER_ADMIN']), tenantController.createTenant);
router.put('/:id', requireRole(['SUPER_ADMIN']), tenantController.updateTenant);

module.exports = router;
