/* Text-only publishing and the same-origin studio preview bridge. */
let cmsChanges = {};
let cmsObserver = null;
let cmsInitialized = false;
let cmsScheduled = false;
let cmsFields = new Map();
const cmsOriginalNodes = new WeakMap();
const cmsAppliedNodes = new WeakMap();
const cmsOriginalLinks = new WeakMap();
const cmsExcluded = 'script,style,noscript,svg,textarea,input,select,option,output,[data-cms-ignore],#result-count,.writing-number,.home-intro-progress,.aipm-diagram-sr';
const cmsLimits = { fields: 12000, value: 40000 };

function cmsPreview() {
  return typeof window !== 'undefined' && window.parent !== window
    && new URLSearchParams(window.location.search).get('studio_preview') === '1';
}
function cmsHash(value) {
  let a = 2166136261, b = 5381;
  for (let i = 0; i < value.length; i++) { a = Math.imul(a ^ value.charCodeAt(i), 16777619); b = Math.imul(b, 33) ^ value.charCodeAt(i); }
  return (a >>> 0).toString(36) + '-' + (b >>> 0).toString(36);
}
function cmsPath(element, stop) {
  const parts = [];
  for (let current = element; current && current !== stop; current = current.parentElement) {
    let index = 0;
    for (let sibling = current.previousElementSibling; sibling; sibling = sibling.previousElementSibling) if (sibling.tagName === current.tagName) index++;
    parts.unshift(current.tagName.toLowerCase() + ':' + index);
  }
  return parts.join('/');
}
function cmsContext(element) {
  const section = element.closest('section,article,figure');
  const heading = section?.querySelector('h2,h3,figcaption');
  const tag = { H1: '标题', H2: '标题', H3: '小标题', H4: '小标题', P: '正文', A: '链接文字', TH: '表头', TD: '表格', LI: '条目' }[element.tagName] || '文字';
  return [tag, heading?.textContent?.trim().slice(0, 65)].filter(Boolean).join(' · ');
}
function cmsIdentifier(node, language, route) {
  const element = node.parentElement;
  // Authored identity anchors keep editable text stable when a diagram is rearranged.
  const explicit = element.getAttribute('data-cms-key');
  if (explicit && new RegExp('^text\\.' + language + '\\.[a-z0-9-]+$').test(explicit)) return explicit;
  const reportField = element.closest('[data-path]');
  const entity = element.closest('[data-cms-scope]');
  const intro = element.closest('.home-intro');
  const global = element.closest('.site-header,.site-footer,.skip-link');
  const section = reportField || entity || intro || global || element.closest('[id]') || document.body;
  const globalType = global?.matches('.site-header') ? 'header' : global?.matches('.site-footer') ? 'footer' : 'skip-link';
  const scopeRoute = entity?.dataset.cmsRoute || route;
  const scope = reportField ? 'report:' + reportField.dataset.path : entity ? scopeRoute + ':entity:' + entity.dataset.cmsScope : intro ? 'intro' : global ? 'global:' + globalType : route + ':' + (section.id || 'body');
  const position = [...element.childNodes].filter(n => n.nodeType === 3).indexOf(node);
  return 'text.' + language + '.' + cmsHash(scope + '|' + cmsPath(element, section) + '|' + position);
}
function cmsPost(message) {
  if (cmsPreview()) window.parent.postMessage(message, window.location.origin);
}
function cmsCollectAndApply() {
  if (typeof document === 'undefined' || !document.body) return;
  cmsObserver?.disconnect();
  const preview = cmsPreview();
  const language = document.documentElement.lang.startsWith('en') ? 'en' : 'zh';
  const route = window.location.pathname.replace(/^\/assets\/agent-landscape-report\/?$/, '/assets/agent-landscape-report.html');
  const next = new Map();
  const roots = [...document.querySelectorAll('#app,.home-intro')];
  if (!roots.length) roots.push(document.body);
  const visited = new Set();
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode()) && next.size < cmsLimits.fields) {
      const element = node.parentElement;
      if (!element || visited.has(node) || element.closest(cmsExcluded)) continue;
      visited.add(node);
      let original = cmsOriginalNodes.get(node);
      if (original === undefined || (cmsAppliedNodes.has(node) && node.nodeValue !== cmsAppliedNodes.get(node))) {
        original = node.nodeValue;
        cmsOriginalNodes.set(node, original);
      }
      if (!original.trim() || original.length > cmsLimits.value) continue;
      const id = cmsIdentifier(node, language, route);
      const entry = cmsChanges[id];
      const originalText = original.trim();
      const compatible = entry && (entry.original === originalText || entry.value === originalText) && typeof entry.value === 'string';
      const value = compatible ? entry.value : originalText;
      // Presentation only: keep saved values and editor originals unchanged.
      let displayed = element.matches('.ps-result') ? value.replace(/[；;]\s*/g, '\n') : value;
      if (element.matches('.ps-result') && element.closest('[data-ps-story="amap"]')) displayed = displayed.replace(/[，、]\s*/g, '\n');
      const desired = original.replace(originalText, () => displayed);
      if (node.nodeValue !== desired) node.nodeValue = desired;
      cmsAppliedNodes.set(node, desired);
      const link = element.closest('a[href^="mailto:"]');
      if (link && link.textContent.trim() === value) {
        if (!cmsOriginalLinks.has(link)) cmsOriginalLinks.set(link, link.getAttribute('href'));
        link.setAttribute('href', compatible && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'mailto:' + value : cmsOriginalLinks.get(link));
      }
      const field = { id, original: originalText, value, route, language, context: cmsContext(element), sourceChanged: !!entry && !compatible };
      next.set(id, { ...field, node });
      if (preview) {
        const ids = (element.getAttribute('data-cms-copy-keys') || '').split(' ').filter(Boolean);
        if (!ids.includes(id)) ids.push(id);
        element.setAttribute('data-cms-copy-keys', ids.join(' '));
      }
    }
  }
  // Preserve empty fields in the editor catalog while collapsing their layout space.
  document.querySelectorAll('#home-title .fusion-headline-line,.atelier-identity,#about-me .atelier-milestone>p,#about-me .atelier-milestone-takeaway,.story-prose>p,#about-me .atelier-skill-tags li').forEach(element => {
    element.toggleAttribute('data-cms-empty', !element.textContent.trim());
  });
  cmsFields = next;
  if (preview) cmsPost({ type: 'portfolio:catalog', fields: [...next.values()].map(({ node, ...field }) => field) });
  cmsObserver?.observe(document.body, { childList: true, subtree: true, characterData: true });
}
function cmsSchedule() {
  if (cmsScheduled) return;
  cmsScheduled = true;
  queueMicrotask(() => { cmsScheduled = false; cmsCollectAndApply(); });
}
function cmsLoadEmbedded() {
  try {
    const source = document.getElementById('portfolio-published-content');
    if (!source) return false;
    const value = JSON.parse(source.textContent);
    if (value && value.changes && typeof value.changes === 'object' && !Array.isArray(value.changes)) cmsChanges = value.changes;
    return true;
  } catch { return false; }
}

export function initCmsContent() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (cmsInitialized) { cmsCollectAndApply(); return; }
  cmsInitialized = true;
  const embedded = cmsLoadEmbedded();
  const preview = cmsPreview();
  if (preview) {
    const style = document.createElement('style');
    style.textContent = '[data-cms-copy-keys]{cursor:text!important}[data-cms-copy-keys]:hover{outline:1px dashed #e03347;outline-offset:3px}.cms-text-selected{outline:2px solid #e03347!important;outline-offset:4px}';
    document.head.append(style);
    window.addEventListener('message', event => {
      if (event.source !== window.parent || event.origin !== window.location.origin || event.data?.type !== 'portfolio:apply') return;
      const changes = event.data.changes;
      if (!changes || typeof changes !== 'object' || Array.isArray(changes)) return;
      cmsChanges = changes;
      cmsCollectAndApply();
    });
    document.addEventListener('click', event => {
      const element = event.target.closest?.('[data-cms-copy-keys]');
      if (!element) return;
      if (element.closest('a')) event.preventDefault();
      document.querySelectorAll('.cms-text-selected').forEach(n => n.classList.remove('cms-text-selected'));
      element.classList.add('cms-text-selected');
      const id = element.getAttribute('data-cms-copy-keys').split(' ').find(key => cmsFields.has(key));
      if (id) cmsPost({ type: 'portfolio:select', id });
    }, true);
  }
  cmsObserver = new MutationObserver(cmsSchedule);
  cmsCollectAndApply();
  cmsPost({ type: 'portfolio:ready' });
  if (!embedded && !preview) {
    fetch('/assets/published-content.json', { credentials: 'same-origin', cache: 'no-store' })
      .then(r => r.ok && r.headers.get('content-type')?.includes('application/json') ? r.json() : null)
      .then(value => { if (value?.changes) { cmsChanges = value.changes; cmsCollectAndApply(); } }).catch(() => {});
  }
}
