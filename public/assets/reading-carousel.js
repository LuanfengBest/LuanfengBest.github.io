import {homepageDossier} from './revision-data.js';

const pair = (zh, en) => ({zh, en});
const paperPresentation = {
  attention: {title: pair('注意力机制', 'Attention Is All You Need'), topic: pair('论文 · 注意力', 'PAPER · ATTENTION'), diagram: 'attention'},
  mamba: {title: pair('Mamba', 'Mamba'), topic: pair('论文 · 选择性状态空间', 'PAPER · SELECTIVE STATE SPACES'), diagram: 'state'},
  'mamba-2': {title: pair('Mamba-2', 'Mamba-2'), topic: pair('论文 · 状态空间对偶', 'PAPER · STATE SPACE DUALITY'), diagram: 'duality'},
  dpo: {title: pair('直接偏好优化', 'Direct Preference Optimization'), topic: pair('论文 · 偏好对齐', 'PAPER · PREFERENCE ALIGNMENT'), diagram: 'preference'}
};

// Model-learning references, not claims of completed reading or personal results.
// Primary sources: Qwen team's Qwen3 release; Moonshot AI's Kimi K2 model card.
const modelReferences = [
  {
    id: 'qwen3', title: pair('Qwen3', 'Qwen3'),
    topic: pair('模型架构 · 稠密与混合专家', 'MODEL · DENSE & MIXTURE OF EXPERTS'),
    paperTitle: 'Qwen3: Think Deeper, Act Faster',
    href: 'https://qwenlm.github.io/blog/qwen3/', diagram: 'experts',
    finding: pair('同一系列提供稠密与混合专家模型，并支持思考与非思考模式，按任务选择推理方式。', 'The family includes dense and mixture-of-experts models, with thinking and non-thinking modes for different tasks.')
  },
  {
    id: 'kimi-k2', title: pair('Kimi K2', 'Kimi K2'),
    topic: pair('模型架构 · 混合专家与工具调用', 'MODEL · MIXTURE OF EXPERTS & TOOL USE'),
    paperTitle: 'Kimi K2: Open Agentic Intelligence',
    href: 'https://github.com/MoonshotAI/Kimi-K2', diagram: 'tools',
    finding: pair('采用混合专家架构与多头潜在注意力；后训练面向工具调用与多步任务执行。', 'Combines a mixture-of-experts architecture with multi-head latent attention, with post-training focused on tool use and multi-step tasks.')
  }
];

const diagrams = {
  attention: '<path d="M30 14 94 54M30 34 94 14M30 54 94 34M30 14H94M30 34H94M30 54H94"/><circle cx="30" cy="14" r="4"/><circle cx="30" cy="34" r="4"/><circle cx="30" cy="54" r="4"/><circle cx="94" cy="14" r="4"/><circle cx="94" cy="34" r="4"/><circle cx="94" cy="54" r="4"/><path class="rc-signal" d="M30 54 94 14"/>',
  state: '<path d="M12 34H112M28 12V25M62 12V25M96 12V25"/><rect x="20" y="25" width="17" height="18" rx="4"/><rect x="54" y="25" width="17" height="18" rx="4"/><rect x="88" y="25" width="17" height="18" rx="4"/><path class="rc-signal" d="M38 34H53M72 34H87"/><circle cx="28" cy="10" r="3"/><circle cx="62" cy="10" r="3"/><circle cx="96" cy="10" r="3"/>',
  duality: '<rect x="13" y="14" width="30" height="39" rx="4"/><path d="M23 14V53M33 14V53M13 27H43M13 40H43M53 29H73M53 39H73"/><rect x="84" y="15" width="24" height="9" rx="3"/><rect x="84" y="30" width="24" height="9" rx="3"/><rect x="84" y="45" width="24" height="9" rx="3"/><path class="rc-signal" d="M96 24V30M96 39V45"/>',
  preference: '<path d="M20 34H39L58 16H91M39 34 58 52H91"/><circle cx="20" cy="34" r="5"/><rect x="91" y="7" width="18" height="18" rx="4"/><rect x="91" y="43" width="18" height="18" rx="4"/><path class="rc-signal" d="m95 16 4 4 7-8"/>',
  experts: '<path d="M16 34H43M52 29 78 12H105M52 34H105M52 39 78 56H105"/><rect x="38" y="25" width="18" height="18" rx="4"/><circle cx="108" cy="12" r="4"/><circle cx="108" cy="34" r="4"/><circle cx="108" cy="56" r="4"/><path class="rc-signal" d="M53 29 78 12H105M53 34H105"/>',
  tools: '<rect x="15" y="24" width="25" height="21" rx="5"/><path d="M40 34H64M72 29 91 13M72 39 91 55M104 18V50"/><circle cx="68" cy="34" r="6"/><rect x="91" y="5" width="23" height="14" rx="3"/><rect x="91" y="49" width="23" height="14" rx="3"/><path class="rc-signal" d="M103 49V20"/>'
};

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character]));

/** Complete SSR section. All cards remain in the DOM, with no cloned CMS fields. */
export function readingCarouselView(language = 'zh') {
  const lang = language === 'en' ? 'en' : 'zh';
  const t = value => escapeHTML(typeof value === 'string' ? value : value[lang]);
  const bi = (zh, en) => lang === 'zh' ? zh : en;
  const cards = [
    ...homepageDossier.readings.filter(item => paperPresentation[item.id]).map(item => ({...item, ...paperPresentation[item.id], paper: true})),
    ...modelReferences
  ];
  return `<section class="atelier-section rc-section" id="reading" aria-labelledby="reading-heading" data-reading-carousel data-reading-language="${lang}">
    <header class="rc-heading"><div data-cms-scope="home-reading-heading"><span class="eyebrow">${bi('精选阅读', 'SELECTED READING')}</span><h2 id="reading-heading">${bi('论文与模型架构', 'Papers & model architectures')}</h2></div>
      <div class="rc-controls" data-cms-ignore><button type="button" class="rc-play" data-reading-play aria-pressed="false" aria-label="${bi('暂停自动轮播', 'Pause automatic rotation')}"><span data-reading-play-label>${bi('暂停', 'Pause')}</span></button><button type="button" data-reading-back aria-controls="reading-carousel-track" aria-label="${bi('查看前面的卡片', 'Show previous cards')}"><span aria-hidden="true">←</span></button><button type="button" data-reading-forward aria-controls="reading-carousel-track" aria-label="${bi('查看后面的卡片', 'Show next cards')}"><span aria-hidden="true">→</span></button></div>
    </header>
    <div class="rc-track" id="reading-carousel-track" data-reading-track tabindex="0" role="group" aria-label="${bi('论文与模型资料，可横向滚动', 'Papers and model references; scroll horizontally')}">${cards.map(item => `<article class="rc-card" data-reading-card data-cms-scope="home-reading-${item.id}">
      <small class="rc-topic">${t(item.topic)}</small><div class="rc-diagram" aria-hidden="true" data-cms-ignore><svg viewBox="0 0 124 68" fill="none" xmlns="http://www.w3.org/2000/svg">${diagrams[item.diagram]}</svg><span class="rc-diagram-line"></span></div>
      <h3><a href="${escapeHTML(item.href)}" title="${escapeHTML(item.paperTitle)}" target="_blank" rel="noopener noreferrer">${t(item.title)}</a></h3><p>${t(item.finding)}</p>
      <a class="rc-source" href="${escapeHTML(item.href)}" target="_blank" rel="noopener noreferrer">${item.paper ? bi('论文原文', 'Read paper') : bi('官方资料', 'Model source')}<span aria-hidden="true" data-cms-ignore> ↗</span></a>
    </article>`).join('')}</div>
    <p class="rc-sr" aria-live="polite" aria-atomic="true" data-reading-announcement data-cms-ignore></p>
  </section>`;
}

let previousCleanup = null;

/** Initialize once after rendering; safe for route changes and server imports. */
export function initReadingCarousel() {
 previousCleanup?.();
 if(typeof window==='undefined'||typeof document==='undefined')return()=>{};
 const section=document.querySelector('[data-reading-carousel]');
 if(!section)return()=>{};
 const track=section.querySelector('[data-reading-track]');
 const cards=[...section.querySelectorAll('[data-reading-card]')];
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 const studio=new URLSearchParams(location.search).has('studio_preview');
 let current=0,timer,paused=false,visible=true,focused=false;
 const abort=new AbortController(),on=(el,n,fn)=>el?.addEventListener(n,fn,{signal:abort.signal});
 section.classList.add('rc-rotary');
 if(studio)section.classList.add('rc-editor');
 function draw(){cards.forEach((card,i)=>{let delta=(i-current+cards.length)%cards.length;if(delta>cards.length/2)delta-=cards.length;card.dataset.slot=String(delta);card.inert=!studio&&delta!==0;card.setAttribute('aria-hidden',String(!studio&&delta!==0));});}
 function schedule(){clearTimeout(timer);section.dataset.readingPaused=String(paused||media.matches||document.hidden||focused||!visible||studio);if(section.dataset.readingPaused==='false')timer=setTimeout(()=>{current=(current+1)%cards.length;draw();schedule();},3300);}
 function step(d){current=(current+d+cards.length)%cards.length;draw();schedule();}
 on(section.querySelector('[data-reading-back]'),'click',()=>step(-1));on(section.querySelector('[data-reading-forward]'),'click',()=>step(1));
 const play=section.querySelector('[data-reading-play]'),label=section.querySelector('[data-reading-play-label]');
 on(play,'click',()=>{paused=!paused;play.setAttribute('aria-pressed',String(paused));label.textContent=section.dataset.readingLanguage==='en'?(paused?'Play':'Pause'):(paused?'播放':'暂停');schedule();});
 on(track,'focusin',()=>{focused=true;schedule();});on(track,'focusout',e=>{focused=!!e.relatedTarget&&track.contains(e.relatedTarget);schedule();});
 on(track,'keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1);}});
 on(document,'visibilitychange',schedule);on(media,'change',schedule);
 const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{threshold:.08}):null;
 observer?.observe(section);draw();schedule();
 const cleanup=()=>{clearTimeout(timer);abort.abort();observer?.disconnect();if(previousCleanup===cleanup)previousCleanup=null;};previousCleanup=cleanup;return cleanup;
}
