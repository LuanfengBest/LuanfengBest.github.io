import {writingDate} from './writing-dates.js';
import { voiceContent } from './ai-voice-content.js';

const copy = {
 zh: {
  category:'产品思考', label:'AI 语音 · 产品观察', deck:'从一次产品体验出发，拆开语音产品的交付、技术链路与竞争壁垒。', author:'魏鸾锋', date:'2026 年 12 月', contents:'文章目录', back:'返回 Writing',
  forms:['输入','成稿','执行'], promises:['把话说对','把想法整理好','把事做完'], outputs:['可编辑的文字','可以直接使用的文稿','任务结果与进度'],
  formTitle:'同样是开口说话，交付的东西不同。', formHint:'选择一种形态，对照它的链路和产物。', pipelineTitle:'从声音到结果：三条典型技术链路', pipelineHint:'语音处理相互复用，区别在于后续如何理解、组织和执行。',
  mapTitle:'一层基础能力，五类产品方向', mapHint:'点击分类，可查看下方产品对照表。', supply:'能力供给层', supplyText:'ASR / TTS / 实时语音模型 / ElevenAPI',
  categories:['语音输入','记录与翻译','语音 Agent','对话与陪伴','内容创作'], purpose:['声音变文字','纪要、待办、译文','边听边执行','对话本身是体验','音频生成与配音'],
  links:[['A → B','加 skill 与模板'],['A → C','接入下游工具'],['B → C','把待办交给 Agent']],
  result:'交付', examples:'对应产品', pipeline:'典型链路',
  steps:[['声音','VAD','ASR + 轻度清理','文字上屏'],['声音','ASR · 切段 / 说话人分离','LLM · 场景提示词 / 模板','成品文稿'],['声音 ⇄ 实时语音模型','意图解析','Agent · 调工具 / 操作电脑 / 生成界面','语音回报进度']],
  examplesText:['输入法、ChatGPT Dictate；Chatterfly 未开 skill 时。','Chatterfly skill、讯飞意图成稿、会议摘要。','Muse、Cursor Voice Chat、Telos-Live-1、A2UI 演示。'],
  distinctions:['重点是识别与清理，文字仍交给用户处理。','按场景组织内容，交付可直接使用的文稿。','前台对话与后台执行可以同时进行，持续跟进任务。'],
  close:'从识别准确，到理解意图，再到执行任务。', closeBody:'个人上下文、分发入口、低延迟与可靠执行，决定语音能否成为持续使用的 Agent 入口。'
 },
 en: {
  category:'Product thinking',label:'AI VOICE · PRODUCT NOTES',deck:'A hands-on look at what voice products deliver, how they work, and where defensibility is shifting.',author:'Luanfeng Wei',date:'December 2026',contents:'In this article',back:'Back to Writing',
  forms:['Input','Drafting','Execution'],promises:['Capture the words','Shape the deliverable','Complete the task'],outputs:['Editable text','A ready-to-use draft','Task results and progress'],
  formTitle:'The same act of speaking. Different deliverables.',formHint:'Choose a form to compare its pipeline and output.',pipelineTitle:'From speech to results: three typical pipelines',pipelineHint:'The speech components overlap; the difference is what happens after recognition.',
  mapTitle:'One enabling layer. Five product directions.',mapHint:'Choose a category to jump to its comparison below.',supply:'Enabling infrastructure',supplyText:'ASR / TTS / real-time voice models / ElevenAPI',
  categories:['Voice input','Recording & translation','Voice agents','Conversation & companionship','Content creation'],purpose:['Speech to text','Notes, actions, translations','Listen and execute','Conversation is the experience','Audio generation and dubbing'],
  links:[['A → B','Add skills and templates'],['A → C','Connect downstream tools'],['B → C','Delegate action items to agents']],
  result:'Deliverable',examples:'Examples',pipeline:'Typical pipeline',
  steps:[['Speech','VAD','ASR + light cleanup','Text in the app'],['Speech','ASR · chunking / diarization','LLM · prompts / templates','Finished draft'],['Speech ⇄ real-time voice model','Intent parsing','Agent · tools / computer use / UI generation','Spoken progress updates']],
  examplesText:['Voice keyboards, ChatGPT Dictate; Chatterfly without a skill.','Chatterfly skills, iFlytek intent-based drafting, meeting summaries.','Muse, Cursor Voice Chat, Telos-Live-1, and the A2UI demo.'],
  distinctions:['Recognition and cleanup; the user still takes the text forward.','Organize content for the situation and deliver a usable draft.','Foreground conversation and background execution can run concurrently.'],
  close:'From accurate recognition to intent and action.',closeBody:'Personal context, distribution, low latency, and reliable execution determine whether voice becomes an enduring interface to agents.'
 }
};

function flow(steps){return `<ol class="voice-flow">${steps.map(step=>`<li>${step}</li>`).join('')}</ol>`;}
function formExplorer(c){
 return `<figure class="voice-explorer" data-cms-scope="voice-explorer"><figcaption><h3>${c.formTitle}</h3><p>${c.formHint}</p></figcaption><div class="voice-form-buttons" role="tablist" aria-label="${c.pipeline}">${c.forms.map((name,i)=>`<button type="button" role="tab" id="voice-tab-${i}" data-voice-form="${i}" aria-selected="${i===0}" aria-controls="voice-panel-${i}" tabindex="${i===0?0:-1}"><span>${name}</span><strong>${c.promises[i]}</strong></button>`).join('')}</div>${c.forms.map((name,i)=>`<div role="tabpanel" id="voice-panel-${i}" aria-labelledby="voice-tab-${i}" tabindex="0" class="voice-form-panel" ${i?'hidden':''}><div class="voice-output"><span>${c.result}</span><strong>${c.outputs[i]}</strong></div>${flow(c.steps[i])}<p>${c.distinctions[i]}</p><p class="voice-examples"><b>${c.examples}</b>${c.examplesText[i]}</p></div>`).join('')}</figure>`;
}
function productMap(c){
 return `<figure class="voice-product-map" data-cms-scope="voice-map"><figcaption><h3>${c.mapTitle}</h3><p>${c.mapHint}</p></figcaption><div class="voice-supply"><span>${c.supply}</span><strong>${c.supplyText}</strong></div><div class="voice-branches" aria-hidden="true"></div><div class="voice-map-nodes">${c.categories.map((label,i)=>`<a href="#voice-category-${'abcde'[i]}"><span class="voice-letter">${'ABCDE'[i]}</span><strong>${label}</strong><small>${c.purpose[i]}</small></a>`).join('')}</div><div class="voice-map-links">${c.links.map(([from,to])=>`<p><b>${from}</b><span>${to}</span></p>`).join('')}</div></figure>`;
}
function pipelineChart(c){
 return `<figure class="voice-pipelines" data-cms-scope="voice-pipelines"><figcaption><h3>${c.pipelineTitle}</h3><p>${c.pipelineHint}</p></figcaption>${c.forms.map((label,i)=>`<div class="voice-pipeline-lane"><div class="voice-lane-title"><strong>${label}</strong><span>${c.outputs[i]}</span></div><div>${flow(c.steps[i])}<p class="voice-examples">${c.examplesText[i]}</p></div></div>`).join('')}</figure>`;
}

export function voiceArticle(language='zh'){
 const lang=language==='en'?'en':'zh', c=copy[lang], sections=voiceContent.sections[lang];
 const title=voiceContent.title[lang].replace(lang==='zh'?'：':': ',lang==='zh'?'：</span> <span>':':</span> <span>');
 const bars=Array.from({length:36},(_,i)=>`<i style="--height:${10+Math.round(Math.abs(Math.sin(i*.61))*42)}px;--delay:${i*-.08}s"></i>`).join('');
 return `<div class="case-breadcrumb"><a href="/writing/?lang=${lang}">Writing</a><span>/</span><span>${c.category}</span></div><article class="voice-article"><header class="voice-header" data-cms-scope="voice-header"><div class="voice-kicker"><span>${c.label}</span>${writingDate('ai-voice-products',lang)}</div><h1><span>${title}</span></h1><p class="voice-deck">${c.deck}</p><div class="voice-byline"><span>${c.author}</span><div class="voice-wave" aria-hidden="true" data-cms-ignore>${bars}</div></div></header><div class="voice-layout"><nav class="voice-toc" aria-label="${c.contents}"><span>${c.contents}</span>${sections.map(s=>`<a href="#voice-${s.id}">${s.title}</a>`).join('')}</nav><div class="voice-body">${sections.map(s=>{
  let body=s.body.replace('<!-- PRODUCT_MAP -->',productMap(c)).replace('<!-- PIPELINES -->',pipelineChart(c));
  if(s.id==='forms')body=formExplorer(c)+body;
  if(s.id==='map'){
    // Put the complete relationship map before its detailed comparison table.
    const map=productMap(c);body=map+body.replace(map,'');
  }
  return `<section id="voice-${s.id}" data-cms-scope="voice-${s.id}" class="voice-section"><h2>${s.title}</h2>${body}</section>`;
 }).join('')}<a class="button outline voice-back" href="/writing/?lang=${lang}">${c.back}</a></div></div></article>`;
}

let disposeVoice=null;
export function initVoiceArticle(){
 if(typeof window==='undefined'||!document.createElement)return;
 disposeVoice?.();
 const root=document.querySelector('.voice-article');if(!root)return;
 const lang=document.documentElement.lang==='en'?'en':'zh';
 document.title=voiceContent.title[lang]+' · Writing';
 document.querySelector('meta[name="description"]')?.setAttribute('content',copy[lang].deck);
 document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);
 document.querySelector('meta[property="og:description"]')?.setAttribute('content',copy[lang].deck);
 const events=new AbortController(),options={signal:events.signal};
 const tabs=[...root.querySelectorAll('[data-voice-form]')];
 function activate(index,focus=false){
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;root.querySelector('#voice-panel-'+i).hidden=i!==index;});
  if(focus)tabs[index].focus();
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>activate(i),options);
  tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(i+1)%tabs.length;else if(event.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();activate(next,true);},options);
 });
 let observer;
 if('IntersectionObserver' in window){
  const links=[...root.querySelectorAll('.voice-toc a')];
  observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}},{rootMargin:'-10% 0px -65% 0px'});
  root.querySelectorAll('.voice-section').forEach(s=>observer.observe(s));
 }
 disposeVoice=()=>{events.abort();observer?.disconnect();};
}
