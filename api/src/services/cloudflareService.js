const env = require('../config/env');

const CF_API_BASE = 'https://api.cloudflare.com/client/v4';

function isConfigured() {
  return Boolean(env.cloudflare.apiToken && env.cloudflare.zoneId);
}

async function cfRequest(path, method = 'GET', body = null) {
  const res = await fetch(`${CF_API_BASE}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${env.cloudflare.apiToken}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    const msg = data?.errors?.[0]?.message || `Cloudflare API HTTP ${res.status}`;
    const err = new Error(msg);
    err.cloudflareErrors = data?.errors;
    throw err;
  }
  return data.result;
}

/**
 * Cria ou atualiza um registro CNAME individual na zona Cloudflare para {subdomain}.{baseDomain}.
 */
async function upsertSubdomainCname(subdomain, existingRecordId = null) {
  const { zoneId, baseDomain, cnameTarget } = env.cloudflare;
  const fullHostname = `${subdomain}.${baseDomain}`;

  if (!isConfigured()) {
    return {
      configured: false,
      recordId: existingRecordId,
      hostname: fullHostname,
      status: 'pending_cf_config',
    };
  }

  const payload = {
    type: 'CNAME',
    name: fullHostname,
    content: cnameTarget,
    proxied: true,
    ttl: 1,
  };

  let result;
  if (existingRecordId) {
    result = await cfRequest(`/zones/${zoneId}/dns_records/${existingRecordId}`, 'PUT', payload);
  } else {
    result = await cfRequest(`/zones/${zoneId}/dns_records`, 'POST', payload);
  }

  return {
    configured: true,
    recordId: result.id,
    hostname: result.name || fullHostname,
    status: 'active',
  };
}

/**
 * Registra um Custom Hostname (Cloudflare for SaaS) para domínio próprio do cliente.
 */
async function createCustomHostname(customDomain) {
  const { zoneId } = env.cloudflare;

  if (!isConfigured()) {
    return {
      configured: false,
      hostnameId: null,
      hostname: customDomain,
      status: 'pending_cf_config',
      verification: null,
    };
  }

  const result = await cfRequest(`/zones/${zoneId}/custom_hostnames`, 'POST', {
    hostname: customDomain,
    ssl: {
      method: 'http',
      type: 'dv',
      settings: {
        min_tls_version: '1.2',
      },
    },
  });

  return {
    configured: true,
    hostnameId: result.id,
    hostname: result.hostname || customDomain,
    status: result.status || 'pending',
    verification: result.ownership_verification || null,
  };
}

module.exports = {
  isConfigured,
  upsertSubdomainCname,
  createCustomHostname,
};
