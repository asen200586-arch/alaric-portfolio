'use strict';
// Case timestamps refer to the full film when available. Other clips use the main player.
const scenes={
 pixel:[[2,'昼夜对照|Day and night'],[10,'建筑细节|Building detail'],[23,'城镇防御|Town defenses']],
 hunt:[[13,'弹夹放大与白色高亮|Magazine close-up and white highlight'],[0,'开场配音 · 视频封面|Opening voiceover · Cover','poster'],[31,'品牌与行动按钮|Logo and call to action']],
 wind:[[16,'河畔牵马|Leading the horse'],[86,'广角下的撒风马仪式|Scattering wind horses in a wide shot'],[154,'终点的笑容|A smile at the finish']],
 presenter:[[5,'发布会现场|Launch event'],[16,'影像功能演示|Camera demo'],[31,'展台实拍|Booth footage']],
 honor:[[4,'户外准备|Outdoor setup'],[21,'负载标记|Load readout'],[33,'折叠屏特写|Display detail']],
 gameplay:[[2,'游戏开场|Opening'],[11,'第一人称采集|Gathering'],[14,'野外行动|In the field']],
 rust:[[3,'双人站位|Two-shot'],[10,'表情特写|Reaction'],[19,'对话衔接|Dialogue']],
 car:[[13,'车身反光|Reflections'],[19,'车灯近景|Headlights'],[45,'隧道追拍|Tunnel tracking']],
 keyboard:[[6,'轴体拆解|Switch'],[14,'结构分层|Layers'],[21,'打字动作|Typing']],
 fan:[[21,'城市追逐|City chase'],[48,'人物对话|Exchange'],[73,'反应镜头|Reaction']],
 neon:[[42,'人物特写|Portrait'],[95,'城市远景|Skyline'],[192,'列车轨迹|Train']],
 // The trailer uses alternate takes. Each entry pairs a feature cue with a trailer cue.
 july:[
  [582,'兄弟草原访谈|Grassland interview','july-trailer',36],
  [1250,'汪修撒风马|Scattering wind horses','july-trailer',43,'经幡下的祈福|Prayer beneath the flags'],
  [635,'赛马场航拍|Racecourse aerial','july-trailer',29]
 ],
 north:[[253,'八年前的出租屋|The rented room'],[729,'天台上的距离|Distance on the rooftop'],[967,'独自写信|Writing alone']],
 debt:[[1165,'电话两端|Two ends of a call'],[1315,'双人对峙|Face to face'],[1472,'蓝调审讯室|Interrogation in blue']],
 hospital:[[6,'片头封面|Opening title'],[134,'医护人员信息卡|Staff profiles'],[94,'诊疗中的交流|At the bedside']],
 ddg:[[0,'荔枝表皮特写|Lychee texture'],[7,'从局部到俯拍|Pulling back overhead'],[3,'暖调棚拍|Warm studio setup']],
 school:[[4,'校园外景|Campus'],[23,'课堂互动|Classroom'],[244,'集体活动|Outdoor activity']],
 campus:[[9,'雪地地图与邀请函|Snow map and invitation'],[94,'实验操作|Mixing the solution'],[214,'结晶树成形|The crystal tree']],
 tv1:[[47,'01 · 演播室|01 · Studio'],[25,'02 · 高校探访|02 · Campus visit','tv2'],[12,'03 · 校友访谈|03 · Alumni interview','tv3']],
 tv2:[[7,'出镜介绍|Presenter'],[25,'集体参观|Group visit'],[48,'现场交流|Exchange']],
 tv3:[[3,'人物访谈|Interview'],[18,'资料画面|Context'],[32,'听众反应|Audience']],
 eye:[[2,'机构外景|Exterior'],[4,'人物口播|Presenter'],[22,'字幕排布|Captions']],
 cuts:[[1,'求职愿望|Job request'],[17,'上岗现场|First shift'],[41,'更衣室回应|Reaction']]
};
