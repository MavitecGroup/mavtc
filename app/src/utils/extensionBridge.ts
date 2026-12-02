// Utilitário de comunicação entre o Portal Web MAVTC e a Extensão Auto-Login

export function listenExtensionPresence(onChange: (installed: boolean, authenticated?: boolean) => void) {
  const handleMessage = (event: MessageEvent) => {
    if (event.source !== window || event.origin !== window.location.origin) return;
    const data = event.data;
    if (!data || typeof data.type !== 'string') return;

    if (data.type === 'MAVTC_EXT_READY' || data.type === 'MAVTC_EXT_PONG') {
      onChange(true, Boolean(data.authenticated));
    }
  };

  window.addEventListener('message', handleMessage);
  window.postMessage({ type: 'MAVTC_EXT_PING' }, window.location.origin);

  return () => window.removeEventListener('message', handleMessage);
}

export function openShortcutWithExtension(
  shortcutId: number,
  url: string
): Promise<{ ok: boolean; error?: string }> {
  return new Promise((resolve) => {
    const requestId = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const timer = setTimeout(() => {
      window.removeEventListener('message', onResult);
      resolve({ ok: false, error: 'Tempo esgotado aguardando a extensão MAVTC.' });
    }, 3000);

    function onResult(event: MessageEvent) {
      if (event.source !== window || event.origin !== window.location.origin) return;
      const data = event.data;
      if (data?.type === 'MAVTC_EXT_LOGIN_RESULT' && data.requestId === requestId) {
        clearTimeout(timer);
        window.removeEventListener('message', onResult);
        resolve({ ok: Boolean(data.ok), error: data.error || undefined });
      }
    }

    window.addEventListener('message', onResult);
    window.postMessage(
      {
        type: 'MAVTC_EXT_OPEN_AND_LOGIN',
        requestId,
        shortcutId,
        url,
      },
      window.location.origin
    );
  });
}

export function openTabGroupWithExtension(
  tabs: Array<{ url: string; shortcutId?: number }>
): Promise<{ ok: boolean; count?: number; error?: string }> {
  return new Promise((resolve) => {
    const requestId = `tg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const timer = setTimeout(() => {
      window.removeEventListener('message', onResult);
      resolve({ ok: false, error: 'Tempo esgotado aguardando a extensão MAVTC.' });
    }, 1500);

    function onResult(event: MessageEvent) {
      if (event.source !== window || event.origin !== window.location.origin) return;
      const data = event.data;
      if (data?.type === 'MAVTC_EXT_TAB_GROUP_RESULT' && data.requestId === requestId) {
        clearTimeout(timer);
        window.removeEventListener('message', onResult);
        resolve({ ok: Boolean(data.ok), count: data.count, error: data.error || undefined });
      }
    }

    window.addEventListener('message', onResult);
    window.postMessage(
      {
        type: 'MAVTC_EXT_OPEN_TAB_GROUP',
        requestId,
        tabs,
      },
      window.location.origin
    );
  });
}

export function syncSessionToExtension(payload: {
  token: string;
  user: { id: string; tenantId: string; name: string; email: string; role?: string };
  serverUrl?: string;
}): Promise<{ ok: boolean }> {
  return new Promise((resolve) => {
    const requestId = `sync_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const timer = setTimeout(() => {
      window.removeEventListener('message', onResult);
      resolve({ ok: false });
    }, 1500);

    function onResult(event: MessageEvent) {
      if (event.source !== window || event.origin !== window.location.origin) return;
      const data = event.data;
      if (data?.type === 'MAVTC_EXT_SYNC_RESULT' && data.requestId === requestId) {
        clearTimeout(timer);
        window.removeEventListener('message', onResult);
        resolve({ ok: Boolean(data.ok) });
      }
    }

    window.addEventListener('message', onResult);
    window.postMessage(
      {
        type: 'MAVTC_EXT_SYNC_SESSION',
        requestId,
        token: payload.token,
        user: payload.user,
        serverUrl: payload.serverUrl || window.location.origin,
      },
      window.location.origin
    );
  });
}
