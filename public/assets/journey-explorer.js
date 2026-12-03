/* An optional editorial index over the existing, credited landmark composite. */
import { education } from './content.js';

let activeCleanup = null;
let lastPlace = 'beijing';
const noop = () => {};
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

function places(language) {
  const en = language === 'en';
  const choose = (zh, english) => en ? english : zh;
  const yale = education.find(item => item.id === 'yale');
  const cufe = education.find(item => item.id === 'cufe');
  return [
    {
      id: 'shanxi', city: choose('山西', 'Shanxi'), landmark: choose('晋祠', 'Jinci Temple'),
      label: choose('文化地标', 'A cultural landmark'), date: '',
      title: choose('建筑里的地方记忆', 'A place, held in its architecture'),
      text: choose('晋祠的古建轮廓，是这颗小星球里的山西意象。', 'Jinci Temple brings a trace of Shanxi’s architectural heritage to this small planet.'),
      note: choose('地标意象，不代表就读或工作地点。', 'A landmark reference, rather than a place of study or work.'), links: []
    },
    {
      id: 'beijing', city: choose('北京', 'Beijing'), landmark: choose('故宫', 'Forbidden City'),
      label: choose('教育与职业实践', 'Education & professional practice'), date: cufe?.date || '',
      title: choose('从分析业务，到构建产品', 'From analyzing a business to building products'),
      text: choose('在中央财经大学学习统计与金融；在美团、滴滴和阿里巴巴的实践中，将数据分析逐步推进到数据产品和 AI 工作流。', 'Statistics and finance at CUFE, followed by work at Meituan, DiDi, and Alibaba: moving from data analysis into data products and AI workflows.'),
      note: choose('中央财经大学 · 本科阶段', 'CUFE · Undergraduate studies'),
      links: [{ href: '#education', text: choose('教育经历', 'Education') }, { href: '#internships', text: choose('实习经历', 'Internships') }]
    },
    {
      id: 'new-haven', city: choose('纽黑文', 'New Haven'), landmark: 'Harkness Tower',
      label: choose('学习与研究', 'Study & research'), date: yale?.date || '',
      title: choose('让统计基础，接住 AI 的新问题', 'Bringing statistical thinking to new AI questions'),
      text: choose('在耶鲁攻读生物统计硕士，聚焦数据科学；继续学习机器学习、前沿模型与软件开发，把课堂问题带入研究和产品实践。', 'Pursuing an M.S. in Biostatistics at Yale, on the Data Science track. Studying machine learning, frontier models, and software development alongside research and product work.'),
      note: choose('耶鲁大学 · 预计 2027 年毕业', 'Yale University · Expected graduation in 2027'),
      links: [{ href: '#education', text: choose('教育与课程', 'Education & courses') }, { href: '#campus', text: choose('校园与社区', 'Campus & community') }]
    }
  ];
}

function markup(items, language) {
  const en = language === 'en';
  return `<div class="journey-explorer" data-journey-explorer>
    <div class="journey-explorer-heading"><span>${en ? 'A few places along the way' : '沿途的几个坐标'}</span><span>${en ? 'Select a place' : '选择一站'}</span></div>
    <div class="journey-explorer-route">
      <svg class="journey-explorer-line" viewBox="0 0 600 96" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path class="journey-route-base" d="M 100 64 Q 300 -8 500 64"/>
        ${[0, .5, 1].map(t => `<circle class="journey-route-stop" cx="${100 + 400 * t}" cy="${64 - 144 * t * (1 - t)}" r="4"/>`).join('')}
        <g class="journey-route-marker"><circle class="journey-route-halo" r="12"/><circle class="journey-route-dot" r="5.5"/></g>
      </svg>
      <div class="journey-place-tabs" role="tablist" aria-label="${en ? 'Explore by place' : '按地点浏览经历'}">
        ${items.map(item => `<button class="journey-place-tab" id="journey-tab-${item.id}" type="button" role="tab" aria-selected="false" aria-controls="journey-record-${item.id}" tabindex="-1" data-place="${item.id}"><strong>${escapeHTML(item.city)}</strong><span>${escapeHTML(item.landmark)}</span></button>`).join('')}
      </div>
    </div>
    <div class="journey-records">${items.map(item => `<section class="journey-record" id="journey-record-${item.id}" role="tabpanel" aria-labelledby="journey-tab-${item.id}" tabindex="0" hidden>
      <span class="journey-record-label">${escapeHTML(item.label)}</span>
      <h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p>
      <div class="journey-record-footer"><span>${escapeHTML(item.note)}${item.date ? `<span class="journey-record-date">${escapeHTML(item.date)}</span>` : ''}</span>${item.links.length ? `<nav class="journey-record-links" aria-label="${en ? 'Related experience' : '相关经历'}">${item.links.map(link => `<a href="${link.href}">${escapeHTML(link.text)}</a>`).join('')}</nav>` : ''}</div>
    </section>`).join('')}</div>
    <span class="journey-explorer-status" aria-live="polite" aria-atomic="true"></span>
  </div>`;
}

/** Enhance after rendering Experience; safe to call on every render or without a DOM. */
export function initJourneyExplorer(language = 'zh') {
  activeCleanup?.();
  if (typeof document === 'undefined' || typeof window === 'undefined') return noop;
  const root = document.querySelector('.journey-planet-section');
  if (!root) return noop;

  const lang = language === 'en' ? 'en' : 'zh';
  const items = places(lang);
  const host = document.createElement('div');
  host.className = 'journey-explorer-mount';
  host.innerHTML = markup(items, lang);
  const credits = root.querySelector('.planet-credits');
  root.insertBefore(host, credits || null);
  root.classList.add('journey-has-explorer');
  const composite = root.querySelector('.journey-composite');
  const tabs = [...host.querySelectorAll('[role="tab"]')];
  const panels = [...host.querySelectorAll('[role="tabpanel"]')];
  const marker = host.querySelector('.journey-route-marker');
  const line = host.querySelector('.journey-explorer-line');
  const status = host.querySelector('.journey-explorer-status');
  const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)');
  const removers = [];
  let disposed = false;
  let selected = Math.max(0, items.findIndex(item => item.id === lastPlace));
  let currentPosition = selected / 2;
  let markerFrame = 0;
  let pointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let motionEnabled = true;

  const listen = (target, event, callback, options) => {
    if (!target?.addEventListener) return;
    target.addEventListener(event, callback, options);
    removers.push(() => target.removeEventListener(event, callback, options));
  };
  const mediaListen = (media, callback) => {
    if (media?.addEventListener) listen(media, 'change', callback);
    else if (media?.addListener) { media.addListener(callback); removers.push(() => media.removeListener(callback)); }
  };
  const drawMarker = position => {
    currentPosition = position;
    marker.setAttribute('transform', `translate(${100 + 400 * position} ${64 - 144 * position * (1 - position)})`);
  };
  const clearPointer = () => {
    window.cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    composite?.style.removeProperty('--journey-pointer-x');
    composite?.style.removeProperty('--journey-pointer-y');
  };
  const moveMarker = (destination, animate) => {
    window.cancelAnimationFrame(markerFrame);
    markerFrame = 0;
    if (!animate || !motionEnabled || typeof window.requestAnimationFrame !== 'function') {
      drawMarker(destination);
      return;
    }
    const origin = currentPosition;
    let started = null;
    const frame = time => {
      if (disposed) return;
      if (started === null) started = time;
      const progress = Math.min(1, (time - started) / 460);
      const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      drawMarker(origin + (destination - origin) * eased);
      markerFrame = progress < 1 ? window.requestAnimationFrame(frame) : 0;
    };
    markerFrame = window.requestAnimationFrame(frame);
  };
  const select = (index, { focus = false, announce = true, animate = true } = {}) => {
    selected = index;
    lastPlace = items[index].id;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    moveMarker(index / 2, animate);
    if (focus) tabs[index].focus({ preventScroll: true });
    if (announce) status.textContent = `${items[index].city} · ${items[index].label}`;
  };
  const syncMotion = () => {
    motionEnabled = !preference?.matches && !document.body?.classList.contains('motion-paused');
    root.dataset.journeyMotion = motionEnabled ? 'on' : 'off';
    if (!motionEnabled) { clearPointer(); moveMarker(selected / 2, false); }
  };

  tabs.forEach((tab, index) => {
    listen(tab, 'click', () => select(index));
    listen(tab, 'keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % items.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + items.length - 1) % items.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = items.length - 1;
      else return;
      event.preventDefault();
      select(next, { focus: true });
    });
  });
  listen(line, 'click', event => {
    const rect = line.getBoundingClientRect();
    if (!rect.width) return;
    const x = (event.clientX - rect.left) / rect.width * 600;
    select(Math.min(2, Math.max(0, Math.round((x - 100) / 200))), { focus: true });
  });
  listen(composite, 'pointermove', event => {
    if (!motionEnabled || !finePointer?.matches || event.pointerType === 'touch') return;
    const rect = composite.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)) * 7;
    pointerY = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1)) * 5;
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(() => {
      pointerFrame = 0;
      if (disposed || !motionEnabled) return;
      composite.style.setProperty('--journey-pointer-x', `${pointerX.toFixed(2)}px`);
      composite.style.setProperty('--journey-pointer-y', `${pointerY.toFixed(2)}px`);
    });
  }, { passive: true });
  listen(composite, 'pointerleave', clearPointer, { passive: true });
  listen(composite, 'pointercancel', clearPointer, { passive: true });
  mediaListen(preference, syncMotion);
  mediaListen(finePointer, clearPointer);
  listen(window, 'portfolio:motion', syncMotion);
  listen(document, 'visibilitychange', () => {
    if (document.hidden) { clearPointer(); moveMarker(selected / 2, false); }
  });

  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    window.cancelAnimationFrame(markerFrame);
    clearPointer();
    removers.splice(0).forEach(remove => remove());
    host.remove();
    root.classList.remove('journey-has-explorer');
    delete root.dataset.journeyMotion;
    if (activeCleanup === cleanup) activeCleanup = null;
  };
  // Keep the index usable when this document returns from the back-forward cache.
  listen(window, 'pagehide', () => { clearPointer(); moveMarker(selected / 2, false); });
  activeCleanup = cleanup;
  syncMotion();
  select(selected, { animate: false, announce: false });
  return cleanup;
}
