'use strict';
const all=q=>Array.from(document.querySelectorAll(q)),hero=$('.hero'),portfolio=$('#portfolio'),section=$('#section'),overview=$('#work'),grid=$('#grid'),stage=$('#stage'),reel=$('#reel'),skip=$('#skip'),range=$('#meter input');
history.scrollRestoration='manual';
const aliases={'wind-horse':'wind','iqiyi-matrix':'matrix','meta-games':'meta','neon-specimen':'neon','magic-v6':'honor','rust-mobile':'rust','laferrari':'car','keystroke':'keyboard','fan-edit':'fan','anime-cuts':'cuts','bluefocus-launch':'launch','wangxiu-july':'july','heading-north':'north','hospital-profile':'hospital'};
// The intro and the work pages keep independent choices for this tab.
const languages={cover:'en',portfolio:'zh'};
for(const scope of Object.keys(languages)){
 try{
  const saved=sessionStorage.getItem('alaric.lang.'+scope);
  if(saved==='en'||saved==='zh')languages[scope]=saved;
 }catch{}
}
let english=languages.cover==='en';
const tr=v=>String(v).split('|')[+english]??String(v).split('|')[0],num=n=>String(n).padStart(2,'0'),fmt=n=>num(Math.floor(n/60))+':'+num(n%60);
const pic=(k,alt='',lazy='lazy')=>'<img src="assets/'+k+'.webp" alt="'+alt+'" loading="'+lazy+'" draggable="false">';
const keys=Object.keys(groups),group=k=>groups[k][+english],list=k=>k==='work'?featured:Object.keys(works).filter(id=>works[id].section===k);
const arrow='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 20 20 4M4 4h16v16"/></svg>';
let page='',item='',index=0,topic=0,cut=0,origin=null,scrollAt=0,playing=false,ribbon=null,failed=false,clock=1,frame,stamp=0,resume=false;
const zoom=$('#zoom');
function languageScope(){return page==='home'&&!item?'cover':'portfolio'}
function panelLanguage(){
 panel.lang=english?'en':'zh-CN';
 $('.floating').textContent=tr('EN|中文');
 $('.floating').setAttribute('aria-label',tr('Switch to English|切换为中文'));
 $('.close').setAttribute('aria-label',tr('关闭|Close'));
 $('#zoom button').setAttribute('aria-label',tr('关闭|Close'));
}
function navText(){
 panelLanguage();
 if(page==='home'&&item)return;
 document.documentElement.lang=english?'en':'zh-CN';
 document.title='ALARIC — '+(works[item]?tr(works[item].title):groups[page]?group(page):tr('伍恩扬作品集|Enyang Wu Portfolio'));
 all('.language:not(.floating)').forEach(b=>{
  (b.querySelector('span')||b).textContent=tr('EN|中文');
  b.setAttribute('aria-label',tr('Switch to English|切换为中文'));
 });
 all('[data-page="about"]').forEach(b=>b.textContent=tr('关于我|About'));
 keys.forEach(k=>$('.links [data-page="'+k+'"]').textContent=k==='ops'&&english?'Social':group(k));
 $('.identity p').innerHTML=tr('<span><span>以镜头</span>记录真实</span><span><span>用 <b>AI</b></span>构建想象</span>|<span>Reality through my lens</span><span>Imagination through AI</span>');
 $('.word').setAttribute('aria-label',tr('你好，我是 ALARIC|Hi, I’m Alaric'));
 photo.alt=tr('伍恩扬的数字头像|Alaric’s digital portrait');drag.setAttribute('aria-label',tr('拖动头像改变表情，轻点脸颊眨眼，轻点头发换色|Drag to stretch, tap a cheek to wink or tap the hair to change colour.'));
 const brand=$('.brand');
 brand.title=tr('返回封面|Back to cover');brand.setAttribute('aria-label',brand.title);
 $('.links').setAttribute('aria-label',tr('主导航|Portfolio'));
 $('#back').textContent=tr('← 总览|← Overview');$('.right a').innerHTML='<i></i>'+tr('联系我|Let’s talk');
 stage.setAttribute('aria-label',tr('代表作品|Selected work'));range.setAttribute('aria-label',tr('影带进度|Ribbon progress'));
 $('#chapters').setAttribute('aria-label',tr('分类浏览|Explore by category'));
 $('#chapters').innerHTML=keys.map((k,i)=>'<button data-page="'+k+'"><small>0'+(i+1)+'<span> / '+num(list(k).length)+' '+(k==='ops'?tr('个案例|cases'):tr('个项目|projects'))+'</span></small><strong>'+group(k)+arrow+'</strong></button>').join('');
 grid.querySelectorAll('button').forEach((b,i)=>{b.querySelector('span').textContent=tr(works[featured[i]].title)+' ↗';b.setAttribute('aria-label',num(i+1)+' '+tr(works[featured[i]].title))});
 copyEditor.syncList();
 updateButtons();
}
function buildGrid(){
 grid.innerHTML=featured.map(k=>'<button data-project="'+k+'">'+pic(featuredCovers[k],'','eager')+'<span></span></button>').join('');
}
function updateButtons(){
 const done=clock>=1;
 skip.textContent=done?tr('重播|Replay'):tr('看全部|View grid');
 reel.hidden=done;reel.textContent=playing?'Ⅱ':'▶';reel.setAttribute('aria-label',playing?tr('暂停|Pause'):tr('播放|Play'));
 $('#transport').hidden=page!=='work'||failed||reduce.matches;
}
function stop(){cancelAnimationFrame(frame);playing=false;stamp=0;updateButtons()}
function seek(v){
 clock=clamp(v,0,1);range.value=clock*1000;$('#meter span').textContent=Math.round(clock*100)+'%';
 const done=clock>=1;grid.inert=!done;stage.classList.toggle('complete',done);$('#meter').hidden=done;
 if(ribbon&&!failed&&!reduce.matches)ribbon.show(.185+.588*clock);
 if(done)stop();else updateButtons()
}
function tick(time){
 if(!playing)return;const d=stamp?Math.max(0,time-stamp):0;stamp=time;seek(clock+d*1.3/10500);
 if(playing)frame=requestAnimationFrame(tick)
}
function play(){if(failed||reduce.matches||page!=='work'||panel.open||!ribbon)return;stop();if(clock===1)seek(0);playing=true;updateButtons();frame=requestAnimationFrame(tick)}
// The ribbon and the reduced-motion grid share the same target rectangles.
function overviewLayout(w,h){
 const cols=w/h<.83?2:w/h<1.43?3:4,rows=12/cols;
 const edge=parseFloat(getComputedStyle($('#chapters')).marginLeft);
 const gap=Math.min(w,h)<600?8:Math.min(w,h)<900?16:20;
 const tile=Math.min((w-2*edge-gap*(cols-1))/cols,(h-gap*(rows+1))/rows*16/9);
 return {cols,rows,gap,tile};
}
function flatLayout(){
 if(!stage.clientWidth||!stage.clientHeight)return;
 const {cols,gap,tile}=overviewLayout(stage.clientWidth,stage.clientHeight);
 grid.style.cssText='width:'+(tile*cols+gap*(cols-1))+'px;grid-template-columns:repeat('+cols+',minmax(0,1fr));gap:'+gap+'px';
}
function fallback(){
 stop();stage.classList.add('flat');grid.querySelectorAll('button').forEach(b=>b.removeAttribute('style'));flatLayout();seek(1)
}
function loadJS(src){return new Promise((ok,no)=>{const script=document.createElement('script');script.src=src;script.onload=ok;script.onerror=no;document.head.append(script)})}
let pending;
async function showOverview(auto){
 if(!grid.childElementCount){buildGrid();navText()}
 if(failed||reduce.matches){fallback();return}
 stage.classList.remove('flat');
 if(!ribbon){
  stage.classList.add('flat');seek(1);$('#transport').hidden=true;
  try{
   pending??=Promise.all([loadJS('textures.js'),loadJS('ribbon.js')]);await pending;
   if(page!=='work'||reduce.matches)return;
   ribbon??=makeRibbon(Object.entries(featuredCovers),overviewLayout);
  }catch(e){failed=true;fallback();return}
 }
 stage.classList.remove('flat');grid.removeAttribute('style');ribbon.resize();seek(auto&&!panel.open?0:1);if(auto)play()
}
$('#gl').addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;fallback()});
reduce.addEventListener('change',()=>{if(page==='work')showOverview(false)});
reel.onclick=()=>playing?stop():play();skip.onclick=()=>clock===1?play():seek(1);
range.oninput=()=>{stop();seek(+range.value/1000)};
stage.addEventListener('wheel',e=>{if(clock>=1||e.ctrlKey||!ribbon)return;e.preventDefault();stop();seek(clock+e.deltaY/2100)},{passive:false});
let touchY=0,startP=0;
stage.addEventListener('touchstart',e=>{touchY=e.touches[0].clientY;startP=clock},{passive:true});
stage.addEventListener('touchmove',e=>{if(e.target!==range&&startP<1&&ribbon&&Math.abs(e.touches[0].clientY-touchY)>8){stop();seek(startP+(touchY-e.touches[0].clientY)/stage.offsetHeight)}},{passive:true});
addEventListener('resize',()=>{if(page!=='work')return;if(stage.classList.contains('flat'))flatLayout();else if(ribbon&&!failed&&!reduce.matches){ribbon.resize();seek(clock)}});
function posterFor(id){
 return featuredCovers[id] ?? id;
}
function cover(w){
 let k=w.id;
 if(k==='matrix')return '<div class="profileCover" aria-hidden="true"><div class="profileGrid">'+w.files.map(f=>'<div class="profileCrop '+posts[f][1]+'">'+pic(f+'-profile')+'</div>').join('')+'</div></div>';
 const set=k==='launch'?['barista','treehouse','hideout']:k==='meta'?Object.values(w.variants).flat():k==='shorts'?['tv2','tv1','tv3']:[posterFor(k)];
 return '<div class="images '+(set.length>1?'strip':'')+'">'+set.map(s=>pic(s)).join('')+'</div>';
}
function duration(w){
 const n=w.files.length;
 const full=dossiers[w.id]?.full;
 if(full)return tr('预告 |Trailer ')+media[w.files[0]][0]+' · '+tr('完整版 |Full film ')+full;
 if(w.id==='launch')return tr('2 个赛道 · 4 条视频|2 niches · 4 videos');
 if(w.variants)return n+tr(w.id==='shorts'?' 个项目 · | projects · ':' 款游戏 · | games · ')+Object.values(w.variants).flat().length+tr(' 条视频| videos');
 return n===0?tr('案例复盘|Case study'):n===1?media[w.files[0]][0]:n+tr(' 条视频| videos')
}
function catalog(){
 const ids=list(page),next=keys[(keys.indexOf(page)+1)%3];
 section.innerHTML='<nav class="switch">'+keys.map(k=>'<button data-page="'+k+'" aria-pressed="'+(k===page)+'">'+group(k)+'</button>').join('')+'</nav><div class="intro"><h1>'+group(page)+'<sup>('+num(ids.length)+')</sup></h1><p>'+groups[page][2+Number(english)]+'</p></div><div class="catalog '+page+'">'+ids.map((k,i)=>{
 const w=works[k],card='<button data-project="'+k+'"><div class="art">'+cover(w)+'<div class="badge">'+num(i+1)+'</div><div class="action">'+(page==='ops'?tr('阅读案例 ↗|Read case ↗'):tr('▶  播放|▶  Play'))+'</div></div><div class="caption"><div><small>'+tr(w.genre)+'　/　'+duration(w)+'</small><h2>'+tr(w.title)+'</h2><div class="credit">'+tr(w.credit)+'</div></div>'+arrow+'</div></button>';
 if(k!=='cuts')return card;
 return '<div class="sampleCard">'+card+'<div class="sampleSlot"><button type="button" class="sampleLink" data-sample="'+k+'"><span aria-hidden="true">▶</span>'+tr('看样片|Watch clip')+'</button></div></div>';
 }).join('')+'</div><footer><button data-page="work">'+tr('← 返回总览|← Overview')+'</button><button data-page="'+next+'">'+tr('下一组　|Next / ')+group(next)+' ↗</button></footer>'
 copyEditor.syncList();
}
function stopVideo(){
 for(const v of panel.querySelectorAll('video')){v.dispatchEvent(new Event('clipclose'));resetPlayback(v);v.pause();v.removeAttribute('src');v.load();v.remove()}
}
function screen(k){
 let [time,[w,h]]=media[k];
 return '<div class="player '+(h>w||k==='bgm'?'upright':'')+'" style="--ratio:'+(k==='bgm'?'9/16':w+'/'+h)+'"><video playsinline preload="none" poster="assets/'+posterFor(k)+'.webp" aria-label="'+tr(works[item].title)+'"></video><button class="playFilm" data-play="'+k+'" aria-label="'+tr('播放|Play')+'"><b>▶</b><span>'+time+'</span></button><button class="retry" data-play="'+k+'" hidden>'+tr('重新加载 ↻|Retry ↻')+'</button></div>'
}
// A stack keeps a single live player and one dossier across all its clips.
function stackedPlayer(k,takes){
 if(!takes||takes.length<2)return screen(k);
 return '<div class="takeStack" data-take="0" data-clips="'+takes.join(' ')+'"><div class="takeFrames">'+(takes.length>2?'<span class="takeThird" aria-hidden="true"></span>':'')+'<button class="takeBehind" data-flip></button>'+screen(k)+'</div><div class="takeNav"><span aria-live="polite"></span><button data-flip></button></div></div>';
}
function refreshTakes(){
 const stack=content.querySelector('.takeStack');
 if(!stack)return;
 const takes=stack.dataset.clips.split(' '),active=+stack.dataset.take;
 const reverse=active&&takes.length===2,other=takes[(active+1)%takes.length],label=tr(reverse?'上一条视频|Previous video':'下一条视频|Next video');
 const back=stack.querySelector('.takeBehind');
 if(takes.length>2)stack.querySelector('.takeThird').innerHTML=pic(takes[(active+2)%takes.length]);
 back.innerHTML=pic(other,'','eager');
 back.setAttribute('aria-label',label+' · '+media[other][0]);
 stack.querySelector('.takeNav span').textContent=num(active+1)+' / '+num(takes.length);
 stack.querySelector('.takeNav button').textContent=reverse?'← '+label:label+' →';
 stack.querySelector('video').setAttribute('aria-label',tr(labels[takes[active]])+' '+num(active+1));
 content.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pick===active)));
}
function outgoingFrame(stack){
 stack.querySelector('.departing')?.remove();
 if(reduce.matches)return;
 const video=stack.querySelector('video');
 let card;
 if(video.readyState>=2&&video.videoWidth){
  card=document.createElement('canvas');
  card.width=Math.min(video.videoWidth,720);
  card.height=Math.round(card.width*video.videoHeight/video.videoWidth);
  card.getContext('2d').drawImage(video,0,0,card.width,card.height);
 }else{
  card=new Image();card.src=video.poster;
 }
 card.className='departing';card.setAttribute('aria-hidden','true');
 return card;
}
function fanCards(stack,card){
 if(!card)return;
 const player=stack.querySelector('.player'),back=stack.querySelector('.takeBehind');
 const timing={duration:430,easing:'cubic-bezier(.22,.74,.24,1)'};
 player.after(card);
 player.animate([
  {transform:'translate(14%,-2.6%) rotate(3deg) scale(.98)',filter:'brightness(.78)'},
  {transform:'translate(18%,-3%) rotate(4deg) scale(.99)',offset:.27},
  {transform:'none',filter:'brightness(1)'}
 ],timing);
 back.getAnimations().forEach(a=>a.cancel());
 back.animate([{opacity:0},{opacity:0,offset:.38},{opacity:1}],timing);
 const slide=card.animate([
  {transform:'none',opacity:1},
  {transform:'translate(-17%,1.5%) rotate(-5deg) scale(.965)',opacity:.95,offset:.33},
  {transform:'translate(3%,-1%) rotate(-1deg) scale(.92)',opacity:0,offset:.72},
  {transform:'translate(14%,-2.6%) rotate(3deg)',opacity:0}
 ],timing);
 slide.onfinish=slide.oncancel=()=>card.remove();
}
function flipTake(playIfRunning=true,target){
 const stack=content.querySelector('.takeStack');
 if(!stack)return;
 const resumeClip=playIfRunning&&!stack.querySelector('video').paused;
 const takes=stack.dataset.clips.split(' '),active=target??(Number(stack.dataset.take)+1)%takes.length,next=takes[active];
 if(active===Number(stack.dataset.take))return;
 const card=outgoingFrame(stack);
 stopVideo();
 stack.dataset.take=active;
 stack.querySelector('.player').outerHTML=screen(next);
 preparePlayer(stack.querySelector('video'),next);
 refreshTakes();
 fanCards(stack,card);
 if(resumeClip)start(next);
}
function start(k,at){
 const v=$('#panel .player video');if(!v)return;
 const retry=v.parentElement.querySelector('.retry'),reload=!retry.hidden;
 v.parentElement.querySelector('.playFilm').hidden=true;
 retry.hidden=true;
 playMedia(v,k,at,()=>{retry.hidden=false},()=>{retry.hidden=true},reload);
}
function details(w){
 const k=w.files[index],ids=list(page),n=ids.indexOf(w.id),ops=w.section==='ops';
 let h='<small><span class="genre">'+tr(w.genre)+'</span>'+(ops?'　/　'+duration(w):'')+'</small>';
 if(w.id==='neon'){
  h+='<h2 id="panelTitle" class="workName debut"><span class="filmName">'+tr(w.title)+'</span> <span class="debutTitle">'+tr('我的第一部 AIGC 短片|My first AIGC short film')+'</span></h2>'+
   '<div class="debutDate">'+tr('2025 年 3 月 · AIGC 早期探索|March 2025 · Early experiments with AIGC')+'</div>';
 }else h+='<h2 id="panelTitle" class="'+(ops?'caseName':'workName')+'">'+tr(w.title)+'</h2>';
 if(w.id==='launch')h+=launchSamples();
 else if(k){
  if(w.id==='matrix')h+=channelPicker(w);
  else if(w.files.length>1)h+='<div class="filters">'+w.files.map((f,i)=>'<button data-select="'+i+'" aria-pressed="'+(index===i)+'">'+tr(labels[f])+(w.variants?.[f]?.length>1?'<span class="takeCount">×'+w.variants[f].length+'</span>':'')+'</button>').join('')+'</div>';
  if(w.id==='matrix')h+='<div class="cols channelShowcase"><div class="notes">'+channel(k)+'</div>'+screen(k)+'</div>';
  else if(w.id==='cuts')h+='<div class="cols cutSample">'+screen(k)+'<div class="notes">'+cutProfile(w)+'</div></div>';
  else h+='<div class="cols workFile '+(media[k][1][1]>media[k][1][0]?'portraitMode':'')+'">'+stackedPlayer(k,w.variants?.[k])+'<div class="notes">'+projectFile(w,k)+'</div></div>';
 }
 if(ops){
  if(w.id==='matrix')h+=matrixSummary();
  if(w.id!=='cuts')h+=opsCase(w);
  if(w.id!=='matrix')h+=caseContent(w);
 }else{
  if(w.id==='rust')h+=rustMatrix(w);
  h+=review(w,k);
 }
 if(n>=0)h+='<div class="controls"><button data-step="-1" aria-label="'+tr('上一个项目|Previous project')+'">←</button><span>'+num(n+1)+' / '+num(ids.length)+'</span><button data-step="1" aria-label="'+tr('下一个项目|Next project')+'">→</button></div>';
 return h
}
function renderPanel(keep=false){
 const openPrompts=keep?all('#content .promptBlock').map(b=>({expanded:b.open,part:Number(b.querySelector('[aria-pressed=true]')?.dataset.part)||0})):[];
 const feature=keep?content.querySelector('.filmPlayer'):null;
 const s=keep?panel.scrollTop:0,video=keep?panel.querySelector('video'):null;
 const markup=item==='about'?bio():details(works[item]);
 panel.className=item==='about'?'about':item;
 if(video){
  const tmp=document.createElement('div');tmp.innerHTML=markup;
  // Keep the actual video element mounted when the visitor switches languages.
  for(const child of [...content.children]){
   if(child.matches('.cols')||child===feature)continue;
   child.remove()
  }
  const cols=content.querySelector('.cols');
  while(tmp.firstElementChild&&!tmp.firstElementChild.matches('.cols'))content.insertBefore(tmp.firstElementChild,cols);
  cols.querySelector('.notes').replaceWith(tmp.querySelector('.notes'));
  tmp.querySelector('.cols').remove();content.append(...tmp.children);
  video.setAttribute('aria-label',tr(works[item].title));$('.retry').textContent=tr('重新加载 ↻|Retry ↻');$('.playFilm').setAttribute('aria-label',tr('播放|Play'))
 }else content.innerHTML=markup;
 if(item==='about'){
  mountSettings();
  const cv=content.querySelector('a[download]');
  cv.download='Alaric-Wu-CV.pdf';
  if(location.protocol==='file:'){
   if(window.resumePDF)cv.href=window.resumePDF;
   else{
    const ready=loadJS('cv.js').then(()=>{cv.href=window.resumePDF});
    cv.addEventListener('click',async e=>{
     if(cv.href.startsWith('data:'))return;
     e.preventDefault();await ready;cv.click();
    });
   }
  }
 }
 mountPrompts(item,openPrompts);
 copyEditor.attach();
 if(feature)setFeatureTitle(feature);
 const mainVideo=content.querySelector('.player video');
 if(mainVideo)preparePlayer(mainVideo,mainVideo.parentElement.querySelector('.playFilm').dataset.play);
 if(feature)updateQualityLabel(feature.querySelector('video'));
 stylePromptText();
 refreshTakes();
 if(!panel.open)panel.showModal();panel.scrollTop=s;if(!keep)$('.close').focus({preventScroll:true});
 document.title='ALARIC — '+(item==='about'?tr('关于我|About'):$('#panelTitle').textContent)
}
const preferences=$('#preferences');
function setTheme(theme){
 document.documentElement.dataset.theme=theme;
 $('meta[name="theme-color"]').content=theme==='light'?'#fafaf9':'#0c0c0c';
}
setTheme(document.documentElement.dataset.theme||'dark');
function mountSettings(){
 const trigger=document.createElement('button');
 trigger.id='settingsButton';
 trigger.setAttribute('aria-haspopup','dialog');
 trigger.setAttribute('aria-controls','preferences');
 trigger.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m9.5 2-.6 2.3-2 .9-2.1-.7-2.5 4.3L4 10.5v3l-1.7 1.7 2.5 4.3 2.1-.7 2 .9.6 2.3h5l.6-2.3 2-.9 2.1.7 2.5-4.3-1.7-1.7v-3l1.7-1.7-2.5-4.3-2.1.7-2-.9-.6-2.3z"/><circle cx="12" cy="12" r="3.6"/></svg>'+tr('设置|Settings');
 trigger.onclick=()=>{renderSettings();preferences.showModal()};
 content.querySelector('.actions').append(trigger);
}
function renderSettings(){
 const group=(name,label,current,options)=>`
  <div class="settingRow" role="group" aria-labelledby="label-${name}">
   <span id="label-${name}">${tr(label)}</span>
   <div class="choices">${options.map(([v,text])=>`<button data-setting="${name}" value="${v}" aria-pressed="${current===v}">${tr(text)}</button>`).join('')}</div>
  </div>`;
 preferences.lang=english?'en':'zh-CN';
 preferences.innerHTML=`<header><h2 id="settingsTitle">${tr('设置|Settings')}</h2>
  <button class="dismiss" aria-label="${tr('关闭设置|Close settings')}">×</button></header>`+
  group('lang','内页语言|Site language',languages.portfolio,[['zh','中文'],['en','English']])+
  group('theme','主题|Theme',document.documentElement.dataset.theme,[['dark','黑色|Dark'],['light','白色|Light']])+
  (window.portfolioStats?.settings(group) || '')+
  (copyEditor.local?group('edit','编辑文案|Edit text',copyEditor.editing?'on':'off',[['off','关闭|Off'],['on','开启|On']]):'');
}
preferences.onclick=e=>{
 if(e.target===preferences){
  const r=preferences.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)preferences.close();
  return;
 }
 const b=e.target.closest('button');
 if(!b)return;
 if(b.matches('.dismiss'))return preferences.close();
 if(b.getAttribute('aria-pressed')==='true')return;
 const name=b.dataset.setting;
 if(name==='lang')switchLang();
 if(name==='theme'){
  setTheme(b.value);
  try{localStorage.setItem('alaric.theme',b.value)}catch{}
 }
 if(name==='edit')copyEditor.setEditing(b.value==='on');
 if(name==='stats')window.portfolioStats?.set(b.value==='on');
 renderSettings();
 preferences.querySelector('[data-setting="'+name+'"][aria-pressed=true]').focus({preventScroll:true});
};
preferences.onclose=()=>{if(item==='about'&&panel.open)$('#settingsButton')?.focus({preventScroll:true})};
function switchLang(){
 const returnId=origin?.dataset?.project;
 const scope=languageScope();
 english=!english;languages[scope]=english?'en':'zh';
 try{sessionStorage.setItem('alaric.lang.'+scope,languages[scope])}catch{}
 navText();if(groups[page]){catalog();if(returnId)origin=section.querySelector('[data-project="'+returnId+'"]')}if(item)renderPanel(true)
}
function hidePanel(){
 if(preferences.open)preferences.close();
 stopVideo();if(zoom.open)zoom.close();if(panel.open)panel.close();item='';
 if(page==='home'){english=languages.cover==='en';draw(performance.now())}
 if(resume&&page==='work')play();resume=false;
}
function openItem(id,write=true){
 origin=document.activeElement;scrollAt=scrollY;resume=playing;stop();reset();item=id;index=topic=cut=0;
 if(page==='home'){english=languages.portfolio==='en';panelLanguage()}
 if(write)history.pushState({modal:true,source:page},'', '#'+page+'/'+id);
 renderPanel()
}
function closeItem(){
 if(history.state?.modal)history.back();
 else{history.replaceState(null,'','#'+page);route()}
}
function step(d){
 const ids=list(page);if(!works[item])return;
 stopVideo();item=ids[(ids.indexOf(item)+d+ids.length)%ids.length];index=topic=cut=0;
 history.replaceState(history.state,'','#'+page+'/'+item);renderPanel()
}
function route(auto=false){
 let [k,id]=location.hash.slice(1).split('/');
 if(Object.hasOwn(aliases,id))id=aliases[id];
 if(![...keys,'work','home'].includes(k))k='home';
 if(id!=='about'&&!list(k).includes(id))id='';
 const same=k===page;
 if(panel.open){hidePanel();if(same&&!id){window.scrollTo(0,scrollAt);if(origin?.isConnected)origin.focus({preventScroll:true});navText();return}}
 stop();reset();page=k;hero.hidden=k!=='home';portfolio.hidden=k==='home';overview.hidden=k!=='work';section.hidden=!groups[k];$('#back').hidden=k==='work';
 english=languages[languageScope()]==='en';
 window.scrollTo(0,0);navText();
 if(k==='home'){measure();fitInk();window.dispatchEvent(new Event('resize'));draw(performance.now())}
 else if(k==='work')showOverview(auto&&!id);
 else catalog();
 if(id)openItem(id,false)
}
function go(k){
 if(k==='about')return openItem(k);
 const auto=page==='home'&&k==='work';history.pushState(null,'','#'+k);route(auto)
}
document.addEventListener('click',e=>{
 if(e.target.isContentEditable)return;
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.matches('.language'))switchLang();
 else if(b.matches('.close'))closeItem();
 else if(b.matches('#zoom button'))zoom.close();
 else if(d.page)go(d.page);
 else if(d.sample){openItem(d.sample);start(works[d.sample].files[0])}
 else if(d.project)openItem(d.project);
 else if(d.step)step(+d.step);
 else if(d.flip!==undefined)flipTake();
 else if(d.pick!==undefined)flipTake(true,+d.pick);
 else if(d.part!==undefined)showPromptPart(b.closest('.promptBlock'),+d.part);
 else if(d.play)start(d.play);
 else if(d.fold!==undefined)collapseFeature();
 else if(d.seek!==undefined||d.trailer!==undefined){
  if(d.trailer!==undefined){
   if(content.querySelector('.filmPlayer'))collapseFeature();
  }else if(dossiers[item]?.full)return playFeature(b);
  const k=works[item].files[index],take=Number(d.takeIndex||0);
  flipTake(false,take);
  start(works[item].variants?.[k]?.[take]||k,Number(d.trailer??d.seek));
  const v=$('#panel video');
  v.focus({preventScroll:true});
  v.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
 }
 else if(d.select!==undefined){if(+d.select===index)return;stopVideo();index=+d.select;renderPanel();$('[data-select="'+index+'"]').focus({preventScroll:true})}
 else if(d.topic!==undefined){
  if(topic===+d.topic)return;
  const slot=b.closest('[data-switch]').dataset.switch;
  topic=+d.topic;stopVideo();renderPanel(true);
  content.querySelector('[data-switch="'+slot+'"] [aria-pressed=true]').focus({preventScroll:true});
 }
 else if(d.cut!==undefined){
  cut=+d.cut;
  content.querySelectorAll('[data-cut]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.cut===cut)));
  content.querySelectorAll('[data-rule]').forEach(el=>el.hidden=+el.dataset.rule!==cut);
 }
 else if(d.replaySample!==undefined){
  content.querySelector('.cutSample').scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
  start('cuts',0);
 }
 else if(d.zoom){pauseAll();zoom.classList.remove('reading');zoom.classList.toggle('paper',/^(launch-|board-)/.test(d.zoom));$('#zoom img').src='assets/'+d.zoom+'.webp';$('#zoom img').alt=b.querySelector('img')?.alt||b.textContent;zoom.showModal();zoom.scrollTo(0,0)}
});
panel.addEventListener('cancel',e=>{e.preventDefault();if(document.activeElement.isContentEditable)document.activeElement.blur();else closeItem()});
for(const modal of [zoom,panel])modal.addEventListener('click',e=>{if(e.target!==modal)return;const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal===zoom?zoom.close():closeItem()});
document.addEventListener('keydown',e=>{
 if(preferences.open||zoom.open||e.isComposing||e.target.isContentEditable||e.target.matches('input,video')||document.fullscreenElement)return;
 if(panel.open){if(item!=='about'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}}
 else if(e.key==='Escape'&&page!=='home')go(page==='work'?'home':'work')
});
window.addEventListener('popstate',()=>route());
document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseAll();if(playing)stop()}});
window.addEventListener('pagehide',pauseAll);
initializeMedia();
route(location.hash==='#work');

