'use strict';
const operations={
 matrix:{
  scope:'负责 <strong>17 个 YouTube 频道</strong>和 <strong>11 个 TikTok 账号</strong>，覆盖影视、音乐与综艺内容。|Managed <strong>17 YouTube channels</strong> and <strong>11 TikTok accounts</strong> covering drama, music and entertainment.',
  method:'按各账号的受众分配选题，整理发布记录，结合播放和互动数据调整排期。|Match topics to each audience, log posts and adjust the schedule using views and engagement.',
  output:'账号排期、历史发布记录和可用片段清单。上方展示四个代表账号及对应作品。|Channel schedules, publishing history and a shortlist of available clips. Four channels and their posts are featured above.',
  goal:'在多个账号共用片库时，减少重复选片。|Avoid repeating scenes across channels that share a library.',
  challenge:'排查播放波动时，发现同一段剧情有简体和繁体字幕两个版本，仅看文件名很难识别。|While reviewing fluctuations in views, I found the same scene with two subtitle variants. File names alone did not reveal the overlap.',
  action:'用 Codex 整理历史发布记录，与片库逐条比对。排期前先筛出未发布的片段，再按账号受众选片。|I used Codex to compare publishing records with the library, then matched unpublished clips to each audience.',
  result:'把查重提前到排期之前。同一场戏的简繁字幕版放在一起核对，选片时就能看到哪些内容已经发布。|The duplicate check now precedes scheduling. Reviewing subtitle variants together shows editors which scenes have already been posted.'
 },
 cuts:{
  scope:'从零孵化海外动漫账号，参与爱奇艺 AI 剪辑产线向动漫品类的扩展。|I launched an overseas animation channel and helped extend iQIYI’s AI editing workflow to animation.',
  method:'将人工选片经验整理为剪辑需求，用同一集素材对照人工与 AI 的片段产出。|Derive selection rules from manual edits and compare AI and manual clips from the same episode.',
  output:'交付剪辑样片、需求说明与上线验证反馈。账号首月有 <strong>6 条作品播放过万</strong>。|Delivered sample edits, specifications and validation feedback. <strong>Six posts exceeded 10K views</strong> in the first month.',
  goal:'动漫账号起步时，选片要逐集看完。我希望运营人员选定剧集和素材类型后，就能拿到一批可供精剪的片段。|At launch, selecting clips meant watching full episodes. I wanted editors to choose an episode and a format, then get a shortlist of rough cuts to refine.',
  challenge:'同一个冲突，剪成名场面要保留人物的反应，剪成悬念片段却要在答案揭晓前停住。仅凭画面变化，很难判断该在哪一帧收尾。|An iconic scene needs the character’s reaction. A cliffhanger from the same exchange should cut just before the reveal. Visual changes alone cannot tell the two endings apart.',
  action:'我用手剪样片标出关键台词、动作和人物反应，按素材类型整理起止规则，交给产品团队开发。上线后，我用同一集动漫对照人工与 AI 的剪辑结果。|I marked key lines, actions and reactions in manual edits, then specified start and end rules by format for the product team. After launch, I compared AI and manual cuts from the same episode.',
  result:'动漫品类上线后，AI 每集生成的候选片段数量接近人工剪辑的产出。运营人员再逐条确认情节是否完整，调整字幕、画幅和配乐。|Once animation was supported, AI produced nearly as many candidate clips per episode as a human editor. Editors then checked story continuity and refined subtitles, framing and music.'
 },
 launch:{
  scope:'独立负责 5 个 TikTok 新账号的冷启动，覆盖墨西哥、英国和土耳其。|Independently launched five TikTok accounts in Mexico, the UK and Türkiye.',
  method:'拆解对标账号的开场、情节与结尾，将重复出现的结构整理成系列脚本。|Break down reference openings, story beats and endings, then adapt recurring structures into series scripts.',
  output:'累计产出 <strong>120 余条内容</strong>。下方选取 AI 萌宠与 AI 庇护所两组策划材料。|Produced <strong>over 120 posts</strong>. Two planning studies below cover AI pets and shelters.',
  goal:'找到能持续更新、每次又有新看点的系列选题。|Develop repeatable series with a distinct reason to watch each episode.',
  challenge:'新账号缺少历史反馈，更换角色和场景也会增加连续制作的难度。|New channels have little audience history. Changing both cast and setting makes continuity more difficult.',
  action:'萌宠方向固定主角，每集更换职业任务。庇护所方向保留探索顺序，每集更换入口和内部空间。|The pet series keeps one character and changes its job. The shelter series repeats a discovery sequence with different entrances and interiors.',
  result:'形成两套系列脚本方案。计划每周检查前三秒留存、平均观看时长和完播率，分别测试开场信息量与中段节奏。|Two series plans came out of the research. The proposed weekly review uses three-second retention, watch time and completion to test the opening and middle.'
 }
};
function rows(pairs){
 return '<dl class="records">'+pairs.map(([label,value])=>'<div><dt>'+tr(label)+'</dt><dd>'+(value?tr(value):'<span class="missing" aria-label="'+tr('待补充|Pending')+'">—</span>')+'</dd></div>').join('')+'</dl>';
}
function projectFile(w,k){
 const info=dossiers[k]||dossiers[w.id],takes=w.variants?.[k];
 const time=takes?.length>1?takes.map((clip,i)=>num(i+1)+' · '+media[clip][0]).join('　'):media[k][0];
 const fields=[];
 if(w.section==='film')fields.push(['设备|Equipment',info.equipment]);
 fields.push(['工具|Tools',info.tools],['影片时长|Runtime',info.full?duration(w):time],
  ['职责|Role',info.role],['制作周期|Production',info.period&&k!=='tv1'?info.period+tr('（项目周期）| (campaign)'):info.period]);
 const intro=caseNotes[k]?.intro||edits[k]?.[0]||(k==='honor'?w.note:w.story);
 const full=info.full?'<button class="fullStart" data-seek="0">▶　'+tr('播放完整版|Play full film')+'　'+info.full+'</button>':'';
 return rows(fields)+'<div class="synopsis"><small>'+tr('作品概述|Overview')+'</small><p>'+tr(intro)+'</p></div>'+full;
}
function rustMatrix(w){
 // The sprite contains only the avatar column, with no account identifiers or bios.
 const groups=[
  ['实机剪辑|Gameplay',7,'采集与基地攻防|Gathering and base raids'],
  ['游戏二创|Remixes',4,'角色对话与剧情反转|Dialogue and plot twists'],
  ['Reaction',2,'对战高光与即时反应|Live reactions to key plays'],
  ['新手教程|Tutorials',2,'生存技巧与建造方法|Survival and building tips']
 ];
 const total=groups.reduce((sum,g)=>sum+g[1],0);
 let avatar=0;
 const rows=groups.map(([name,count,topic])=>{
  const tiles=Array.from({length:count},()=>'<i style="background-position:'+100*avatar++/(total-1)+'% 50%"></i>').join('');
  return '<li><div><b>'+tr(name)+'</b><em>'+num(count)+'</em><span>'+tr(topic)+'</span></div><div class="rustTiles" aria-hidden="true">'+tiles+'</div></li>';
 }).join('');
 return '<section class="rustMatrix"><div><small>TIKTOK　/　'+total+tr(' 个账号| ACCOUNTS')+'</small><h3>'+tr('北美社媒矩阵|North American channels')+'</h3><p>'+tr(w.note)+'</p></div><div><ul>'+rows+'</ul></div></section>';
}
function matrixSummary(){
 // The weekly report and the later profile snapshot have different cutoffs.
 const stats=[
  ['total','合计 · 28|Total · 28','68,697','96,104','+27,407','+39.9%'],
  ['tt','TikTok · 11','52,297','57,114','+4,817','+9.2%'],
  ['yt','YouTube · 17','16,400','38,990','+22,590','+137.7%']
 ];
 const field=(key,label,value)=>'<span data-summary="'+key+'" aria-label="'+tr(label)+'">'+tr(value)+'</span>';
 return `<section class="matrixSummary" aria-labelledby="summaryTitle">
  <header><h3 id="summaryTitle">${tr('矩阵数据|Channel performance')}</h3>
   ${field('tenure','任职时间|Tenure','任职时间　2026 年 9 月至 11 月|Tenure · Sep – Nov 2026')}</header>
  <p>${field('week','任职期间周报|Weekly report','2026 年 9 月 16 日至 22 日，28 个账号共发布 776 条视频，单周播放量达 1,034.18 万次，净增粉丝 2,416。|From Sep 16 to 22, 2026, the 28 accounts published 776 videos, recorded 10.34 million views and gained 2,416 followers.')}</p>
  <table>
   <caption>${field('period','粉丝统计区间|Tracking period','粉丝变化 · 2026.09.22 — 12.27|Follower change · Sep 22 – Dec 27, 2026')} <span class="trackingNote">${field('cutoff','统计说明|Coverage','含离任后增长|Includes growth after my departure')}</span></caption>
   <thead><tr><th scope="col">${tr('平台|Platform')}</th><th scope="col">${tr('粉丝数变化|Followers')}</th><th scope="col">${tr('净增|Net gain')}</th><th scope="col">${tr('增幅|Growth')}</th></tr></thead>
   <tbody>${stats.map(([id,label,start,end,gain,rate])=>`<tr>
    <th scope="row">${tr(label)}</th>
    <td><div>${field(id+'Start','期初粉丝|Starting followers',start)}<span aria-hidden="true">→</span>${field(id+'End','期末粉丝|Ending followers',end)}</div></td>
    <td>${field(id+'Gain','净增|Net gain',gain)}</td><td>${field(id+'Rate','增幅|Growth',rate)}</td>
   </tr>`).join('')}</tbody>
  </table>
  <p class="source">${field('note','数据说明|Source','9 月粉丝数来自平台周报，12 月数据按公开主页显示值汇总，含约数。跨账号粉丝未去重。|Starting counts come from platform reports. Ending counts are approximate public profile totals. Followers may overlap across accounts.')}</p>
 </section>`;
}
function opsCase(w){
 const o=operations[w.id];
 return '<div class="opsReview"><section><h3>'+tr('项目档案|Project profile')+'</h3>'+
 rows([['项目概述|Overview',o.scope],['我的职责|My role',w.credit],['关键做法|Method',o.method],['交付成果|Deliverables',o.output]])+
 '</section><section><h3>'+tr('案例复盘|Case review')+'</h3>'+
 rows([['目标|Goal',o.goal],['难点|Challenge',o.challenge],['行动|Action',o.action],[w.id==='launch'?'结果与计划|Next steps':'结果|Outcome',o.result]])+'</section></div>';
}
function shotStrip(k){
 const [width,height]=media[k][1];
 const kind=height>width?'vertical':height===width?'square':'wide';
 return '<div class="shotStrip '+kind+'">'+scenes[k].map(([s,label,source,trailer,sceneTitle],i)=>{
  const cue=(trailer==null?'':tr('正片 |Film '))+fmt(s);
  const shot='<button data-take-index="'+(k==='tv1'?i:0)+'" data-seek="'+s+'" aria-label="'+tr('从这里播放|Play from')+' '+cue+' '+tr(sceneTitle||label)+'"><span class="still">'+pic(source==='poster'?posterFor(k):'scenes/'+(source||k)+'-'+s)+'<span>▶ '+cue+'</span></span><span class="shotLabel">'+tr(label)+'</span></button>';
  if(trailer==null)return shot;
  return '<div class="pairedShot">'+shot+'<button class="trailerCue" data-trailer="'+trailer+'" aria-label="'+tr('播放预告片段|Play trailer clip')+' · '+tr(label)+'">▶ '+tr('预告|Trailer')+' '+fmt(trailer)+'</button></div>';
 }).join('')+'</div>';
}
function review(w,k){
 const [,question,choice,outcome]=edits[k]||[];
 const third=({gameplay:'项目产出|Project output'})[k]||'呈现效果|Result';
 const parts=caseNotes[k]?.points||(k==='hunt'?[['弹药高亮展示|Highlighting ammunition',question],['AI 人物配音|AI character voiceover',choice],['片尾落款制作|Branded end card',outcome]]:[['创作难点|Challenge',question],['创作思路|Creative choices',choice],[third,outcome||w.note]]);
 const hint=dossiers[w.id].full?'正片时间码 · 点击画面播放正片|Timecodes from the full film · Select a frame to play':k==='tv1'?'点击画面，切换至对应短片和镜头|Select a frame to play the corresponding short':w.variants?.[k]?.length>1?'点击画面，跳转至第一条视频对应镜头|Select a frame to play that moment in video 01':'点击画面，从对应时间播放|Select a frame to play from that point';
 const guide=k==='july'?'预告选帧 · 点击画面播放正片对应段落|Trailer stills · Select a frame to watch the related scene in the film':hint;
 let html='<section class="review'+(k==='hunt'?' editBreakdown':'')+'"><div class="reviewHead"><h3>'+tr(k==='hunt'?'案例复盘 · 剪辑难点|Case review · Editing challenges':'案例复盘|Case review')+'</h3><small>'+tr(guide)+'</small></div>';
 html+=shotStrip(k)+'<div class="thoughts">'+parts.map(([l,t],i)=>'<div><small>0'+(i+1)+'　'+tr(l)+'</small><p>'+tr(t)+'</p></div>').join('')+'</div>';
 html+=sourceMaterial(k,w)+productionSection(w.id);
 return html+'</section>';
}
