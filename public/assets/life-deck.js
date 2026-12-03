/* A quiet, automatically advancing photo reel built from the supplied photographs. */
const shots = [
  { id:'river', src:'/assets/home-portrait-river-scene.png', title:{zh:'河流与城市的傍晚',en:'An evening by the river'}, note:{zh:'留一点时间，看周围的世界。',en:'A little time to look around.'}, alt:{zh:'魏鸾锋在游船上，身后是河流与城市天际线',en:'Luanfeng Wei on a riverboat, with the river and city skyline behind her'} },
  { id:'autumn', src:'/assets/home-portrait.png', title:{zh:'秋天的湖边',en:'An autumn afternoon'}, note:{zh:'把喜欢的颜色和片刻留下来。',en:'Keeping a few colors and moments.'}, alt:{zh:'魏鸾锋站在湖边，身后是秋色山林',en:'Luanfeng Wei beside a lake with autumn foliage in the background'} },
];
const tr=(value,lang)=>value[lang==='en'?'en':'zh'];
export function lifeDeckView(lang='zh') {
  const bi=(zh,en)=>lang==='en'?en:zh;
  return `<section class="life-reel" data-life-reel><header class="page-intro"><span class="eyebrow">LIFE</span><h1>${bi('生活里，留一点空白。','A little room for life.')}</h1><p>${bi('一些照片，一些值得停留的片刻。','A few photographs. A few moments worth keeping.')}</p></header><div class="life-screen" tabindex="0" aria-label="${bi('生活照片轮播，可用左右方向键切换','Personal photo reel. Use left and right arrow keys to change photographs')}">${shots.map((s,i)=>`<figure class="life-shot${i===0?' is-current':''}" data-shot="${i}" data-cms-scope="life-photo-${s.id}" aria-hidden="${i!==0}"><img class="life-backdrop" src="${s.src}" alt="" aria-hidden="true"><img class="life-photo" src="${s.src}" alt="${tr(s.alt,lang)}" decoding="async"><figcaption><h2>${tr(s.title,lang)}</h2><p>${tr(s.note,lang)}</p></figcaption></figure>`).join('')}</div><div class="life-reel-controls"><div class="life-shot-tabs" role="group" aria-label="${bi('选择照片','Choose a photograph')}">${shots.map((s,i)=>`<button type="button" data-select-shot="${i}" aria-pressed="${i===0}"><span>${tr(s.title,lang)}</span><i aria-hidden="true"></i></button>`).join('')}</div><button class="life-playback" type="button" data-reel-pause data-cms-ignore aria-pressed="false">${bi('暂停轮播','Pause slideshow')}</button><span class="life-reel-status" data-cms-ignore role="status" aria-live="polite"></span></div></section>`;
}
let dispose=()=>{};
export function initLifeDeck(lang='zh') {
  dispose(); dispose=()=>{};
  if(typeof window==='undefined'||typeof document==='undefined')return dispose;
  const root=document.querySelector('[data-life-reel]');if(!root)return dispose;
  const bi=(zh,en)=>lang==='en'?en:zh;
  const screen=root.querySelector('.life-screen');const slides=[...root.querySelectorAll('[data-shot]')];const tabs=[...root.querySelectorAll('[data-select-shot]')];const pause=root.querySelector('[data-reel-pause]');const status=root.querySelector('.life-reel-status');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const listeners=[];const on=(target,type,fn,opts)=>{target?.addEventListener(type,fn,opts);listeners.push(()=>target?.removeEventListener(type,fn,opts));};
  const studioPreview=window.parent!==window&&new URLSearchParams(window.location?.search||'').get('studio_preview')==='1';
  let selected=0,timer=null,userPaused=studioPreview,hover=false,focused=false,visible=true,stopped=false,globalEnabled=!document.body.classList.contains('motion-paused');
  const mayPlay=()=>globalEnabled&&!stopped&&!userPaused&&!hover&&!focused&&visible&&!document.hidden&&!reduced.matches&&!document.body.classList.contains('motion-paused');
  function schedule(){clearTimeout(timer);timer=null;const playing=mayPlay();root.dataset.playing=String(playing);pause.textContent=userPaused?bi('继续播放','Resume slideshow'):bi('暂停轮播','Pause slideshow');pause.setAttribute('aria-pressed',String(userPaused));pause.disabled=!globalEnabled||reduced.matches||document.body.classList.contains('motion-paused');if(pause.disabled)pause.textContent=bi('动效已关闭','Motion is off');if(playing)timer=setTimeout(()=>show(selected+1,false),5200);}
  function show(index,announce=true){selected=(index+slides.length)%slides.length;slides.forEach((slide,i)=>{slide.classList.toggle('is-current',i===selected);slide.setAttribute('aria-hidden',String(i!==selected));});tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===selected)));if(announce)status.textContent=tr(shots[selected].title,lang);schedule();}
  tabs.forEach((button,i)=>on(button,'click',()=>show(i)));
  on(pause,'click',()=>{userPaused=!userPaused;if(!userPaused)focused=false;schedule();});
  on(screen,'keydown',event=>{if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();show(selected+(event.key==='ArrowRight'?1:-1));}});
  on(screen,'pointerenter',event=>{if(event.pointerType==='mouse'){hover=true;schedule();}});on(screen,'pointerleave',()=>{hover=false;schedule();});
  on(root,'focusin',()=>{focused=true;schedule();});on(root,'focusout',event=>{if(!root.contains(event.relatedTarget)){focused=false;schedule();}});
  on(document,'visibilitychange',schedule);on(reduced,'change',schedule);on(window,'portfolio:motion',event=>{if(typeof event.detail?.enabled==='boolean')globalEnabled=event.detail.enabled;schedule();});
  let observer=null;
  if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;schedule();},{threshold:.15});observer.observe(screen);}
  schedule();
  dispose=()=>{stopped=true;clearTimeout(timer);observer?.disconnect();listeners.splice(0).forEach(remove=>remove());root.dataset.playing='false';};return dispose;
}
