const pool = require('../config/database');
const env = require('../config/env');
const cloudflareService = require('../services/cloudflareService');
const asaasService = require('../services/asaasService');

const FALLBACK_PAYMENT_URL = 'https://www.asaas.com/000/c/z64j0rmqucrr4oy3';
const RESERVED_SUBDOMAINS = new Set(['www', 'api', 'app', 'mail', 'admin', 'ftp', 'ns1', 'ns2']);

// GET /api/tenants/domain
async function getTenantDomain(req, res) {
  try {
    const result = await pool.query(
      `SELECT id, name, slug, subdomain, custom_domain, custom_domain_paid, domain_status, asaas_payment_id, asaas_payment_url
       FROM tenants WHERE id = $1`,
      [req.user.tenantId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Empresa não encontrada' });
    }
    return res.json({
      success: true,
      domain: result.rows[0],
      baseDomain: env.cloudflare.baseDomain,
      cnameTarget: env.cloudflare.cnameTarget,
      cloudflareConfigured: cloudflareService.isConfigured(),
      paymentUrl: result.rows[0].asaas_payment_url || FALLBACK_PAYMENT_URL,
    });
  } catch (err) {
    console.error('[DOMAIN:get]', err);
    return res.status(500).json({ error: 'Erro ao consultar configuração de domínio' });
  }
}

// POST /api/tenants/domain/subdomain
async function saveSubdomain(req, res) {
  const raw = String(req.body?.subdomain || '').trim().toLowerCase();
  if (!/^[a-z0-9]([a-z0-9-]{1,61}[a-z0-9])?$/.test(raw) || RESERVED_SUBDOMAINS.has(raw)) {
    return res.status(400).json({
      error: 'Subdomínio inválido. Use apenas letras minúsculas, números e hífen (mínimo 3 caracteres).',
    });
  }

  try {
    const conflict = await pool.query(
      'SELECT id FROM tenants WHERE subdomain = $1 AND id <> $2',
      [raw, req.user.tenantId]
    );
    if (conflict.rows.length > 0) {
      return res.status(409).json({ error: 'Este subdomínio já está em uso por outra empresa.' });
    }

    const currentRes = await pool.query(
      'SELECT cloudflare_record_id FROM tenants WHERE id = $1',
      [req.user.tenantId]
    );
    const existingRecordId = currentRes.rows[0]?.cloudflare_record_id || null;

    const cfRes = await cloudflareService.upsertSubdomainCname(raw, existingRecordId);

    const updated = await pool.query(
      `UPDATE tenants
       SET subdomain = $1,
           cloudflare_record_id = COALESCE($2, cloudflare_record_id),
           domain_status = $3,
           updated_at = NOW()
       WHERE id = $4
       RETURNING id, name, slug, subdomain, custom_domain, custom_domain_paid, domain_status`,
      [raw, cfRes.recordId, cfRes.status, req.user.tenantId]
    );

    return res.json({
      success: true,
      domain: updated.rows[0],
      cloudflare: cfRes,
    });
  } catch (err) {
    console.error('[DOMAIN:subdomain]', err);
    return res.status(500).json({ error: err.message || 'Erro ao provisionar subdomínio na Cloudflare' });
  }
}

// POST /api/tenants/domain/custom
async function saveCustomDomain(req, res) {
  const rawDomain = String(req.body?.custom_domain || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '');
  const cpfCnpj = typeof req.body?.cpf_cnpj === 'string' ? req.body.cpf_cnpj.replace(/\D/g, '') : '';
  const successUrl = typeof req.body?.success_url === 'string' ? req.body.success_url.trim() : '';

  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(rawDomain) || rawDomain.endsWith(`.${env.cloudflare.baseDomain}`)) {
    return res.status(400).json({
      error: 'Informe um domínio próprio válido (ex: portal.suaempresa.com.br).',
    });
  }

  if (cpfCnpj.length !== 11 && cpfCnpj.length !== 14) {
    return res.status(400).json({
      error: 'Informe um CPF (11 dígitos) ou CNPJ (14 dígitos) válido para gerar a cobrança.',
    });
  }

  try {
    const currentRes = await pool.query(
      'SELECT id, name, custom_domain_paid, asaas_customer_id, asaas_payment_id, asaas_payment_url FROM tenants WHERE id = $1',
      [req.user.tenantId]
    );
    if (currentRes.rows.length === 0) {
      return res.status(404).json({ error: 'Empresa não encontrada' });
    }

    const tenant = currentRes.rows[0];
    let isPaid = Boolean(tenant.custom_domain_paid);

    if (!isPaid && tenant.asaas_payment_id && env.asaas.apiKey) {
      try {
        const payStatus = await asaasService.getPaymentStatus(tenant.asaas_payment_id);
        if (payStatus.paid) {
          isPaid = true;
          await pool.query('UPDATE tenants SET custom_domain_paid = TRUE WHERE id = $1', [tenant.id]);
        }
      } catch {}
    }

    if (!isPaid) {
      let paymentId = tenant.asaas_payment_id;
      let paymentUrl = tenant.asaas_payment_url || FALLBACK_PAYMENT_URL;
      let customerId = tenant.asaas_customer_id;

      if (!paymentId) {
        customerId =
          customerId ||
          (await asaasService.findOrCreateCustomer({
            name: req.user.name || tenant.name,
            email: req.user.email,
            cpfCnpj,
            tenantId: tenant.id,
          }));
        const createdPay = await asaasService.createCustomDomainPayment({
          customerId,
          tenantId: tenant.id,
          customDomain: rawDomain,
          successUrl,
        });
        paymentId = createdPay.paymentId;
        paymentUrl = createdPay.invoiceUrl;
      }

      await pool.query(
        `UPDATE tenants
         SET custom_domain = $1,
             asaas_customer_id = COALESCE($2, asaas_customer_id),
             asaas_payment_id = COALESCE($3, asaas_payment_id),
             asaas_payment_url = COALESCE($4, asaas_payment_url),
             domain_status = 'pending_payment',
             updated_at = NOW()
         WHERE id = $5`,
        [rawDomain, customerId, paymentId, paymentUrl, req.user.tenantId]
      );

      return res.status(402).json({
        error: 'Taxa única de R$ 59,90 necessária para ativar domínio próprio.',
        paymentRequired: true,
        paymentId,
        paymentUrl,
      });
    }

    const cfRes = await cloudflareService.createCustomHostname(rawDomain);

    const updated = await pool.query(
      `UPDATE tenants
       SET custom_domain = $1,
           cloudflare_hostname_id = COALESCE($2, cloudflare_hostname_id),
           domain_status = $3,
           updated_at = NOW()
       WHERE id = $4
       RETURNING id, name, slug, subdomain, custom_domain, custom_domain_paid, domain_status`,
      [rawDomain, cfRes.hostnameId, cfRes.status, req.user.tenantId]
    );

    return res.json({
      success: true,
      domain: updated.rows[0],
      cloudflare: cfRes,
      cnameTarget: env.cloudflare.cnameTarget,
    });
  } catch (err) {
    console.error('[DOMAIN:custom]', err);
    return res.status(500).json({ error: err.message || 'Erro ao registrar Custom Hostname na Cloudflare' });
  }
}

// POST /api/tenants/domain/verify-payment
async function verifyCustomDomainPayment(req, res) {
  try {
    const currentRes = await pool.query(
      'SELECT id, custom_domain, custom_domain_paid, asaas_payment_id, cloudflare_hostname_id, domain_status FROM tenants WHERE id = $1',
      [req.user.tenantId]
    );
    if (currentRes.rows.length === 0) {
      return res.status(404).json({ error: 'Empresa não encontrada' });
    }

    const tenant = currentRes.rows[0];
    if (tenant.custom_domain_paid) {
      return res.json({ success: true, paid: true, domain: tenant });
    }

    if (!tenant.asaas_payment_id) {
      return res.status(400).json({ error: 'Nenhuma cobrança Asaas gerada para esta empresa ainda.' });
    }

    const payStatus = await asaasService.getPaymentStatus(tenant.asaas_payment_id);
    if (!payStatus.paid) {
      return res.json({
        success: true,
        paid: false,
        status: payStatus.status,
        paymentUrl: payStatus.invoiceUrl || FALLBACK_PAYMENT_URL,
      });
    }

    let hostnameId = tenant.cloudflare_hostname_id;
    let domainStatus = tenant.domain_status;
    if (tenant.custom_domain && !hostnameId) {
      const cfRes = await cloudflareService.createCustomHostname(tenant.custom_domain);
      hostnameId = cfRes.hostnameId;
      domainStatus = cfRes.status;
    }

    const updated = await pool.query(
      `UPDATE tenants
       SET custom_domain_paid = TRUE,
           cloudflare_hostname_id = COALESCE($1, cloudflare_hostname_id),
           domain_status = COALESCE($2, domain_status),
           updated_at = NOW()
       WHERE id = $3
       RETURNING id, name, slug, subdomain, custom_domain, custom_domain_paid, domain_status`,
      [hostnameId, domainStatus, tenant.id]
    );

    return res.json({ success: true, paid: true, domain: updated.rows[0] });
  } catch (err) {
    console.error('[DOMAIN:verify]', err);
    return res.status(500).json({ error: err.message || 'Erro ao verificar pagamento no Asaas' });
  }
}

module.exports = {
  getTenantDomain,
  saveSubdomain,
  saveCustomDomain,
  verifyCustomDomainPayment,
};
