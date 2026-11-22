const env = require('../config/env');

async function asaasRequest(path, method = 'GET', body = null) {
  if (!env.asaas.apiKey) {
    throw new Error('ASAAS_API_KEY não configurada no servidor');
  }

  const res = await fetch(`${env.asaas.baseUrl}${path}`, {
    method,
    headers: {
      access_token: env.asaas.apiKey,
      'Content-Type': 'application/json',
      'User-Agent': 'MAVTC-Portal/1.0',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (!res.ok) {
    const msg = data?.errors?.[0]?.description || `Asaas API HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

async function findOrCreateCustomer({ name, email, cpfCnpj, tenantId }) {
  if (email) {
    const existing = await asaasRequest(`/customers?email=${encodeURIComponent(email)}`, 'GET');
    if (existing?.data?.length > 0) {
      return existing.data[0].id;
    }
  }

  const created = await asaasRequest('/customers', 'POST', {
    name: name || 'Cliente MAVTC',
    email: email || undefined,
    cpfCnpj: cpfCnpj ? cpfCnpj.replace(/\D/g, '') : undefined,
    externalReference: tenantId,
  });

  return created.id;
}

async function createCustomDomainPayment({ customerId, tenantId, customDomain, successUrl }) {
  const due = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  const payload = {
    customer: customerId,
    billingType: 'UNDEFINED',
    value: 59.9,
    dueDate: due,
    description: `MAVTC - Ativação de Domínio Próprio (${customDomain})`,
    externalReference: `custom_domain:${tenantId}`,
  };

  if (successUrl && /^https?:\/\//i.test(successUrl)) {
    payload.callback = {
      successUrl,
      autoRedirect: true,
    };
  }

  const payment = await asaasRequest('/payments', 'POST', payload);

  return {
    paymentId: payment.id,
    invoiceUrl: payment.invoiceUrl,
    status: payment.status,
  };
}

async function getPaymentStatus(paymentId) {
  const payment = await asaasRequest(`/payments/${paymentId}`, 'GET');
  return {
    id: payment.id,
    status: payment.status,
    invoiceUrl: payment.invoiceUrl,
    paid: ['RECEIVED', 'CONFIRMED', 'RECEIVED_IN_CASH'].includes(payment.status),
  };
}

module.exports = {
  findOrCreateCustomer,
  createCustomDomainPayment,
  getPaymentStatus,
};
