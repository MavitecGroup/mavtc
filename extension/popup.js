const loginSection = document.getElementById('loginSection');
const vaultSection = document.getElementById('vaultSection');
const logoutBtn = document.getElementById('logoutBtn');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const serverUrlInput = document.getElementById('serverUrl');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const totpGroup = document.getElementById('totpGroup');
const totpInput = document.getElementById('totpCode');
const userNameEl = document.getElementById('userName');
const serverBadgeEl = document.getElementById('serverBadge');
const searchInput = document.getElementById('searchInput');
const shortcutList = document.getElementById('shortcutList');
const statusMsg = document.getElementById('statusMsg');
const fillCurrentBtn = document.getElementById('fillCurrentBtn');
const captureTabBtn = document.getElementById('captureTabBtn');
const genPwdBtn = document.getElementById('genPwdBtn');

let allShortcuts = [];
let matchedCurrentShortcut = null;

function showError(msg) {
  loginError.textContent = msg;
  loginError.classList.remove('hidden');
}

function showStatus(msg, isError = false) {
  statusMsg.textContent = msg;
  statusMsg.classList.remove('hidden');
  statusMsg.style.background = isError ? 'rgba(244,63,94,0.15)' : 'rgba(16,185,129,0.15)';
  statusMsg.style.borderColor = isError ? 'rgba(244,63,94,0.35)' : 'rgba(16,185,129,0.3)';
  statusMsg.style.color = isError ? '#fda4af' : '#6ee7b7';
}

function getDomain(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return '';
  }
}

function generateStrongPassword(length = 18) {
  const pools = [
    'ABCDEFGHJKLMNPQRSTUVWXYZ',
    'abcdefghijkmnopqrstuvwxyz',
    '23456789',
    '!@#$%&*-_=+?',
  ];
  const all = pools.join('');
  const rand = (max) => {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % max;
  };
  const chars = pools.map((p) => p[rand(p.length)]);
  while (chars.length < length) chars.push(all[rand(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

function copyFieldFromVault(shortcut, field) {
  chrome.runtime.sendMessage({ type: 'GET_CREDENTIAL', shortcutId: shortcut.id }, async (resp) => {
    if (chrome.runtime.lastError || !resp?.ok) {
      showStatus(resp?.error || 'Erro ao buscar credencial', true);
      return;
    }
    const c = resp.credential || {};
    const val =
      field === 'login' ? c.login : field === 'password' ? c.password : c.totpCode;
    if (!val) {
      showStatus(
        field === 'totp' ? 'Sem código 2FA cadastrado neste atalho.' : `Campo ${field} vazio.`,
        true
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(val);
      const label = field === 'login' ? 'Usuário' : field === 'password' ? 'Senha' : `2FA (${val})`;
      showStatus(`${label} de ${shortcut.nome} copiado!`);
    } catch {
      showStatus('Não foi possível copiar para a área de transferência.', true);
    }
  });
}

function renderList(filter = '') {
  const q = filter.trim().toLowerCase();
  const filtered = allShortcuts.filter(
    (s) =>
      (s.nome || '').toLowerCase().includes(q) ||
      (s.url || '').toLowerCase().includes(q)
  );

  shortcutList.textContent = '';
  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'Nenhum atalho com senha salva encontrado.';
    shortcutList.appendChild(empty);
    return;
  }

  for (const s of filtered) {
    const row = document.createElement('div');
    row.className = 'item';

    const info = document.createElement('div');
    info.className = 'item-info';

    const nameEl = document.createElement('div');
    nameEl.className = 'item-name';
    nameEl.textContent = s.nome || 'Sem nome';

    const urlEl = document.createElement('div');
    urlEl.className = 'item-url';
    urlEl.textContent = getDomain(s.url) || s.url || '';

    info.appendChild(nameEl);
    info.appendChild(urlEl);

    const actions = document.createElement('div');
    actions.className = 'item-actions';

    const copyUserBtn = document.createElement('button');
    copyUserBtn.type = 'button';
    copyUserBtn.className = 'mini-btn';
    copyUserBtn.title = 'Copiar Usuário';
    copyUserBtn.textContent = '👤';
    copyUserBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      copyFieldFromVault(s, 'login');
    });

    const copyPassBtn = document.createElement('button');
    copyPassBtn.type = 'button';
    copyPassBtn.className = 'mini-btn';
    copyPassBtn.title = 'Copiar Senha';
    copyPassBtn.textContent = '🔑';
    copyPassBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      copyFieldFromVault(s, 'password');
    });

    const copyTotpBtn = document.createElement('button');
    copyTotpBtn.type = 'button';
    copyTotpBtn.className = 'mini-btn';
    copyTotpBtn.title = 'Copiar Código 2FA (TOTP)';
    copyTotpBtn.textContent = '🛡️';
    copyTotpBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      copyFieldFromVault(s, 'totp');
    });

    const actionEl = document.createElement('span');
    actionEl.className = 'item-action';
    actionEl.textContent = 'Entrar →';

    actions.appendChild(copyUserBtn);
    actions.appendChild(copyPassBtn);
    actions.appendChild(copyTotpBtn);
    actions.appendChild(actionEl);

    row.appendChild(info);
    row.appendChild(actions);

    row.addEventListener('click', () => {
      showStatus(`Abrindo ${s.nome || 'aplicativo'}...`);
      chrome.runtime.sendMessage(
        { type: 'OPEN_AND_LOGIN', shortcutId: s.id, url: s.url },
        (resp) => {
          if (chrome.runtime.lastError || !resp?.ok) {
            showStatus(
              resp?.error || chrome.runtime.lastError?.message || 'Erro ao abrir aplicativo',
              true
            );
          } else {
            window.close();
          }
        }
      );
    });
    shortcutList.appendChild(row);
  }
}

async function detectActiveTabMatch() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const activeHost = getDomain(tab?.url || '');
  if (!activeHost) return;

  matchedCurrentShortcut =
    allShortcuts.find((s) => {
      const h = getDomain(s.url);
      return h && (h === activeHost || activeHost.endsWith('.' + h) || h.endsWith('.' + activeHost));
    }) || null;

  if (matchedCurrentShortcut) {
    fillCurrentBtn.textContent = `⚡ Preencher Aba Atual (${matchedCurrentShortcut.nome})`;
    fillCurrentBtn.classList.remove('hidden');
  } else {
    fillCurrentBtn.classList.add('hidden');
  }
}

async function loadVault() {
  chrome.runtime.sendMessage({ type: 'GET_SHORTCUTS' }, async (resp) => {
    if (chrome.runtime.lastError || !resp?.ok) {
      showStatus(
        resp?.error || chrome.runtime.lastError?.message || 'Erro ao carregar atalhos',
        true
      );
      return;
    }
    allShortcuts = resp.shortcuts || [];
    renderList(searchInput.value);
    await detectActiveTabMatch();
  });
}

function init() {
  chrome.runtime.sendMessage({ type: 'PING' }, (resp) => {
    if (!chrome.runtime.lastError && resp?.authenticated) {
      loginSection.classList.add('hidden');
      vaultSection.classList.remove('hidden');
      logoutBtn.classList.remove('hidden');
      userNameEl.textContent = resp.user?.name || resp.user?.email || 'Conectado';
      serverBadgeEl.textContent = getDomain(resp.serverUrl) || 'MAVTC';
      loadVault();
    } else {
      vaultSection.classList.add('hidden');
      logoutBtn.classList.add('hidden');
      loginSection.classList.remove('hidden');
    }
  });
}

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  loginError.classList.add('hidden');

  const serverUrl = serverUrlInput.value.trim();
  if (!serverUrl.startsWith('https://')) {
    showError('Por segurança, informe uma URL iniciada com https://');
    return;
  }

  chrome.runtime.sendMessage(
    {
      type: 'LOGIN',
      serverUrl,
      email: emailInput.value.trim(),
      password: passwordInput.value,
      totpCode: totpInput.value.trim(),
    },
    (resp) => {
      if (resp?.requires2FA) {
        totpGroup.classList.remove('hidden');
        totpInput.focus();
        showError(resp.error || 'Informe o código 2FA de 6 dígitos.');
        return;
      }
      if (chrome.runtime.lastError || !resp?.ok) {
        showError(resp?.error || chrome.runtime.lastError?.message || 'Falha ao autenticar');
        return;
      }
      totpInput.value = '';
      totpGroup.classList.add('hidden');
      init();
    }
  );
});

logoutBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'LOGOUT' }, () => init());
});

searchInput.addEventListener('input', () => renderList(searchInput.value));

fillCurrentBtn.addEventListener('click', () => {
  if (!matchedCurrentShortcut) return;
  showStatus(`Preenchendo ${matchedCurrentShortcut.nome}...`);
  chrome.runtime.sendMessage(
    { type: 'FILL_CURRENT_TAB', shortcutId: matchedCurrentShortcut.id },
    (resp) => {
      if (chrome.runtime.lastError || !resp?.ok) {
        showStatus(
          resp?.error || chrome.runtime.lastError?.message || 'Erro ao preencher aba atual',
          true
        );
      } else {
        window.close();
      }
    }
  );
});

captureTabBtn.addEventListener('click', () => {
  showStatus('Capturando login preenchido na aba...');
  chrome.runtime.sendMessage({ type: 'CAPTURE_ACTIVE_TAB' }, (resp) => {
    if (chrome.runtime.lastError || !resp?.ok) {
      showStatus(
        resp?.error || chrome.runtime.lastError?.message || 'Não foi possível capturar login',
        true
      );
      return;
    }
    showStatus(`Credencial salva em "${resp.shortcutName}"!`);
    loadVault();
  });
});

genPwdBtn.addEventListener('click', async () => {
  const pwd = generateStrongPassword(18);
  try {
    await navigator.clipboard.writeText(pwd);
    showStatus('Senha forte (18 caracteres) gerada e copiada!');
  } catch {
    showStatus(`Senha gerada: ${pwd}`);
  }
});

init();
