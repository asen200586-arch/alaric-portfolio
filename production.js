'use strict';
// Original boards for Wind Horse and reconstructed sheets for the three later projects.
const productionArt={
 wind:[['board1','人物设定|Character'],['board0','马匹设定|Horse'],['board2','赛前分镜|Before the race'],['board3','赛场分镜|Race sequence']],
 car:[['car-body','车身三视图|Body views'],['car-wheel','轮组三视图|Wheel views'],['car-story1','机械细节分镜|Mechanical details'],['car-story2','赛道追拍分镜|On the circuit']],
 keyboard:[['keyboard-body','键盘三视图|Keyboard views'],['keyboard-switch','轴体拆解图|Switch assembly'],['keyboard-story1','按键拆解分镜|Inside the switch'],['keyboard-story2','整机重组分镜|Reassembly']],
 fan:[['fan-lead','主角三视图|Lead character'],['fan-child','男孩三视图|Boy with basketball'],['fan-story1','屋顶追逐分镜|Rooftop chase'],['fan-story2','街头日常分镜|Street life']]
};
const promptMenu={
 keyboard:[
  ['产品设定与时间线|Product and timeline','简版|Brief',[['原文|Original','']]],
  ['逐镜设计与声音|Shot direction and sound','完整版|Full',[
   ['产品与声音|Product & sound',''],['按键与轴体|Switch','【0—4秒'],['结构与重组|Assembly','【11—16秒'],['使用与收尾|Closing','【20—24秒'],['连续性|Continuity','【连续性与避免】']
  ]]
 ],
 fan:[
  ['屋顶追逐|Rooftop chase','30 s',[
   ['运镜设定|Camera',''],['时间轴|Timeline','时间轴描述'],['视觉风格|Visual style','风格设定']
  ]],
  ['街头日常|Street life','60 s',[
   ['人物与情境|Setup',''],['时间轴 · 上|Timeline I','时间轴描述'],['时间轴 · 下|Timeline II','0:30 - 0:36'],['视觉风格|Visual style','风格设定'],['配音|Voice-over','Voice-over Direction'],['声音设计|Sound','声音设计\n']
  ]]
 ]
};
function productionSection(id){
 if(!productionArt[id])return '';
 const original=id==='wind',character=original||id==='fan';
 const heading=character?'创作材料 · 角色设定与分镜|Production materials · Character sheets and storyboards':'创作材料 · 产品设定与分镜|Production materials · Product studies and storyboards';
 const cards=productionArt[id].map(([key,caption])=>{
  const asset=original?key:'production/'+key;
  return '<button data-zoom="'+asset+'">'+pic(asset,tr(caption))+'<small>'+tr(caption)+' ↗</small></button>';
 }).join('');
 const note=original?'':'<small class="rebuildNote">'+tr('根据成片重绘 · 点击查看大图|Reconstructed from the finished film · Click to enlarge')+'</small>';
 const gallery='<h3>'+tr(heading)+'</h3><div class="boards">'+cards+'</div>'+note;
 if(!promptMenu[id])return gallery;
 const menu=promptMenu[id].map(([title,tag,groups],i)=>{
  const buttons=groups.length===1?'':'<div class="promptMenu">'+groups.map(([t],j)=>'<button type="button" data-part="'+j+'" aria-pressed="'+(j===0)+'">'+tr(t)+'</button>').join('')+'</div>';
  return '<details class="promptBlock" data-prompt="'+i+'"><summary><small>'+num(i+1)+'</small><strong>'+tr(title)+'</strong><span>'+tr(tag)+'</span></summary>'+buttons+'<div class="promptBody" lang="zh-CN"></div></details>';
 }).join('');
 return gallery+'<section class="promptShelf"><div class="promptHeading"><h3>'+tr('创作提示词|Production prompts')+'</h3><small>'+tr('保留原文 · 展开阅读|Original language · Expand to read')+'</small></div>'+menu+'</section>';
}
function showPromptPart(block,i){
 block.querySelectorAll('[data-part]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 block.querySelectorAll('.promptText').forEach((p,j)=>p.hidden=j!==i);
}
function mountPrompts(id,open){
 content.querySelectorAll('.promptBlock').forEach((block,i)=>{
  const text=sourcePrompts[id][i],groups=promptMenu[id][i][2];
  const cuts=[0];
  for(const [,marker] of groups.slice(1)){
   const at=text.indexOf(marker,cuts[cuts.length-1]+1);
   cuts.push(at<0?text.length:at);
  }
  groups.forEach(([label],j)=>{
   const part=document.createElement('div');
   part.className='promptText';part.dataset.original='prompt'+i+'.part'+j;
   part.setAttribute('aria-label',tr(promptMenu[id][i][0])+' · '+tr(label));
   part.textContent=text.slice(cuts[j],cuts[j+1]);
   block.querySelector('.promptBody').append(part);
  });
  block.open=!!open[i]?.expanded;
  showPromptPart(block,open[i]?.part||0);
 });
}
function stylePromptText(){
 for(const el of content.querySelectorAll('.promptText')){
  if(el.isContentEditable)continue;
  const raw=el.textContent;el.replaceChildren();
  const headings=/【[^】]+】|^(?:0:\d\d - \d:\d\d：.+|完整提示词：|时间轴描述|风格设定|视觉艺术：|动作表现：|镜头语言：|光影色彩：|细节表现：|Voice-over Direction|声音设计)$/gm;
  let last=0;
  for(const m of raw.matchAll(headings)){
   const tag=document.createElement('b');tag.textContent=m[0];
   el.append(raw.slice(last,m.index),tag);last=m.index+m[0].length;
  }
  el.append(raw.slice(last));
 }
}
