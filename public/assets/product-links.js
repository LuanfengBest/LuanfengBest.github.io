// Public product destinations, shared by the project index, cards, and cases.
const products = {
  'career-compass': {name:'Career Compass', url:'https://career-compass-production-afa2.up.railway.app/', zh:'多 Agent 求职协作', en:'Multi-agent job-search workspace'},
  'admit-compass': {name:'Admit Compass', url:'https://noble-shape.onrender.com/', zh:'AI 选校与个人清单', en:'AI-assisted college search'},
  aceit: {name:'Aceit', url:'https://aceit-production-c65a.up.railway.app/', zh:'AI 面试准备与复盘', en:'AI interview preparation'}
};
const bi=(lang,zh,en)=>lang==='en'?en:zh;

export function productLink(id,lang='zh') {
  const p=products[id];
  if(!p)return '';
  return `<a class="product-launch-button" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${bi(lang,`体验 ${p.name}（在新标签页打开）`,`Try ${p.name} (opens in a new tab)`)}" data-cms-scope="product-launch-${id}">${bi(lang,'体验产品','Try the product')}</a>`;
}

export function productQuickLinks(lang='zh') {
  return `<nav class="product-quick-links" aria-label="${bi(lang,'产品体验入口','Try the products')}" data-cms-scope="product-quick-links"><div class="product-quick-heading"><strong>${bi(lang,'直接体验产品','Try the products')}</strong><span>${bi(lang,'打开应用，看看它如何工作。','Open an app and explore how it works.')}</span></div><div class="product-quick-grid">${Object.entries(products).map(([id,p])=>`<a class="product-quick-link" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${bi(lang,`体验 ${p.name}（在新标签页打开）`,`Try ${p.name} (opens in a new tab)`)}" data-cms-scope="product-quick-${id}"><span class="product-quick-name">${p.name}</span><span class="product-quick-description">${p[lang==='en'?'en':'zh']}</span><span class="product-quick-action">${bi(lang,'体验产品','Try the product')}</span></a>`).join('')}</div></nav>`;
}

export function productCaseIntro(id,lang='zh') {
  if(id!=='career-compass')return '';
  return `<p class="product-case-intro" data-cms-scope="career-compass-product-intro">${bi(lang,'Career Compass 是一个面向求职场景的多 Agent 协作工作台，将岗位、联系人、申请材料与任务进度集中管理，减少在不同 AI 工具之间反复传递背景、重复执行任务的问题。项目通过共享记录、任务分工、版本校验与人工审核，连接信息搜集、材料准备和申请推进，让多个 Agent 能够接续工作，也让用户在关键步骤保留确认和接手的权利。','Career Compass is a multi-agent workspace for job searching. It brings jobs, contacts, application materials, and task progress into shared records, reducing repeated context sharing and duplicate work across AI tools. Task ownership, version checks, and human review connect research, preparation, and application workflows, allowing agents to continue one another’s work while users retain control over key decisions and handoffs.')}</p>`;
}
