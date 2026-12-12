import {personalAgentContent} from './personal-agent-content.js';
import {writingDate} from './writing-dates.js';

const copy = {
  zh: {
    title:'Personal Agent 思考', label:'产品思考', author:'魏鸾锋',
    deck:'从接住一项任务，到持续替一个人办事。',
    contents:'这篇文章的八个切面', back:'返回 Writing',
    toc:['为什么是现在','产品形态与入口','四项核心能力','PA 与通用 Agent','不同产品的体验','一个入口，多个专题','服务与决策权','怎样才算做好'],
    capabilityTitle:'四项能力，要在同一件事里连起来。',
    capabilities:[['记忆','个人偏好 + 当前任务状态'],['主动性','发现变化 → 判断是否提醒'],['持续性','保存进度 → 恢复与继续'],['执行','跨应用操作 → 跟进结果']],
    diagramTitle:'我希望的协作方式：一个联系人，多个专题。',
    entry:'同一个 Personal Agent', entryHint:'理解我的需求，协调后续工作',
    topics:['求职','工作','生活'], topicsHint:['岗位 · 联系人 · 草稿','项目 · 会议 · 待办','账单 · 预约 · 退货'],
    tools:'按任务协调专长 Agent、工具与外部服务',
    boundary:'记忆可以复用，权限与信息范围仍需区分。',
    example:'例如：工作群只需要知道我没空，不需要知道私人日程的细节。'
  },
  en: {
    title:'Thoughts on Personal Agents',label:'Product thinking',author:'Luanfeng Wei',
    deck:'From handling a task to following through for a person.',
    contents:'Eight perspectives',back:'Back to Writing',
    toc:['Why now','Product form & entry points','Four core capabilities','Personal vs. general agents','Product experiences','One contact, multiple topics','Services & decision rights','What good looks like'],
    capabilityTitle:'Four capabilities that need to work together.',
    capabilities:[['Memory','Personal preferences + task state'],['Proactivity','Notice changes → decide when to alert'],['Continuity','Save progress → recover and resume'],['Execution','Act across apps → follow through']],
    diagramTitle:'How I want to collaborate: one contact, multiple topics.',
    entry:'One personal agent',entryHint:'Understands the need and coordinates the work',
    topics:['Job search','Work','Everyday life'],topicsHint:['Roles · contacts · drafts','Projects · meetings · tasks','Bills · bookings · returns'],
    tools:'Coordinate specialized agents, tools, and external services as needed',
    boundary:'Reuse memory while respecting permissions and context boundaries.',
    example:'A work group needs to know I am unavailable, not the details of my personal plans.'
  }
};

function capabilities(c) {
  return `<figure class="pa-figure" data-cms-scope="pa-capability-visual"><figcaption>${c.capabilityTitle}</figcaption><ol class="pa-capabilities">${c.capabilities.map(([title,body],i)=>`<li><span class="pa-index" aria-hidden="true">0${i+1}</span><strong>${title}</strong><span>${body}</span></li>`).join('')}</ol></figure>`;
}
function collaboration(c) {
  return `<figure class="pa-figure pa-collaboration" data-cms-scope="pa-collaboration-visual"><figcaption>${c.diagramTitle}</figcaption><div class="pa-entry"><strong>${c.entry}</strong><span>${c.entryHint}</span></div><div class="pa-connector" aria-hidden="true"></div><div class="pa-topics">${c.topics.map((title,i)=>`<div><strong>${title}</strong><span>${c.topicsHint[i]}</span></div>`).join('')}</div><div class="pa-services">${c.tools}</div><div class="pa-boundary"><strong>${c.boundary}</strong><p>${c.example}</p></div></figure>`;
}

export function personalAgentArticle(language='zh') {
  const lang=language==='en'?'en':'zh', c=copy[lang], sections=personalAgentContent[lang];
  return `<div class="case-breadcrumb"><a href="/writing/?lang=${lang}">Writing</a><span>/</span><span>${c.label}</span></div><article class="pa-article"><header class="pa-header" data-cms-scope="pa-header"><div class="pa-kicker"><span>${c.label}</span>${writingDate('personal-agent',lang)}</div><h1>${c.title}</h1><p class="pa-deck">${c.deck}</p><span class="pa-author">${c.author}</span></header><div class="pa-layout"><nav class="pa-toc" aria-label="${c.contents}" data-cms-ignore><span>${c.contents}</span>${sections.slice(1).map((s,i)=>`<a href="#pa-${s.id}"><span>${String(i).padStart(2,'0')}</span>${c.toc[i]}</a>`).join('')}</nav><div class="pa-body">${sections.map(s=>`<section id="pa-${s.id}" class="pa-section" data-cms-scope="pa-${s.id}">${s.title?`<h2>${s.title}</h2>`:''}${s.body}${s.id==='capabilities'?capabilities(c):s.id==='interface'?collaboration(c):''}</section>`).join('')}<a class="button outline pa-back" href="/writing/?lang=${lang}">${c.back}</a></div></div></article>`;
}

let disposePersonalAgent = null;
export function initPersonalAgentArticle() {
  if(typeof window==='undefined'||!document.createElement)return;
  disposePersonalAgent?.();
  const root=document.querySelector('.pa-article');if(!root)return;
  const c=copy[document.documentElement.lang==='en'?'en':'zh'];
  document.title=c.title+' · Writing';
  document.querySelector('meta[name="description"]')?.setAttribute('content',c.deck);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content',c.deck);
  if(!('IntersectionObserver' in window))return;
  const links=[...root.querySelectorAll('.pa-toc a')];
  const observer=new IntersectionObserver(entries=>{
    const active=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
    if(!active)return;
    for(const link of links){
      if(link.hash==='#'+active.target.id)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  },{rootMargin:'-100px 0px -60% 0px',threshold:0});
  root.querySelectorAll('.pa-section:not(#pa-opening)').forEach(s=>observer.observe(s));
  disposePersonalAgent=()=>observer.disconnect();
}
