// Bilingual project catalog. Media IDs are stable and independent of display order.
// These cover numbers identify the original artwork, not its position on screen.
const featuredCovers={
 wind:'c1',car:'c2',keyboard:'c3',fan:'c4',
 hospital:'c6',school:'c11',campus:'c12',ddg:'c10',
 july:'c7',debt:'c8',north:'c9',neon:'c5'
};
const featured=Object.keys(featuredCovers);
const groups={
 ai:['AIGC','AIGC','AI 短片与商业广告','AI shorts and advertising'],
 ops:['海外运营','Social Media','账号孵化、内容运营与产品协作','Channel growth and AI editing'],
 film:['影视作品','Films','纪录片、剧情片与商业影像','Documentary, fiction and ads']
};
const works={};
function project(id,section,files,title,genre,credit,story,note){
 works[id]={id,section,files:files?files.split(' '):[],title,genre,credit,story,note};
}
project('meta','ai','pixel hunt',
'Meta 游戏广告|Games for Meta','蓝色光标 / 游戏买量|BlueFocus / Game advertising','AI 素材制作、剪辑、脚本协作|AI production, editing and co-writing',
'参与五款游戏的广告制作。三条竖屏样片分别用昼夜变化、有限弹药和领地扩张，在开场建立明确的游戏目标。|I worked on ads for five games. These three vertical cuts open with a town at nightfall, a hunter running out of ammunition and a kingdom taking shape.',
'像素场景的生成图容易出现边缘模糊和物体穿插。我先手动修整参考图，再生成动态镜头，逐段检查角色与地形的衔接。|I corrected blurry edges in the reference art before animating the pixel scenes. I then reviewed the moving shots for overlaps between characters and terrain.');
project('wind','ai','wind','风马|Wind Horse','独立 AI 短片|Independent AI short','独立创作 / 剧本、分镜、生成与配音|Solo production / Script, storyboards, video and voiceover',
'理塘赛马节前，老人、青年与一匹马在草原上短暂相聚。影片从手与马鬃的接触写起，随比赛开始逐步拉远，最后让人物回到辽阔的草原。|Before the Litang races, an older man and a young rider share a quiet moment with a horse. The film moves from a hand against the mane to a wide view of the grassland.',
'全片采用 AI 生成。先确定人物与马匹的外形，再以分镜控制景别变化和运动方向。主要工具为 ChatGPT、Nano Banana 与可灵 3.0。|All shots were generated. I established the characters and horse in reference sheets, then planned shot sizes and movement in storyboards. Tools included ChatGPT, Nano Banana and Kling 3.0.');
project('honor','ai','presenter honor','荣耀 Magic V6|HONOR Magic V6','蓝色光标 / 数码广告|BlueFocus / Consumer tech','素材制作与后期剪辑|Creative production and editing',
'数字人解说串联发布会与展台实拍，按产品功能组织镜头，让每段讲解都能对应到具体的操作演示。|A digital presenter guides viewers through the launch and exhibition footage. Each feature is paired with a demonstration of how it works.',
'手机广告以户外滑索场景开篇，将负载信息与折叠屏特写交叉剪辑，直观呈现铰链的承重表现。|The phone ad opens on an outdoor zip line. The edit cuts between the load readout and close-ups of the foldable display to show how the hinge handles the weight.');
project('rust','ai','rust gameplay','RUST Mobile','海外游戏内容|Game content','脚本创作、素材重组与 AI 二创|Scriptwriting, editing and AI reinterpretation',
'同一款游戏，两种叙事视角。竖屏实机片保留操作节奏，横屏二创将视角转向角色，用表情和对白展开故事。|Two approaches to the same game. A vertical gameplay cut follows the action, while an AI reinterpretation focuses on the character’s reactions and dialogue.',
'面向北美玩家，我参与了 15 个 TikTok 账号的定位与选题策划，负责脚本、素材重组、英文包装和 AI 二创。团队在 TikTok 与 YouTube Shorts 分发内容。|I helped plan the positioning and topics of 15 TikTok accounts for North American players. I wrote scripts, re-edited footage, created English graphics and produced AI adaptations for a campaign distributed on TikTok and YouTube Shorts.');
project('car','ai','car','法拉利 LaFerrari|LaFerrari','个人概念片|Independent concept','AI 影像创作 / Alaric86|AI concept film / Alaric86',
'车灯先于车身进入画面。车辆穿过明暗交替的路段，反射光逐次勾勒车身轮廓，随后切入机械细节。|The headlights arrive first. As the car passes through pools of light, reflections trace its shape before the film cuts to mechanical details.',
'以光线变化组织镜头节奏，探索生成影像中的金属质感与速度表现。|A personal study in using moving light to convey speed and the texture of metal.');
project('keyboard','ai','keyboard','按键之间|Inside a Keystroke','个人概念片|Independent concept','AI 影像创作 / Alaric86|AI concept film / Alaric86',
'一次按键被拆分为几个连续动作。镜头从指尖移至轴体内部，呈现零件的层级关系，再回到使用场景。|A single keystroke unfolds into a series of movements. The camera travels from a fingertip into the switch, then returns to the desk.',
'通过微距视角与结构拆解，把短暂的触感转化为可见的机械运动。|Macro framing and exploded views translate a tactile gesture into visible mechanical motion.');
project('fan','ai','fan','蜘蛛侠：超越宇宙|Beyond the Spider-Verse','同人二创|Fan edit','编剧、导演、后期 / Alaric|Writing, direction and editing / Alaric',
'围绕追逐与对话重新安排节奏。动作段落以快速切换推进，人物交流时留出反应镜头，形成情绪停顿。|I recut the action and dialogue at different tempos. Fast cuts drive the chase, while reaction shots give the conversations room to breathe.',
'个人同人创作，非官方作品。制作工具包括 ChatGPT 与 Seedance 2.5。|An unofficial fan project made with ChatGPT and Seedance 2.5.');
project('neon','ai','neon','霓虹标本|Neon Specimen','获奖 AI 微短剧|Award-winning AI microdrama','独立制作 / Alaric86|Independent production / Alaric86',
'一束蓝光从人物面部掠过，在城市楼群和列车轨道间再次出现。影片用相同的光线连接特写与远景，让人物始终与所在的城市产生关联。|A streak of blue crosses a face and returns in the skyline and along the tracks. The recurring light connects a close-up to the city beyond it.',
'第十六届蓝桥杯 AIGC 微短剧创意设计省二等奖。2025 可灵 AI 大学生视频大赛优秀奖。|Provincial Second Prize for AIGC Microdrama at the 16th Lanqiao Cup. Excellence Award at the 2025 Kling AI University Video Competition.');
project('matrix','ops','music tao bgm drama','爱奇艺海外账号矩阵|Across 28 Channels','爱奇艺 / 2026.09 — 11|iQIYI / Sep – Nov 2026','选题策划、发布管理与数据复盘|Editorial planning, publishing and analytics',
'负责 17 个 YouTube 频道与 11 个 TikTok 账号。根据电视剧、音综和娱乐话题的受众差异，安排选片与发布时间。|I managed 17 YouTube channels and 11 TikTok accounts, tailoring clip selection and publishing schedules to drama, music and entertainment audiences.',
'排查播放波动时，我发现同一片段在素材库中有简体和繁体字幕两个版本。我用 Codex 整理历史发布记录，与片库交叉比对，在排期前筛出未发布的片段。|While investigating a drop in views, I found duplicate scenes with different Chinese subtitles. I used Codex to reconcile publishing records with the library and flag repeats before scheduling.');
project('cuts','ops','cuts','动漫 AI 剪辑与产品协作|AI Editing for Animation','爱奇艺 / 2026.09 — 11|iQIYI / Sep – Nov 2026','动漫账号孵化、需求梳理与上线验证|Channel launch, product requirements and validation',
'新建动漫账号时，内部 AI 剪辑工具尚未覆盖动漫品类。我从人工选片的判断过程出发，整理标准集选点、片段提取与智能剪辑需求，与产品团队推进功能上线。|While launching an animation channel, I found that our AI editing tool had no animation workflow. I documented how editors selected scenes and defined requirements for clip extraction and editing with the product team.',
'我负责梳理需求并验证上线效果，产品团队负责功能实现。上线后按单集比较，AI 生成的片段数量接近人工剪辑。该比较只衡量产出条数。|I defined requirements and validated the release. The product team built the feature. After launch, the AI workflow produced close to the manual number of clips per episode. This comparison measured volume only.');
project('launch','ops','','TikTok 账号从零孵化|Launching on TikTok','蓝色光标 / 2026.06 — 09|BlueFocus / Jun – Sep 2026','赛道调研、脚本策划、AI 制作与复盘|Research, scripting, AI production and review',
'独立负责五个新账号的冷启动，面向墨西哥、英国与土耳其市场，累计产出 120 余条内容。策划阶段重点研究两个方向，分别以固定角色和空间探索建立连续观看的理由。|I launched five accounts across Mexico, the UK and Türkiye and produced over 120 posts. Two concepts from the launch plan explore how a recurring character or an unfamiliar space can sustain a series.',
'计划每周回看流量来源、前三秒留存、平均观看时长与完播率。若观众在开场离开，优先调整第一镜的信息量。若中段流失，先压缩重复动作，再观察下一轮表现。|The review plan tracks traffic sources, three-second retention, average watch time and completion. An early drop suggests revising the opening shot. A mid-video drop prompts a tighter cut of repeated actions.');
project('july','film','july','汪修的七月|Wangxiu’s July','纪录片|Documentary','联合摄影 / 伍恩扬、杨浩哲|Co-cinematography / Enyang Wu and Haozhe Yang',
'理塘赛马节的喧闹之外，汪修仍要备马、行走、回家。影片将赛场的集体记忆与一个人的日常并置，观察节庆如何进入家庭生活。|Beyond the crowds at Litang’s horse festival, Wangxiu prepares his horse, walks and returns home. The film observes the way a public celebration weaves into family life.',
'从赛场全景切到经幡下的人物，摄影的重心由空间规模转向人的动作与神态。|A wide view of the race gives way to a figure beneath prayer flags. The change in scale draws attention to gesture and expression.');
project('north','film','north','向北走啊走|Heading North','剧情片|Narrative film','联合摄影|Co-cinematography',
'两个人曾并肩望向远方。后来，一个人坐在桌边翻看旧照片和信件。人物关系的变化通过空间与距离逐渐显现。|Two people once looked out at the horizon together. Later, one sits alone with photographs and letters. The space between them tells the story of their changing relationship.',
'夕阳下的双人远景与室内单人构图形成对照，狭长通道里的俯拍进一步收紧人物的活动空间。|A two-shot at sunset contrasts with a solitary figure indoors. An overhead view of a narrow passage closes the space further.');
project('debt','film','debt','债|Debt','剧情片|Narrative film','摄影、剪辑|Cinematography and editing',
'警员在档案室翻查旧案，另一条线索在深夜的车旁展开。两处空间的交叉剪辑逐步揭开人物之间的纠葛。|An officer searches the archives while a second lead unfolds beside a car at night. Cross-cutting between the two spaces gradually reveals the ties between the characters.',
'档案室的冷光与夜间车灯的红色交替出现，审讯段落用大面积暗部收束视线。|Cool archive lights alternate with red taillights. In the interrogation scene, deep shadows concentrate attention on the faces.');
project('hospital','film','hospital','“医”路生花|A Closer Look','赣州市妇幼保健院 / 宣传片|Ganzhou Maternal and Child Health Hospital / Promo film','独立后期制作|Independent post-production',
'从病房里的一次交流开始，经由医护人员的手部细节，把视线逐渐引向整个院区。剪辑以人与人的互动为主线，最后以集体合影收束。|The edit begins with a bedside conversation and follows the work of caregivers’ hands before opening out to the hospital grounds and a group portrait.',
'发布于微信视频号，累计播放超过 10 万次，点赞超过 1,500 次。|The film received over 100,000 views and 1,500 likes on WeChat Channels.');
project('ddg','film','ddg','DDG 卸妆膏|DDG Cleansing Balm','美妆广告|Beauty commercial','产品短片|Product film',
'以荔枝的色泽和果肉质感引出产品。包装、膏体与上脸动作依次出现，最后回到户外场景中的产品特写。|Lychee tones and textures introduce the product. Packaging, balm and application appear in sequence before a final outdoor close-up.',
'暖色布景与自然光交替，串联静物展示和人物体验。|Warm studio settings alternate with daylight to connect still-life imagery with the product in use.');
project('school','film','school','育才，闪耀吧|Shine, Yucai','重庆丰都育才中学 / 宣传片|Fengdu Yucai Middle School, Chongqing / Promo film','校园宣传片|School profile',
'从课堂讲授、学生日常到操场上的集体活动，影片以一天中的不同场景呈现校园生活。|Classroom instruction, daily routines and gatherings on the field form a portrait of school life.',
'人物近景与校园航拍交替，镜头从个体拓展至集体。|Close-ups alternate with aerial views, moving from individual students to the whole school.');
project('campus','film','campus','和平精英高校主理人|Campus Curator','和平精英 / 宣传片|Game for Peace / Promo film','活动宣传片|Campaign film',
'以学生的校园日常为叙事起点，让游戏元素进入熟悉的生活场景，逐步引出高校主理人活动。|The campaign introduces game elements into everyday campus routines, building toward the Campus Curator reveal.',
'生活化表演与道具特写交替，游戏中的视觉符号成为场景转换的线索。|Everyday performances alternate with close-ups of props. Visual cues from the game connect one scene to the next.');
project('shorts','film','tv1 eye','竖屏短视频选集|Vertical Shorts','电视节目与信息流|Broadcast and social video','短视频作品选编|Selected short-form work',
'收录重庆卫视《思想的力量》三条节目短片与爱尔眼科信息流广告。节目片段围绕演播室、实地探访与人物访谈展开。|Three excerpts from Chongqing TV’s The Power of Ideas feature a studio, a field visit and an interview. A fourth piece is a short-form ad for Aier Eye Hospital.',
'四条作品按原始竖屏比例展示，保留各自的字幕与声音。|Each piece is presented in its original vertical format with its own captions and soundtrack.');
// The first clip is also the original copy-editor key for both CrownStone videos.
works.shorts.variants={tv1:['tv1','tv2','tv3'],eye:['eye']};
works.meta.variants={pixel:['pixel','kingdom'],hunt:['hunt']};
const labels={pixel:'CrownStone Survival',hunt:'Sniper Hunter',presenter:'数字人解说|Digital presenter',honor:'手机广告|Phone ad',gameplay:'实机剪辑|Gameplay',rust:'AI 二创|AI reinterpretation',tv1:'重庆卫视《思想的力量》|Chongqing TV · The Power of Ideas',tv2:'高校探访|Field visit',tv3:'校友访谈|Interview',eye:'爱尔眼科|Aier Eye Hospital'};
const posts={
 music:['明星歌单库|C-Pop Playlist','TikTok','白小白《爱不得忘不舍》|Bai Xiaobai in concert','328,500','19,900','https://www.tiktok.com/@cpopplaylist/video/7681927015280266517'],
 tao:['剧星桃桃|Entertainment Taotao','TikTok','张家齐谈母女关系|Zhang Jiaqi on her mother','56,900','3,052','https://www.tiktok.com/@enttaotao/video/7693138833449274631'],
 bgm:['背景音乐汇|Music Highlights','YouTube','魏宏宇翻唱《戒烟》|Wei Hongyu covers Quit Smoking','1,138,848','18,399','https://www.youtube.com/shorts/PrS-48XwFmw'],
 drama:['下班追剧吧|Drama After Hours','YouTube','《狂飙》贾冰片段|Jia Bing in The Knockout','95,914','453','https://www.youtube.com/shorts/K5JG9-JF3CM']
};

