/* Spark is a public-site AI guide. Conversation state stays in this module only. */
const MAX_MESSAGE = 1800;
const MAX_TURNS = 20;
const MAX_HISTORY = 10;
const MAX_HISTORY_CHARS = 12000;
const MAX_REPLY = 20000;
const REQUEST_TIMEOUT = 60000;
const STATUS_TIMEOUT = 8000;
const session = { turns: [], draft: '', open: false, conversationId: globalThis.crypto?.randomUUID?.() || String(Date.now()) };
let disposeActive = () => {};
let nextTurnId = 1;

const COPY = {
  zh: {
    launch: 'Ask Me Anything', open: 'Ask Me Anything · 打开网站 AI 向导', close: '关闭聊天',
    title: 'Ask Me Anything', subtitle: '网站 AI 向导', clear: '清空对话',
    welcome: '从一个好问题开始。',
    welcomeReady: '一起看看项目里的问题、取舍与证据。',
    welcomePreview: '先看看公开案例；连接模型后，可以直接向我提问。',
    checking: '正在检查连接', ready: '可以开始对话', unavailable: '尚未连接', connectionError: '连接暂不可用',
    notConnected: 'AI 对话尚未开放。你可以先浏览下方的项目与文章。',
    unavailableTemporary: '暂时无法连接模型。你仍可查看公开案例，或重新检查连接。',
    checkAgain: '重新检查', checkingDetail: '正在检查模型连接；公开案例可以直接浏览。',
    questions: '可以这样问', sources: '参考来源', publicSources: '公开案例入口',
    suggestions: ['高德项目里，规则和模型如何分工？', 'Agent Monitorability 的主要发现是什么？', '哪些经历体现了她的产品判断？'],
    publicLinks: [['Alibaba · Cipher', '/projects/amap/'], ['Agent Monitorability', '/projects/monitorability/'], ['经历与教育', '/experience/']],
    input: '向网站 AI 向导提问', placeholder: '你想了解哪段经历或哪个项目？', placeholderOffline: '可以先写下问题，等待模型连接',
    send: '发送', stop: '停止', thinking: '正在结合公开资料整理回答…',
    user: '你', assistant: 'AI 向导', retry: '重试',
    stopped: '已停止等待这次回复。你可以重试，或继续提问。',
    timeout: '等待回复超时。这次没有收到完整回答，可以稍后重试。',
    failed: '这次没有收到可用回复。请稍后重试，或直接打开相关案例。',
    rateLimited: '请求暂时较多，请稍等片刻再试。',
    invalid: '问题未能发送，请缩短或调整内容后重试。',
    tooLong: '请将问题控制在 1,800 字以内。',
    footer: 'AI 回复可能不准确，请结合来源核对。',
    composerNote: 'Enter 发送 · Shift + Enter 换行', busyNote: '可以停止等待；下一条问题会保留在输入框。',
    offlineNote: '模型连接后即可发送。',
    cleared: '对话已清空。',
  },
  en: {
    launch: 'Ask Me Anything', open: 'Ask Me Anything · Open the site AI guide', close: 'Close chat',
    title: 'Ask Me Anything', subtitle: 'Site AI guide', clear: 'Clear conversation',
    welcome: 'Start with a good question.',
    welcomeReady: 'Explore the problems, trade-offs, and evidence behind the work.',
    welcomePreview: 'Browse the public cases first. You can ask me directly once a model is connected.',
    checking: 'Checking connection', ready: 'Ready to chat', unavailable: 'Not connected', connectionError: 'Connection unavailable',
    notConnected: 'AI chat is not available yet. Explore the projects and writing below.',
    unavailableTemporary: 'The model is temporarily unreachable. You can still browse public cases or check the connection again.',
    checkAgain: 'Check again', checkingDetail: 'Checking the model connection. Public case studies are available below.',
    questions: 'Try a question', sources: 'Sources', publicSources: 'Public case studies',
    suggestions: ['How did the Alibaba project divide work between rules and models?', 'What did the Agent Monitorability study find?', 'Which experiences show her product judgment?'],
    publicLinks: [['Alibaba · Cipher', '/projects/amap/'], ['Agent Monitorability', '/projects/monitorability/'], ['Experience & education', '/experience/']],
    input: 'Ask the site AI guide a question', placeholder: 'What would you like to know about the work?', placeholderOffline: 'Draft a question while the model is disconnected',
    send: 'Send', stop: 'Stop', thinking: 'Putting together an answer from the public material…',
    user: 'You', assistant: 'AI guide', retry: 'Retry',
    stopped: 'Stopped waiting for this reply. Retry it or ask another question.',
    timeout: 'The reply timed out. No complete answer was received; you can try again later.',
    failed: 'No usable reply was received. Try again later or open the related case study.',
    rateLimited: 'There are too many requests right now. Please wait a moment and try again.',
    invalid: 'The question could not be sent. Try shortening or adjusting it.',
    tooLong: 'Please keep your question within 1,800 characters.',
    footer: 'AI replies can be inaccurate. Check the linked sources.',
    composerNote: 'Enter to send · Shift + Enter for a new line', busyNote: 'You can stop waiting. Your next question will stay in the input.',
    offlineNote: 'Sending becomes available when a model is connected.',
    cleared: 'Conversation cleared.',
  },
};

const PORTRAIT = '<img class="lwa-portrait" src="/assets/assistant-avatar.png" width="128" height="128" alt="" decoding="async" draggable="false">';
const ICONS = {
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  clear: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>',
  send: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>',
};

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function requestHistory() {
  const pairs = [];
  let length = 0;
  for (let index = session.turns.length - 1; index >= 0; index--) {
    const turn = session.turns[index];
    if (turn.status !== 'complete') continue;
    const user = turn.message.slice(0, MAX_MESSAGE);
    const assistant = turn.reply.slice(0, 6000);
    if ((pairs.length + 1) * 2 > MAX_HISTORY || length + user.length + assistant.length > MAX_HISTORY_CHARS) break;
    pairs.unshift([{ role: 'user', content: user }, { role: 'assistant', content: assistant }]);
    length += user.length + assistant.length;
  }
  return pairs.flat();
}

function safeSources(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  return value.slice(0, 8).flatMap(source => {
    if (!source || typeof source.title !== 'string' || typeof source.url !== 'string' || source.url.length > 2048) return [];
    try {
      const url = new URL(source.url, window.location.origin);
      if (url.username || url.password || (url.protocol !== 'https:' && !(url.protocol === 'http:' && url.origin === window.location.origin))) return [];
      if (url.origin === window.location.origin && /^\/(?:api|studio)(?:\/|$)/i.test(url.pathname)) return [];
      if (seen.has(url.href)) return [];
      const title = source.title.trim().slice(0, 160);
      if (!title) return [];
      seen.add(url.href);
      return [{ title, url: url.href }];
    } catch { return []; }
  });
}

export function initAssistant(language = 'zh') {
  const reopen = session.open;
  disposeActive();
  disposeActive = () => {};
  if (typeof window === 'undefined' || typeof document === 'undefined' || !document.body || typeof document.createElement !== 'function') return disposeActive;
  document.getElementById('lw-assistant-root')?.__lwaCleanup?.();

  const lang = language === 'en' ? 'en' : 'zh';
  const copy = COPY[lang];
  const listeners = [];
  const root = createElement('div', 'lwa-root');
  root.id = 'lw-assistant-root';
  root.lang = lang === 'zh' ? 'zh-CN' : 'en';
  root.dataset.language = lang;
  root.dataset.open = 'false';
  root.setAttribute('data-cms-ignore', '');
  // All markup here is a fixed UI template. User/model text only enters text nodes.
  root.innerHTML = '<div class="lwa-backdrop" hidden aria-hidden="true"></div><button class="lwa-launcher" id="lwa-launcher" type="button" aria-controls="lwa-panel" aria-expanded="false"><span class="lwa-launcher-label"></span><span class="lwa-launcher-portrait">' + PORTRAIT + '</span></button><section class="lwa-panel" id="lwa-panel" role="dialog" aria-modal="true" aria-labelledby="lwa-title" tabindex="-1" hidden><header class="lwa-header"><div class="lwa-identity"><span class="lwa-avatar">' + PORTRAIT + '</span><div><h2 class="lwa-title" id="lwa-title"></h2><div class="lwa-status-row" data-status="checking"><span class="lwa-status-dot" aria-hidden="true"></span><span class="lwa-status-text" role="status" aria-live="polite"></span></div></div></div><div class="lwa-header-actions"><button class="lwa-icon-button lwa-clear" type="button">' + ICONS.clear + '</button><button class="lwa-icon-button lwa-close" type="button">' + ICONS.close + '</button></div></header><div class="lwa-availability" role="status" aria-live="polite"><p></p><button class="lwa-connection-retry" type="button" hidden></button></div><div class="lwa-conversation" role="log" aria-live="polite" aria-relevant="additions text" aria-label="Conversation"></div><form class="lwa-composer"><label class="lwa-input-label" for="lwa-input"></label><textarea class="lwa-input" id="lwa-input" rows="2" maxlength="1800" enterkeyhint="send" aria-describedby="lwa-composer-note lwa-char-count"></textarea><div class="lwa-composer-footer"><div><p class="lwa-composer-note" id="lwa-composer-note"></p><span class="lwa-count" id="lwa-char-count">0 / 1800</span></div><div class="lwa-tools"><button class="lwa-stop" type="button" hidden></button><button class="lwa-send" type="submit">' + ICONS.send + '<span></span></button></div></div></form><p class="lwa-footer-note"></p><span class="lwa-live-announcement" role="status" aria-live="polite"></span></section>';
  document.body.append(root);

  const find = selector => root.querySelector(selector);
  const launcher = find('.lwa-launcher');
  const panel = find('.lwa-panel');
  const backdrop = find('.lwa-backdrop');
  const input = find('.lwa-input');
  const sendButton = find('.lwa-send');
  const stopButton = find('.lwa-stop');
  const clearButton = find('.lwa-clear');
  const closeButton = find('.lwa-close');
  const conversation = find('.lwa-conversation');
  const availabilityBox = find('.lwa-availability');
  const connectionRetry = find('.lwa-connection-retry');
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)') || { matches: false };
  let disposed = false;
  let opened = false;
  let availability = 'checking';
  let lastStatusCheck = 0;
  let statusController = null;
  let statusVersion = 0;
  let statusTimer = null;
  let activeRequest = null;
  let previousFocus = null;
  let background = [];
  let overflowSnapshot = null;
  let placementFrame = null;
  let motionEnabled = !document.body.classList.contains('motion-paused');
  let footerObserver = null;

  const listen = (target, event, callback, options) => {
    target?.addEventListener?.(event, callback, options);
    listeners.push(() => target?.removeEventListener?.(event, callback, options));
  };
  const setText = (selector, text) => { find(selector).textContent = text; };
  setText('.lwa-launcher-label', copy.launch);
  setText('.lwa-title', copy.title);
  setText('.lwa-input-label', copy.input);
  setText('.lwa-send span', copy.send);
  setText('.lwa-stop', copy.stop);
  setText('.lwa-footer-note', copy.footer);
  setText('.lwa-connection-retry', copy.checkAgain);
  launcher.setAttribute('aria-label', copy.open);
  closeButton.setAttribute('aria-label', copy.close);
  clearButton.setAttribute('aria-label', copy.clear);
  conversation.setAttribute('aria-label', lang === 'zh' ? '与网站 AI 向导的对话' : 'Conversation with the site AI guide');
  input.value = session.draft.slice(0, MAX_MESSAGE);

  function motionAllowed() {
    return motionEnabled && !reducedMotion.matches && !document.body.classList.contains('motion-paused');
  }
  function updateMotion() {
    root.dataset.motion = motionAllowed() ? 'on' : 'off';
  }
  function updateControls() {
    const busy = !!activeRequest;
    const message = input.value.trim();
    sendButton.disabled = busy || availability !== 'ready' || !message || message.length > MAX_MESSAGE;
    sendButton.hidden = busy;
    stopButton.hidden = !busy;
    clearButton.disabled = !session.turns.length && !input.value;
    input.placeholder = availability === 'ready' ? copy.placeholder : copy.placeholderOffline;
    find('.lwa-count').textContent = input.value.length + ' / ' + MAX_MESSAGE;
    find('.lwa-composer-note').textContent = busy ? copy.busyNote : availability === 'ready' ? copy.composerNote : copy.offlineNote;
    root.dataset.busy = String(busy);
    panel.setAttribute('aria-busy', String(busy));
    conversation.querySelectorAll('[data-retry-turn]').forEach(button => { button.disabled = busy || availability !== 'ready'; });
  }
  function updateAvailability() {
    root.dataset.availability = availability;
    find('.lwa-status-row').dataset.status = availability;
    find('.lwa-status-text').textContent = copy[availability === 'error' ? 'connectionError' : availability];
    availabilityBox.hidden = availability === 'ready';
    availabilityBox.querySelector('p').textContent = availability === 'checking' ? copy.checkingDetail : availability === 'unavailable' ? copy.notConnected : copy.unavailableTemporary;
    connectionRetry.hidden = availability === 'ready' || availability === 'checking';
    const welcomeCopy = find('.lwa-welcome-copy');
    if (welcomeCopy) welcomeCopy.textContent = availability === 'ready' ? copy.welcomeReady : copy.welcomePreview;
    updateControls();
  }
  async function checkAvailability() {
    if (disposed) return;
    const version = ++statusVersion;
    statusController?.abort();
    clearTimeout(statusTimer);
    const controller = new AbortController();
    statusController = controller;
    statusTimer = setTimeout(() => controller.abort(), STATUS_TIMEOUT);
    availability = 'checking';
    updateAvailability();
    try {
      const response = await fetch('https://luanfeng-portfolio.luanfengwei.workers.dev/api/assistant/status', { method: 'GET', credentials: 'omit', cache: 'no-store', redirect: 'error', headers: { Accept: 'application/json' }, signal: controller.signal });
      let value = null;
      try { value = await response.json(); } catch { /* Static previews may return an HTML 404. */ }
      if (disposed || version !== statusVersion) return;
      if (response.status === 404 || value?.available === false) availability = 'unavailable';
      else if (response.ok && value?.available === true) availability = 'ready';
      else availability = 'error';
    } catch {
      if (disposed || version !== statusVersion) return;
      availability = 'error';
    } finally {
      if (!disposed && version === statusVersion) {
        clearTimeout(statusTimer);
        statusTimer = null;
        statusController = null;
        lastStatusCheck = Date.now();
        updateAvailability();
      }
    }
  }

  function sourceList(sources) {
    if (!sources.length) return null;
    const group = createElement('div', 'lwa-source-group');
    group.append(createElement('span', 'lwa-source-label', copy.sources));
    const list = createElement('ul', 'lwa-sources');
    for (const source of sources) {
      const item = createElement('li');
      const link = createElement('a', '', source.title);
      link.href = source.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.append(link);
      list.append(item);
    }
    group.append(list);
    return group;
  }
  function message(role, text) {
    const article = createElement('article', 'lwa-message');
    article.dataset.role = role;
    article.append(createElement('span', 'lwa-message-label', role === 'user' ? copy.user : copy.assistant));
    const content = createElement('div', 'lwa-message-content');
    content.append(createElement('p', 'lwa-message-text', text));
    article.append(content);
    return article;
  }
  function welcome() {
    const node = createElement('div', 'lwa-welcome');
    node.append(createElement('h3', 'lwa-welcome-title', copy.welcome));
    node.append(createElement('p', 'lwa-welcome-copy', availability === 'ready' ? copy.welcomeReady : copy.welcomePreview));
    const suggestions = createElement('div', 'lwa-suggestions');
    suggestions.setAttribute('aria-label', copy.questions);
    copy.suggestions.forEach((question, index) => {
      const button = createElement('button', 'lwa-suggestion', question);
      button.type = 'button';
      button.dataset.questionIndex = String(index);
      suggestions.append(button);
    });
    node.append(suggestions);
    const links = createElement('div', 'lwa-public-links');
    links.setAttribute('aria-label', copy.publicSources);
    for (const [label, url] of copy.publicLinks) {
      const link = createElement('a', '', label);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links.append(link);
    }
    node.append(links);
    return node;
  }
  function renderConversation(scroll = true) {
    if (disposed) return;
    const fragment = document.createDocumentFragment();
    fragment.append(welcome());
    for (const turn of session.turns) {
      fragment.append(message('user', turn.message));
      if (turn.status === 'complete') {
        const reply = message('assistant', turn.reply);
        const sources = sourceList(turn.sources || []);
        if (sources) reply.querySelector('.lwa-message-content').append(sources);
        fragment.append(reply);
      } else {
        const state = createElement('div', 'lwa-response-state');
        state.dataset.state = turn.status;
        state.dataset.turnId = String(turn.id);
        if (turn.status === 'pending') {
          const dots = createElement('span', 'lwa-thinking-dots');
          dots.setAttribute('aria-hidden', 'true');
          for (let index = 0; index < 3; index++) dots.append(createElement('i'));
          state.append(dots, createElement('p', '', copy.thinking));
        } else {
          state.append(createElement('p', '', turn.status === 'stopped' ? copy.stopped : copy[turn.errorKey] || copy.failed));
          const retry = createElement('button', 'lwa-state-action', copy.retry);
          retry.type = 'button';
          retry.dataset.retryTurn = String(turn.id);
          retry.disabled = !!activeRequest || availability !== 'ready';
          state.append(retry);
        }
        fragment.append(state);
      }
    }
    conversation.replaceChildren(fragment);
    if (scroll) conversation.scrollTop = conversation.scrollHeight;
    updateControls();
  }
  function errorKey(response, payload) {
    if (response.status === 429) return 'rateLimited';
    if (response.status === 400 || response.status === 413) return 'invalid';
    if (response.status === 504) return 'timeout';
    if (response.status === 404 || ['model_not_configured', 'rate_limit_not_configured'].includes(payload?.code)) {
      availability = 'unavailable';
      return 'notConnected';
    }
    return 'failed';
  }
  async function sendMessage(value, retryTurn = null) {
    const text = value.trim();
    if (disposed || activeRequest || !text) return;
    if (text.length > MAX_MESSAGE) {
      find('.lwa-live-announcement').textContent = copy.tooLong;
      return;
    }
    if (availability !== 'ready') { updateAvailability(); return; }
    const history = requestHistory();
    const turn = retryTurn || { id: nextTurnId++, message: text, reply: '', sources: [], status: 'pending' };
    turn.status = 'pending';
    turn.errorKey = null;
    if (!retryTurn) {
      session.turns.push(turn);
      if (session.turns.length > MAX_TURNS) session.turns.shift();
      input.value = '';
      session.draft = '';
    }
    const controller = new AbortController();
    const request = { controller, turn, timeout: false, timer: null };
    activeRequest = request;
    request.timer = setTimeout(() => { request.timeout = true; controller.abort(); }, REQUEST_TIMEOUT);
    renderConversation();
    try {
      const response = await fetch('https://luanfeng-portfolio.luanfengwei.workers.dev/api/assistant', {
        method: 'POST', credentials: 'omit', cache: 'no-store', redirect: 'error',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, language: lang, history, conversationId: session.conversationId }), signal: controller.signal,
      });
      let payload = null;
      try { payload = await response.json(); } catch { /* A non-JSON response is not a model reply. */ }
      if (disposed || activeRequest !== request) return;
      if (!response.ok) {
        turn.status = 'error';
        turn.errorKey = errorKey(response, payload);
      } else if (typeof payload?.reply !== 'string' || !payload.reply.trim() || payload.reply.length > MAX_REPLY) {
        turn.status = 'error';
        turn.errorKey = 'failed';
      } else {
        turn.reply = payload.reply.trim();
        turn.sources = safeSources(payload.sources);
        turn.model = typeof payload.model === 'string' ? payload.model.slice(0, 200) : '';
        turn.status = 'complete';
      }
    } catch {
      if (disposed || activeRequest !== request) return;
      turn.status = 'error';
      turn.errorKey = request.timeout ? 'timeout' : 'failed';
    } finally {
      clearTimeout(request.timer);
      if (!disposed && activeRequest === request) {
        const restoreInputFocus = document.activeElement === stopButton;
        activeRequest = null;
        updateAvailability();
        renderConversation();
        if (restoreInputFocus && opened) input.focus({ preventScroll: true });
      }
    }
  }
  function stopRequest(render = true) {
    if (!activeRequest) return;
    const request = activeRequest;
    activeRequest = null;
    clearTimeout(request.timer);
    request.turn.status = 'stopped';
    request.controller.abort();
    if (render && !disposed) { renderConversation(); updateControls(); }
  }

  function focusableElements() {
    return [...panel.querySelectorAll('button,a[href],textarea,input,select,[tabindex]')].filter(element => !element.disabled && element.tabIndex >= 0 && !element.closest('[hidden]') && element.getClientRects().length);
  }
  function lockBackground() {
    background = [...document.body.children].filter(node => node !== root && !['SCRIPT', 'STYLE', 'LINK'].includes(node.tagName)).map(node => ({ node, inert: node.getAttribute('inert') }));
    background.forEach(({ node }) => node.setAttribute('inert', ''));
    overflowSnapshot = { value: document.body.style.getPropertyValue('overflow'), priority: document.body.style.getPropertyPriority('overflow') };
    document.body.style.setProperty('overflow', 'hidden');
  }
  function unlockBackground() {
    background.forEach(({ node, inert }) => {
      if (inert === null) node.removeAttribute('inert'); else node.setAttribute('inert', inert);
    });
    background = [];
    if (overflowSnapshot) {
      if (overflowSnapshot.value) document.body.style.setProperty('overflow', overflowSnapshot.value, overflowSnapshot.priority);
      else document.body.style.removeProperty('overflow');
      overflowSnapshot = null;
    }
  }
  function openPanel() {
    if (disposed) return;
    if (!opened) {
      previousFocus = document.activeElement;
      opened = true;
      session.open = true;
      root.dataset.open = 'true';
      panel.hidden = false;
      backdrop.hidden = false;
      launcher.setAttribute('aria-expanded', 'true');
      launcher.setAttribute('aria-label', copy.close);
      launcher.tabIndex = -1;
      root.style.setProperty('--lwa-launcher-lift', '0px');
      lockBackground();
    }
    if (availability === 'error' || (availability !== 'checking' && Date.now() - lastStatusCheck > 60000)) checkAvailability();
    input.focus({ preventScroll: true });
    conversation.scrollTop = conversation.scrollHeight;
  }
  function closePanel(restoreFocus = true) {
    if (!opened) return;
    stopRequest();
    opened = false;
    session.open = false;
    root.dataset.open = 'false';
    panel.hidden = true;
    backdrop.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-label', copy.open);
    launcher.removeAttribute('tabindex');
    unlockBackground();
    if (restoreFocus) {
      const target = previousFocus?.isConnected && !previousFocus.closest?.('[inert]') ? previousFocus : launcher;
      try { target.focus({ preventScroll: true }); } catch { launcher.focus(); }
    }
    schedulePlacement();
  }
  function updatePlacement() {
    placementFrame = null;
    if (disposed || opened) return;
    root.style.setProperty('--lwa-launcher-lift', '0px');
    const bounds = launcher.getBoundingClientRect();
    const height = window.innerHeight || document.documentElement.clientHeight;
    let lift = 0;
    for (const control of document.querySelectorAll('.site-footer a,.site-footer button,.contact-footer a,.contact-footer button,[data-assistant-avoid]')) {
      const box = control.getBoundingClientRect();
      if (!box.width || !box.height || box.bottom < 0 || box.top > height) continue;
      if (bounds.right > box.left - 8 && bounds.left < box.right + 8 && bounds.bottom > box.top - 8 && bounds.top < box.bottom + 8) lift = Math.max(lift, bounds.bottom - box.top + 12);
    }
    root.style.setProperty('--lwa-launcher-lift', Math.min(lift, Math.max(0, height / 3)) + 'px');
  }
  function schedulePlacement() {
    if (disposed || placementFrame !== null || typeof window.requestAnimationFrame !== 'function') return;
    placementFrame = window.requestAnimationFrame(updatePlacement);
  }

  listen(launcher, 'click', () => opened ? closePanel() : openPanel());
  listen(closeButton, 'click', () => closePanel());
  listen(backdrop, 'click', () => closePanel());
  listen(connectionRetry, 'click', checkAvailability);
  listen(input, 'input', () => { session.draft = input.value.slice(0, MAX_MESSAGE); updateControls(); });
  listen(input, 'keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      sendMessage(input.value);
    }
  });
  listen(find('.lwa-composer'), 'submit', event => { event.preventDefault(); sendMessage(input.value); });
  listen(stopButton, 'click', () => { stopRequest(); input.focus({ preventScroll: true }); });
  listen(clearButton, 'click', () => {
    stopRequest(false);
    session.turns = [];
    session.conversationId = crypto.randomUUID();
    session.draft = '';
    input.value = '';
    renderConversation();
    find('.lwa-live-announcement').textContent = copy.cleared;
    input.focus({ preventScroll: true });
  });
  listen(conversation, 'click', event => {
    const suggestion = event.target.closest?.('[data-question-index]');
    if (suggestion && conversation.contains(suggestion)) {
      const question = copy.suggestions[Number(suggestion.dataset.questionIndex)];
      if (!question) return;
      input.value = question;
      session.draft = question;
      updateControls();
      input.focus({ preventScroll: true });
      if (availability === 'ready' && !activeRequest) sendMessage(question);
    }
    const retry = event.target.closest?.('[data-retry-turn]');
    if (retry && conversation.contains(retry)) {
      const turn = session.turns.find(item => item.id === Number(retry.dataset.retryTurn));
      if (turn && ['error', 'stopped'].includes(turn.status)) sendMessage(turn.message, turn);
    }
  });
  listen(document, 'keydown', event => {
    if (!opened) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closePanel(); return; }
    if (event.key !== 'Tab') return;
    const elements = focusableElements();
    if (!elements.length) { event.preventDefault(); panel.focus(); return; }
    const first = elements[0], last = elements[elements.length - 1];
    if (event.shiftKey && (document.activeElement === first || !elements.includes(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !elements.includes(document.activeElement))) { event.preventDefault(); first.focus(); }
  }, true);
  listen(document, 'focusin', event => {
    if (opened && !panel.contains(event.target)) (focusableElements()[0] || panel).focus({ preventScroll: true });
  });
  listen(window, 'portfolio:assistant-open', event => {
    const question = event.detail?.question;
    if (typeof question === 'string' && question.trim()) {
      input.value = question.trim().slice(0, MAX_MESSAGE);
      session.draft = input.value;
      updateControls();
    }
    openPanel();
  });
  listen(window, 'portfolio:motion', event => {
    if (typeof event.detail?.enabled === 'boolean') motionEnabled = event.detail.enabled;
    updateMotion();
  });
  listen(reducedMotion, 'change', updateMotion);
  listen(document, 'visibilitychange', () => {
    root.dataset.hiddenPage = String(document.hidden);
  });
  listen(window, 'scroll', schedulePlacement, { passive: true });
  listen(window, 'resize', schedulePlacement, { passive: true });
  listen(window.visualViewport, 'resize', () => {
    const viewport = window.visualViewport;
    root.style.setProperty('--lwa-viewport-height', viewport.height + 'px');
    root.style.setProperty('--lwa-keyboard-inset', Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) + 'px');
  });
  if (typeof window.IntersectionObserver === 'function') {
    footerObserver = new window.IntersectionObserver(schedulePlacement);
    const footer = document.querySelector('.site-footer');
    if (footer) footerObserver.observe(footer);
  }

  function cleanup() {
    if (disposed) return;
    session.draft = input.value.slice(0, MAX_MESSAGE);
    closePanel(false);
    disposed = true;
    stopRequest(false);
    statusVersion++;
    statusController?.abort();
    clearTimeout(statusTimer);
    if (placementFrame !== null) window.cancelAnimationFrame(placementFrame);
    footerObserver?.disconnect();
    listeners.splice(0).forEach(remove => remove());
    unlockBackground();
    root.remove();
    if (disposeActive === cleanup) disposeActive = () => {};
  }
  root.__lwaCleanup = cleanup;
  disposeActive = cleanup;
  updateMotion();
  renderConversation(false);
  updateAvailability();
  checkAvailability();
  if (reopen) openPanel();
  schedulePlacement();
  return cleanup;
}
