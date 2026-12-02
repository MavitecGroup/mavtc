const STORAGE_KEY = 'mavtc_ext_session_v1';
const PENDING_LOGINS_KEY = 'mavtc_pending_tab_logins_v1';
const inFlightTabs = new Set();

// Sufixos públicos compostos mais comuns (incluindo todos os domínios .br)
const MULTI_PART_PUBLIC_SUFFIXES = new Set([
  'com.br', 'net.br', 'org.br', 'gov.br', 'edu.br', 'mil.br', 'art.br',
  'adv.br', 'agr.br', 'am.br', 'arq.br', 'ato.br', 'bio.br', 'blog.br',
  'bmd.br', 'cim.br', 'cng.br', 'cnt.br', 'coop.br', 'dev.br', 'eco.br',
  'emp.br', 'eng.br', 'esp.br', 'etc.br', 'eti.br', 'far.br', 'flog.br',
  'fm.br', 'fnd.br', 'fot.br', 'fst.br', 'g12.br', 'ggf.br', 'imb.br',
  'ind.br', 'inf.br', 'jor.br', 'jus.br', 'leg.br', 'lel.br', 'mat.br',
  'med.br', 'mus.br', 'not.br', 'ntr.br', 'odo.br', 'ppg.br', 'pro.br',
  'psc.br', 'psi.br', 'qsl.br', 'radio.br', 'rec.br', 'slg.br', 'srv.br',
  'tec.br', 'tmp.br', 'trd.br', 'tur.br', 'tv.br', 'vet.br', 'vlog.br',
  'wiki.br', 'zlg.br',
  'co.uk', 'org.uk', 'gov.uk', 'ac.uk', 'me.uk', 'net.uk',
  'com.au', 'net.au', 'org.au', 'gov.au', 'edu.au',
  'com.ar', 'com.mx', 'com.co', 'com.pe', 'com.uy', 'com.py', 'com.pt',
  'co.jp', 'ne.jp', 'or.jp', 'co.nz', 'co.za', 'com.es', 'com.sg',
  'com.hk', 'com.tw', 'com.cn', 'co.in', 'com.tr',
]);

async function getPendingLoginsMap() {
  const data = await chrome.storage.session.get(PENDING_LOGINS_KEY);
  const raw = data[PENDING_LOGINS_KEY];
  return raw && typeof raw === 'object' ? raw : {};
}

async function setPendingLogin(tabId, entry) {
  const map = await getPendingLoginsMap();
  const now = Date.now();
  // Limpa entradas expiradas oportunisticamente
  for (const key of Object.keys(map)) {
    if (!map[key] || now > map[key].expiresAt) {
      delete map[key];
    }
  }
  map[String(tabId)] = entry;
  await chrome.storage.session.set({ [PENDING_LOGINS_KEY]: map });
}

async function getPendingLogin(tabId) {
  const map = await getPendingLoginsMap();
  const entry = map[String(tabId)];
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    delete map[String(tabId)];
    await chrome.storage.session.set({ [PENDING_LOGINS_KEY]: map });
    return null;
  }
  return entry;
}

async function removePendingLogin(tabId) {
  const map = await getPendingLoginsMap();
  if (String(tabId) in map) {
    delete map[String(tabId)];
    await chrome.storage.session.set({ [PENDING_LOGINS_KEY]: map });
  }
}

async function triggerPendingAutofill(tabId) {
  if (inFlightTabs.has(tabId)) return;
  const pending = await getPendingLogin(tabId);
  if (!pending) return;

  inFlightTabs.add(tabId);
  try {
    await injectAutofill(tabId, pending.expectedUrl, pending.credential);
  } catch (err) {
    console.warn('[MAVTC Ext] Autofill:', err?.message || err);
  } finally {
    inFlightTabs.delete(tabId);
  }
}

chrome.tabs.onUpdated.addListener((tabId, info) => {
  if (info.status !== 'complete') return;
  triggerPendingAutofill(tabId).catch(() => {});
});

chrome.tabs.onRemoved.addListener((tabId) => {
  inFlightTabs.delete(tabId);
  removePendingLogin(tabId).catch(() => {});
});

async function getSession() {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  return data[STORAGE_KEY] || null;
}

async function setSession(session) {
  await chrome.storage.local.set({ [STORAGE_KEY]: session });
}

async function clearSession() {
  await chrome.storage.local.remove(STORAGE_KEY);
  await chrome.storage.session.remove(PENDING_LOGINS_KEY);
}

function normalizeServerUrl(url) {
  const raw = String(url || 'https://mavtc.com').trim();
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error('URL do servidor inválida.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Por segurança, o servidor MAVTC deve usar HTTPS (https://).');
  }
  return parsed.origin;
}

function isIpAddress(hostname) {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || hostname.includes(':');
}

function getRegistrableDomain(hostname) {
  const host = hostname.toLowerCase().replace(/\.+$/, '');
  if (!host || host === 'localhost' || isIpAddress(host)) return host;
  const parts = host.split('.');
  if (parts.length <= 2) return host;
  const lastTwo = parts.slice(-2).join('.');
  if (MULTI_PART_PUBLIC_SUFFIXES.has(lastTwo)) {
    return parts.length >= 3 ? parts.slice(-3).join('.') : host;
  }
  return lastTwo;
}

function isHostAllowed(expectedUrl, actualUrl) {
  let expectedParsed;
  let actualParsed;
  try {
    expectedParsed = new URL(expectedUrl);
    actualParsed = new URL(actualUrl);
  } catch {
    return false;
  }

  if (actualParsed.protocol !== 'http:' && actualParsed.protocol !== 'https:') {
    return false;
  }

  const expectedHost = expectedParsed.hostname.toLowerCase();
  const actualHost = actualParsed.hostname.toLowerCase();
  if (!expectedHost || !actualHost) return false;
  if (expectedHost === actualHost) return true;

  // IPs e localhost exigem correspondência exata
  if (isIpAddress(expectedHost) || isIpAddress(actualHost) || expectedHost === 'localhost' || actualHost === 'localhost') {
    return false;
  }

  // Permite subdomínios ou redirecionamentos dentro do mesmo domínio registrável
  // Ex: app.empresa.com.br -> login.empresa.com.br (mas bloqueia outro.com.br)
  const expectedDomain = getRegistrableDomain(expectedHost);
  const actualDomain = getRegistrableDomain(actualHost);
  return Boolean(expectedDomain) && expectedDomain === actualDomain;
}

async function apiFetch(path, options = {}) {
  const session = await getSession();
  if (!session?.token || !session?.serverUrl) {
    throw new Error('Extensão não conectada ao MAVTC. Clique no ícone da extensão para fazer login.');
  }

  const serverOrigin = normalizeServerUrl(session.serverUrl);
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${session.token}`,
    ...(session.tenantId ? { 'X-Tenant-Id': session.tenantId } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${serverOrigin}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    await clearSession();
    throw new Error('Sessão expirada. Faça login novamente na extensão.');
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error || `Erro na API (${res.status})`);
  }
  return json;
}

async function injectAutofill(tabId, expectedUrl, credential) {
  const tab = await chrome.tabs.get(tabId);
  if (!tab?.url || !isHostAllowed(expectedUrl, tab.url)) {
    throw new Error('Domínio da aba não corresponde ao atalho cadastrado (proteção anti-phishing).');
  }

  await chrome.scripting.executeScript({
    target: { tabId, allFrames: true },
    files: ['autofill.js'],
  });

  await chrome.scripting.executeScript({
    target: { tabId, allFrames: true },
    func: (cred) => {
      if (typeof window.__mavtcRunAutofill === 'function') {
        window.__mavtcRunAutofill(cred);
      }
    },
    args: [
      {
        login: credential.login || '',
        password: credential.password || '',
        extraCode: credential.extraCode || '',
        autoSubmit: true,
      },
    ],
  });
}

async function fetchBestCredential(shortcutId) {
  const data = await apiFetch(`/api/credentials/shortcut/${shortcutId}`);
  const personal = data.personal;
  const shared = data.shared;
  const chosen =
    personal && (personal.login || personal.password || personal.extraCode)
      ? personal
      : shared && (shared.login || shared.password || shared.extraCode)
        ? shared
        : null;

  if (!chosen) {
    throw new Error('Nenhuma credencial salva para este atalho.');
  }
  return { credential: chosen, shortcut: data.shortcut };
}

async function scheduleTabAutofill(tabId, expectedUrl, credential, ttlMs = 30000) {
  await setPendingLogin(tabId, {
    expectedUrl,
    credential,
    expiresAt: Date.now() + ttlMs,
  });

  // Se a aba já terminou de carregar antes do registro no storage.session, dispara imediatamente
  try {
    const tab = await chrome.tabs.get(tabId);
    if (tab?.status === 'complete' && tab.url && tab.url !== 'about:blank') {
      triggerPendingAutofill(tabId).catch(() => {});
    }
  } catch {
    // Aba pode ter sido fechada
  }
}

async function handleOpenAndLogin({ shortcutId, url }) {
  const { credential, shortcut } = await fetchBestCredential(shortcutId);
  const targetUrl = url || shortcut?.url;
  if (!targetUrl || (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://'))) {
    throw new Error('URL do atalho inválida para auto-login.');
  }

  const createdTab = await chrome.tabs.create({ url: targetUrl, active: true });
  await scheduleTabAutofill(createdTab.id, targetUrl, credential, 30000);
  return { ok: true };
}

async function handleFillCurrentTab({ shortcutId }) {
  const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!activeTab?.id || !activeTab?.url) {
    throw new Error('Nenhuma aba ativa encontrada.');
  }

  const { credential, shortcut } = await fetchBestCredential(shortcutId);
  const expectedUrl = shortcut?.url || activeTab.url;
  await setPendingLogin(activeTab.id, {
    expectedUrl,
    credential,
    expiresAt: Date.now() + 25000,
  });
  await injectAutofill(activeTab.id, expectedUrl, credential);
  return { ok: true };
}

async function handleOpenTabGroup({ tabs }) {
  if (!Array.isArray(tabs) || tabs.length === 0) {
    throw new Error('Grupo de abas vazio.');
  }

  const session = await getSession();
  const validTabs = tabs.filter(
    (item) => item?.url && (item.url.startsWith('http://') || item.url.startsWith('https://'))
  );

  // Abre todas as abas em paralelo imediatamente
  const createdTabs = await Promise.all(
    validTabs.map((item, i) => chrome.tabs.create({ url: item.url, active: i === 0 }))
  );

  createdTabs.forEach((createdTab, i) => {
    const item = validTabs[i];
    if (item?.shortcutId && session?.token && createdTab?.id) {
      fetchBestCredential(item.shortcutId)
        .then(({ credential }) => scheduleTabAutofill(createdTab.id, item.url, credential, 30000))
        .catch(() => {});
    }
  });

  return { ok: true, count: createdTabs.length };
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (sender?.id && sender.id !== chrome.runtime.id) {
    return false;
  }

  (async () => {
    try {
      if (msg.type === 'PING') {
        const session = await getSession();
        return sendResponse({
          ok: true,
          authenticated: Boolean(session?.token),
          user: session?.user || null,
          serverUrl: session?.serverUrl || null,
        });
      }

      if (msg.type === 'LOGIN') {
        const serverUrl = normalizeServerUrl(msg.serverUrl);
        const res = await fetch(`${serverUrl}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: msg.email,
            password: msg.password,
            ...(msg.totpCode ? { totpCode: msg.totpCode } : {}),
          }),
        });
        const json = await res.json().catch(() => ({}));
        if (json.requires2FA) {
          return sendResponse({
            ok: false,
            requires2FA: true,
            error: json.error || json.message || 'Informe o código 2FA de 6 dígitos.',
          });
        }
        if (!res.ok || !json.token) {
          throw new Error(json.error || 'Falha ao autenticar no MAVTC');
        }
        await setSession({
          serverUrl,
          token: json.token,
          user: json.user,
          tenantId: json.user?.tenantId || null,
        });
        return sendResponse({ ok: true, user: json.user, serverUrl });
      }

      if (msg.type === 'SYNC_SESSION') {
        const serverUrl = normalizeServerUrl(msg.serverUrl);
        if (!msg.token) throw new Error('Token ausente');
        const verifyRes = await fetch(`${serverUrl}/api/auth/me`, {
          headers: { Authorization: `Bearer ${msg.token}` },
        });
        if (!verifyRes.ok) throw new Error('Sessão inválida');
        const meJson = await verifyRes.json().catch(() => ({}));
        if (!meJson?.user) throw new Error('Usuário não encontrado');
        await setSession({
          serverUrl,
          token: msg.token,
          user: meJson.user,
          tenantId: meJson.user.tenantId || null,
        });
        return sendResponse({ ok: true, user: meJson.user, serverUrl });
      }

      if (msg.type === 'GET_CREDENTIAL') {
        const { credential } = await fetchBestCredential(msg.shortcutId);
        return sendResponse({
          ok: true,
          credential: {
            login: credential.login || '',
            password: credential.password || '',
            extraCode: credential.extraCode || '',
            totpCode: credential.totpCode || '',
          },
        });
      }

      if (msg.type === 'CAPTURE_ACTIVE_TAB') {
        const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!activeTab?.id || !activeTab?.url || (!activeTab.url.startsWith('http://') && !activeTab.url.startsWith('https://'))) {
          throw new Error('Abra uma página web de login para capturar as credenciais.');
        }
        const results = await chrome.scripting.executeScript({
          target: { tabId: activeTab.id, allFrames: true },
          func: () => {
            const pwdInput = Array.from(document.querySelectorAll('input[type="password"]')).find(
              (el) => el.value && el.value.length > 0
            );
            const loginInput = Array.from(
              document.querySelectorAll('input[type="email"], input[type="text"], input[name*="user" i], input[name*="login" i], input[name*="email" i]')
            ).find((el) => el.value && el.value.trim().length > 0 && el !== pwdInput);
            return {
              login: loginInput ? loginInput.value.trim() : '',
              password: pwdInput ? pwdInput.value : '',
            };
          },
        });
        const found = results
          .map((r) => r?.result)
          .find((r) => r && (r.login || r.password));
        if (!found || (!found.login && !found.password)) {
          throw new Error('Digite o login/senha no formulário da aba antes de clicar em Salvar.');
        }

        const tabHost = new URL(activeTab.url).hostname.toLowerCase();
        const shortcutsData = await apiFetch('/api/shortcuts');
        const all = [...(shortcutsData.personal || []), ...(shortcutsData.principal || [])];
        let targetShortcut = all.find((s) => {
          try {
            return new URL(s.url).hostname.toLowerCase() === tabHost;
          } catch {
            return false;
          }
        });

        if (!targetShortcut) {
          const cleanName = (activeTab.title || tabHost).trim().slice(0, 60);
          const created = await apiFetch('/api/shortcuts', {
            method: 'POST',
            body: JSON.stringify({
              nome: cleanName,
              url: activeTab.url,
              tipo: 'external',
              grupo: 'Geral',
              categoria: 'Cofre',
              is_principal: false,
            }),
          });
          targetShortcut = created.shortcut || created;
        }

        await apiFetch(`/api/credentials/shortcut/${targetShortcut.id}`, {
          method: 'PUT',
          body: JSON.stringify({
            scope: 'personal',
            login: found.login,
            password: found.password,
            comments: 'Capturado via extensão MAVTC',
          }),
        });
        return sendResponse({ ok: true, shortcutName: targetShortcut.nome });
      }

      if (msg.type === 'LOGOUT') {
        await clearSession();
        return sendResponse({ ok: true });
      }

      if (msg.type === 'GET_SHORTCUTS') {
        const data = await apiFetch('/api/shortcuts');
        const all = [...(data.principal || []), ...(data.personal || [])];
        const withCreds = all.filter(
          (s) => s.has_personal_credential || s.has_shared_credential
        );
        return sendResponse({ ok: true, shortcuts: withCreds });
      }

      if (msg.type === 'OPEN_AND_LOGIN') {
        const result = await handleOpenAndLogin(msg);
        return sendResponse(result);
      }

      if (msg.type === 'OPEN_TAB_GROUP') {
        const result = await handleOpenTabGroup(msg);
        return sendResponse(result);
      }

      if (msg.type === 'FILL_CURRENT_TAB') {
        const result = await handleFillCurrentTab(msg);
        return sendResponse(result);
      }

      return sendResponse({ ok: false, error: 'Ação desconhecida' });
    } catch (err) {
      return sendResponse({ ok: false, error: err?.message || 'Erro interno na extensão' });
    }
  })();

  return true;
});
