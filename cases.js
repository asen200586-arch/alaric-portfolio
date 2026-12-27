const benchmarks=['cat.donalds','longliveai','humantix','buildora69','ileftthenoise_','aiwow83'];
function scriptStructure(){
 const beats=topic?[
  ['00–03s','未知入口|Unexpected entrance','外景出现一扇暗门。|Reveal a door in an unlikely place.'],
  ['03–25s','探索空间|Explore','用第一人称镜头穿过入口，沿途展示搭建与内部细节。|Move inside in first person, showing the build and its details.'],
  ['25–30s','揭晓结果|Reveal','完整展示庇护所，用意外发现收尾。|Show the full shelter and finish on a discovery.']
 ]:[
  ['00–03s','角色登场|Introduce','制服与道具交代职业，用动作制造反差。|Establish the job with a prop and an unexpected gesture.'],
  ['03–10s','推进任务|Build','每隔两至三秒切换动作，跟随音乐节拍。|Change the action every two to three seconds on the beat.'],
  ['10–15s','反转收尾|Payoff','用失误或反转回应开头，让首尾动作形成循环。|End with a mishap that loops back to the opening action.']
 ];
 return '<h3>'+tr(topic?'30 秒探索脚本|30-second exploration':'15 秒萌宠脚本|15-second pet story')+'</h3><div class="beats">'+beats.map(([t,k,s])=>'<div><small>'+t+'</small><h4>'+tr(k)+'</h4><p>'+tr(s)+'</p></div>').join('')+'</div><h3>'+tr('30 天冷启动计划|30-day launch plan')+'</h3><p>'+tr('按每周约三条的频率测试选题。先用 AI 辅助脚本与关键帧设计，统一角色和场景，再通过图生视频、声音设计与字幕包装完成制作。|The plan calls for roughly three posts each week. AI-assisted scripts and keyframes establish recurring characters and settings before animation, sound design and captioning.')+'</p>'
}
const research=[
['职业反差|Unexpected jobs','固定猫咪形象，制服和道具在第一镜交代职业。|A familiar cat appears in uniform. Props establish the job in the first shot.','保留角色与色调，每集只换职业和任务，结尾用猫的本能打破工作秩序。|Keep the character and palette. Change the job each episode and let feline instincts interrupt the task.'],
['监控视角|Doorbell camera','门铃镜头固定不动，动物做出出人意料的动作。|A fixed doorbell camera catches an animal doing something unexpected.','把关键动作放在画面中央，用门铃声和画外反应提示反转。|Stage the action in the centre and use a chime or off-screen response to signal the twist.'],
['节拍与手势|Dance trends','音乐重拍与多只动物的动作同步，开头即可辨认模仿对象。|Several animals move on the beat of a familiar trend.','将重复动作设计成短循环，以同一构图衔接首尾。|Build a short loop and match the framing of the opening and closing beats.'],
['悬念式入口|Hidden entrance','用紧迫的情境制造悬念，在观众寻找出口时揭示隐蔽入口。|An urgent situation makes viewers search the frame for a way out before the entrance appears.','先交代环境与人物目标，再通过一次动作揭开隐藏空间。|Establish the setting and the goal. Reveal the hidden space with one action.'],
['沉浸式搭建|Building from scratch','从挖掘到内部布置，连续动作使空间变化清晰可见。|A sequence of actions takes the space from excavation to a finished interior.','固定机位记录关键阶段，保留工具声，以完工前后对照收尾。|Use the same angle at key stages, keep the tool sounds and end on a before-and-after view.'],
['第一人称探索|First-person tour','由外向内的视角限制了可见范围，观众随镜头逐步了解空间。|A first-person view reveals the shelter one section at a time.','按入口、通道、生活区安排镜头，让最后一个房间成为揭晓点。|Move from entrance to passage to living quarters, saving the final room for the reveal.']
];
function metric(v,l){return '<div><b>'+v+'</b><small>'+tr(l)+'</small></div>'}
const launchTracks=[
 {name:'AI 萌宠|AI pets',clips:['barista','corgi'],idea:'动物如何演出反差？|Giving animals unexpected roles',
  text:'用熟悉的日常场景建立预期，再让动物做出意外的动作。两条短片分别尝试连续的职业表演和单个表情的喜剧效果。|Familiar settings build expectations. One short follows a cat through a work shift, while the other holds on a single expression for comic effect.'},
 {name:'AI 庇护所|AI shelters',clips:['treehouse','hideout'],idea:'藏身之处，何时揭晓？|When to reveal the shelter',
  text:'一条从树屋外观拍到内部搭建，用空间的变化留住观众。另一条从追逐开始，把入口藏在林间，等人物脱险再揭晓内部空间。|One short follows a treehouse from construction to a furnished interior. The other opens with a chase, hiding the entrance until the character reaches safety.'}
];
Object.assign(media,{barista:['00:14',[720,1280]],corgi:['00:15',[480,854]],treehouse:['00:29',[720,1280]],hideout:['00:22',[720,1280]]});
Object.assign(labels,{barista:'小猫咖啡师|Cat barista',corgi:'柯基举枪|Corgi standoff',treehouse:'树屋庇护所|Treehouse shelter',hideout:'林间避险|Forest hideout'});
function topicSwitch(slot){
 return '<div class="filters trackSwitch" data-switch="'+slot+'">'+launchTracks.map(({name},i)=>'<button data-topic="'+i+'" aria-pressed="'+(topic===i)+'">'+tr(name)+'</button>').join('')+'</div>';
}
function launchSamples(){
 const track=launchTracks[topic];
 return topicSwitch('samples')+'<div class="cols launchSamples">'+stackedPlayer(track.clips[0],track.clips)+
 '<div class="notes"><small>'+tr('代表作品|Selected clips')+'　/　'+tr(track.name)+'</small><h3>'+tr(track.idea)+'</h3><p>'+tr(track.text)+'</p>'+
 '<div class="clipList">'+track.clips.map((key,i)=>'<button data-pick="'+i+'"><small>'+num(i+1)+'</small>'+tr(labels[key])+'<small>'+media[key][0]+'</small></button>').join('')+'</div></div></div>';
}
function cutProfile(w){
 const o=operations.cuts;
 return '<section class="opsReview cutProfile"><h3>'+tr('项目档案|Project profile')+'</h3>'+
 rows([['项目概述|Overview',o.scope],['我的职责|My role',w.credit],['关键做法|Method',o.method],['交付成果|Deliverables',o.output]])+'</section>';
}
const formatRules=[
 ['名场面|Iconic scene','围绕一句关键台词或标志性动作，向前保留触发情节，向后保留角色反应。|Anchor the cut on a signature line or action. Keep the lead-in and the reaction that gives it meaning.'],
 ['卡断|Cliffhanger','先交代人物的目标和冲突，在答案揭晓前停住。保留完整的一句对白，避免在字词中间截断。|Establish the goal and conflict, then cut just before the reveal. Keep the final line intact.'],
 ['混剪|Montage','围绕同一角色或主题跨集选片，剔除重复画面，再按动作或情绪变化重新排序。|Find scenes across episodes featuring a character or theme, remove duplicates and order them by action or emotional progression.'],
 ['高燃片段|Action highlight','结合对白、动作速度和镜头变化定位高潮，保留蓄力、爆发和结果，让动作衔接完整。|Use dialogue, motion and shot changes to find peaks. Keep the buildup, impact and outcome so the action reads clearly.']
];
function animationWorkflow(){
 const o=operations.cuts;
 const steps=[
 ['片库选片|Select titles','电视剧、短剧、电影和综艺已有各自产线。进入动漫品类，从素材库勾选目标片单和集数。|Alongside TV dramas, short dramas, films and variety shows, choose animation and select titles and episodes from the library.'],
 ['选择素材类型|Choose a format','同一集可以剪出不同的内容。选择目标类型，决定 AI 优先找什么、在哪里收尾。|The same episode can yield different edits. The format determines what to look for and where to end.'],
 ['AI 拉片|Analyse the footage','将台词和画面对齐，结合角色对白、动作和镜头切换定位候选段落，识别冲突与人物反应。|Align dialogue with visuals. Use lines, gestures and shot changes to locate candidate scenes, conflicts and reactions.'],
 ['自动剪辑|Assemble rough cuts','按所选类型提取起止点，拼接相关镜头，生成可供筛选的候选片段。|Set in and out points according to the format, assemble related shots and generate candidate clips for review.'],
 ['人工精修|Finish by hand','复核语义与动作衔接，校对字幕，调整画幅比例和主体位置，挑选音乐并平衡对白音量。|Check continuity and meaning, proofread subtitles, reframe the subject, then select music and balance it against dialogue.']
 ];
 return '<section class="opsReview cutReview"><h3>'+tr('案例复盘 · 动漫 AI 自动剪辑|Case review · AI editing for animation')+'</h3>'+rows([['目标|Goal',o.goal],['难点|Challenge',o.challenge],['行动|Action',o.action],['结果|Outcome',o.result]])+'</section>'+
 '<section class="pipeline"><div class="flowHeading"><h3>'+tr('动漫 AI 自动剪辑流程|AI editing for animation')+'</h3><button data-replay-sample>▶　'+tr('回看样片|Replay sample')+'</button></div>'+
 '<ol>'+steps.map(([title,body],i)=>'<li><small>'+num(i+1)+'</small><div><h4>'+tr(title)+'</h4><p class="flowCopy">'+tr(body)+'</p>'+
 (i===1?'<div class="filters formatChoices">'+formatRules.map(([name],j)=>'<button data-cut="'+j+'" aria-pressed="'+(j===cut)+'">'+tr(name)+'</button>').join('')+'</div><div class="logic" aria-live="polite">'+formatRules.map(([,ex],j)=>'<p data-rule="'+j+'" '+(cut===j?'':'hidden')+'>'+tr(ex)+'</p>').join('')+'</div>':'')+'</div></li>').join('')+'</ol></section>';
}

function caseContent(w){
 if(w.id==='launch')return launchMap()+'<h3>'+tr('对标账号拆解|Benchmark analysis')+'</h3>'+topicSwitch('analysis')+launchTable()+'<div class="research">'+research.map(([title,pattern,plan],i)=>Math.floor(i/3)===topic?'<article><small class="handle">@'+benchmarks[i]+'</small>'+pic('ref'+i,tr(title))+'<h4>'+tr(title)+'</h4><p>'+tr(pattern)+'</p><small>'+tr('系列策划|Series concept')+'</small><p>'+tr(plan)+'</p></article>':'').join('')+'</div><p class="source">'+tr('画面来自起号策划中的对标账号，仅用于内容分析。|Frames from reference accounts in the launch plan, shown for analysis only.')+'</p>'+scriptStructure();
 return animationWorkflow();
}
function channelPicker(w){
 const heading=tr('切换账号|Select a channel');
 return '<div class="postPicker" role="group" aria-label="'+heading+'">'+w.files.map((f,i)=>{
  const [account,platform,title]=posts[f];
  return '<button data-select="'+i+'" aria-pressed="'+(index===i)+'" aria-label="'+platform+' · '+tr(account)+' · '+tr(title)+'"><span class="avatar '+f+'">'+pic(f+'-profile','','eager')+'</span><span><small>'+platform+'</small>'+tr(account)+'</span></button>';
 }).join('')+'</div>';
}
function channel(k){
 const [account,platform,title,views,likes,url]=posts[k];
 const profile=tr(account)+' · '+platform+' '+tr('账号主页|profile');
 const heading=tr('任职期间爆款作品|Top post during my tenure');
 const source=platform==='TikTok'?tr('截至 2026.12.19，该作品在本账号 2026 年 9–11 月发布且采集时可见的作品中播放量排名第一。|As of Dec 19, 2026, this was the most viewed of the account’s visible posts published from September to November 2026.'):tr('作品发布于任职期间。播放和点赞为截至 2026.12.25 的 YouTube 原帖累计数据，含任职结束后的互动。|Published during my tenure. YouTube totals as of Dec 25, 2026 include views and likes after my departure.');
 return '<button class="profileShot" data-zoom="'+k+'-profile" aria-label="'+tr('放大查看|Enlarge')+' '+profile+'">'+
  '<span class="mediaHeading"><strong>'+tr('账号主页|Channel profile')+'</strong><span>'+tr('放大查看|Enlarge')+' ⤢</span></span>'+
  pic(k+'-profile',profile,'eager')+'</button>'+
  '<div class="postHeading mediaHeading"><strong>'+heading+'</strong><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+tr('原帖 ↗|Post ↗')+'</a></div>'+
  '<div class="account"><div class="postTitle"><small>'+platform+'　/　'+tr(account)+'</small><h3>'+tr(title)+'</h3></div>'+
  (views?'<div class="metrics">'+metric(tr(views),'播放|Views')+(likes?metric(likes,'点赞|Likes'):'')+'</div>':'')+'</div>'+
  (source?'<p class="source">'+source+'</p>':'');
}
function bio(){
 return '<small>ALARIC / 2027</small><h2 id="panelTitle">'+tr('伍恩扬|Enyang Wu')+'</h2><p>'+tr('重庆邮电大学广播电视编导专业，2027 届。专注 AIGC 影像创作与海外社媒运营，兼具纪录片摄影、剧情片剪辑与商业广告制作经验。|I study Film and Television Directing at Chongqing University of Posts and Telecommunications, graduating in 2027. My work spans AI filmmaking, international social media, documentary cinematography and editing.')+'</p><div class="breakdown"><p><b>'+tr('爱奇艺|iQIYI')+'</b>'+tr('海外社媒运营 / 账号矩阵、动漫垂类孵化与 AI 剪辑需求验证。|Overseas social media / Multi-channel operations, animation and AI editing tools.')+'</p><p><b>'+tr('蓝色光标|BlueFocus')+'</b>'+tr('AI 创意制作 / 海外游戏与数码广告、TikTok 账号孵化。|AI production / Game and tech advertising, TikTok account launches.')+'</p></div><p>'+tr('《霓虹标本》获第十六届蓝桥杯 AIGC 微短剧创意设计省二等奖、2025 可灵 AI 大学生视频大赛优秀奖。|Neon Specimen received a provincial second prize at the 16th Lanqiao Cup and an Excellence Award at the 2025 Kling AI University Video Competition.')+'</p><div class="actions"><a href="mailto:asen200586@gmail.com">asen200586@gmail.com</a><a download href="Alaric-Wu-CV.pdf">'+tr('下载中文简历 ↓|CV (Chinese) ↓')+'</a></div>'
}
