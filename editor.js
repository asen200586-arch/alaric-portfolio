'use strict';
// Keep the public version read-only. Local edits are plain text, keyed by language,
// project and (for shot-specific copy) the active media ID.
const copyEditor=(()=>{
 const local=location.protocol==='file:', prefix='alaric.copy.v1.';
 const data=new Map(),unsaved=new Set(),pending=new Set();
 let editing=false,status,selected,restore;
 if(local){
  try{
   for(let i=0;i<localStorage.length;i++){
    const id=localStorage.key(i);
    if(id?.startsWith(prefix))data.set(id.slice(prefix.length),localStorage.getItem(id));
   }
  }catch{}
 }
 const key=(id,f)=>(english?'en':'zh')+'.'+id+'.'+f;
 const value=(w,f,source)=>data.get(key(w.id,f))??publishedCopy[key(w.id,f)]??tr(source);
 function filmRoles(w){
  const roles=w.files.map(k=>value(w,k+'.role',(dossiers[k]||dossiers[w.id]).role||'').trim());
  return [...new Set(roles.filter(r=>r&&r!=='—'))].join(' / ');
 }
 function syncList(){
  for(const b of document.querySelectorAll('#grid [data-project],.catalog [data-project]')){
   const w=works[b.dataset.project],title=value(w,'title',w.title)||tr(w.title);
   const name=b.querySelector('.caption h2');
   if(name){
    name.textContent=title;
    b.querySelector('.caption small').textContent=value(w,'genre',w.genre)+'　/　'+duration(w);
    if(w.section==='film')b.querySelector('.credit').textContent=filmRoles(w);
    if(w.section==='ops')b.querySelector('.credit').textContent=value(w,'role',w.credit);
   }else{
    b.querySelector('span').textContent=title+' ↗';
    b.setAttribute('aria-label',num(featured.indexOf(w.id)+1)+' '+title);
   }
  }
 }
 function message(text){
  if(!status)return;
  status.classList.toggle('warning',!!unsaved.size);
  status.textContent=unsaved.size?tr('仅暂存，请导出备份|Storage unavailable. Export now.'):tr(text);
 }
 function write(id,text){
  if(text===undefined)data.delete(id);else data.set(id,text);
  try{
   if(text===undefined)localStorage.removeItem(prefix+id);
   else localStorage.setItem(prefix+id,text);
   unsaved.delete(id);
  }catch{unsaved.add(id)}
 }
 function updateTitle(){
  const heading=content.querySelector('#panelTitle');
  if(!heading||!works[item])return;
  const title=heading.textContent||tr(works[item].title);
  document.title='ALARIC — '+title;
  content.querySelector('video')?.setAttribute('aria-label',title);
 }
 function field(node,name,label){
  if(!node)return;
  const id=key(item,name),missing=node.querySelector('.missing');
  const initial=publishedCopy[id]??(missing?'':node.textContent),changed=data.has(id)||Object.hasOwn(publishedCopy,id);
  if(changed||missing&&editing){
   const text=data.get(id)??initial;
   node.textContent=text||(editing?'':'—');
   node.classList.add('hasCopy');
  }
  if(!editing)return;
  const single=node.matches('h2,.genre,.shotLabel,.metrics b,.filmName,.debutTitle,.debutDate');
  node.setAttribute('contenteditable','plaintext-only');
  node.setAttribute('role','textbox');
  node.setAttribute('aria-label',label||name);
  node.setAttribute('aria-multiline',String(!single));
  node.dataset.copy=name;
  node.dataset.hint=tr('点击填写|Click to fill');
  node.spellcheck=false;
  node.tabIndex=0;
  function showState(){
   restore.disabled=!data.has(id);
   node.classList.toggle('emptyCopy',!node.textContent);
  }
  function commit(){
   const text=node.textContent.replace(/\r\n?/g,'\n');
   write(id,text===initial?undefined:text);
   showState();
   if(name==='title')updateTitle();
   if(name.endsWith('.role')||['title','genre','role'].includes(name))syncList();
   message('已保存到本机|Saved locally');
  }
  node.onfocus=()=>{
   selected={node,id,initial,commit};
   if(pending.delete(id))message('本栏在其他窗口有更新|Changed in another tab');
   showState();
  };
  node.oninput=commit;
  node.onblur=()=>{
   if(!node.isConnected)return;
   if(!node.textContent.trim()&&name==='title'){
    node.textContent=initial;commit();
   }else if(!node.textContent)node.replaceChildren();
   if(pending.delete(id))renderPanel(true);
  };
  node.onbeforeinput=e=>{if(single&&['insertParagraph','insertLineBreak'].includes(e.inputType))e.preventDefault()};
  node.onkeydown=e=>{
   if(e.isComposing)return;
   if(e.key==='Escape'||single&&e.key==='Enter'){e.preventDefault();node.blur()}
  };
  node.classList.toggle('emptyCopy',!node.textContent);
 }
 function exportCopy(){
  const packet={format:'alaric-copy-v1',fields:{...publishedCopy,...Object.fromEntries(data)}};
  const href=URL.createObjectURL(new Blob([JSON.stringify(packet,null,2)],{type:'application/json'}));
  const a=document.createElement('a');
  a.href=href;a.download='ALARIC-作品文案-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.json';
  panel.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000);
  message('已请求导出全部改动|Backup requested');
 }
 async function importCopy(file){
  if(!file)return;
  try{
   if(file.size>5000000)throw Error();
   const packet=JSON.parse(await file.text());
   if(packet.format!=='alaric-copy-v1'||!packet.fields||Array.isArray(packet.fields)||typeof packet.fields!=='object')throw Error();
   const list=Object.entries(packet.fields);
   for(const [id,text] of list){
    if(!/^(zh|en)\.[a-z]+\.[a-zA-Z0-9_.-]+$/.test(id)||typeof text!=='string')throw Error();
    const project=id.split('.')[1];
    if(project!=='about'&&!Object.hasOwn(works,project))throw Error();
   }
   if(!list.length){message('这份备份没有改动|Empty backup');return}
   if(!confirm(tr('导入 '+list.length+' 项改动？同一字段将使用备份内容。|Import '+list.length+' changes? Matching fields will be replaced.')))return;
   for(const [id,text] of list)write(id,text);
   syncList();renderPanel(true);message('已导入备份|Backup imported');
  }catch{message('请使用本站导出的 JSON 备份|Choose an ALARIC JSON backup')}
 }
 function toolbar(){
  selected=null;restore=null;status=null;
  panel.classList.toggle('writing',editing);
  const bar=document.createElement('div');
  bar.className='editBar';
  function button(text,action,cls){
   const b=document.createElement('button');b.type='button';b.className=cls||'';
   b.textContent=tr(text);b.onclick=action;bar.append(b);return b;
  }
  if(!editing)return;
  content.prepend(bar);
  button('完成|Done',()=>{
   editing=false;
   if(location.hash.endsWith('/edit'))history.replaceState(history.state,'',location.hash.slice(0,-5));
   renderPanel(true);
  },'editDone');
  restore=button('还原本栏|Reset field',()=>{
   if(!selected)return;
   const {node,id,initial}=selected;
   if(!data.has(id)||!confirm(tr('将这一栏恢复到网站原文？|Restore the original text for this field?')))return;
   node.textContent=initial;selected.commit();node.focus({preventScroll:true});
  });
  restore.disabled=true;
  button('导出备份|Export',exportCopy);
  const picker=document.createElement('input');picker.type='file';picker.accept='.json';picker.hidden=true;
  picker.onchange=()=>{importCopy(picker.files[0]);picker.value=''};
  bar.append(picker);
  button('导入|Import',()=>picker.click());
  status=document.createElement('span');status.setAttribute('role','status');bar.append(status);
  message('点选文字编辑 · 本机自动保存|Click text to edit · Local autosave');
 }
 function attach(){
  if(local)toolbar();
  const w=works[item],k=w?.files[index];
  // New shots get their own editable fields. Keep drafts for unchanged frames.
  const shotKey=(i,kind,fallback)=>k==='wind'||k==='july'||(k==='debt'&&i===1)||(k==='hospital'&&i===0)
    ? k+'.shot'+scenes[k][i][0]+'.'+kind : fallback;
  const one=(selector,name,label)=>field(content.querySelector(selector),name,tr(label));
  const many=(selector,base,label)=>content.querySelectorAll(selector).forEach((node,i)=>field(node,base+i,tr(label)+' '+(i+1)));
  one(item==='neon'?'.filmName':'#panelTitle','title','名称|Title');
  if(item==='neon'){
   one('.debutTitle','debutTitle','创作标题|Debut title');
   one('.debutDate','debutDate','创作时间|Production date');
  }
  one('.genre','genre','类别与时间|Category and dates');
  content.querySelectorAll('.promptText').forEach(node=>field(node,node.dataset.original,node.getAttribute('aria-label')));
  if(w&&w.section!=='ops'){
   const names=['tools','time','role','period'];
   if(w.section==='film')names.unshift('equipment');
   content.querySelectorAll('.workFile dd').forEach((dd,i)=>field(dd,k+'.'+(k==='tv1'&&names[i]==='time'?'seriesTime':names[i]),dd.previousElementSibling.textContent));
   one('.synopsis p',k+(caseNotes[k]?.intro?'.caseIntro':'.intro'),'作品概述|Overview');
   if(item==='rust')one('.rustMatrix p','matrixIntro','北美社媒矩阵简介|Channel overview');
   content.querySelectorAll('.script [data-excerpt]').forEach(node=>field(node,'excerpt.'+node.dataset.excerpt,node.closest('article').querySelector('b').textContent));
   one('.reviewResult p',k+'.outcome','成果记录|Results');
   const reviewKeys=caseNotes[k]?['point1','point2','point3']:k==='hunt'?['counter','voiceover','endcard']:['challenge','choices','outcome'];
   content.querySelectorAll('.thoughts p').forEach((p,i)=>field(p,shotKey(i,'review',k+'.'+reviewKeys[i]),p.previousElementSibling.textContent));
  }else if(w){
   const names=['scope','role','method','output','goal','challenge','action','result'];
   // Keep the previous duplicate-checking drafts separate from the AI editing review.
   content.querySelectorAll('.opsReview dd').forEach((dd,i)=>field(dd,(dd.closest('.cutReview')?'autoCut.':'')+names[i],dd.previousElementSibling.textContent));
   if(item==='matrix'){
    content.querySelectorAll('[data-summary]').forEach(node=>field(node,'summary.'+node.dataset.summary,node.getAttribute('aria-label')));
    one('.postTitle h3',k+'.post','作品名称|Post title');
    const statsKey=posts[k][1]==='YouTube'?k+'.verified':k;
    many('.account .metrics b',statsKey+'.metric','作品数据|Post metric');
    one('.channelShowcase .source',statsKey+'.source','数据说明|Source');
   }else if(item==='cuts'){
    many('.flowCopy','workflow.step','剪辑流程|Editing process');
    many('[data-rule]','workflow.rule','选片规则|Selection rule');
   }else{
    const base='topic'+topic+'.';
    one('.launchSamples .notes h3',base+'focus','创作主题|Creative focus');
    one('.launchSamples .notes p',base+'approach','创作思路|Approach');
    many('.research h4',base+'title','对标标题|Reference title');
    many('.research p',base+'analysis','对标分析与策划|Analysis and plan');
    many('.beats h4',base+'beat','脚本段落|Beat');
    many('.beats p',base+'notes','脚本内容|Script');
    many('.beats small',base+'time','脚本时间|Timing');
    one('.beats+h3','planHeading','计划标题|Plan title');
    one('.beats+h3+p','plan','冷启动计划|Launch plan');
    one('.research+.source+h3',base+'script','脚本标题|Script title');
   }
  }else one(':scope>p','intro','个人介绍|Bio');
  content.querySelectorAll('.breakdown p').forEach((p,i)=>{
   const span=document.createElement('span');span.textContent=p.lastChild.textContent;p.lastChild.replaceWith(span);
   field(p.querySelector('b'),'partTitle'+i,tr('小标题|Heading'));
   field(span,'part'+i,tr('说明|Details')+' '+(i+1));
  });
  const captions=k+(caseNotes[k]?'.caseShot':k==='hunt'?'.editCaption':'.caption');
  content.querySelectorAll('.shotLabel').forEach((node,i)=>field(node,shotKey(i,'caption',captions+i),tr('镜头说明|Frame caption')+' '+(i+1)));
  updateTitle();
 }
 if(local){
  window.addEventListener('storage',e=>{
   if(!e.key?.startsWith(prefix))return;
   const id=e.key.slice(prefix.length);
   if(e.newValue===null)data.delete(id);else data.set(id,e.newValue);
   syncList();
   if(panel.open&&id.startsWith(key(item,''))){
    if(document.activeElement.isContentEditable){
     if(selected)pending.add(selected.id);
    }else renderPanel(true);
   }
  });
  window.addEventListener('beforeunload',e=>{if(unsaved.size){e.preventDefault();e.returnValue=true}});
  document.addEventListener('keydown',e=>{
   if(editing&&panel.open&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){
    e.preventDefault();exportCopy();
   }
  });
 }
 return {attach,syncList,local,get editing(){return editing},
  setEditing(on){
   if(!local||editing===on)return;
   editing=on;
   if(panel.open)renderPanel(true);
  }
 };
})();
