// Engine de Auto-Login da Extensão MAVTC
// Suporta: HTML padrão, React/Vue/Angular, Código de Laboratório/Empresa/Convênio (DB, Alvaro Apoio, ERPs) e Login em múltiplas etapas (SPA ou reload)
window.__mavtcRunAutofill = function ({ login = '', password = '', extraCode = '', autoSubmit = true }) {
  if (window.__mavtcAutofillRunning) return { ok: true, skipped: 'already_running' };
  window.__mavtcAutofillRunning = true;

  const STATE_KEY = `mavtc_autofill_state_${window.location.origin}`;
  const ATTEMPT_KEY = `mavtc_autofill_attempts_${window.location.origin}`;
  const MAX_ATTEMPTS_PER_SESSION = 4;

  function loadState() {
    try {
      const raw = sessionStorage.getItem(STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() - (parsed.ts || 0) < 30000) {
          return parsed;
        }
      }
    } catch {}
    return { filledCode: false, filledLogin: false, filledPassword: false, ts: Date.now() };
  }

  function saveState(st) {
    try {
      sessionStorage.setItem(STATE_KEY, JSON.stringify({ ...st, ts: Date.now() }));
    } catch {}
  }

  try {
    const rawCount = sessionStorage.getItem(ATTEMPT_KEY);
    const count = rawCount ? parseInt(rawCount, 10) : 0;
    if (count >= MAX_ATTEMPTS_PER_SESSION) {
      window.__mavtcAutofillRunning = false;
      return { ok: false, error: 'Limite de tentativas automáticas atingido nesta aba.' };
    }
    sessionStorage.setItem(ATTEMPT_KEY, String(count + 1));
  } catch {}

  function isVisible(el) {
    if (!el || el.disabled || el.readOnly) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function getFieldText(el) {
    let labelText = '';
    if (el.id) {
      try {
        const lbl = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (lbl) labelText += ' ' + (lbl.innerText || '');
      } catch {}
    }
    const parentLabel = el.closest('label');
    if (parentLabel) labelText += ' ' + (parentLabel.innerText || '');

    const prev = el.previousElementSibling;
    if (prev && (prev.innerText || '').length < 80) {
      labelText += ' ' + (prev.innerText || '');
    }

    const group = el.closest('.form-group, .input-group, .field, .form-field, .MuiFormControl-root');
    if (group) {
      const lbl = group.querySelector('label, .label, span');
      if (lbl && (lbl.innerText || '').length < 80) {
        labelText += ' ' + (lbl.innerText || '');
      }
    }

    return `${el.name || ''} ${el.id || ''} ${el.placeholder || ''} ${el.title || ''} ${el.getAttribute('data-placeholder') || ''} ${el.autocomplete || ''} ${el.getAttribute('aria-label') || ''} ${labelText}`.toLowerCase();
  }

  function setNativeValue(el, value) {
    if (!el || value === undefined || value === null) return;
    el.focus();
    const proto =
      el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
    const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
    if (descriptor && descriptor.set) {
      descriptor.set.call(el, value);
    } else {
      el.value = value;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
    el.dispatchEvent(new Event('blur', { bubbles: true }));
  }

  function findPasswordInput() {
    const inputs = Array.from(document.querySelectorAll('input[type="password"]'));
    return inputs.find(isVisible) || null;
  }

  function getTextCandidates(excludeEls = []) {
    return Array.from(
      document.querySelectorAll(
        'input[type="email"], input[type="text"], input[type="number"], input[type="tel"], input:not([type])'
      )
    ).filter((el) => isVisible(el) && !excludeEls.includes(el));
  }

  const CODE_REGEX = /codigo|código|cod\b|cod_|txtcod|lab|laboratorio|laboratório|empresa|filial|unidade|cliente|tenant|posto|convenio|convênio|apoio|entidade|estabelecimento|grupo|licenca|licença|dominio|domínio/;
  const LOGIN_REGEX = /username|email|e-mail|login|user|usuario|usuário|cpf|cnpj|documento|doc\b|conta|account|matricula|matrícula|acesso/;

  function findCodeInput(passwordEl, excludeEls = []) {
    if (!extraCode) return null;
    const candidates = getTextCandidates(excludeEls).filter((el) => el.type !== 'email');
    if (candidates.length === 0) return null;

    const scored = candidates
      .map((el) => {
        const attrs = getFieldText(el);
        let score = 0;
        if (CODE_REGEX.test(attrs)) score += 10;
        if (LOGIN_REGEX.test(attrs)) score -= 4;
        if (/search|busca|pesquisa|filtro/.test(attrs)) score -= 12;
        return { el, score };
      })
      .sort((a, b) => b.score - a.score);

    if (scored[0] && scored[0].score > 0) {
      return scored[0].el;
    }

    // Se houver 2+ campos de texto visíveis (ex: Código + Usuário + Senha) e nenhum bateu regex, o 1º é o Código
    if (candidates.length >= 2) {
      return candidates[0];
    }

    // Etapa inicial só com 1 campo visível (antes da tela de login/senha): se não for explicitamente e-mail/usuário, é o Código
    if (!passwordEl && candidates.length === 1) {
      const attrs = getFieldText(candidates[0]);
      if (!/e-mail|email|username/.test(attrs)) {
        return candidates[0];
      }
    }

    return null;
  }

  function findLoginInput(passwordEl, excludeEls = []) {
    const candidates = getTextCandidates(excludeEls).filter((el) => {
      if (extraCode && el.value && el.value.trim() === extraCode.trim()) return false;
      const attrs = getFieldText(el);
      if (/search|busca|pesquisa|filtro|captcha/.test(attrs)) return false;
      return true;
    });
    if (candidates.length === 0) return null;

    // Regra principal: quando há campo de senha, o campo visível imediatamente acima dele
    // (ordem visual/DOM) é quase sempre o campo de Login / E-mail / Usuário / CPF.
    if (passwordEl) {
      const allInputs = Array.from(document.querySelectorAll('input')).filter(
        (el) => isVisible(el) && !excludeEls.includes(el)
      );
      const pwdIdx = allInputs.indexOf(passwordEl);
      for (let i = pwdIdx - 1; i >= 0; i--) {
        const candidate = allInputs[i];
        if (!['text', 'email', 'tel', 'number', ''].includes(candidate.type)) continue;
        if (extraCode && candidate.value && candidate.value.trim() === extraCode.trim()) continue;
        const attrs = getFieldText(candidate);
        if (/search|busca|pesquisa|filtro|captcha/.test(attrs)) continue;
        // Evita pegar o campo de Código se ele ainda estiver visível na tela
        if (extraCode && CODE_REGEX.test(attrs) && !LOGIN_REGEX.test(attrs)) continue;
        return candidate;
      }
    }

    const scored = candidates
      .map((el) => {
        const attrs = getFieldText(el);
        let score = 0;
        if (el.type === 'email') score += 8;
        if (LOGIN_REGEX.test(attrs)) score += 6;
        return { el, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored[0]?.el || candidates[0] || null;
  }

  function findSubmitButton(contextEl) {
    const form = contextEl?.closest('form');
    const scope = form || document;
    const buttons = Array.from(
      scope.querySelectorAll('button, input[type="submit"], input[type="button"], a.btn, [role="button"]')
    ).filter(isVisible);

    const submitTyped = buttons.find((b) => b.type === 'submit');
    if (submitTyped) return submitTyped;

    const actionRegex = /entrar|login|acessar|avancar|avançar|proximo|próximo|continuar|sign in|log in|next|submit|confirmar|validar|prosseguir/i;
    const matched = buttons.find((b) => {
      const label = `${b.innerText || ''} ${b.value || ''} ${b.getAttribute('aria-label') || ''}`.trim();
      return actionRegex.test(label);
    });
    if (matched) return matched;

    return buttons[0] || null;
  }

  function submitForm(anchorEl) {
    if (!autoSubmit || !anchorEl) return;
    const btn = findSubmitButton(anchorEl);
    setTimeout(() => {
      if (btn) {
        btn.click();
      } else {
        const form = anchorEl.closest('form');
        if (form) form.requestSubmit ? form.requestSubmit() : form.submit();
      }
    }, 220);
  }

  const state = loadState();

  function processCurrentStep() {
    const pwdEl = findPasswordInput();

    // Regra estrita: se o atalho possui Código (extraCode) e ele ainda não foi preenchido,
    // e ainda NÃO há campo de senha visível na tela, esta etapa é exclusivamente do Código!
    if (extraCode && !state.filledCode && !pwdEl) {
      const codeEl = findCodeInput(null, []) || getTextCandidates([])[0] || null;
      if (codeEl) {
        setNativeValue(codeEl, extraCode);
        state.filledCode = true;
        saveState(state);
        submitForm(codeEl);
        return { didFillSomething: true, allDone: false };
      }
      return { didFillSomething: false, allDone: false };
    }

    const codeEl = extraCode && !state.filledCode ? findCodeInput(pwdEl, pwdEl ? [pwdEl] : []) : null;
    const exclude = [pwdEl, codeEl].filter(Boolean);
    const loginEl = !state.filledLogin ? findLoginInput(pwdEl, exclude) : null;

    let didFillSomething = false;
    let anchor = null;

    if (codeEl && extraCode && !state.filledCode) {
      setNativeValue(codeEl, extraCode);
      state.filledCode = true;
      didFillSomething = true;
      anchor = codeEl;
    }

    if (loginEl && login && !state.filledLogin) {
      setNativeValue(loginEl, login);
      state.filledLogin = true;
      didFillSomething = true;
      anchor = loginEl;
    }

    if (pwdEl && password && !state.filledPassword) {
      setNativeValue(pwdEl, password);
      state.filledPassword = true;
      didFillSomething = true;
      anchor = pwdEl;
    }

    if (didFillSomething && anchor) {
      saveState(state);
      submitForm(anchor);
    }

    const allDone =
      (!extraCode || state.filledCode) &&
      (!login || state.filledLogin) &&
      (!password || state.filledPassword);

    return { didFillSomething, allDone };
  }

  const first = processCurrentStep();
  if (first.allDone) {
    window.__mavtcAutofillRunning = false;
    return { ok: true, mode: 'immediate' };
  }

  // Observa mudanças no DOM para etapas seguintes em SPAs (ex: Código do Lab -> Avançar -> Usuário/Senha)
  let stepTimeout = null;
  const observer = new MutationObserver(() => {
    if (stepTimeout) clearTimeout(stepTimeout);
    stepTimeout = setTimeout(() => {
      const res = processCurrentStep();
      if (res.allDone) {
        observer.disconnect();
        window.__mavtcAutofillRunning = false;
      }
    }, 280);
  });

  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
  });

  setTimeout(() => {
    observer.disconnect();
    window.__mavtcAutofillRunning = false;
  }, 12000);

  return { ok: true, mode: 'multi_step_watching' };
};
