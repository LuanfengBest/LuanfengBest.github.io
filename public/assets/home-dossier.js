import {writingDate} from './writing-dates.js';
import {readingCarouselView} from './reading-carousel.js';
import {profile, writings} from './content.js';
import {narrative, homepagePrinciples, homepageDossier} from './revision-data.js';
import {projectHighlights} from './project-stories.js';

// Pure, bilingual markup; shared project cards own their local interactions.
export function homeDossierView(lang) {
 const t=v=>typeof v==='string'?v:v[lang];
 const bi=(zh,en)=>lang==='zh'?zh:en;
 const d=homepageDossier;
 const emphasizedHeadline=t(d.hero.headline).replace(/Agent Workflows|Agent 工作流/g,phrase=>`<em>${phrase}</em>`);
 const headlineLines=(/<br\s*\/?\s*>/i.test(emphasizedHeadline)?emphasizedHeadline:emphasizedHeadline.replace(/(?=<em>Agent)/,'<br>').replace(/(<\/em>\s*(?:&|与))/,'$1<br>')).split(/<br\s*\/?\s*>/i);
 const headlineMarkup=headlineLines.map(line=>`<span class="fusion-headline-line"><span>${line}</span></span>`).join('');
 const heading=(label,title,link='',id='',labelScope='')=>`<header class="atelier-section-heading" data-atelier-reveal><div><span class="eyebrow"${labelScope?` data-cms-scope="${labelScope}"`:''}>${label}</span><h2${id?` id="${id}"`:''}>${title}</h2></div>${link}</header>`;
 const renderMilestone=m=>`<article class="atelier-milestone" data-cms-scope="home-milestone-${m.id}" data-atelier-reveal><div class="atelier-milestone-marker" aria-hidden="true"></div><h3>${t(m.title)}</h3><aside class="atelier-skills" data-cms-scope="home-skills-${m.id}" aria-label="${bi('核心技能','Core skills')}"><span class="atelier-skills-label">Skills</span><ul class="atelier-skill-tags">${m.skills.map(skill=>`<li>${t(skill)}</li>`).join('')}</ul></aside><div class="atelier-milestone-links" data-cms-scope="home-milestone-links-${m.id}">${m.links.map(l=>`<a class="text-link" href="${l.href}">${t(l.label)}</a>`).join('')}</div></article>`;
 return `<div class="home-atelier home-cinematic">
 <section class="atelier-hero" aria-labelledby="home-title">
  <div class="atelier-hero-copy" data-atelier-reveal>
   <div data-cms-scope="home-hero"><span class="eyebrow atelier-hero-kicker">${bi('AI 产品 · 数据 · 独立构建','AI PRODUCT · DATA · INDEPENDENT BUILDS')}</span><h1 id="home-title">${headlineMarkup}</h1><p class="atelier-identity">${t(d.hero.identity)}</p><p class="atelier-intro">${t(d.hero.intro)}</p></div>
   <a class="story-portal" href="/about/" data-cms-scope="home-story-button"><span class="story-portal-orbit" aria-hidden="true">✧</span><span>${bi('读我的完整故事','Read my full story')}</span><span class="story-portal-line" aria-hidden="true"></span></a>
  </div>
  <aside class="atelier-person" data-cms-scope="home-identity" aria-label="${bi('个人档案','Profile')}">
   <div class="atelier-portrait-stage" data-atelier-portrait>
    <div class="fusion-portrait-grid" aria-hidden="true"></div><div class="atelier-orbit-ring ring-one" aria-hidden="true"></div><div class="atelier-orbit-ring ring-two" aria-hidden="true"></div><div class="fusion-orbit-particle" aria-hidden="true"><i></i></div>
    <div class="atelier-portrait-frame"><img src="${profile.homePhoto.src}" alt="${bi('魏鸾锋在游船上的生活照，背景是河流与城市天际线','Luanfeng Wei on a riverboat with the city skyline at sunset')}" width="${profile.homePhoto.width}" height="${profile.homePhoto.height}" fetchpriority="high" decoding="async"></div>
    <a class="atelier-orbit-word orbit-think" href="#product-principles"><span>Think.</span><small>${bi('业务洞察','Business insight')}</small></a><a class="atelier-orbit-word orbit-build" href="#selected-work"><span>Build.</span><small>${bi('Agent 系统',"Agent systems · AI products")}</small></a><a class="atelier-orbit-word orbit-learn" href="#reading"><span>Learn.</span><small>${bi('评测与反馈','Evaluation & feedback')}</small></a><span class="atelier-portrait-star" aria-hidden="true">✳</span>
   </div>
   <div class="atelier-person-caption"><h2>Luanfeng Wei<span>魏鸾锋</span></h2><span>YALE ’27</span></div>
   <div class="atelier-person-context"><p>${bi('耶鲁大学 · 生物统计硕士','Yale · M.S. Biostatistics')}</p><p>${bi('数据科学方向 · 2027 届',"")}</p></div>
  </aside>
 </section>
 <section class="atelier-section atelier-work" id="selected-work">
  ${heading('SELECTED WORK',bi('把复杂问题，做成可用的系统。','Make complex problems <em>workable.</em>'),`<a class="text-link" href="/projects/">${bi('全部 Project','All projects')}</a>`)}
  ${projectHighlights(lang)}
 </section>
 <section class="atelier-section atelier-principles" id="product-principles" aria-labelledby="principles-heading">
  ${heading(bi('PRODUCT JUDGMENT','MY PRODUCT JUDGMENT'),bi('产品认知，在实践中形成。','Judgment, formed <em>through practice.</em>'),'','principles-heading')}
  <div class="atelier-principles-list">${homepagePrinciples.map(item=>`<article class="atelier-principle" data-cms-scope="principle-${item.id}" data-atelier-reveal><h3>${t(item.heading)}</h3><p>${t(item.body)}</p></article>`).join('')}</div>
 </section>
 <section class="atelier-section atelier-about" id="about-me">
  ${heading(bi('能力增长曲线',"CAPABILITY GROWTH CURVE"),bi('同一条问题线，三段能力积累。',"One question. <em>Three stages of growth.</em>"),`<a class="text-link" href="/experience/">${bi('完整经历与课程','Experience & coursework')}</a>`,'','home-growth-label')}
  <div class="atelier-milestones">${d.milestones.map(m=>m.tracks?`<div class="atelier-milestone-dual">${m.tracks.map(renderMilestone).join('')}</div>`:renderMilestone(m)).join('')}</div>
 </section>
 <section class="atelier-section atelier-writing" id="thinking">${heading('THINKING IN PROGRESS',bi('学到什么，又开始追问什么。','What I am learning. <em>What I am questioning.</em>'),`<a href="/writing/" class="text-link">${bi('全部文章','All writing')}</a>`)}<div class="atelier-writing-list">${['agent-landscape','what-ai-product-means','career-retrospective'].map(id=>writings.find(w=>w.id===id)).filter(Boolean).map(w=>`<a href="${w.href||`/writing/${w.id}/`}" class="atelier-writing-link" data-atelier-reveal><span class="eyebrow">${t(w.label)}</span><h3>${t(w.title)}</h3><span class="atelier-writing-state">${t(w.state)}</span>${writingDate(w.id,lang)}</a>`).join('')}</div></section>
 ${readingCarouselView(lang)}
 </div>`;
}
