// Ponte segura entre o Portal Web MAVTC e o Service Worker da Extensão
(function () {
  if (window.__mavtcBridgeInjected) return;
  window.__mavtcBridgeInjected = true;

  const EXT_VERSION = chrome.runtime.getManifest()?.version || '1.0.0';

  // Anuncia para a página que a extensão está instalada
  window.postMessage({ type: 'MAVTC_EXT_READY', version: EXT_VERSION }, window.location.origin);

  window.addEventListener('message', (event) => {
    if (event.source !== window) return;
    if (event.origin !== window.location.origin) return;
    const data = event.data;
    if (!data || typeof data.type !== 'string') return;

    if (data.type === 'MAVTC_EXT_PING') {
      chrome.runtime.sendMessage({ type: 'PING' }, (resp) => {
        if (chrome.runtime.lastError) return;
        window.postMessage(
          {
            type: 'MAVTC_EXT_PONG',
            version: EXT_VERSION,
            authenticated: Boolean(resp?.authenticated),
          },
          window.location.origin
        );
      });
    }

    if (data.type === 'MAVTC_EXT_OPEN_AND_LOGIN') {
      chrome.runtime.sendMessage(
        {
          type: 'OPEN_AND_LOGIN',
          shortcutId: data.shortcutId,
          url: data.url,
          serverUrl: window.location.origin,
        },
        (resp) => {
          window.postMessage(
            {
              type: 'MAVTC_EXT_LOGIN_RESULT',
              requestId: data.requestId,
              ok: Boolean(resp?.ok),
              error: resp?.error || chrome.runtime.lastError?.message || null,
            },
            window.location.origin
          );
        }
      );
    }

    if (data.type === 'MAVTC_EXT_OPEN_TAB_GROUP') {
      chrome.runtime.sendMessage(
        {
          type: 'OPEN_TAB_GROUP',
          tabs: data.tabs || [],
        },
        (resp) => {
          window.postMessage(
            {
              type: 'MAVTC_EXT_TAB_GROUP_RESULT',
              requestId: data.requestId,
              ok: Boolean(resp?.ok),
              count: resp?.count || 0,
              error: resp?.error || chrome.runtime.lastError?.message || null,
            },
            window.location.origin
          );
        }
      );
    }

    if (data.type === 'MAVTC_EXT_SYNC_SESSION') {
      chrome.runtime.sendMessage(
        {
          type: 'SYNC_SESSION',
          token: data.token,
          user: data.user,
          serverUrl: window.location.origin,
        },
        (resp) => {
          window.postMessage(
            {
              type: 'MAVTC_EXT_SYNC_RESULT',
              requestId: data.requestId,
              ok: Boolean(resp?.ok),
            },
            window.location.origin
          );
        }
      );
    }
  });
})();
