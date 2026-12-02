const loginSection = document.getElementById('loginSection');
const vaultSection = document.getElementById('vaultSection');
const logoutBtn = document.getElementById('logoutBtn');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const serverUrlInput = document.getElementById('serverUrl');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const userNameEl = document.getElementById('userName');
const serverBadgeEl = document.getElementById('serverBadge');
const searchInput = document.getElementById('searchInput');
const shortcutList = document.getElementById('shortcutList');
const statusMsg = document.getElementById('statusMsg');
const fillCurrentBtn = document.getElementById('fillCurrentBtn');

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

    const actionEl = document.createElement('span');
    actionEl.className = 'item-action';
    actionEl.textContent = 'Entrar →';

    info.appendChild(nameEl);
    info.appendChild(urlEl);
    row.appendChild(info);
    row.appendChild(actionEl);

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
    },
    (resp) => {
      if (chrome.runtime.lastError || !resp?.ok) {
        showError(resp?.error || chrome.runtime.lastError?.message || 'Falha ao autenticar');
        return;
      }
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

init();
