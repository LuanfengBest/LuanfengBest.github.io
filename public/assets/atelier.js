import { projects, writings } from './content.js';
import { initHomeMotion } from './home-motion.js';
let dispose = null;
const tr = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.zh || '';

export function initAtelier(language = 'zh') {
  if (typeof window === 'undefined' || !document.createElement) return;
  dispose?.();
  const bi = (zh,en) => language === 'zh' ? zh : en;
  const events = new AbortController();
  const on = (element,type,handler,options={}) => element?.addEventListener(type,handler,{...options,signal:events.signal});
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover:hover) and (pointer:fine)');
  let paused = reduce.matches;

  document.body.classList.toggle('motion-paused',paused);
  document.documentElement.classList.toggle('motion-paused',paused);
  document.body.classList.add('atelier-site');
  const progress = document.createElement('div');
  progress.className='atelier-reading-progress'; progress.setAttribute('aria-hidden','true');
  document.body.append(progress);
  on(reduce,'change',()=>{
    paused=reduce.matches;
    document.body.classList.toggle('motion-paused',paused);
    document.documentElement.classList.toggle('motion-paused',paused);
    window.dispatchEvent(new CustomEvent('portfolio:motion',{detail:{enabled:!paused}}));
  });
  document.querySelectorAll('[data-ask-luanfeng]').forEach(button=>on(button,'click',()=>window.dispatchEvent(new CustomEvent('portfolio:assistant-open',{detail:{question:button.dataset.askLuanfeng||''}}))));

  const stages=[...document.querySelectorAll('[data-atelier-stage]')];
  stages.forEach(button=>on(button,'click',()=>{
    const current=button.dataset.atelierStage;
    stages.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    document.querySelectorAll('[data-atelier-detail]').forEach(item=>item.dataset.active=String(item.dataset.atelierDetail===current));
    document.querySelectorAll('[data-atelier-stage-item]').forEach(item=>item.dataset.active=String(item.dataset.atelierStageItem===current));
  }));
  const interactive=[...document.querySelectorAll('[data-atelier-portrait],[data-atelier-spotlight],.atelier-project-small,.ps-card,.support-case,.project-card,.atelier-work-card,.ec-internship,.atelier-principle,.atelier-milestone,.rc-card')];
  interactive.forEach(card=>{
    card.classList.add('atelier-interactive');
    on(card,'pointermove',event=>{if(paused||!fine.matches)return;const b=card.getBoundingClientRect();const x=Math.max(0,Math.min(1,(event.clientX-b.left)/b.width));const y=Math.max(0,Math.min(1,(event.clientY-b.top)/b.height));card.style.setProperty('--hover-x',`${x*100}%`);card.style.setProperty('--hover-y',`${y*100}%`);card.style.setProperty('--pointer-x',`${x*100}%`);card.style.setProperty('--pointer-y',`${y*100}%`);card.style.setProperty('--tilt-x',`${(.5-y)*4}deg`);card.style.setProperty('--tilt-y',`${(x-.5)*4}deg`);});
    on(card,'pointerleave',()=>{card.style.setProperty('--tilt-x','0deg');card.style.setProperty('--tilt-y','0deg');});
  });
  const reveals=[...document.querySelectorAll('[data-atelier-reveal],.dossier-section,.home-principles,.page-intro~section,.experience-row,.writing-row,.case-body>section,.notion-case-body>section')];
  let observer=null;
  if('IntersectionObserver' in window){
    observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('atelier-awaiting');entry.target.classList.add('atelier-revealed');observer.unobserve(entry.target);}}),{threshold:.06,rootMargin:'0px 0px 36px 0px'});
    reveals.forEach(item=>{if(item.getBoundingClientRect().top>window.innerHeight&&!paused)item.classList.add('atelier-awaiting');observer.observe(item);});
  }
  let frame=0;
  function updateProgress(){frame=0;const height=document.documentElement.scrollHeight-innerHeight;progress.style.setProperty('--read',height>0?String(Math.min(1,scrollY/height)):'0');}
  on(window,'scroll',()=>{if(!frame)frame=requestAnimationFrame(updateProgress);},{passive:true});
  on(window,'resize',updateProgress,{passive:true});updateProgress();
  on(window,'portfolio:motion',event=>{if(!event.detail?.enabled){reveals.forEach(item=>item.classList.remove('atelier-awaiting'));interactive.forEach(card=>{card.style.setProperty('--tilt-x','0deg');card.style.setProperty('--tilt-y','0deg');});}});
  dispose=()=>{events.abort();observer?.disconnect();cancelAnimationFrame(frame);progress.remove();reveals.forEach(item=>item.classList.remove('atelier-awaiting'));};
  return dispose;
}
