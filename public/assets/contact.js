/* Shared contact footer. Profile URLs are supplied by the site's content module. */
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const validEmail = value => /^[^\s@<>"?&#]+@[^\s@<>"?&#]+\.[^\s@<>"?&#]+$/.test(value);
const emailURL = (email, subject = '') => `mailto:${encodeURIComponent(email).replaceAll('%40', '@')}${subject ? '?subject=' + encodeURIComponent(subject) : ''}`;
function externalURL(value) {
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''; }
  catch { return ''; }
}

export function contactFooter(lang, profile) {
  const en = lang === 'en';
  const text = (zh, english) => en ? english : zh;
  const email = String(profile.email || '').trim();
  const social = (url, label) => {
    const href = externalURL(url);
    return href ? `<a href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">${label}</a>` : '';
  };
  return `<footer class="site-footer contact-footer" id="contact" tabindex="-1" aria-labelledby="contact-title">
    <div class="contact-grid">
      <div class="contact-intro">
        <span class="contact-eyebrow">LET’S CONNECT</span>
        <h2 id="contact-title">${text('从一个好问题开始。', 'Start with a good question.')}</h2>
        <p class="contact-availability">${text('2027 届｜寻找 AI 产品与 Agent 应用方向的实习及全职机会。', 'Graduating in 2027. Open to internships and full-time roles in AI product management and agent applications.')}</p>
      </div>
      <div class="contact-details">
        <span class="contact-label">${text('邮箱', 'Email')}</span>
        <div class="contact-email-row">
          <a class="contact-email" href="${escapeHTML(emailURL(email))}" data-contact-email>${escapeHTML(email)}</a>
          <button class="contact-copy" type="button" data-contact-copy data-cms-ignore aria-describedby="contact-copy-status">${text('复制邮箱', 'Copy email')}</button>
        </div>
        <p class="contact-copy-status" id="contact-copy-status" role="status" aria-live="polite" aria-atomic="true" data-cms-ignore></p>

        <div class="contact-link-row contact-wechat" data-cms-scope="contact-wechat"><span class="contact-label">${text('微信', 'WeChat')}</span><div><span data-contact-wechat>ff__jiayou999</span><button type="button" class="contact-copy" data-copy-wechat data-cms-ignore>${text('复制微信号','Copy WeChat ID')}</button><span role="status" data-wechat-status data-cms-ignore></span></div></div>
        <div class="contact-social-links">${social(profile.linkedin, 'LinkedIn')}${social(profile.github, 'GitHub')}</div>
      </div>
    </div>
    <div class="contact-bottom">
      <a class="contact-name" href="/">${escapeHTML(profile.name)} <span>${escapeHTML(profile.cn)}</span></a>
      <p>${text('保持好奇，把想法做出来。', 'Stay curious. Make things real.')}</p>
      <span class="contact-copyright">© ${new Date().getFullYear()} ${escapeHTML(profile.name)}</span>
    </div>
  </footer>`;
}

let disposeContact = () => {};

export function initContact(lang) {
  disposeContact();
  disposeContact = () => {};
  if (typeof document === 'undefined') return disposeContact;
  const footer = document.querySelector?.('.contact-footer');
  const emailLink = footer?.querySelector?.('[data-contact-email]');
  const copyButton = footer?.querySelector?.('[data-contact-copy]');
  const status = footer?.querySelector?.('#contact-copy-status');
  if (!footer || !emailLink || !copyButton || !status) return disposeContact;
  const en = lang === 'en';
  let disposed = false;
  let busy = false;
  const displayedEmail = () => emailLink.textContent.trim();
  const manualCopy = () => {
    status.textContent = en ? 'Could not copy automatically. Select the email address to copy it.' : '暂时无法自动复制，请选中邮箱手动复制。';
    // Selection remains available even when Clipboard permission is denied.
    try {
      const selection = globalThis.getSelection?.();
      if (!selection || typeof document.createRange !== 'function') return;
      const range = document.createRange();
      range.selectNodeContents(emailLink);
      selection.removeAllRanges();
      selection.addRange(range);
    } catch { /* The displayed, selectable email remains the fallback. */ }
  };
  const copy = async () => {
    if (busy) return;
    const email = displayedEmail();
    if (!validEmail(email)) { manualCopy(); return; }
    busy = true;
    copyButton.disabled = true;
    status.textContent = '';
    try {
      const clipboard = globalThis.navigator?.clipboard;
      if (typeof clipboard?.writeText !== 'function') throw new Error('Clipboard unavailable');
      await clipboard.writeText(email);
      if (!disposed) status.textContent = en ? 'Email address copied.' : '邮箱已复制。';
    } catch { if (!disposed) manualCopy(); }
    finally { busy = false; if (!disposed) copyButton.disabled = false; }
  };
  const followEmail = event => {
    const link = event.target.closest?.('[data-contact-topic],[data-contact-email]');
    if (!link || !footer.contains(link)) return;
    const email = displayedEmail();
    if (!validEmail(email)) { event.preventDefault(); manualCopy(); return; }
    // A CMS change to the visible email also updates topic-link recipients.
    link.setAttribute('href', emailURL(email, link.getAttribute('data-contact-topic') || ''));
  };
  const wechatCopy=footer.querySelector('[data-copy-wechat]');
  const copyWechat=async()=>{const label=footer.querySelector('[data-contact-wechat]');const output=footer.querySelector('[data-wechat-status]');try{await navigator.clipboard.writeText(label.textContent.trim());output.textContent=en?'Copied.':'已复制';}catch{output.textContent=en?'Select the ID to copy it.':'请选中微信号手动复制';}};
  wechatCopy?.addEventListener('click',copyWechat);
  copyButton.addEventListener('click', copy);
  footer.addEventListener('click', followEmail);
  disposeContact = () => {
    disposed = true;
    wechatCopy?.removeEventListener('click',copyWechat);
    copyButton.removeEventListener('click', copy);
    footer.removeEventListener('click', followEmail);
    copyButton.disabled = false;
  };
  return disposeContact;
}
