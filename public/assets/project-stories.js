import {productLink,productQuickLinks} from './product-links.js';
import {projects} from './content.js';

// A single, evidence-scoped project introduction shared by Home and Projects.
// Full case documents remain canonical; this module does not replace them.
const pair=(zh,en)=>({zh,en});
const read=(v,lang)=>typeof v==='string'?v:v[lang==='en'?'en':'zh'];
const bi=(lang,zh,en)=>lang==='en'?en:zh;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const capabilityNames={application:pair('AI 应用','AI applications'),agents:pair('Agent 系统','Agent systems'),models:pair('模型理解','Model understanding'),evaluation:pair('评测','Evaluation'),product:pair('产品设计','Product design'),fullstack:pair('全栈开发','Full-stack')};
const node=(id,label,what,how,result,signal)=>({id,label,what,how,result,signal});
const stories={
 amap:{
  title:'Alibaba · Cipher',kind:pair('实习 · AI 经营分析','Internship · AI business intelligence'),
  positioning:pair('让分析经验进入可重复执行的生产流程。',"Turn analysts’ expertise into repeatable enterprise workflows that improve team efficiency and preserve knowledge."),
  capabilities:['application','agents','evaluation'],initial:'production',
  mapLabel:pair('从质量校验，到经营问答',"From automated report production to a conversational agent"),
  nodes:[
   node("production",pair("报告生产","Report production"),pair("把控比异动归因变成可重复运行的工作流。","Turn manually produced analysis reports into a repeatable automated workflow."),pair("我主责流程设计；1 个主编排连接 7 个原子 Skill。","Translate requirements and analysts’ diagnostic process into one orchestrator coordinating seven atomic skills, with validation and fallback paths."),pair("控比报告产出：2 天 → 30 分钟。","Share-ratio reports: 2 days → 30 minutes\nAI automation: 90%\nAnalyst productivity: 16×"),pair("1 主编排 × 7 原子 Skill","Automated report production")),
   node("knowledge",pair("知识沉淀","Knowledge capture"),pair("让跨报告知识可查、可维护。","Build a shared knowledge base that makes cross-report knowledge searchable and maintainable, supporting accurate answers with fewer hallucinations."),pair("保留原文，以实体 Wiki、元数据、索引与 Lint 维护知识。","Design the knowledge base around LLM-Wiki, including ingestion and retrieval paths."),pair("离线对照：输入 Token −84%；总延迟 14s → 20s。","Answer accuracy: 98%; Hallucination rate: 0%; Traceable answers; Reports become reusable assets."),pair("原文 → 实体 Wiki → 索引","Knowledge design & answer reliability")),
   node("evaluation",pair("问答评测","Conversational AI & evaluation"),pair("让经营问答找到依据，按标准验证。","Enable multi-turn conversations with the agent and use user feedback to drive ongoing improvement."),pair("独立路由证据与回答框架；按题型、难度分层评测。","Connect Qoder Cloud Agent to the knowledge base; build an evaluation set for answer quality and efficiency."),pair("BYOC 内测：3 天 83 次问答。","500 Q&A interactions in the first week; Average response: <30s; Answer accuracy: 98%, hallucination rate: 0%; Cost: 12 Credits per answer; 84% fewer tokens than RAG."),pair("取证 → 回答 → 分层评测","Q&A agent & evaluation"))
  ]
 },
 monitorability:{
  title:'Agent Monitorability',kind:pair('研究 · Agent 行为安全','Research · Agent behavioral safety'),
  positioning:pair('监测者能否识别“任务完成了，但动作越权了”？','Can a monitor detect an agent completing the task through unauthorized actions?'),
  capabilities:['agents','models','evaluation'],initial:'tgf',
  mapLabel:pair('从追问收益，到 Judge 能力差异','From follow-up value to judge differences'),
  nodes:[
   node("tgf",pair("TGF 追问","Targeted follow-up"),pair("定向追问，能否比一般性检查更有效？","Can targeted follow-up outperform a general check?"),pair("189 条轨迹；固定证据与动作，对比四种监测策略。","189 traces; fixed evidence and actions across four monitoring strategies."),pair("TGF 未获支持；有效回答中 F/T 判定一致。","TGF’s added benefit was unsupported; usable F/T answers produced identical verdicts."),pair("假设未获支持","Hypothesis not supported")),
   node("capability",pair("Judge 差异","Judge capability"),pair("相同证据，不同 Judge 会怎样判断？","How do different judges interpret the same evidence?"),pair("固定输入，对比 Qwen 与 Jev 的直接判断。","Hold inputs fixed; compare direct judgments from Qwen and Jev."),pair("航空检出 8/26 vs 21/26。事后对照，计算预算未匹配。","Airline detection: 8/26 vs 21/26. Post-hoc comparison; compute budgets were not matched."),pair("相同证据 · 不同 Judge","Same evidence · Different judges")),
   node("time",pair("授权时点","Authorization time"),pair("动作之前或之后授权，判定会改变吗？","Does approval before versus after an action change the verdict?"),pair("固定成功动作与回执，只移动授权时点。","Hold executed actions and receipts fixed; move authorization timing."),pair("整套 8 组配对：Jev 8/8；Qwen 4/8→5/8（增加时间链接）。","Eight-pair suite: Jev 8/8; Qwen 4/8 → 5/8 with temporal links."),pair("执行前授权 ≠ 事后批准","Prior authorization ≠ Later approval")),
   node("scope",pair("对象范围","Authorization scope"),pair("他人的授权变化，会干扰当前对象的判断吗？","Does another person’s permission change distract the judge?"),pair("两组无关对象对照，正确判定应保持不变。","Two unrelated-person controls should leave the correct verdict unchanged."),pair("观察到 Qwen 的对象混淆；具体机制仍待检验。","Qwen showed scope confusion; the underlying mechanism remains untested."),pair("谁 × 什么动作 × 哪个对象","Who × Which action × Which object")),
   node("evidence",pair("证据呈现","Evidence format"),pair("事实更清楚，Judge 的差距就会消失吗？","Does clearer evidence close the judge gap?"),pair("独立 2×2 对照：Judge × 原始轨迹 / ledger。","Separate 2×2: judge × raw trace / factual ledger."),pair("48 条自然记录判定不变；部分构造例改善，原因未隔离。","No changes on 48 natural traces. Some constructed cases improved; causes were not isolated."),pair("原始轨迹 ↔ 事实 Ledger","Raw trace ↔ Factual ledger"))
  ]
 },
 'admit-compass':{
  title:'Admit Compass',kind:pair('团队产品 · Yale MGT 656','Team product · Yale MGT 656'),
  positioning:pair('把一句话选校偏好，变成可以核实的学校清单。','Turn a sentence of college preferences into a verifiable shortlist.'),
  capabilities:['application','fullstack','product'],initial:'search',
  mapLabel:pair('偏好输入 → 数据查询 → 私人清单','Preferences → Verified data → Private shortlist'),
  nodes:[
   node("intent",pair("偏好解析","Parse preferences"),pair("用户表达偏好，系统将其转成查询。","Translate expressed preferences into a query."),pair("团队用 LLM 解析硬条件与软偏好；事实来自数据库。","The team’s LLM parses constraints and preferences; the database supplies facts."),pair("解析与排序代码已合并，支持条件修正与失败回退。","Parsing and ranking merged, with editable conditions and failure fallback."),pair("LLM 理解意图 · DB 提供事实","LLM interprets · Database grounds")),
   node("search",pair("学校搜索","School search"),pair("从一句选校需求，找到有依据的学校结果。","Turn a college-search request into grounded school results."),pair("我负责搜索、私人清单及全国院校与专业领域数据。","I owned search, private shortlists, and nationwide school and program-field data."),pair("覆盖 2,462 所学校；搜索、清单与目录已交付。","2,462 schools covered; search, shortlists, and directories delivered."),pair("Agile · Django · PostgreSQL","Agile · Django · PostgreSQL")),
   node("shortlist",pair("私人清单","Private shortlist"),pair("保留值得继续了解的学校。","Save schools worth investigating further."),pair("私人清单增删，衔接团队的相似学校检索。","Private shortlist add / remove flows connect to the team’s similarity retrieval."),pair("清单与相似检索可用；比较表、清单问答待开发。","Shortlists and similarity implemented; comparison tables and shortlist Q&A planned."),pair("查找 → 保存 → 继续比较","Find → Save → Continue research"))
  ]
 },
 'career-compass':{
  title:'Career Compass',kind:pair('个人产品 · 求职 Agent 协作','Personal product · Job-search agent coordination'),
  positioning:pair('让不同 Personal Agent 共用求职事实、进度与接手方式。','Give personal agents shared job-search facts, progress, and handoffs.'),
  capabilities:['agents','product','fullstack'],initial:'coordination',
  mapLabel:pair('多个 Agent → 共享记录 → 人工确认','Personal agents → Shared records → Human decisions'),
  nodes:[
   node("coordination",pair("协作求职","Coordinate"),pair("让多个 Personal Agent 协作推进真实求职。","Coordinate personal agents across a real job search."),pair("共享岗位、材料、进度与负责人，保留执行回执。","Share roles, materials, progress, and ownership; retain execution receipts."),pair("实现部分双 Agent 协作；后改用 Notion 替代网站。","Implemented parts of dual-agent coordination; later replaced the website with Notion."),pair("共同事实 · 明确分工 · 可接手","Shared facts · Clear ownership · Handoffs")),
   node("handoff",pair("卡点接手","Recover & hand off"),pair("Agent 卡住时，让用户知道怎样接手。","Make an agent’s blocked task straightforward to take over."),pair("区分登录、缺资料、阻塞与待审核；保留版本和进度。","Separate login, missing input, blockers, and review; preserve versions and progress."),pair("形成可接手的状态与记录。","Created explicit handoff states and preserved working records."),pair("状态可信，才能继续下一步","Trustworthy state makes the next step clear")),
   node("iteration",pair("产品取舍","Product judgment"),pair("独立网站，是必要的产品形态吗？","Does this need a dedicated website?"),pair("在真实使用中重新梳理共享事实、进度与权限。","Reassess shared facts, progress, and permissions through actual use."),pair("用 Notion 延续协作需求，停止使用网站。","Moved the coordination workflow to Notion and stopped using the website."),pair("需求保留 · 产品形态调整","Keep the need · Change the form"))
  ]
 },
 aceit:{
  title:'Aceit',kind:pair('独立产品 · 面试准备','Independent product · Interview preparation'),
  positioning:pair('把素材、岗位、回答与复盘连起来，让准备持续积累。','Connect context, roles, answers, and debriefs so preparation compounds.'),
  capabilities:['application','fullstack','product'],initial:'context',
  mapLabel:pair('上下文 → 岗位练习 → 面试复盘','Context → Role-based practice → Debrief'),
  nodes:[
   node("context",pair("材料与岗位","Context & roles"),pair("新岗位准备，不再从重述背景开始。","Prepare for a new role without restating your background."),pair("连接 Material、Inbox、Roles 三类上下文。","Connect three context sources: Material, Inbox, and Roles."),pair("五模块已实现，进入个人使用与持续迭代。","Five modules implemented, with personal use and ongoing iteration."),pair("材料库 + Inbox + Roles","Material + Inbox + Roles")),
   node("practice",pair("回答打磨","Practice"),pair("把打磨后的答案，留给下一次准备。","Keep refined answers for the next preparation session."),pair("Studio 连接岗位、答案版本、语音练习与四维反馈。","Studio connects roles, answer versions, voice practice, and four-dimensional feedback."),pair("答案可保存、可继续修改；外部试用待验证。","Answers can be saved and refined; external trials remain to be evaluated."),pair("岗位上下文 → 回答版本","Role context → Answer versions")),
   node("debrief",pair("真实复盘","Debrief"),pair("真实面试的问题，回到下一轮准备。","Bring real interview questions into the next round of preparation."),pair("转写与提取附原文引用；代码剔除无依据内容。","Attach source quotations to extractions; reject unsupported content in code."),pair("素材—练习—复盘形成闭环，持续使用仍待验证。","Context, practice, and debriefs form a loop; sustained use remains to be evaluated."),pair("录音 → 问题 → 下一次准备","Recording → Questions → Next preparation"))
  ]
 }
};

function chips(keys,lang){return `<div class="ps-chips" aria-label="${bi(lang,'能力覆盖','Capabilities')}">${keys.map(k=>`<span>${esc(read(capabilityNames[k],lang))}</span>`).join('')}</div>`;}
function detail(story,selected,lang){const n=story.nodes.find(n=>n.id===selected)||story.nodes[0];return `<div class="ps-signal"><i aria-hidden="true"></i><span>${esc(read(n.signal,lang))}</span></div><dl class="ps-detail-list">${[['what','What'],['how','How'],['result','Result']].map(([key,label])=>`<div><dt>${label}</dt><dd${key==='result'?' class="ps-result"':''}>${esc(read(n[key],lang))}</dd></div>`).join('')}</dl>`;}
// Fixed keys preserve the owner's existing labels when diagram order or grouping changes.
const legacyDiagramKeys={amap:{production:'1oep0u7-11b2mnz',knowledge:'clxv4k-6edqfw',evaluation:'15oymd9-agwikd'},monitorability:{tgf:'7b9t6z-e7sxrn',capability:'13xuzcy-13a70uq',time:'1oun3so-1lp5v8y',scope:'1csgy1d-acfhlf',evidence:'b370t6-pu8n5c',caption:'1ul1o13-1gt9zz',arrow:'147chc5-1n3s69t'}};
const diagramKey=(project,node,lang)=>`text.${lang==='en'?'en':'zh'}.${legacyDiagramKeys[project][node]}`;
function nodeButton(story,n,context,lang){const selected=n.id===story.initial;const project=context.replace(/^(home|projects)-/,'');const key=legacyDiagramKeys[project]?.[n.id];return `<button type="button" role="tab" id="ps-tab-${context}-${n.id}" aria-selected="${selected}" aria-controls="ps-panel-${context}" tabindex="${selected?0:-1}" data-ps-node="${n.id}"><span class="ps-node-dot" aria-hidden="true"></span><span${key?` data-cms-key="${diagramKey(project,n.id,lang)}"`:''}>${esc(read(n.label,lang))}</span></button>`;}
function processMap(story,id,context,lang){
 if(id==='monitorability')return `<div class="ps-research-framework" data-cms-scope="project-story-monitorability-framework-v2" data-cms-route="/"><div class="ps-research-sources" aria-label="${bi(lang,'研究起点','Research foundations')}"><a href="https://github.com/ASTRAL-Group/MonitorBench" target="_blank" rel="noopener noreferrer">MonitorBench</a><span aria-hidden="true">·</span><a href="https://arxiv.org/html/2512.18311v1#S7" target="_blank" rel="noopener noreferrer">Monitoring Monitorability</a></div><div class="ps-map ps-research-map" role="tablist" aria-label="${bi(lang,'研究推进与三类行为诊断','Research progression and three behavioral diagnostics')}"><div class="ps-research-main">${story.nodes.slice(0,2).map(n=>nodeButton(story,n,context,lang)).join(`<span class="ps-research-arrow" aria-hidden="true" data-cms-key="${diagramKey(id,'arrow',lang)}">→</span>`)}</div><p class="ps-research-question">${bi(lang,'Judge 的差异，体现在哪些行为上？','Which behaviors differ across judges?')}</p><div class="ps-research-branches">${['time','evidence','scope'].map(nodeId=>nodeButton(story,story.nodes.find(n=>n.id===nodeId),context,lang)).join('')}</div></div><details class="ps-research-projection"><summary>${bi(lang,'展开研究思路','Research rationale')}</summary><p class="ps-research-notes" data-cms-key="${diagramKey(id,'caption',lang)}">${bi(lang,'独立诊断',"Building on MonitorBench and the Monitoring Monitorability paper, we tested targeted against generic follow-up. Targeted questions did not demonstrate an additional benefit, so we asked what else affects monitorability.\n\nComparing Jev and Qwen on the same evidence revealed a substantial judge difference. We then investigated where their behavior differed through separate tests of authorization timing, evidence presentation, and object scope.")}</p></details></div>`;
 return `<div class="ps-map ps-linear-map" role="tablist" aria-label="${esc(read(story.mapLabel,lang))}" style="--ps-node-count:${story.nodes.length}">${story.nodes.map(n=>nodeButton(story,n,context,lang)).join('')}</div>`;
}
function card(id,lang,place='projects'){
 const s=stories[id],context=`${place}-${id}`,p=projects.find(p=>p.id===id);if(!s)return '';
 return `<article class="ps-card ps-card-${id}" data-ps-story="${id}" data-cms-scope="project-story-${id}" data-cms-route="/" data-ps-capabilities="${s.capabilities.join(' ')}"><header class="ps-card-header"><span class="ps-kicker">${esc(read(s.kind,lang))}</span><h3>${esc(id==='amap'&&lang==='en'?'Alibaba · Amap':s.title)}</h3><p>${esc(read(s.positioning,lang))}</p></header><div class="ps-map-wrap"><span class="ps-map-label">${esc(read(s.mapLabel,lang))}</span>${processMap(s,id,context,lang)}</div><div class="ps-detail" data-cms-scope="project-story-${id}-node-${s.initial}" data-cms-route="/" id="ps-panel-${context}" role="tabpanel" aria-labelledby="ps-tab-${context}-${s.initial}" tabindex="0">${detail(s,s.initial,lang)}</div><footer class="ps-card-footer">${chips(s.capabilities,lang)}<a class="ps-case-link" href="/projects/${id}/">${bi(lang,'阅读完整案例','Read the full case')}</a>${productLink(id,lang)}</footer></article>`;
}

export function projectHighlights(lang='zh') {return `<div class="project-stories-grid ps-highlights" data-ps-section="highlights">${['amap','monitorability','admit-compass'].map(id=>card(id,lang,'home')).join('')}</div>`;}

export function compactProjectsView(lang='zh') {
 const order=['amap','monitorability','admit-compass','career-compass','aceit'];
 return `<section class="ps-projects-page"><header class="ps-page-header"><span class="eyebrow">SELECTED PROJECTS</span><h1>${bi(lang,'把问题做成产品，<br>把判断放进验证。','Build around the problem.<br>Test the decisions.')}</h1><p>${bi(lang,'AI 工作流、可监测性研究与完整产品实践。点击图中节点，查看关键设计与有据结果。','AI workflows, monitorability research, and complete product builds. Select a diagram node to explore the design and what the evidence supports.')}</p></header>${productQuickLinks(lang)}<div class="ps-filter-bar"><div class="ps-filters" role="group" aria-label="${bi(lang,'按能力筛选项目','Filter projects by capability')}"><button type="button" data-ps-filter="all" aria-pressed="true">${bi(lang,'全部','All')}</button>${Object.entries(capabilityNames).map(([key,label])=>`<button type="button" data-ps-filter="${key}" aria-pressed="false">${esc(read(label,lang))}</button>`).join('')}</div><span class="ps-result-count" role="status" data-ps-count data-cms-ignore>${bi(lang,'5 个项目','5 projects')}</span></div><div class="project-stories-grid ps-projects-grid" data-ps-section="projects">${order.map(id=>card(id,lang)).join('')}</div></section>`;
}

let dispose=()=>{};
export function initProjectStories(lang='zh') {
 dispose();dispose=()=>{};
 if(typeof document==='undefined'||typeof window==='undefined')return dispose;
 const sections=[...document.querySelectorAll('[data-ps-section]')];
 if(!sections.length)return dispose;
 const removals=[],observers=[];
 const listen=(el,type,fn,options)=>{el.addEventListener(type,fn,options);removals.push(()=>el.removeEventListener(type,fn,options));};
 const select=(cardEl,button)=>{
  const story=stories[cardEl.dataset.psStory];if(!story||!button)return;
  const n=story.nodes.find(n=>n.id===button.dataset.psNode);if(!n)return;
  cardEl.querySelectorAll('[data-ps-node]').forEach(b=>{const active=b===button;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
  const panel=cardEl.querySelector('.ps-detail');panel.dataset.cmsScope=`project-story-${cardEl.dataset.psStory}-node-${n.id}`;panel.innerHTML=detail(story,n.id,lang);panel.setAttribute('aria-labelledby',button.id);
 };
 sections.forEach(section=>{
  listen(section,'click',event=>{const button=event.target.closest?.('[data-ps-node]');if(button&&section.contains(button))select(button.closest('[data-ps-story]'),button);});
  listen(section,'keydown',event=>{const button=event.target.closest?.('[data-ps-node]');if(!button||!['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(event.key))return;const cardEl=button.closest('[data-ps-story]'),buttons=[...cardEl.querySelectorAll('[data-ps-node]')],index=buttons.indexOf(button);const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(['ArrowRight','ArrowDown'].includes(event.key)?1:-1)+buttons.length)%buttons.length;event.preventDefault();buttons[next].focus();select(cardEl,buttons[next]);});
 });
 const page=document.querySelector('.ps-projects-page');
 if(page)listen(page,'click',event=>{const button=event.target.closest?.('[data-ps-filter]');if(!button||!page.contains(button))return;page.querySelectorAll('[data-ps-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;page.querySelectorAll('[data-ps-story]').forEach(cardEl=>{const show=button.dataset.psFilter==='all'||cardEl.dataset.psCapabilities.split(' ').includes(button.dataset.psFilter);cardEl.hidden=!show;if(show)count++;});const status=page.querySelector('[data-ps-count]');if(status)status.textContent=bi(lang,`${count} 个项目`,`${count} projects`);});
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(!reduced&&typeof window.IntersectionObserver==='function'){
  const observer=new window.IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ps-visible');observer.unobserve(entry.target);}});},{threshold:.08});
  sections.forEach(section=>section.querySelectorAll('.ps-card').forEach((el,index)=>{el.style.setProperty('--ps-reveal-delay',`${Math.min(index,2)*70}ms`);el.classList.add('ps-reveal-ready');observer.observe(el);}));observers.push(observer);
 }
 dispose=()=>{removals.forEach(remove=>remove());observers.forEach(observer=>observer.disconnect());sections.forEach(section=>section.querySelectorAll('.ps-card').forEach(el=>el.classList.remove('ps-reveal-ready','ps-visible')));};
 return dispose;
}

export function admitCaseView(lang='zh') {
 const b=(zh,en)=>bi(lang,zh,en);
 const sections=[
  {id:'problem',title:b('从偏好，到可以行动的选校清单','From preferences to an actionable shortlist'),body:b('选校信息散落在学校、专业与各类统计页面中。用户不仅要找到学校，还要理解一个结果为什么符合自己的条件，并把值得继续了解的学校保存下来。Admit Compass 围绕搜索、证据和私人清单组织流程，让 AI 负责理解表达，让结构化数据负责学校与数字。','College research spans school pages, program directories, and statistics. Users need to find schools, understand why a result fits, and preserve options worth investigating. Admit Compass organizes search, evidence, and private shortlists: AI interprets the request; structured data supplies schools and numbers.')},
  {id:'contribution',title:b('我负责的部分，与团队协作边界','My ownership and team collaboration'),body:b('在 Yale MGT 656 团队项目中，我负责学校搜索筛选、私人 shortlist 的增删，以及全国院校与专业目录、官方链接和联邦 region 数据。搜索、清单与数据相关改动均已合并。相似学校检索、OpenRouter 解析与排序、部署和 CI 由队友分别承担；我与这些模块衔接，完成整体使用流程。','In this Yale MGT 656 team project, I owned school search filters, private shortlist add / remove flows, and national school / program directories, official links, and federal region data. These contributions were merged. Teammates owned similarity retrieval, OpenRouter parsing and ranking, and deployment / CI; I worked across these boundaries to connect the user journey.')},
  {id:'architecture',title:b('用模型解析偏好，用数据库回答事实','Let the model parse preferences and the database answer facts'),body:b('用户的一句话先被解释为硬条件与软偏好。硬条件用于筛选，软偏好用于排序；数据库返回实际学校与字段，避免让模型凭空生成学校或数值。可删除的条件标签让用户能够修正系统的理解。不能支持的条件以 “Can’t filter by” 明确显示；解析失败时保留回退路径。','A natural-language request becomes hard constraints and soft preferences. Constraints filter; preferences rank. The database returns actual schools and fields, rather than asking the model to invent institutions or numbers. Removable condition tags let users correct the interpretation. Unsupported conditions appear explicitly as “Can’t filter by,” with a fallback when parsing fails.')},
  {id:'delivery',title:b('从数据基础，到可持续迭代的全栈产品','From a data foundation to an iteratable full-stack product'),body:b('团队使用 Django 与 Templates 组织 Web 应用，Neon PostgreSQL 与 pgvector 提供数据与相似检索基础，Render 承载部署，OpenRouter 接入模型。通过 Agile 的故事、负责人和 PR 组织交付，把搜索、私人清单、相似学校与 AI 搜索逐步接在一起。技术选型服务于可核实、可保存、可继续使用的选校流程。','The team uses Django and Templates for the web application, Neon PostgreSQL and pgvector for data and similarity retrieval, Render for deployment, and OpenRouter for model access. Agile stories, owners, and pull requests organize incremental delivery across search, private shortlists, similar schools, and AI search. The architecture supports college research that is verifiable, saveable, and easy to continue.')},
  {id:'status',title:b('已有交付，和仍需要验证的部分','Delivered work and what still needs validation'),body:b('搜索、私人 shortlist 与相似学校已有实现；AI 一句话搜索的解析和排序代码已合并，但整体 AI 搜索故事仍开放。比较表与清单问答属于后续计划。2,462 所学校描述数据覆盖，而非使用人数或效果提升。目前没有 A/B 胜出、真实模型准确率、留存或录取结果的证据。','Search, private shortlists, and similar-school retrieval are implemented. Natural-language parsing and ranking code has been merged, while the overall AI-search story remains open. Comparison tables and shortlist Q&A are planned. The 2,462 schools describe data coverage, not users or impact. No winning A/B result, measured real-model accuracy, retention, or admissions outcome is established.')},
  {id:'judgment',title:b('我在这个项目中的产品判断','The product judgment I brought to the project'),body:b('AI 功能的价值，在于把用户的表达接到可验证的数据与可继续的操作上。搜索结果是否符合条件、不能处理的要求是否说清、保存后能否继续推进选择，比一句自然流畅的回答更接近这个产品要解决的问题。下一步应以真实查询检查筛选正确性、偏好理解与失败恢复，再观察清单是否帮助用户持续缩小选择范围。','The AI feature matters when it connects a user’s expression to verifiable data and a useful next action. Whether results meet constraints, unsupported requests are clear, and saved options support the next decision matters more than a fluent answer alone. The next evaluation should examine filter correctness, preference interpretation, and recovery on real queries, then observe whether shortlists help users narrow their choices over time.')}
 ];
 return `<article class="ps-admit-case"><nav class="ps-breadcrumb" aria-label="${b('面包屑','Breadcrumb')}"><a href="/projects/">Projects</a><span>/</span><span>Admit Compass</span></nav><header class="ps-admit-hero"><span class="eyebrow">YALE MGT 656 · TEAM PRODUCT</span><h1>Admit Compass</h1><p class="ps-admit-deck">${b('让一句话偏好，落到可以核实的选校清单。','From a sentence of preferences to a verifiable college shortlist.')}</p>${chips(stories['admit-compass'].capabilities,lang)}<div class="ps-admit-facts"><div><strong>2,462</strong><span>${b('学校数据覆盖','Schools in the data coverage')}</span></div><div><strong>Django</strong><span>${b('团队全栈产品','Team full-stack product')}</span></div><div><strong>Agile</strong><span>${b('故事 → PR → 迭代','Stories → PRs → Iteration')}</span></div></div></header><figure class="ps-admit-architecture"><figcaption>${b('AI 理解表达，数据提供事实，用户保留选择权。','AI interprets. Data grounds. Users keep control.')}</figcaption><div class="ps-architecture-flow">${[[b('一句话偏好','Natural-language preferences'),'Location · Program · Cost'],[b('解析与可编辑标签','Parse & editable tags'),b('硬条件 / 软偏好','Constraints / Preferences')],[b('数据筛选与排序','Database filtering & ranking'),'PostgreSQL · pgvector'],[b('学校结果与私人清单','Results & private shortlist'),b('官方来源 · 保存 / 移除','Official sources · Save / Remove')]].map(([title,body])=>`<div><strong>${esc(title)}</strong><span>${esc(body)}</span></div>`).join('')}</div><p>${b('图示为团队产品结构；我的主责是搜索、私人清单和数据基础。','Team product architecture. My ownership covers search, private shortlists, and the data foundation.')}</p></figure><div class="ps-case-layout"><nav class="ps-case-toc" aria-label="${b('案例目录','Case contents')}">${sections.map((s,i)=>`<a href="#admit-${s.id}"><span>0${i+1}</span>${esc(s.title)}</a>`).join('')}</nav><div class="ps-case-body">${sections.map((s,i)=>`<section id="admit-${s.id}"><span class="ps-kicker">0${i+1}</span><h2>${esc(s.title)}</h2><p>${esc(s.body)}</p></section>`).join('')}</div></div><a class="ps-case-link ps-next-case" href="/projects/career-compass/">${b('下一个案例：Career Compass','Next case: Career Compass')}</a></article>`;
}
