'use strict';
// Each point follows its frame in the strip. Source documents remain verbatim.
const caseNotes={
 wind:{points:[
  ['用剪影交代同行关系|Introducing the trio','从河湾远景切到侧面的逆光剪影。我把两个人和马放在同一条岸线上，借天边的亮色勾出轮廓，让观众先看清谁在前面带路，谁在身后牵马。|I cut from a wide view of the river bend to a backlit profile. The bright horizon outlines all three figures, showing who leads the way and who walks beside the horse.'],
  ['为风马留出天空|Making room for the wind horses','我用广角把两人放在画面左下方，让右侧的经幡斜向伸入天空。纸风马撒出后，有的掠过镜头，有的飘向远山。借着大小和远近的变化，观众能看见风把祝愿带向远方。|I framed the pair in the lower left, with prayer flags stretching diagonally across the sky. Some paper wind horses sweep past the lens as others drift toward the mountains. The shift in scale lets us follow their wishes into the distance.'],
  ['从赛马切到人物反应|Cutting to a reaction','骑手迎着逆光冲过画面后，我把镜头切到终点等候的人。虚化的看台仍能交代赛场环境，笑容却成了画面里最清晰的细节，呼应开场的陪伴。|After the rider races through the backlight, I cut to the person waiting at the finish. The stands soften behind a smile that recalls the companionship of the opening walk.']
 ]},
 presenter:{points:[
  ['AI 配音分句|Phrasing the AI voice','先把发布会长句拆成短句，每句只讲一个功能。让 AI 配音在产品名之后稍作停顿，给观众时间看清大屏。|I split the launch script into one feature per sentence. A pause after the product name gives viewers time to read the presentation screen.'],
  ['重音与切点|Cutting on emphasis','以解说里的关键词定切点。听到功能名称时，从数字人切到操作演示，动作结束后再接下一句。|Each stressed feature name cues a cut from the presenter to the demo. The next line waits for the action to finish.'],
  ['控制信息密度|Pacing the demos','展台实拍的细节多，我把画面停留的时间放长，保留操作过程。回到解说时再缩短镜头，让语速和画面松紧有别。|I hold the booth footage long enough to follow the controls, then return to shorter shots as the narration resumes.']
 ]},
 honor:{points:[
  ['AI 英文配音|AI voice direction','开场用问句引出滑索挑战。调整 AI 配音的重音和句尾停顿，先让观众听清问题，再切到挑战动作。|The opening question sets up the zip line. I adjusted the stress and final pause of the AI voice so the question lands before the action begins.'],
  ['数字与节拍|Timing the readout','把配音中的重量信息和画面上的 80 kg 标记对齐，标记出现时放慢切换频率，给观众留出读数时间。|I timed the 80 kg graphic to the spoken figure, holding the shot so viewers can read the load before the next cut.'],
  ['从动作回到产品|Returning to the phone','滑索段用短镜头跟随运动，随后拉长折叠屏特写。解说收尾时保留屏幕上的操作，让观众自己看清测试结果。|Short cuts follow the zip line. A longer close-up of the folding screen lets viewers inspect the result as the voiceover ends.']
 ]},
 neon:{
 intro:'这是我第一次尝试制作 AIGC 短片。在赛博朋克风格的未来重庆，一个克隆人被植入了一段固定的记忆。每当他以为自己走出了过去，测试便重新开始。|My first AIGC short is set in a cyberpunk vision of Chongqing. A clone relives a single implanted memory. Each time he thinks he has escaped his past, the test begins again.',
 points:[
  ['人物配音|Character voices','人物被困在同一段记忆里，声音也要有熟悉感。我用开源软件自行调试人物配音，逐句调整停顿和语气，让重复的经历里透出不安。|I tuned the character voices myself using open-source software. Small changes in pauses and inflection let unease creep into a familiar memory.'],
  ['实拍图生视频|Animating my photographs','早期可灵模型对城市空间的控制有限。我选用自己在重庆拍摄的夜景作为图生视频的参考，先确定江岸、桥梁和楼群的位置，再尝试改变光线与氛围。|Early Kling models gave me limited control over city layouts. My own night photographs of Chongqing anchored the river, bridges and skyline while I experimented with light.'],
  ['记忆循环|The memory loop','我让蓝光从人物面部延伸到城市，最后落在列车经过的轨道上。熟悉的夜景再次出现时，观众也能意识到测试又回到了起点。|Blue light travels from the face to the skyline and finally the tracks. The return of a familiar night view signals another reset.']
 ]},
 july:{points:[
  ['双人访谈|Framing the brothers','兄弟俩并肩坐在草地上。我用双人中景拍完整段对话，让说话的人和听话的人留在同一个画面里。一个人笑起来时，另一个人转头看他的反应也能被看见。|I framed the brothers side by side on the grass. Holding a medium two-shot let me capture a smile and the glance it drew from the other brother in the same frame.'],
  ['高海拔跟拍|Filming at altitude','在海拔 4,000 米以上，我们带着约 25 公斤器材连续拍摄了 7 天。我请汪修讲起撒风马的习俗。预告里用低机位拍他扬手的瞬间，正片则停留在他合掌祈福的神情上。|We spent seven days filming above 4,000 metres with about 25 kg of equipment. I asked Wangxiu about the wind horse ritual. The trailer captures his upward gesture from a low angle, while the film lingers on his face as he prays.'],
  ['航拍交代空间|Establishing the scale','从空中俯看赛场，看台、帐篷和车流沿草原铺开。把这组空镜放在人物段落之间，观众能从兄弟俩的日常生活，看到整个赛马节的规模。|From above, the grandstand, tents and lines of vehicles stretch across the grassland. The aerial view shifts the focus from the brothers’ daily lives to the scale of the festival.']
 ]},
 north:{
 intro:'八年前，徐静和何闻远约好一起考去北京。八年后，何闻远重返两人租住过的房间。随着一封封信被重新读起，他才明白徐静当年的选择。|Eight years after Xu Jing and He Wenyuan promised to study in Beijing together, he returns to their rented room. Their letters gradually reveal why she stayed behind.',
 points:[
  ['双线叙事|Two timelines','剧本让两条时间线共用一间出租屋。重逢时的四目相对，接到八年前两人搬进来的场景。同一个空间，一次是陌生，一次是期待。|Both timelines share a rented room. A startled reunion gives way to the couple moving in eight years earlier. The same space holds estrangement and anticipation.'],
  ['从约定到疏离|A growing distance','两人最初说的是“一起考去北京”。徐静隐瞒了家里的病情，何闻远把沉默理解成疏远。两人站得越来越远，观众也开始怀疑自己对这段关系的判断。|They once planned to study in Beijing together. She conceals an illness in the family, and he reads her silence as rejection. The physical distance between them invites viewers to reconsider that judgment.'],
  ['如何理解告别|Writing a farewell','打动我的是信件的两端。何闻远一直写，徐静每封都收到了，却始终没有回信。对他而言，爱是等待，对她而言，爱是让对方继续向前。|He keeps writing. She receives every letter but never replies. What moves me is how differently they understand love. He waits, while she wants him to move on.']
 ]},
 debt:{points:[
  ['交叉蒙太奇|Cross-cutting','一通电话连接两个空间。我在说话的人和听电话的人之间来回切换，关键台词落在听者的反应上，让观众先看到压力如何传到另一端。|A phone call links two rooms. I cut between speaker and listener, letting key lines play over the listener’s face to show the pressure crossing the line.'],
  ['从特写切到双人全景|Revealing the standoff','我从警员的面部特写切到两人同框的全景，让观众顺着枪口看向门边的人。画面中央的红色供桌隔开双方，短暂停留便能看清两人的距离和对峙关系。|I cut from the officer’s face to a wide two-shot. The gun directs the eye to the man by the door. A red altar divides the frame, and a brief hold makes the distance between the two men clear.'],
  ['审讯室调色|Grading the interrogation','审讯段落把背景压到深蓝，保留脸部受光侧和肩线的层次。人物低头时，表情仍从暗部里浮出来，视线不会被周围的空间分散。|I pushed the room toward deep blue while keeping detail on the lit cheek and shoulders. Even with the head lowered, the expression remains legible against the darkness.']
 ]},
 hospital:{points:[
  ['AE 片头与歌词包装|Titles and lyrics in AE','我在医院航拍画面上叠加白色手写片名，用彩色花朵点出“生花”的意象。进入演唱段落后，歌词延续手写风格，按乐句进出画面，避开人物面部和诊疗动作。|I layered a white handwritten title over an aerial view of the hospital, with small flowers echoing the title. The lyrics retain the lettering style, timed to each vocal phrase and placed clear of faces and medical gestures.'],
  ['02:14 人员信息|02:14 · Staff profiles','将医护人员的照片、姓名和介绍排成统一的信息卡。用 AE 控制卡片的进场顺序和停留时间，让观众先认出人物，再读到岗位信息。|I arranged staff portraits, names and roles into a consistent card layout. The animation gives viewers time to recognize each person before reading the details.'],
  ['用歌词推进叙事|Editing to the lyrics','同一句歌词里，我从医护人员安抚产妇的动作切到新生儿被托起的瞬间，把分娩的过程压缩在几个镜头里。下一句唱到夜晚，画面也转入医生伏案工作的夜景。|Within a single line, I cut from a caregiver comforting a mother to a newborn being lifted into view. The next line evokes nightfall, cueing a cut to a doctor working late at her desk.']
 ]},
 ddg:{points:[
  ['静物质感|Texture in close-up','让荔枝外壳占满画面，焦点落在表皮的颗粒上。再切到光滑的膏体，用两种表面的反差表现卸妆膏的细腻。|I filled the frame with lychees and held focus on the rough skin. The cut to smooth balm makes the contrast tactile.'],
  ['运镜与落点|Camera movement','从膏体的局部特写向外拉开，逐渐露出罐口、荔枝和镜面。让罐口始终留在视觉中心，运镜结束时能一眼看清完整产品。|The shot opens out from a detail of the balm to the jar, fruit and reflective surface. Keeping the rim near centre makes the final product view easy to read.'],
  ['棚拍布光|Studio lighting','用柔光控制浅色罐身上的反光，给边缘留一道亮部。背景保留暖色渐变，同时压住台面的反射，让正面的品牌字样清晰可读。|I softened reflections on the pale jar while retaining a narrow edge highlight. A warm gradient and subdued tabletop reflections keep the label legible.']
 ]},
 campus:{
 intro:'作为导演，我把《和平精英》的雪地地图变成一个校园创意任务。收到高校主理人邀请的学生，尝试用化学实验做出一棵能在校园里“下雪”的结晶树。|I directed a campus story inspired by the snow map in Game for Peace. A student receives a campus curator invitation and sets out to make a crystal tree that can bring snow to campus.',
 points:[
  ['卖点成为动机|From feature to motive','开场让主理人先玩雪地地图，再收到活动邀请。角色面对的任务是为互动区想一个点子，游戏里的雪景就成了她寻找灵感的起点。|The student plays the snow map before receiving the invitation. When asked to design an activity, she already has a visual starting point.'],
  ['给创意留出过程|Letting the idea develop','我把实验拆成调配、观察、失败和重试。用手部特写交代操作，再切回主理人的反应，让观众跟着她一起等结果。|I staged mixing, observation, failure and a second attempt. Close-ups of the process alternate with reactions to build anticipation.'],
  ['回到活动体验|The audience payoff','结尾让白色结晶慢慢覆上树枝，呼应开头的雪地地图。观众先看懂这棵树为什么出现，再接收高校主理人的活动信息。|White crystals cover the branches, recalling the map from the opening. The campaign message follows once viewers understand the idea behind the tree.']
 ]},
 tv1:{
 intro:'为重庆卫视《思想的力量》高校代表团拍摄三条竖屏短片，分别记录演播室现场、高校探访和校友访谈。系列发布于重庆卫视微信公众号和视频号，三条作品合计获得全网 500+ 次点赞。|I filmed three vertical shorts following the university delegation for Chongqing TV’s The Power of Ideas. The studio, campus visit and alumni interview were published on Chongqing TV’s WeChat Official Account and Channels, receiving 500+ likes in total across platforms.',
 points:[
  ['演播室现场|In the studio','用竖屏全景同时交代舞台和代表团的位置，人物走入画面后，再把视线带到他们正在看的内容。|A wide vertical frame establishes the stage and the delegation before following the participants’ attention.'],
  ['高校探访|Campus visit','以代表团的行进方向为线索，跟拍参观过程，穿插交流时的表情，让观众跟上参观路线。|I followed the group’s direction of travel and picked up reactions along the route.'],
  ['校友访谈|Alumni interview','固定访谈构图，给视线方向留出空间，再补拍倾听者的反应，方便剪辑时保留对话的节奏。|I kept a steady interview frame with room for the speaker’s gaze and captured listeners’ reactions for the edit.']
 ]}
};

function documentImage(name,caption){
 const label=tr(caption);
 return '<button class="documentImage" data-zoom="'+name+'">'+pic(name,label)+'<span>'+label+'<b aria-hidden="true">⤢</b></span></button>';
}
function launchMap(){
 return '<h3>'+tr('起号策划思维导图|Account launch mind map')+'</h3>'+documentImage('launch-map','策划原稿 · 起号路径|Original launch plan · Overview');
}
function launchTable(){
 return '<div class="benchmarkOriginal">'+(topic?documentImage('launch-shelters','策划原稿 · AI 庇护所对标分析|Original research · AI shelters'):documentImage('launch-pets','策划原稿 · AI 萌宠对标分析|Original research · AI pets'))+'</div>';
}
// Keep original scene numbers as stable keys for local edits.
const scriptExcerpts={
 north:{
  title:'剧本节选 · 《你向北走啊走》|Screenplay excerpts · Heading North',
  cards:[
   ['03','第三场　出租屋楼下　下午|Scene 3 · At the apartment · Afternoon',
    '何闻远突然看到了墙上挂的结婚照，照片上是徐静和另一个他不认识的男人\n……\n此时门口传来开门声，徐静走了进来\n与何闻远四目相对，二人愣住了|He Wenyuan spots a wedding photo on the wall. Xu Jing stands beside a man he has never seen.\n…\nThe door opens. Xu Jing walks in.\nTheir eyes meet. Both freeze.'],
   ['04','第四场　出租屋　八年前|Scene 4 · Apartment · Eight years earlier',
    '徐静与何闻远刚搬进出租屋，装饰简陋。\n经过好几天的忙碌搬桌子，搬电视，养金鱼，放装饰品，在两人的装扮后变成了温馨的小屋|Xu Jing and He Wenyuan have just moved in. The apartment is bare.\nOver the next few days they move in a table and a TV, get goldfish and put up decorations. Together they make the place a home.'],
   ['05','第五场　出租屋天台　夜|Scene 5 · Rooftop · Night',
    '何闻远\n我决定了，我要和你一起考去北京\n\n徐静（欣喜）\n好！一言为定，咱们两个人都考去北京\n两个人有说有笑，身影慢慢消失在黑夜中。|HE WENYUAN\nI’ve decided. I’ll apply to grad school in Beijing with you.\n\nXU JING (delighted)\nAll right! It’s a deal. Beijing for both of us.\nThey laugh and talk as their figures fade into the night.'],
   ['09','第九场　出租屋　傍晚|Scene 9 · Apartment · Dusk',
    '短暂的沉默。\n何闻远（压抑）\n八年，你一句话都没有。\n我以为……至少会有个解释。\n\n徐静（平静）\n解释什么？\n我就是考不上北京啊，你走得对。|A brief silence.\nHE WENYUAN (holding back)\nEight years. Not a word.\nI thought… at least I’d get an explanation.\n\nXU JING (calmly)\nExplain what? I didn’t get into the school in Beijing. You were right to go.'],
   ['11','第十一场　老城区小巷　夜（幻觉）|Scene 11 · Alley · Night (vision)',
    '他的声音像从四面八方传来。\n徐静想逃，却被另一声叫喊扯住。\n\n徐母（画外音）\n静静，别走！\n你要照顾妈妈啊！\n\n徐静回头，巷子尽头的黑暗里，\n徐母的影子佝偻着，眼神空洞。|His voice seems to come from every direction. Xu Jing tries to run. Another cry stops her.\n\nMOTHER (off screen)\nJingjing, don’t go!\nYou have to look after me!\n\nXu Jing turns. In the dark at the end of the alley, her mother stands hunched, her eyes empty.'],
   ['13','第十三场　天台　早|Scene 13 · Rooftop · Morning',
    '何闻远（期待）\n咱们的约定还记得吗？\n一起去北京，一起去看雪。\n\n徐静抬眼看他，目光温柔又躲闪。\n徐静低沉\n我没考上。\n还有......我妈病的很重，我得留在这。|HE WENYUAN (hopeful)\nRemember our promise?\nBeijing together. To see the snow.\n\nXu Jing looks up tenderly, then averts her eyes.\nXU JING (quietly)\nI didn’t get in.\nAnd… Mum’s very ill. I have to stay.'],
   ['14','第十四场　出租屋　日（过场）|Scene 14 · Apartment · Day',
    '何闻远离开的第一年，徐静与北京的何闻远常打电话联系\n\n徐静\n闻远先不说了，我还有资料没背完呢\n何闻远\n好，徐静，你加油，我会一直等你的\n徐静挂断电话后转身去照顾徐母|During his first year in Beijing, they talk on the phone often.\n\nXU JING\nI have to go, Wenyuan. I’ve still got studying to do.\nHE WENYUAN\nAll right. Keep going, Jing. I’ll wait for you.\nShe hangs up and turns to look after her mother.'],
   ['16','第十六场　出租屋　日（过场）|Scene 16 · Apartment · Day',
    '何闻远寻找徐静未果，只能抱着一丝希望给徐静写信\n八年间他写了很多封信，都寄往出租屋\n徐静每封信都收到了，但为了不给何闻远留下念想只好装作失联|Unable to find Xu Jing, He Wenyuan holds on to one last hope and writes to her.\nFor eight years he sends letter after letter to the apartment.\nShe receives every one. To keep his hopes from rising, she never replies.'],
   ['17','第十七场　火车　日|Scene 17 · Train · Day',
    '何闻远（内心独白）\n……回首往昔，你好像从未离开，我好像从来都没有失去过你，可离别早已成为定局，回忆也仅仅只是回忆，我不是想向你索要一个结局，我只想伴着你一直走啊走。\n\n火车向北方慢慢驶去。|HE WENYUAN (voice-over)\n…Looking back, it feels as if you never left, as if I never lost you. But we’ve already said goodbye. Memories are just memories. I never wanted you to give me an ending. I just wanted to keep walking beside you.\n\nThe train slowly heads north.']
  ]
 }
};
function scriptSection(k){
 const source=scriptExcerpts[k];
 if(!source)return '';
 const cards=source.cards.map(([id,heading,body])=>{
  const lines='<blockquote data-excerpt="scene'+id+'">'+tr(body)+'</blockquote>';
  return '<article><b>'+tr(heading)+'</b>'+lines+'</article>';
 }).join('');
 return '<h3>'+tr(source.title)+'</h3><div class="evidence script">'+cards+'</div>';
}
function sourceMaterial(k,w){
 let extra='';
 if(k==='neon'||k==='hospital')extra='<div class="reviewResult"><small>'+tr(k==='neon'?'获奖记录|Awards':'发布表现|Performance')+'</small><p>'+tr(w.note)+'</p></div>';
 if(k==='neon')extra+='<h3>'+tr('图生视频参考图 · 重庆实拍|My Chongqing photographs · Image-to-video references')+'</h3><div class="evidence photos">'+[
  '闪电与江岸|Lightning over the river','夜行列车|Train at night','双塔与城市天际线|Twin towers and skyline'
 ].map((t,i)=>documentImage('cq'+i,t)).join('')+'</div>';
 return extra+scriptSection(k);
}
function pauseAll(except){
 for(const movie of panel.querySelectorAll('video'))if(movie!==except)movie.pause();
}
function initializeMedia(){
 panel.addEventListener('play',e=>{if(e.target.matches('video'))pauseAll(e.target)},true);
 zoom.querySelector('img').addEventListener('click',e=>{
  const r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  zoom.classList.toggle('reading');
  zoom.scrollTo(x*zoom.scrollWidth-zoom.clientWidth/2,y*zoom.scrollHeight-zoom.clientHeight/2);
 });
}
function setFeatureTitle(box){
 const shot=content.querySelector('[data-seek="'+box.dataset.at+'"] .shotLabel');
 const sceneTitle=scenes[item]?.find(([t])=>t===+box.dataset.at)?.[4];
 const title=+box.dataset.at===0?tr('完整版|Full film')+' · '+content.querySelector('#panelTitle').textContent:
  tr('正片|Full film')+' · '+fmt(+box.dataset.at)+'　'+(sceneTitle?tr(sceneTitle):shot.textContent);
 box.querySelector('strong').textContent=title;
 box.querySelector('video').setAttribute('aria-label',title);
 box.querySelector('[data-fold]').textContent=tr('收起正片 ↑|Close film ↑');
}
function playFeature(button){
 let box=content.querySelector('.filmPlayer');
 if(!box){
  box=document.createElement('section');
  box.className='filmPlayer';
  box.innerHTML='<header><strong></strong><button data-fold></button></header><video controls playsinline preload="none"></video><p role="status" hidden></p>';
  content.querySelector('.review').before(box);
 }
 const v=box.querySelector('video'),message=box.querySelector('p');
 pauseAll(v);
 box.dataset.at=button.dataset.seek;
 setFeatureTitle(box);
 message.hidden=true;
 const failed=()=>{message.hidden=false;message.textContent=tr('无法播放正片，请检查网络后重新选择镜头。|Could not play the film. Check your connection and reselect a shot.')};
 v.onerror=failed;
 if(!v.hasAttribute('src')||v.error)v.src='https://github.com/asen200586-arch/alaric-portfolio/releases/download/media-v1/features-'+item+'.mp4';
 v.currentTime=Number(box.dataset.at);
 v.play().catch(e=>{if(e.name!=='AbortError')failed()});
 v.focus({preventScroll:true});
 box.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
}
function collapseFeature(){
 const box=content.querySelector('.filmPlayer'),movie=box.querySelector('video');
 movie.pause();movie.removeAttribute('src');movie.load();
 box.remove();
 content.querySelector('[data-seek="'+box.dataset.at+'"]').focus();
}
