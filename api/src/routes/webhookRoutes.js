const express = require('express');
const router = express.Router();
const { handleAsaasWebhook } = require('../controllers/asaasWebhookController');

router.post('/asaas', handleAsaasWebhook);

module.exports = router;
