'use strict';
const $=q=>document.querySelector(q);
const photo=$('#portraitImage'),surface=$('#face'),drag=$('#touch'),word=$('.lettering');
const panel=$('#panel'),content=$('#content'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
// Fit the actual Kanit letterforms to both layouts without clipping the comma.
function fitTitle(){
 for(const el of document.querySelectorAll('.word text')){
  const b=el.getBBox();
  if(b.width&&b.height)el.ownerSVGElement.setAttribute('viewBox',[b.x,b.y,b.width,b.height].join(' '));
 }
}
function fitInk(){
 const ctx=document.createElement('canvas').getContext('2d');
 if(!ctx){fitTitle();return}
 ctx.font='900 200px Kanit, Arial, sans-serif';
 for(const el of document.querySelectorAll('.word text')){
  const text=el.textContent;
  const bounds=ctx.measureText(text);
  const w=bounds.actualBoundingBoxRight+bounds.actualBoundingBoxLeft-4*(text.length-1);
  const h=bounds.actualBoundingBoxAscent+bounds.actualBoundingBoxDescent;
  el.ownerSVGElement.setAttribute('viewBox',[-bounds.actualBoundingBoxLeft,-bounds.actualBoundingBoxAscent,w,h].join(' '));
 }
}
document.fonts.load('900 200px Kanit').then(fitInk,fitTitle);
// Use one jaw outline for the resting portrait, 3D relief and Canvas fallback.
const head=document.createElement('canvas');
function prepareHead(){
 head.width=photo.naturalWidth;head.height=photo.naturalHeight;
 const ctx=head.getContext('2d');
 ctx.clip(new Path2D($('#outline').getAttribute('d')));
 ctx.drawImage(photo,0,0);
}
// Bind every displacement to the original UV. Only the bounded handle has inertia.
const vertex=`
attribute vec2 xy;
uniform vec2 yawPitch, pull, hold;
uniform float roll, breath, joy, force;
varying vec2 uv;
varying float light;
float sq(vec2 q){return dot(q,q);}
float spot(vec2 p,vec2 c,vec2 r){return exp(-sq((p-c)/r));}
void main(){
 uv=xy;
 vec2 p=xy-.5;
 float h=1.;
 float depth=sqrt(max(0.,1.-sq((xy-vec2(.5,.333))/vec2(.267,.31))))*.159;
 depth+=.036*spot(xy,vec2(.5,.491),vec2(.032,.04));
 depth+=.017*spot(xy,vec2(.5,.538),vec2(.06,.026));
 depth+=.024*spot(xy,vec2(.5,.185),vec2(.21,.1));
 float x=p.x, y=p.y+.137;
 float z=depth-.055;
 float x1=cos(yawPitch.x)*x+sin(yawPitch.x)*z;
 float z1=cos(yawPitch.x)*z-sin(yawPitch.x)*x;
 float y1=cos(yawPitch.y)*y+sin(yawPitch.y)*z1;
 float r=roll;
 vec2 turned=vec2(cos(r)*x1-sin(r)*y1,sin(r)*x1+cos(r)*y1);
 p+=h*(turned-vec2(x,y)+yawPitch*.068);

 float t=smoothstep(.008,.097,force);
 float side=xy.x>.503?1.:-1.;
 vec2 eye=vec2(.503+side*.075,.423);
 float ex=(xy.x-eye.x)*side;
 float brow=spot(xy,eye-vec2(0.,.055),vec2(.068,.035));
 float lid=spot(xy,eye,vec2(.061,.038));
 // The inner brows move down together while the cheeks push both lower lids up.
 float cheek=spot(xy,eye+vec2(.017*side,.043),vec2(.077,.041));
 p.y+=t*((.012-.48*ex)*brow-.18*(xy.y-eye.y)*lid-.008*cheek);
 p.x-=t*side*.010*brow*smoothstep(0.,.03,abs(xy.x-.503));
 float nose=spot(xy,vec2(.503,.489),vec2(.046,.034));
 p.y-=t*(.014*nose+.005*spot(xy,vec2(.503,.585),vec2(.093,.041)));
 p.x+=t*.14*(xy.x-.503)*nose;
 // Keep the central features moving as a group even when grabbing an eyelid.
 float local=spot(xy,hold,vec2(.185));
 float core=spot(xy,vec2(.503,.46),vec2(.17,.135));
 p+=pull*(.18+.61*mix(local,spot(vec2(.503,.46),hold,vec2(.185)),core*.6));
 p.y+=breath;
 vec2 halfFace=vec2(abs(x),xy.y);
 p.y-=joy*(.009*spot(halfFace,vec2(.055,.535),vec2(.031,.022))+.006*spot(halfFace,vec2(.08,.372),vec2(.054,.028)));
 p.x+=joy*x*.10*spot(halfFace,vec2(.048,.54),vec2(.05,.028));
 light=1.+h*dot(vec2(x,y),yawPitch)*.57;
 gl_Position=vec4(p*vec2(2.,-2.)/1.16,0.,1.);
}`;
const fragment=`
precision highp float;
varying vec2 uv;
varying float light;
uniform sampler2D portrait;
uniform vec2 look, blink;
uniform float joy, tint, force;
uniform vec2 pull;
uniform vec3 dye;
vec3 colorAt(vec2 pt){return texture2D(portrait,pt/1254.).rgb;}
float bell(float x){return exp(-x*x);}
// Broad, low-contrast relief follows the skin in portrait coordinates.
float crease(float d){return .38*bell((d+5.)/5.7)-.60*bell(d/3.9)-.28*bell(d/8.6);}
void main(){
 vec4 col=texture2D(portrait,uv);
 if(col.a<.002)discard;
 vec2 p=uv*1254.;
 float side=p.x<630.?-1.:1.;
 float x=(p.x-(630.+side*95.))*side;
 float y=p.y;
 float tension=smoothstep(.008,.097,force);
 float squeeze=smoothstep(.084,.143,force);
 float direction=clamp(pull.x/.106,-1.,1.);
 float close=(side<0.?blink.x:blink.y)*(1.-tension);
 if(abs(x)<57. && y>496. && y<565.){
   // Restrict the tracked irises to the original eyelid aperture.
   float top=511.+.012*x*x-.16*x+.036*pow(max(0.,-x-30.),2.);
   float bottom=551.-.005*x*x-.16*x-.004*pow(max(x,0.),2.);
   float inner=min(min(y-top,bottom-y),min(41.-x,x+44.));
   if(inner>0.){
     vec2 at=vec2(630.+side*87.4,531.);
     vec2 rel=p-at-look*(1.-.48*tension);
     // Keep the pupils round as the surrounding mesh compresses.
     rel.y*=1.-.39*tension;
     float rad=length(rel);
     vec2 src=at+rel;
     src.y=clamp(src.y,513.,549.);
     vec3 iris=colorAt(src);
     float scleraShade=clamp(.98-.00011*x*x-.18*exp(-max(y-top,0.)*.23),.55,1.);
     vec3 eye=mix(iris,vec3(.995,.9,.85)*scleraShade,smoothstep(23.,26.,rad));
     col.rgb=mix(col.rgb,eye,smoothstep(0.,3.6,inner)*max(tension,smoothstep(0.,2.,length(look))));
   }
   if(close>.001){
     float t=clamp(x/48.,-1.,1.);
     float edge=1.-smoothstep(42.,54.,abs(x));
     float line=545.-8.*t*t-3.*t;
     float lid=mix(top-3.,line,close);
     vec3 skin=mix(colorAt(vec2(p.x,496.)),colorAt(vec2(p.x,564.)),.45);
     float mask=smoothstep(499.,509.,y)*(1.-smoothstep(lid,lid+3.,y));
     mask=max(mask, smoothstep(.64,1.,close)*smoothstep(498.,509.,y)*(1.-smoothstep(551.,562.,y)));
     col.rgb=mix(col.rgb,skin*(1.-.12*exp(-abs(y-lid)*.18)),mask*edge*smoothstep(0.,.22,close));
     col.rgb=mix(col.rgb,vec3(.225,.085,.052),edge*(1.-smoothstep(1.,3.3,abs(y-lid)))*smoothstep(0.,.26,close));
   }
 }
 vec2 cheeks=vec2((x-19.)/54.,(y-594.)/27.);
 col.rgb+=joy*vec3(.052,-.084,-.046)*exp(-dot(cheeks,cheeks));

 if(tension>.001 && y>410. && y<742. && abs(p.x-631.)<184.){
  float a=abs(p.x-631.);
  vec3 shade=vec3(.72,1.,1.06);
  // Close onto a curved lash line. Sample the skin above and below the socket.
  if(abs(x)<65. && y>491. && y<575.){
   float u=x/51.;
   float seam=533.-4.*u-5.*u*u+2.*side*direction;
   float d=y-seam;
   float edge=1.-smoothstep(.79,1.19,abs(u));
   float mask=edge*smoothstep(492.,505.,y)*(1.-smoothstep(556.,572.,y));
   float opening=(1.-squeeze)*max(0.,1.-u*u);
   float upper=d+27.*opening, lower=d-22.*opening;
   vec3 lid=mix(colorAt(vec2(p.x,495.)),colorAt(vec2(p.x,580.)),smoothstep(-36.,45.,d));
   lid*=1.+shade*(.075*bell((upper+12.)/7.)-.24*bell(upper/9.)-.12*bell(lower/6.)
                 +edge*(.05*crease(upper+14.-6.*u*u)+.048*crease(lower-13.+9.*u*u)));
   float cover=max(1.-smoothstep(-2.,2.,upper),smoothstep(-2.,2.,lower));
   col.rgb=mix(col.rgb,lid,mask*cover*smoothstep(.0,.32,squeeze));
   float lash=(1.-smoothstep(1.35,4.9,abs(upper)+1.95*u*u-.48*u))*edge;
   col.rgb=mix(col.rgb,vec3(.18,.055,.031),lash*smoothstep(.06,.47,squeeze));
  }
  // Compression at the bridge, the inner brows, and the folds beside the nose.
  float load=side*direction;
  float press=tension*(.45+.55*squeeze);
  float root=y-485.+load*2.;
  float furrow=a-14.+.32*root-.006*root*root;
  float folds=(.077+.018*load)*crease(furrow)*bell(root/15.);
  float bridge=y-508.-.05*(p.x-631.)*direction+.006*a*a;
  folds+=.060*crease(bridge)*bell(a/25.)*squeeze;
  folds+=.048*crease(a-24.-.41*(y-534.)-.012*(y-534.)*(y-534.))*bell((y-534.)/17.);
  float fold=a-50.-.65*(y-625.)+.006*(y-625.)*(y-625.);
  folds+=(.038+.025*load*squeeze)*crease(fold*.69)*bell((y-623.)/25.);
  float socket=bell((a-56.)/42.)*bell((y-493.)/21.);
  float mound=bell((a-32.)/21.)*bell((y-478.)/16.);
  col.rgb*=1.+shade*(press*folds+tension*(.037*mound-.098*socket));
  col.rgb+=vec3(.015,-.048,-.036)*tension*bell((a-113.)/54.)*bell((y-586.)/40.);

  if(a<116. && y>615.){
   // Move the original lip texture around the bite instead of painting over it.
   float width=mix(69.,mix(54.,74.,squeeze),tension);
   float u=(p.x-632.)/width, au=abs(u);
   float q=min(au,1.);
   float rest=682.-8.*q*q-4.*q*q*q*q;
   float curl=mix(12.*q*q,(5.-7.*abs(direction))*q*q,squeeze)-15.*squeeze*direction*clamp(u,-1.,1.);
   float center=mix(rest,669.+curl+1.8*bell(u/.18),tension);
   float gap=tension*(9.+1.8*squeeze)*sqrt(max(0.,1.-u*u));
   float top=center-gap, bottom=center+gap;
   float edge=min(y-top,bottom-y);
   float mask=(1.-smoothstep(max(1.,76./width),111./width,au))*smoothstep(616.,651.,y)*(1.-smoothstep(702.,739.,y));
   float lipScale=1.-.17*tension*bell((edge+7.)/13.);
   vec2 samplePt=vec2(632.+69.*u,rest+lipScale*(min(0.,y-top)+max(0.,y-bottom)));
   vec3 lip=col.rgb+colorAt(mix(p,samplePt,mask))-colorAt(p);
   lip*=1.-shade*tension*(1.-smoothstep(.96,1.15,au))*(.11*bell(edge/6.)+.13*bell((au-.95)/.16)*bell(edge/10.));
   lip.gb*=1.-vec2(.13,.085)*tension*bell((edge+6.)/8.)*(1.-smoothstep(.53,1.,au));
   if(edge> -1.5 && gap>.0){
    // Rounded incisors, receding side teeth and soft lip shadows.
    float tooth=abs(p.x-632.)/20.;
    float cell=abs(fract(tooth+.065*tooth*tooth)-.5)*2.;
    float groove=smoothstep(.68,1.,cell);
    float bite=y-center-4.+2.5*q*q+1.9*groove;
    float lightness=1.-.075*groove-.12*bell(bite/1.5)-.19*bell(edge/4.2)-.25*q*q;
    vec3 enamel=mix(vec3(.997,.942,.875),vec3(.87,.78,.71),smoothstep(-.4,1.,bite));
    vec3 inside=mix(enamel*lightness,vec3(.20,.043,.031),smoothstep(.66,1.,au));
    lip=mix(lip,inside,smoothstep(-1.35,1.4,edge)*smoothstep(0.,2.5,gap));
   }
   col.rgb=lip;
  }
 }
  float edge=abs(p.x-631.);
 float zone=max(1.-smoothstep(422.,446.,y),smoothstep(174.,185.,edge)*(1.-smoothstep(603.,618.,y)));
 zone=max(zone,smoothstep(621.,650.,y)*smoothstep(130.,155.,edge));
 float hair=zone*(1.-smoothstep(.34,.62,col.r))*(1.-smoothstep(.155,.29,col.r-col.g));
  float brightness=dot(col.rgb,vec3(.3,.56,.14));
 col.rgb=mix(col.rgb,dye*(brightness*1.9+.034)+brightness*.14,hair*tint);
 gl_FragColor=vec4(col.rgb*light*col.a,col.a);
}`;
function renderer(){
 const gl=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl)return null;
 const pg=gl.createProgram();
 for(const [stage,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  let sh=gl.createShader(stage);gl.shaderSource(sh,source);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(pg,sh);
 }
 gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg));gl.useProgram(pg);
 const U={};for(const n of ['yawPitch','roll','breath','hold','pull','force','look','blink','joy','tint','dye'])U[n]=gl.getUniformLocation(pg,n);
 let pos=[],tri=[];const N=148;
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
   pos.push(i/N,j/N);const k=i+j*(N+1);if(i<N&&j<N)tri.push(k,k+1,k+N+1,k+1,k+N+1,k+N+2);
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pos),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(pg,'xy');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(tri),gl.STATIC_DRAW);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,head);
 const size=()=>{if(!surface.clientWidth)return;surface.width=surface.height=Math.min(1450,Math.round(surface.clientWidth*Math.max(1.45,devicePixelRatio)));gl.viewport(0,0,surface.width,surface.height)};
 size();window.addEventListener('resize',size);
 return o=>{
  
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(U.yawPitch,o.yaw,o.pitch);gl.uniform1f(U.roll,o.roll);gl.uniform1f(U.breath,o.breath);
  gl.uniform2f(U.hold,hx,hy);gl.uniform2f(U.pull,dx,dy);gl.uniform2f(U.look,o.lx,o.ly);
  gl.uniform1f(U.force,effort);
  gl.uniform2f(U.blink,o.bl,o.br);gl.uniform1f(U.joy,o.joy);gl.uniform1f(U.tint,tint);gl.uniform3fv(U.dye,dyes[Math.max(0,hair)]);
  gl.drawElements(gl.TRIANGLES,tri.length,gl.UNSIGNED_SHORT,0);
 };
}
// A second rendering path keeps the face usable on devices without WebGL.
function canvasFallback(){
 const c=document.createElement('canvas');c.width=c.height=1254;
 c.style.cssText='inset:0;width:100%;height:100%;transform-origin:50% 33%';
 const ctx=c.getContext('2d');if(!ctx)return null;
 surface.replaceWith(c);
 const base=document.createElement('canvas');base.width=base.height=1254;
 const paint=base.getContext('2d');
 // Pre-rendered from the same shader, without the drag translation or rotation.
 const poses=new Image(),patch=document.createElement('canvas');
 patch.width=388;patch.height=340;
 const layer=patch.getContext('2d');
 const feather=(w,h)=>{
  const g=layer.createLinearGradient(0,0,w,h);
  for(const stop of [0,.09,.91,1])g.addColorStop(stop,stop===0||stop===1?'transparent':'black');
  return g;
 };
 const edges=[feather(388,0),feather(0,340)];
 poses.src='assets/face-poses.webp';
 let lastPose=-1;
 let shade=-2;
 return o=>{
   if(shade!==hair){
    shade=hair;paint.clearRect(0,0,1254,1254);paint.drawImage(head,0,0);
    if(shade>=0){
     const pixels=paint.getImageData(0,0,1254,780),d=pixels.data;
     for(let i=0;i<d.length;i+=4){
      if(!d[i+3]||d[i]>158)continue;
      const row=i/5016, edge=Math.abs(i/4%1254-631);
      if(row>443&&!(edge>180&&row<614)&&!(row>632&&edge>143))continue;
      const v=(d[i]*.3+d[i+1]*.56+d[i+2]*.14),mix=clamp((158-d[i])/72,0,1)*clamp((74-d[i]+d[i+1])/34,0,1);
      for(let k=0;k<3;k++)d[i+k]+=(dyes[shade][k]*(v*1.9+8)+v*.14-d[i+k])*mix;
     }
     paint.putImageData(pixels,0,0);
    }
   }
   ctx.clearRect(0,0,1254,1254);ctx.drawImage(base,0,0);
   for(let side of [-1,1]){
    ctx.save();ctx.translate(630+side*95,0);ctx.scale(side,1);
    const lid=side<0?o.bl:o.br;
    if(lid<.4&&Math.hypot(o.lx,o.ly)>1){
     ctx.beginPath();ctx.moveTo(-43,548);ctx.bezierCurveTo(-31,500,19,507,40,526);ctx.bezierCurveTo(35,549,9,554,-43,548);ctx.clip();
     const whites=ctx.createRadialGradient(0,534,10,0,530,46);whites.addColorStop(0,'#fff0df');whites.addColorStop(1,'#b48876');ctx.fillStyle=whites;ctx.fill();
     ctx.translate(side*o.lx,o.ly);ctx.beginPath();ctx.arc(-7.5,531,25,0,Math.PI*2);ctx.clip();ctx.scale(side,1);ctx.drawImage(photo,-630-side*95,0);
    }else if(lid>=.4){
     const skin=ctx.createRadialGradient(0,530,36,0,530,59);skin.addColorStop(0,'#f4b894');skin.addColorStop(1,'#f4b89400');
     ctx.fillStyle=skin;ctx.fillRect(-60,482,120,93);ctx.strokeStyle='#612c21';ctx.lineCap='round';ctx.lineWidth=4;
     ctx.beginPath();ctx.moveTo(-42,540);ctx.quadraticCurveTo(0,553,46,533);ctx.stroke();
    }
    ctx.restore();
   }
   if(effort>.014 && poses.naturalWidth){
    // Four sets of six poses: initial tension, left, vertical and right.
    const set=effort<.09?0:2+Math.round(dx/effort);
    const step=set?(effort-.095)/.010:(effort-.020)/.013;
    const frame=6*set+clamp(Math.round(step),0,5);
    if(frame!==lastPose){
     lastPose=frame;layer.clearRect(0,0,388,340);
     layer.drawImage(poses,388*(frame%4),340*Math.floor(frame/4),388,340,0,0,388,340);
     layer.globalCompositeOperation='destination-in';
     for(const edge of edges){layer.fillStyle=edge;layer.fillRect(0,0,388,340)}
     layer.globalCompositeOperation='source-over';
    }
    ctx.drawImage(patch,437,400);
   }
   c.style.transform='perspective(1100px) translate('+dx*58+'%,'+(dy*50+o.breath*100)+'%) rotateY('+o.yaw+'rad) rotateX('+(-o.pitch)+'rad) rotateZ('+o.roll+'rad)';
 };
}
const dyes=[[.86,.31,.51],[.32,.48,.91],[.97,.74,.44]];
let hair=-1,tint=0,active=null,effort=0,hx=.5,hy=.5,dx=0,dy=0,vx=0,vy=0,tx=0,ty=0,x=0,y=0,gx=0,gy=0,leanX=0,leanY=0;
let startX,startY,moved=0,blinkAt=2000,winkAt=-10000,smileAt=-10000,nodAt=-10000,winkSide=0,drawFace,prev=0,lastMove=0,hovering=false;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
let bounds;function measure(){bounds=$('.portrait').getBoundingClientRect()}
addEventListener('resize',measure);measure();$('.portrait').addEventListener('animationend',measure);
function reset(){active=null;effort=dx=dy=vx=vy=tx=ty=x=y=0;hovering=false}
document.addEventListener('visibilitychange',reset);
drag.addEventListener('pointercancel',reset);
window.addEventListener('resize',reset);
function expression(u,v){
 const now=performance.now();smileAt=now;
 if(v<.34||(Math.abs(u-.503)>.144&&v<.49)){hair=(hair+2)%4-1}
 else if(v>.46&&v<.52&&Math.abs(u-.5)<.045){nodAt=now;blinkAt=now}
 else{winkSide=u<.5?0:1;winkAt=now}
}
function invite(){expression(.42,.45);vx=.34;vy=-.23;hx=.45;hy=.47}

drag.addEventListener('click',e=>{if(!e.detail)invite()});
drag.addEventListener('pointerdown',e=>{
 if(active!==null||e.button!==0)return;measure();dx=dy=vx=vy=tx=ty=0;active=e.pointerId;drag.setPointerCapture(active);
 hx=(e.clientX-bounds.left)/bounds.width;hy=(e.clientY-bounds.top)/bounds.height;startX=e.clientX;startY=e.clientY;moved=0;
 lastMove=performance.now();
});
window.addEventListener('pointermove',e=>{
 if(panel.open||$(".hero").hidden||active!==null&&active!==e.pointerId)return;
 lastMove=performance.now();
 const ox=e.clientX-(bounds.left+bounds.width*.5),oy=e.clientY-(bounds.top+bounds.height*.423);
 const length=Math.hypot(ox,oy,bounds.width*.21);
 x=ox/length;y=oy/length;
 if(active!==null){
  const a=e.clientX-startX,b=e.clientY-startY,d=Math.hypot(a,b);
  moved=Math.max(d,moved);const f=.183/Math.hypot(.164*bounds.width,d);tx=a*f;ty=b*f;
 }
});
drag.addEventListener('pointerup',e=>{
 if(e.pointerId!==active)return;
 if(moved<6)expression(hx,hy);else smileAt=performance.now();
 active=null;tx=ty=0;if(e.pointerType!=='mouse'){x=y=0}
});
drag.addEventListener('lostpointercapture',()=>{if(active!==null)reset()});
window.addEventListener('blur',reset);document.documentElement.addEventListener('pointerleave',()=>{if(active===null)reset()});
$('.contact').onpointerenter=()=>hovering=true;$('.contact').onpointerleave=()=>hovering=false;
function pulse(dt,len){return dt<0||dt>len?0:Math.sin(Math.PI*dt/len)**2}
let raf;
function draw(now){
 cancelAnimationFrame(raf);if(panel.open||$(".hero").hidden)return;
 const dt=clamp((now-prev)/1000||.016,.001,.043);prev=now;
 if(now-lastMove>4600&&active===null)x=y=0;
 const soft=reduce.matches;
 const follow=1-Math.exp(-15*dt),turn=1-Math.exp(-6.6*dt);
 gx+=(x-gx)*follow;gy+=(y-gy)*follow;leanX+=(gx-leanX)*turn;leanY+=(gy-leanY)*turn;
 for(let i=0;i<5;i++){
  const a=active===null?264:960,d=active===null?10.7:49,h=dt/5;
  vx+=((tx-dx)*a-d*vx)*h;vy+=((ty-dy)*a-d*vy)*h;dx+=vx*h;dy+=vy*h;
  // Elastic follow-through should never trigger a second grimace.
  if(active===null && vx*dx+vy*dy>0)effort=0;
 }
 if(soft||!Number.isFinite(dx+dy+vx+vy)||(active===null&&Math.hypot(dx,dy,vx,vy)<.0008)){dx=dy=vx=vy=0}
 effort=active===null?Math.min(effort,Math.hypot(dx,dy)):Math.hypot(dx,dy);
 if(now>blinkAt+240)blinkAt=now+2300+Math.random()*3800;
 const blink=soft?0:pulse(now-blinkAt,205),wink=pulse(now-winkAt,445),joy=Math.max(pulse(now-smileAt,1290),hovering ? .79 : 0);
 const idle=soft?0:Math.sin(now*.0015),nod=pulse(now-nodAt,430);
 tint+=((hair<0?0:1)-tint)*follow;
 const o={yaw:(soft?0:leanX*.135)+dx*.39,pitch:(soft?0:leanY*.088)+dy*.28+nod*.13,roll:(soft?0:leanX*.033+idle*.004)-dx*.39-.038*wink,breath:idle*.0035+nod*.01,
 lx:gx*11,ly:gy*5.2,bl:Math.max(blink,winkSide===0?wink:0),br:Math.max(blink,winkSide===1?wink:0),joy};
 if(drawFace)drawFace(o);
 else{
  photo.style.transform='perspective(1100px) rotateY('+o.yaw+'rad) rotateZ('+o.roll+'rad) translate('+dx*64+'%,'+(dy*58+o.breath*100)+'%)';
 }
 if(!soft)word.style.transform='translate('+(-leanX*7)+'px,'+(-leanY*4)+'px)';
 raf=requestAnimationFrame(draw);
}
async function init(){
 try{await photo.decode();prepareHead();drawFace=renderer()}catch(e){console.warn(e.message)}
 if(!drawFace&&photo.naturalWidth)drawFace=canvasFallback();
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();drawFace=null;photo.style.visibility='visible'});
 surface.addEventListener('webglcontextrestored',()=>{drawFace=renderer();photo.style.visibility='hidden';photo.style.transform=''});
 measure();draw(performance.now());if(drawFace)photo.style.visibility='hidden';
}
init();


