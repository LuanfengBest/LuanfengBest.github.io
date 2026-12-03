let disposeIntro=null;
export function initHomeMotion({force=false}={}){
 if(typeof window==='undefined'||typeof document==='undefined')return()=>{};
 disposeIntro?.();
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 const studio=new URLSearchParams(location.search).has('studio_preview');
 let seen=false;try{seen=sessionStorage.getItem('portfolio:meteor-intro')==='1';}catch{}
 if(media.matches||studio||(!force&&(seen||location.hash)))return()=>{};
 const en=document.documentElement.lang==='en';
 const root=document.createElement('div');root.className='meteor-intro';root.id='home-cinematic-intro';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',en?'Welcome to Luanfeng’s portfolio':'欢迎来到魏鸾锋的个人主页');root.setAttribute('data-cms-ignore','');
 root.innerHTML=`<div class="meteor-universe" aria-hidden="true"><div class="meteor-nebula"></div><div class="meteor-orbits"></div>${Array.from({length:48},(_,i)=>`<i class="meteor-star" style="--x:${(i*47+13)%100}%;--y:${(i*31+7)%100}%;--delay:${(i%9)*.17}s;--size:${i%4===0?3:1}px"></i>`).join('')}<div class="meteor-trails">${Array.from({length:7},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div><div class="meteor-horizon"></div></div><div class="meteor-signature"><span class="meteor-kicker">${en?'A WORLD IN THE MAKING':'保持好奇 · 亲手创造'}</span><strong>Luanfeng Wei</strong><span class="meteor-coordinate">${en?'Ideas, grounded in reality.':'让想法，走进现实。'}</span></div><button class="meteor-skip" type="button">${en?'Skip intro':'跳过开场'}</button>`;
 const focused=document.activeElement;
 const previousOverflow=document.body.style.overflow;
 const app=document.getElementById('app'),oldInert=app?.inert;
 if(app)app.inert=true;
 document.body.style.overflow='hidden';document.body.append(root);
 const abort=new AbortController();let done=false,exitTimer;const start=performance.now();
 function cleanup(){clearTimeout(timer);clearTimeout(exitTimer);abort.abort();root.remove();document.body.style.overflow=previousOverflow;if(app)app.inert=oldInert;if(disposeIntro===cleanup)disposeIntro=null;}
 function finish(immediate=false){if(done)return;done=true;try{sessionStorage.setItem('portfolio:meteor-intro','1');}catch{}
 if(app)app.inert=oldInert;document.body.style.overflow=previousOverflow;
 document.body.classList.add('home-intro-page-enter');root.classList.add('meteor-exit');
 if(immediate)cleanup();else exitTimer=setTimeout(cleanup,600);
 if(root.contains(document.activeElement)){const target=focused?.isConnected&&focused!==document.body?focused:document.getElementById('main');target?.setAttribute('tabindex','-1');target?.focus({preventScroll:true});}
 }
 const timer=setTimeout(()=>finish(),1800);
 root.querySelector('button').addEventListener('click',()=>finish(true),{signal:abort.signal});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();finish(true);}else if(e.key==='Tab'){root.querySelector('button').focus();e.preventDefault();}},{signal:abort.signal});
 media.addEventListener('change',()=>{if(media.matches)finish(true);},{signal:abort.signal});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&performance.now()-start>2400)finish(true);},{signal:abort.signal});
 disposeIntro=cleanup;return cleanup;
}
