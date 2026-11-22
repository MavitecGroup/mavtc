const pool = require('../config/database');
const env = require('../config/env');
const cloudflareService = require('../services/cloudflareService');

// POST /api/webhooks/asaas
async function handleAsaasWebhook(req, res) {
  if (env.asaas.webhookToken) {
    const incomingToken = req.headers['asaas-access-token'];
    if (incomingToken !== env.asaas.webhookToken) {
      return res.status(401).json({ error: 'Token de webhook inválido' });
    }
  }

  const { event, payment } = req.body || {};
  if (!event || !payment) {
    return res.status(400).json({ error: 'Payload inválido' });
  }

  const paidEvents = new Set(['PAYMENT_RECEIVED', 'PAYMENT_CONFIRMED']);
  if (!paidEvents.has(event)) {
    return res.json({ received: true, ignored: event });
  }

  try {
    let tenantRes = await pool.query(
      'SELECT * FROM tenants WHERE asaas_payment_id = $1',
      [payment.id]
    );

    if (tenantRes.rows.length === 0 && typeof payment.externalReference === 'string' && payment.externalReference.startsWith('custom_domain:')) {
      const tenantId = payment.externalReference.replace('custom_domain:', '').trim();
      tenantRes = await pool.query('SELECT * FROM tenants WHERE id = $1', [tenantId]);
    }

    if (tenantRes.rows.length === 0) {
      return res.json({ received: true, matched: false });
    }

    const tenant = tenantRes.rows[0];
    let hostnameId = tenant.cloudflare_hostname_id;
    let domainStatus = tenant.domain_status;

    if (tenant.custom_domain && !hostnameId) {
      try {
        const cfRes = await cloudflareService.createCustomHostname(tenant.custom_domain);
        hostnameId = cfRes.hostnameId;
        domainStatus = cfRes.status;
      } catch (cfErr) {
        console.error('[ASAAS_WEBHOOK:cloudflare]', cfErr.message);
      }
    }

    await pool.query(
      `UPDATE tenants
       SET custom_domain_paid = TRUE,
           asaas_payment_id = COALESCE(asaas_payment_id, $1),
           cloudflare_hostname_id = COALESCE($2, cloudflare_hostname_id),
           domain_status = COALESCE($3, domain_status),
           updated_at = NOW()
       WHERE id = $4`,
      [payment.id, hostnameId, domainStatus, tenant.id]
    );

    return res.json({ received: true, matched: true, tenantId: tenant.id });
  } catch (err) {
    console.error('[ASAAS_WEBHOOK]', err);
    return res.status(500).json({ error: 'Erro ao processar webhook Asaas' });
  }
}

module.exports = { handleAsaasWebhook };
