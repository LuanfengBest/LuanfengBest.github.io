import {narrative} from './revision-data.js';

const text=(zh,en,lang)=>lang==='en'?en:zh;

export function storySummary(lang){
 return `<div class="atelier-hero-story story-summary" data-cms-scope="home-story-summary"><p>${text('统计与金融是我的起点。在 Keeta 和滴滴，我练习用数据定位业务问题；到阿里巴巴，我开始把分析方法做成可复用的 Agent 工作流，进一步思考人机分工、质量评测与可靠交付。','Statistics and finance were my starting point. At Keeta and DiDi, I learned to diagnose business problems with data. At Alibaba, I helped turn analytical work into reusable agent workflows, working through human–AI responsibilities, evaluation, and reliable delivery.',lang)}</p><p>${text('独立做产品，让我把需求判断、全栈开发与 AI 应用连成完整过程。现在，我一边学习模型与 Agent 架构，一边在构建和使用中验证：技术怎样成为用户愿意长期使用的产品。','Building products independently connected user needs, full-stack development, and AI capabilities. I now study models and agent architectures alongside hands-on product work, learning what makes a product useful enough to keep using.',lang)}</p><a class="story-full-link" href="/about/">${text('阅读完整故事','Read my full story',lang)}</a></div>`;
}

export function fullStoryView(lang){
 const t=value=>typeof value==='string'?value:value[lang];
 return `<article class="story-page"><a class="text-link" href="/">${text('返回首页','Back to home',lang)}</a><header class="story-page-heading" data-cms-scope="full-story-heading"><span class="eyebrow">${text('关于我','MY STORY',lang)}</span><h1>${text('从理解业务，到做出有用的 AI 产品。','From understanding a business to building useful AI products.',lang)}</h1></header><section class="story-body" data-cms-scope="home-full-story" data-cms-route="/" aria-label="${text('完整个人叙述','Full personal story',lang)}"><div class="story-prose">${narrative.about.map(p=>`<p>${t(p)}</p>`).join('')}</div></section></article>`;
}
