const $=s=>document.getElementById(s),c=$('c'),ctx=c.getContext('2d'),bg=document.createElement('canvas'),touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
let g=ctx,W,H,t=0,m='home',blue='#4bf0ff',red='#ff557a',gold='#ffd477',navy='#0b1731',tau=Math.PI*2;
const {sin,cos,hypot,random}=Math,cl=(v,a,b)=>Math.max(a,Math.min(v,b)),d=(a,b)=>hypot(a.x-b.x,a.y-b.y),color=s=>s===1?blue:red;
function poly(f,...p){g.fillStyle=f;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
function rect(f,x,y,w,h){g.fillStyle=f;g.fillRect(x,y,w,h)}
function oval(f,x,y,w,h=w,l=0){g.beginPath();g.ellipse(x,y,w,h,0,0,tau);if(l){g.strokeStyle=f;g.lineWidth=l;g.stroke()}else{g.fillStyle=f;g.fill()}}
function txt(v,x,y,n,f='white',font='B'){g.textAlign='center';g.fillStyle=f;g.font=n+'px '+font;g.fillText(v,x,y)}
function gradient(y,h,...a){let f=g.createLinearGradient(0,y,0,h);a.forEach((v,i)=>f.addColorStop(i/(a.length-1),v));return f}
function glow(x,y,s,col){let a=g.createRadialGradient(x,y,0,x,y,s);a.addColorStop(0,col);a.addColorStop(1,'transparent');oval(a,x,y,s)}
function resize(){W=innerWidth;H=innerHeight;let k=Math.min(1.35,devicePixelRatio,Math.sqrt(2100000/(W*H)));bg.width=c.width=W*k;bg.height=c.height=H*k;ctx.setTransform(k,0,0,k,0,0);g=bg.getContext('2d');g.scale(k,k);rect(gradient(0,H,'#080e31','#433378','#ec8177','#ffbb77','#432755'),0,0,W,H);
for(let i=0;i<440;i++)oval('#fff9',random()*W,random()*H*.57,random()*1.4);
let x=W*(W<H?.6:.758),y=H*(W<H?.425:.39),r=Math.min(W*.24,H*.225);
glow(x,y,r*2.2,'#ffe5aabf');oval(gradient(y-r,y+r,'#fffade','#ffd693'),x,y,r);
for(let j=1;j<=3;j++)oval('#ffe8b94a',x,y,r*(1+j*.12),r*(1+j*.12),1);
for(let j=0;j<3;j++)for(let i=0;i<50;i++){
let x=W*i/48,y=H*(.66+j*.12+random()*.13),s=H*(.013+random()*.031),f=['#745081','#47366b','#171a42'][j];
rect(f,x-s,y-4*s,s*2,H);poly(f,x-1.3*s,y-4*s,x,y-8*s,x+1.3*s,y-4*s);
rect(f,x-.6,y-9*s,1.2,s*2);poly(j%2?red:gold,x,y-9*s,x+s*1.5,y-8.7*s,x,y-8.45*s);
for(let e=-1;e<2;e++)rect('#ffcf7899',x+e*s*.51,y-3.5*s,s*.13,s*.59)}
for(let i=0;i<80;i++)oval('#ffcdab19',random()*W,H*(.7+random()*.35),random()*170,random()*30);
rect(gradient(.68*H,H,'#0c102400','#09132f'),0,.68*H,W,H*.32);g=ctx}
onresize=resize;resize();
function orb(x,y,s){glow(x,y,s*3,'#ffab28');oval('#ed7735',x,y,s);oval(gold,x,y-s*.12,s*.9);oval('#fffbe1',x-s*.21,y-s*.3,s*.49);oval('white',x,y,s*1.17,s*1.17,1)}
let players=[],user,owner,ball,clock,score,combo,hold,freeze,kick,msg,ttl,charge,cd,dash,keys={},sx=0,sy=0,burst=[],trail=[],lastTeam,stats,muted=false,ac,best=0,storm=0,ot=false;
let duration=60;
try{if(localStorage.skyDuration==='120')duration=120}catch{}
function record(){
best=0;try{best=Number(localStorage['skyTimed'+duration])||0}catch{}
$('best').textContent='4 v 4   •   '+duration/60+' MIN   •   BEST '+best;
for(let n of [60,120])$('time'+n).setAttribute('aria-pressed',String(n===duration))
}
function choose(n){duration=n;try{localStorage.skyDuration=n}catch{}record()}
$('time60').onclick=()=>choose(60);$('time120').onclick=()=>choose(120);record();
function sound(){let a=$('song');a.volume=.24;if(!muted&&m==='game')a.play().catch(()=>{});else a.pause()}
function fx(a,b,l=.2){if(muted)return;ac??=new AudioContext;ac.resume();let o=ac.createOscillator(),v=ac.createGain(),z=ac.currentTime;o.connect(v).connect(ac.destination);o.frequency.value=a;o.frequency.exponentialRampToValueAtTime(b,z+l);v.gain.value=.09;v.gain.exponentialRampToValueAtTime(.001,z+l);o.start();o.stop(z+l)}
$('sound').onclick=()=>{muted=!muted;sound();$('sound').textContent=muted?'×':'♫';fx(420,690)}
function mode(a){m=a;keys={};sx=sy=0;charge=-1;$('nub').style.transform='';$('pause').hidden=a!=='game';$('mobile').hidden=!touch||a!=='game';$('home').hidden=a!=='home';$('modal').hidden=['home','game'].includes(a);sound()}
function modal(title,html,label,fn){$('box').innerHTML='<h2>'+title+'</h2>'+html+'<button class=primary id=ok>'+label+'</button><button id=menu>MENU</button>';$('ok').onclick=fn;$('menu').onclick=()=>mode('home')}
function controls(){
let rows=[
[touch?'Stick':'WASD / ↑↓←→','Fly • steer toward a teammate'],
[touch?'Pass / Switch':'X','Pass along the dotted line or switch defenders'],
[touch?'Shoot / Tackle':'Space','Tap to shoot or tackle. Hold for a power shot.'],
[touch?'Boost':'Shift','Dash forward or in your flight direction'],
[touch?'Vault':'E','Sky Vault • leap over a tackle (5s cooldown)'],
[touch?'Ⅱ':'Esc / P','Pause or resume']];
return '<div class="moves">'+rows.map(([key,desc])=>'<div><kbd>'+key+'</kbd><span>'+desc+'</span></div>').join('')+'</div>'}
function rules(){return '<p class="rule">You’re <em>Azure</em>. Score through the <i>pink ring</i>. Two passes without losing the ball make your next goal worth <b>2 points</b>.</p><p class="win">Highest score after '+duration/60+' min wins. Tied? Next goal wins.</p>'}
function guide(){mode('guide');modal('Flight school',rules()+controls()+'<p class="note">Desktop or mobile browser • Landscape recommended</p>','PLAY '+duration/60+' MIN',start)}
function pause(){if(m==='game'){mode('paused');modal('Time out',rules()+controls(),'RESUME',()=>mode('game'))}else if(m==='paused')mode('game')}
$('pause').onclick=pause;$('go').onclick=guide;onblur=()=>{if(m==='game')pause()}
function say(v,n=1.15){msg=v;ttl=n}
function sparks(p,f,n=18){for(let i=0;i<n;i++){let a=random()*tau,s=random()*240;burst.push({x:p.x,y:p.y,v:cos(a)*s,w:sin(a)*s,f,h:.3+random()*.6})}}
let lift=0,vaultCD=0;function vault(){if(m!=='game'||freeze||vaultCD>0)return;lift=.86;vaultCD=5;fx(200,1040,.46);sparks(user,blue);say('SKY VAULT',.6)}$('vault').onpointerdown=vault;
function reset(s){lift=vaultCD=0;
players=[];for(let a of [1,-1])for(let i=0;i<4;i++)players.push({a,i,x:a*(i===3?-459:i===0?(s===a?0:-222):(s===a?-18:-324)),y:[0,-163,163,0][i],v:0,w:0,stun:0});
user=players[0];owner=players[s===1?0:4];ball={x:owner.x,y:0};hold=dash=cd=combo=0;lastTeam=s;charge=-1;trail=[]}
function start(){mode('game');stats={passes:0,saves:0,steals:0};clock=duration;ot=false;score=[0,0];freeze=0;burst=[];reset(1);say(touch?'STICK TO FLY  •  TAP PASS':'W TO FLY  •  X TO PASS',2.5);fx(550,1250)}
function finish(){mode('end');best=Math.max(best,score[0]);try{localStorage['skyTimed'+duration]=best}catch{}record();modal(score[0]>score[1]?'Victory':'Defeat','<p class=win>'+duration/60+' MIN'+(ot?' • GOLDEN GOAL':' • FULL TIME')+'</p><p>AZURE &nbsp; '+score.join(' — ')+' &nbsp; EMBER</p><p>'+stats.passes+' passes · '+stats.steals+' steals · '+stats.saves+' saves</p>','REMATCH',start)}
function nearest(p,list){return list.reduce((a,b)=>d(a,p)<d(b,p)?a:b)}
function side(a){return players.filter(p=>p.a===a&&p.i!==3)}
function take(p,pass=false){
if(p.a!==lastTeam){combo=0;if(p.a===1&&p.i!==3){stats.steals++;say('STOLEN!')}else if(p.i!==3)say('WIN IT BACK')}
else if(pass){combo++;if(p.a===1){stats.passes++;say(combo>=2?'DOUBLE GOAL READY':'LINK  1 / 2')}}
lastTeam=p.a;owner=p;hold=0;charge=-1;
if(p.a===1)user=p.i===3?nearest(p,side(1)):p;else user=nearest(p,side(1));
fx(p.a===1?480:310,p.a===1?820:160,.12);sparks(p,color(p.a),9)}
function input(){let x=sx+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft),y=sy+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp),n=Math.max(1,hypot(x,y));return [-y/n,x/n]}
function lane(p,q){
let dx=q.x-p.x,dy=q.y-p.y;
return Math.min(...side(-p.a).map(b=>{
let k=cl(((b.x-p.x)*dx+(b.y-p.y)*dy)/(dx*dx+dy*dy||1),.14,1);
return hypot(p.x+dx*k-b.x,p.y+dy*k-b.y)}))
}
function receiver(p){
let [x,y]=input();
function rank(q){
let dx=q.x-p.x,dy=q.y-p.y,n=d(q,p)||1;
let steer=p===user?(dx*x+dy*y)/n:0;
return steer*110+dx*p.a*.28+Math.min(110,d(q,nearest(q,side(-p.a))))*.6+Math.min(65,lane(p,q))*1.4-(q.stun>0?250:0)
}
return side(p.a).filter(q=>q!==p).sort((a,b)=>rank(b)-rank(a))[0]}
function corner(){let y=input()[1],ky=players[7].y;
return (Math.abs(y)>.55&&Math.sign(y)!==Math.sign(ky)?Math.sign(y):ky>=0?-1:1)*62}
function launch(target,power=0){
let p=owner,a=p.a,k=players[a===1?7:3],aim=p===user?input()[1]:0;
let x=target?target.x:500*a,y=target?target.y:a===1?corner():(k.y>=0?-1:1)*(32+power*30);
if(!target&&a===1){power=Math.max(.52,power);y+=cl((150-p.x)*.19,0,64)*(random()-.5)*2}
if(!target&&a===-1)y+=cl((500-p.x*a-255)*.4,0,93)*(random()-.5)*2;
let n=Math.max(1,hypot(x-p.x,y-p.y)),speed=target?600:430+power*510;
ball={x:p.x,y:p.y,v:(x-p.x)*speed/n,w:(y-p.y)*speed/n,from:p,target,age:0,power,a,read:a===1&&!target&&random()<cl(.34-p.x*.0007-(power-.52)*.36,.04,.4)};owner=null;charge=-1;fx(180,500+power*580);sparks(p,gold)
}
function pass(){if(m!=='game'||freeze)return;if(owner===user)launch(receiver(user));else if((!owner&&ball.a<0)||owner?.a<0)user=nearest(owner||ball,side(1).filter(p=>p!==user))}
function boost(){if(m==='game'&&!freeze&&cd<=0){cd=3;dash=.36;fx(90,410)}}
function fire(){if(m!=='game'||freeze)return;if(owner===user)charge=0;else if(owner?.a===-1&&owner.i!==3&&hold>.68){if(d(owner,user)<60){owner.stun=.76;take(user)}else{say('GET CLOSER',.55);boost()}}}
function release(){if(charge>=0&&owner===user&&m==='game'&&!freeze)launch(null,charge);charge=-1}
onkeydown=e=>{let k=e.code;if(m!=='game'&&m!=='paused'){if(k==='Escape'&&m==='guide')mode('home');return}if(k==='Space'||k.startsWith('Arrow'))e.preventDefault();keys[k]=true;if(e.repeat)return;if(k==='KeyE')vault();if(k==='KeyX')pass();if(k==='Space')fire();if(k.startsWith('Shift'))boost();if(k==='Escape'||k==='KeyP')pause()};
onkeyup=e=>{keys[e.code]=false;if(e.code==='Space')release()}
$('pass').onpointerdown=pass;$('boost').onpointerdown=boost;$('fire').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);fire()};$('fire').onlostpointercapture=release;
let stick=$('stick');stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stick.onpointermove(e)};stick.onpointermove=e=>{if(!stick.hasPointerCapture(e.pointerId))return;let b=stick.getBoundingClientRect(),x=e.clientX-b.x-49,y=e.clientY-b.y-49,n=Math.max(hypot(x,y),31);sx=x/n;sy=y/n;$('nub').style.transform='translate('+31*sx+'px,'+31*sy+'px)'};stick.onlostpointercapture=()=>{sx=sy=0;$('nub').style.transform=''}
function step(dt){
ttl-=dt;lift-=dt;vaultCD-=dt;for(let b of burst){b.x+=b.v*dt;b.y+=b.w*dt;b.h-=dt}burst=burst.filter(b=>b.h>0);
if(freeze>0){freeze-=dt;if(freeze<=0){freeze=0;if(ot)return finish();reset(kick)}return}
clock=Math.max(0,clock-dt);if(clock<=0&&!ot){if(score[0]!==score[1])return finish();ot=true;say('GOLDEN GOAL',2)}
storm=!ot&&clock<duration/6;cd-=dt;dash-=dt;hold+=dt;if(charge>=0)charge=Math.min(1,charge+dt*2.6);
let focus=owner||ball,[ix,iy]=input();
for(let p of players){
let {a,i,x,y}=p,dx=0,dy=0,speed=135+(storm?22:0),tx=x,ty=y;p.stun-=dt;
if(i===3){
speed=109;ty=cl(focus.y*.53,-58,58);
if(!owner&&ball.a===-a&&!ball.target&&ball.age>(a===1?.19:ball.read?.035:.28)){speed=a===1?202:ball.read?221:107;ty=cl(ball.y+(x-ball.x)*ball.w/ball.v,-65,65)}
if(p===owner&&hold>.55)launch(receiver(p))
}else if(p===user){
speed=(dash>0?380:owner===p?178:211)+(storm?30:0);dx=ix;dy=iy;
if(dash>0&&!ix&&!iy){let n=d(focus,p)||1;dx=owner===p?1:(focus.x-x)/n;dy=(focus.y-y)/n}
}else if(p===owner){
let near=nearest(p,side(-1*a)),q=Math.abs(p.x)<55&&p.i===0?players[random()<.5?5:6]:receiver(p);tx=455*a;ty=sin(t*2)*130;speed=116+(storm?14:0);
if(hold>.32&&hold<.4&&Math.abs(x)<55&&p.i===0&&d(near,p)<146)launch(q);else if(x*a>247&&hold>.28)launch(null,.22+random()*.76);
else if(hold>.39&&(d(near,p)<92||q.x*a>x*a+90)&&d(q,nearest(q,side(-a)))>52)launch(q)
}else if(lastTeam===a){
tx=cl(focus.x+a*(i===0?-155:114),-373,373);ty=i===0?-focus.y*.48:(i===1?-144:144)+sin(t+i)*16;
if(a===1&&owner===user){
let wing=side(a).filter(q=>q!==user).sort((l,r)=>l.y-r.y)[0]===p?-1:1;
ty=wing*161;
if(Math.abs(ty-focus.y)<115)ty=0;
tx=cl(focus.x+(wing*focus.y>0?82:142),-350,393);
if(focus.x>310&&wing*focus.y>0)tx=focus.x-88;
speed=195;
}
if(!owner&&ball.target===p){tx=x;ty=y}
}else{
let first=nearest(focus,side(a).filter(q=>q!==user));if(first===p){let cushion=a<0&&hold<1.25?94:14;
tx=focus.x-a*cushion;ty=focus.y+(cushion>20?(p.y>=focus.y?46:-46):0);speed=a===1?144:118+(storm?12:0)}
else{tx=cl(focus.x-a*246,-397,397);ty=focus.y*.18+(p===side(a).find(q=>q!==first&&q!==user)?-132:132)}
}
if(p!==user){let n=Math.max(20,hypot(tx-x,ty-y));dx=(tx-x)/n;dy=(ty-y)/n}
if(p!==user&&i!==3&&p!==owner){
 for(let q of players)if(q!==p&&q.a===a&&q.i!==3){
 let n=d(p,q);if(n<109){dx+=(p.x-q.x)/(n||1)*(109-n)/46;dy+=(p.y-q.y)/(n||1)*(109-n)/46}}
 let norm=Math.max(1,hypot(dx,dy));dx/=norm;dy/=norm
}
if(p.stun>0)dx=dy=0;
p.v+=(dx*speed-p.v)*dt*13;p.w+=(dy*speed-p.w)*dt*13;
p.x=cl(x+p.v*dt,-465,465);p.y=cl(y+p.w*dt,-203,203)
}
if(owner){
ball.x=owner.x+owner.a*19;ball.y=owner.y-9;
if(owner.i!==3&&hold>(owner.a===1?1.75:.91)&&!(owner===user&&(dash>0||lift>0))){let q=nearest(owner,side(-owner.a));if(d(q,owner)<(q===user?35:q.a===1?24:19)&&q.stun<=0){owner.stun=.768;take(q)}}
}else{
let b=ball;if(b.target){let len=d(b,b.target)||1;let speed=b.a===1?790:600;b.v=(b.target.x-b.x)*speed/len;b.w=(b.target.y-b.y)*speed/len}b.age+=dt;b.x+=b.v*dt;b.y+=b.w*dt;
for(let p of players){
if(p.stun>0||p===b.from||(b.power>.85&&p.i!==3&&b.a===1))continue;
if(p.a===b.a){if(p===b.target&&d(b,p)<31){take(p,true);break}continue}
let keeper=p.i===3;
if(b.target&&b.a===1&&p.a<0&&d(b,b.target)>54)continue;
if(d(p,b)<(keeper?(p.a<0?27:34):b.a===1?12:b.target?19:16)&&b.age>.07){
if(keeper){say('SAVED!');if(p.a===1)stats.saves++;fx(160,60)}
take(p);break}}
if(!owner&&(Math.abs(b.x)>=500||Math.abs(b.y)>230||b.age>2)){
if(!b.target&&Math.abs(b.y)<80&&b.x*b.a>=499){let n=combo>=2?2:1;score[b.a===1?0:1]+=n;freeze=1.6;kick=-b.a;say((b.a===1?'AZURE':'EMBER')+' GOAL  +'+n,1.6);sparks(b,gold,106);fx(240,1280,.72)}
else{take(players[b.a===1?7:3]);say('WIDE!')}}
}
}
const renderMesh=(()=>{const T=THREE,V=T.Vector3,pi=Math.PI,scene=new T.Scene();
function group(parent,x=0,y=0,z=0){let g=new T.Group;parent.add(g);g.position.set(x,y,z);return g}
const mats={},geo={};function mesh(g,h,c,x,y,z){let m=new T.Mesh(h,mats[c]??=typeof c==='string'?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,flatShading:true}));m.position.set(x,y,z);g.add(m);return m}
function ball(g,c,x,y,z,a,b=a,d=a){let m=mesh(g,geo.ball??=new T.IcosahedronGeometry(1,0),c,x,y,z);m.scale.set(a,b,d);return m}
function tube(g,c,x,y,z,a,b,h,n=10){return mesh(g,geo[[a,b,h,n]]??=new T.CylinderGeometry(a,b,h,n),c,x,y,z)}
function rod(g,c,a,b,w){let u=new V(...a),v=new V(...b),p=u.clone().lerp(v,.5),m=tube(g,c,...p,w,w,u.distanceTo(v),7);m.quaternion.setFromUnitVectors(new V(0,1,0),v.sub(u).normalize());return m}
function ring(g,c,x,y,z,a,w){return mesh(g,new T.TorusGeometry(a,w,4,12),c,x,y,z)}
let gold=0xf6ad45,ink=0x19122c,blue=0x155bea,red=0xe62351,cyan='#5fffff',pink='#ff527a',light='#fff1a5';
function merge(g){
g.updateMatrixWorld();let by=new Map;g.traverse(o=>{if(!o.isMesh)return;let a=by.get(o.material)||[];by.set(o.material,a);let h=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.push(h.applyMatrix4(o.matrixWorld))});g.clear();by.forEach((a,m)=>{let h=new T.BufferGeometry;for(let k of ['position','normal'])h.setAttribute(k,new T.Float32BufferAttribute(a.flatMap(v=>Array.from(v.attributes[k].array)),3));g.add(new T.Mesh(h,m))})}
function rider(c,l){
let g=group(scene),p=group(g);
rod(p,0x632e23,[0,0,1.55],[0,.15,-1.8],.065);rod(p,gold,[0,.15,-1.8],[0,.35,-2.1],.068);
ball(p,l,0,.37,-2.1,.12);
for(let i=0;i<13;i++)rod(p,i%2?0xa44820:gold,[0,0,.88],[.26*cos(i*2.4),.24*sin(i*2.4),2.12+random()*.34],.076);
for(let z of [1,1.19])rod(p,gold,[0,0,z],[0,0,z+.08],.2);
ball(p,c,0,.55,-.14,.38,.62,.33).rotation.x=-.45;
ball(p,ink,0,1.22,-.46,.345,.37,.34);
for(let s of [-1,1]){
rod(p,ink,[s*.18,.24,0],[s*.39,-.18,-.44],.154);rod(p,0x452135,[s*.39,-.18,-.44],[s*.4,-.45,.25],.123);ball(p,ink,s*.4,-.46,.19,.14,.14,.24);
rod(p,c,[s*.29,.84,-.22],[s*.42,.41,-.6],.135);ball(p,gold,s*.31,.81,-.23,.17,.13,.18);rod(p,ink,[s*.42,.41,-.6],[s*.1,.2,-1],.106);ball(p,0x693530,s*.1,.2,-1,.13)}
tube(p,c,0,1.44,-.44,.63,.65,.078,16);tube(p,c,0,1.81,-.39,.1,.42,.75).rotation.x=.2;tube(p,gold,0,1.54,-.44,.38,.42,.13);rod(p,c,[0,2.1,-.32],[.08,2.27,.03],.09);
ball(p,gold,0,.99,-.31,.39,.14,.35);
let cape=tube(p,c,0,.73,.55,.31,.67,1.65,8);cape.rotation.x=-1.28;cape.scale.z=.12;
for(let s of [-1,1])rod(p,gold,[s*.27,1,-.24],[s*.62,.53,1.33],.028);
let crest=ring(p,l,0,.91,.59,.18,.032);crest.rotation.set(-1.28,0,pi/4);
merge(p);let tail=ball(g,l,0,0,2.7,.08,.08,.7);g.tail=tail;return g}
function build(p){
let v=[],faces=[],ids=new Map;
for(let m of p.children[0].children){
let attr=m.geometry.attributes.position;
for(let i=0;i<attr.count;i+=3){
let tri=[];
for(let j=i;j<i+3;j++){let q=new V().fromBufferAttribute(attr,j),k=q.toArray().join();if(!ids.has(k)){ids.set(k,v.length);v.push(q)}tri.push(ids.get(k))}
let [a,b,c]=tri.map(k=>v[k]),n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
faces.push([...tri,m.material.color.clone().multiplyScalar(.8+n.y*.48+n.x*.18).getStyle()])}}
return {v,faces}}
let models=[build(rider(blue,cyan)),build(rider(red,pink))],mat=new T.Matrix4;
return function(x,y,s,angle,roll,a,tilt=.38){
let {v,faces}=models[a===1?0:1];
mat.makeRotationFromEuler(new T.Euler(tilt,angle,roll,'XYZ'));
let pts=v.map(w=>{let q=w.clone().applyMatrix4(mat),k=s/(1-q.z*.042);return [x+q.x*k,y-q.y*k,q.z]});
let list=[];for(let [i,j,k,col] of faces){let u=pts[i],b=pts[j],e=pts[k];if((b[0]-u[0])*(e[1]-u[1])>(b[1]-u[1])*(e[0]-u[0]))continue;list.push([u[2]+b[2]+e[2],u,b,e,col])}
list.sort((a,b)=>a[0]-b[0]);g.lineWidth=.54;
for(let [,u,b,e,col] of list){g.fillStyle=g.strokeStyle=col;g.beginPath();g.moveTo(u[0],u[1]);g.lineTo(b[0],b[1]);g.lineTo(e[0],e[1]);g.closePath();g.fill();if(s>17)g.stroke()}
}})()
const sprites=new Map;
function model(x,y,s,angle,roll,a,tilt=.38){
if(m!=='game')return renderMesh(x,y,s,angle,roll,a,tilt);
let i=(Math.round(angle*32/tau)%32+32)%32,key=i+32*a;
let img=sprites.get(key);
if(!img){
 img=document.createElement('canvas');img.width=310;img.height=224;
 let save=g;g=img.getContext('2d');renderMesh(155,142,50,i*tau/32,0,a,.31);g=save;sprites.set(key,img)
}
g.save();g.translate(x,y);g.rotate(-roll);g.scale(s/50,s/50);g.drawImage(img,-155,-142);g.restore()
}
let warming=0;
function warm(){
if(warming>=64)return;
let i=warming++,a=i%2?1:-1;
if(m!=='game'){let old=m;m='game';model(-200,-200,1,(i>>1)*tau/32,0,a);m=old;}
requestAnimationFrame(warm)
}
requestAnimationFrame(warm);
let cx=0,cz=0,back=230,zoom=1,land,prev,dtFrame=.016;
function line(f,w,...p){g.strokeStyle=f;g.lineWidth=w;g.beginPath();for(let q of p)g.lineTo(q[0],q[1]);g.stroke()}
function shape(f,...p){g.beginPath();for(let q of p)g.lineTo(q[0],q[1]);g.closePath();g.fillStyle=f;g.fill()}
function skyline(y,offset){
rect(gradient(0,y+H*.3,'#302572','#c46897','#ffba80','#ffe0b3'),0,0,W,H);
let x=W*.77-offset*.25;
glow(x,y*.63,H*.36,'#ffde86');oval('#fff6ce',x,y*.63,H*.057);
for(let i=0;i<100;i++)oval('#fff9',(i*313.31)%W,(i*173.3)%y,1);
for(let j=0;j<3;j++)for(let i=-2;i<19;i++){
let x=i*W/15-offset*(j+1)*.15,h=(sin(i*45+j)*.42+.69)*y*.52;
poly(['#d68191','#9f5b86','#693e75'][j],x-W*.17,y*1.55,x,y*1.15-h+j*13,x+W*.17,y*1.55)}
for(let i=0;i<50;i++)oval('#fff4dc30',((i*147+t*4)% (W+320))-160,y*1.12+sin(i*33)*H*.055,H*.15,H*.03);
}
let towers={};
function castle(x,y,s,f){
if(!towers[f]){
let b=document.createElement('canvas');b.width=320;b.height=530;
let old=g;g=b.getContext('2d');paintTower(140,360,2,f);g=old;towers[f]=b
}
g.drawImage(towers[f],x-70*s,y-180*s,160*s,265*s)
}
function paintTower(x,y,s,f){
g.save();g.translate(x,y);g.scale(s,s);
poly('#392858',-64,2,67,2,40,36,7,79,-31,49);
for(let i=-2;i<=2;i++){let u=i*24,h=i===0?111:68+sin(i*6.8)*24;
rect('#aa809b',u-13,-h,26,h+6);rect('#ffcb9f',u+4,-h,9,h+6);
poly('#322960',u-18,-h,u,-h-47,u+19,-h);poly('#864d89',u,-h-47,u+19,-h,u+9,-h);
rect(gold,u-16,-h,32,3);line(gold,1,[u,-h-45],[u,-h-65]);poly(f,u,-h-65,u+26,-h-60+sin(t*4+i)*3,u,-h-53);
for(let j=0;j<3;j++)rect('#fff2aa',u-7+j*6,-h+10,3,10)}
g.restore()}
function stadium(){
let portrait=W<H,cy=H*.45,k=1-Math.exp(-dtFrame*13),attack=lastTeam===1;
let passing=!owner&&ball.target&&ball.a===1;
let focus=passing?ball:user;
let tx=focus.y*.57+(passing?ball.target.y*.12:cl(focus.w||0,-220,220)*.036);
let tz=focus.x+cl(focus.v||0,-220,220)*.042;
if(!attack){tx=tx*.7+ball.y*.18;tz=Math.min(tz,Math.max(user.x-95,ball.x+90))}
if(prev!==players){cx=tx;cz=tz;prev=players}
cx+=(tx-cx)*k;cz+=(tz-cz)*k;
back=portrait?595:428;
let f=Math.min(H*.775,W*1.05),horizon=H*(portrait?.23:.145),eye=(H*(portrait?.57:.624)-horizon)*back/f;
let near=cz-back;
function P(x,y,h=0){let s=f/Math.max(8,x-near);return [W*.5+(y-cx)*s,horizon+(eye-h)*s,s]}
skyline(horizon,cx);
for(let i=-3;i<=3;i++)castle(W*.5+i*W*.212-cx*.53,horizon+H*.105,(i===0?.47:.88)*H/800,i%2?red:blue);
for(let j=0;j<6;j++){
let x=P(530,0)[0],y=P(530,0)[1];rect(j%2?'#282247':'#352754',x-258*P(530,0)[2],y+P(530,0)[2]*(j*18-37),516*P(530,0)[2],19*P(530,0)[2]);
for(let i=0;i<57;i+=2){let [u,v,q]=P(530,i*9-252,32-j*18+sin(i+t*3)*2);rect([red,gold,'#ffd5bb','#9586ed'][(i+j)%4],u,v,3*q,3*q)}}
let lo=Math.max(-525,near+38);
function quad(f,a,b,l,r,z=-60){shape(f,P(a,l,z),P(a,r,z),P(b,r,z),P(b,l,z))}
quad(gradient(horizon,H,'#284e80','#176380','#11254e'),lo,530,-268,268);
for(let j=500;j>lo;j-=50){
if(j%100===0)quad('#5ce6fb0d',Math.max(lo,j-50),j,-250,250);
line('#8feaff44',1,P(j,-250,-60),P(j,250,-60))}
for(let y=-250;y<=250;y+=50)line('#93fcff35',1,P(lo,y,-60),P(520,y,-60));
for(let [x,r] of [[0,96],[500,141],[-500,141]]){
let path=[];for(let i=0;i<=80;i++){let a=i*tau/80,b=x+cos(a)*r;if(b>lo&&Math.abs(b)<525)path.push(P(b,sin(a)*r,-59));else{if(path.length)line('#a6f4ff99',2,...path);path=[]}}if(path.length)line('#a6f4ff99',2,...path)}
if(lo<0)line('#d4ffffcc',2,P(0,-254,-60),P(0,254,-60));
for(let s of [-1,1]){
for(let j=550;j>lo;j-=35){
let b=Math.max(j-35,lo),u=s*257,v=s*325,team=j>0?red:blue;
shape('#1b2044',P(b,u,-59),P(j,u,-59),P(j,v,31),P(b,v,31));
for(let row=0;row<6;row+=2){
let r=u+s*row*10,z=-43+row*14;line('#474479',2,P(b,r,z),P(j,r,z));
for(let i=0;i<6;i+=2){let [x,y,q]=P(j-(j-b)*i/6,r,z+3+sin(i+j+t*5));if(x>0&&x<W)oval([team,gold,'#ffe9cb','#8e91cb'][(i+row)%4],x,y,cl(q*1.4,.6,4))}}
line(gold,3,P(b,u,-40),P(j,u,-40));line(team,3,P(b,v,32),P(j,v,32));
if(j%105===25||j%105===-80){let [x,y,r]=P(j,v,33);if(x<-100||x>W+100)continue;castle(x,y,r*.74,team)}
}}
for(let i=0;i<120;i++){let x=(i*103)%1010-505;if(x<lo)continue;let [u,v,q]=P(x,215*sin(i*32),20*sin(t+i)-23);oval('#fff2be99',u,v,Math.min(q,3))}
function gate(x,col){
if(x<=lo)return;
let [u,v,q]=P(x,0,12),r=q*79;
g.save();g.shadowColor=col;g.shadowBlur=15;
for(let s of [-1,1]){line(gold,q*4,P(x,s*53,-61),P(x,s*53,-28));oval(gold,u+s*r*.68,v+r*.55,q*5)}
oval(col,u,v,r,r*.76,q*6);oval('#fff6c0',u,v,r*1.06,r*.81,q*1.6);g.restore();
for(let j=0;j<12;j++){let a=j*tau/12+t*.29;oval(gold,u+r*cos(a)*1.1,v+r*sin(a)*.85,3*q)}
}
gate(502,red);
let target=owner===user?receiver(user):null;
if(target){
let a=P(user.x,user.y,2),b=P(target.x,target.y,2);
g.setLineDash([7,9]);line('#83fff3ba',2,a,b);g.setLineDash([]);
oval(blue,b[0],b[1]+b[2]*17,24*b[2],7*b[2],2)}

for(let p of players.slice().sort((a,b)=>b.x-a.x)){
let human=p===user,z=(human&&lift>0?60*sin(Math.PI*lift/.86):0)+sin(t*3+p.i*4)*3+(human&&dash>0?12:0),[x,y,q]=P(p.x,p.y,z);
if(p.x<lo||x< -90||x>W+90||y>H+100)continue;
let s=cl(q*22,7,H*.121),f=color(p.a),[u,v]=P(p.x,p.y,-58);
oval('#08142968',u,v,s*1.2,.32*s);
let angle=hypot(p.v,p.w)>12?Math.atan2(-p.w,p.v):p.a===1?-.18:3.02;
p.yaw??=angle;p.yaw+=Math.atan2(sin(angle-p.yaw),cos(angle-p.yaw))*k;
if(!human&&y>H*1.12)continue;
if(human||p===owner)glow(x,y,s*2.3,human?'#0a9cca88':'#ff3f5366');
if(human&&dash>0){for(let i=-1;i<=1;i++)line('#89faffaa',4,[x+i*s*.2,y],[x+s*(sin(p.yaw)*3+i*.38),y+s*3])}
g.globalAlpha=p.stun>0?.5:1;
model(x,y,s,p.yaw,-p.w*.0018,p.a,.31);g.globalAlpha=1;
let top=y-s*2.55;
if(human){poly(gold,x-9,top-12,x+9,top-12,x,top);oval(blue,x,y+.76*s,.82*s,.2*s,2)}
else if(p===target||p===owner){rect(navy,x-24,top-18,48,18);txt(p===target?'PASS':'ORB',x,top-4,14,p===target?blue:gold)}
else oval(f,x,top,4);
if(p.i===3)oval(gold,x,y-s,s*1.17,s*1.7,2);
if(human&&charge>=0){rect(navy,x-40,y+s+6,80,10);rect(charge>.85?gold:blue,x-38,y+s+8,76*charge,6)}}
if(!attack&&ball.x< -390&&near< -570){g.globalAlpha=.42;gate(-500,blue);g.globalAlpha=1}
if(target){
let [xx,yy]=P(target.x,target.y,18);
if(xx<24||xx>W-24||yy>H*.87||target.x<lo){
let u=cl(xx,44,W-44),v=cl(yy,120,H*.81);
rect(navy,u-34,v-14,68,25);txt((xx<24?'← ':xx>W-24?'→ ':'↓ ')+'PASS',u,v+4,15,blue)
}}
let [bx,by,bq]=P(ball.x,ball.y+(owner?30:0),19+(owner===user&&lift>0?60*sin(Math.PI*lift/.86):0)+(!owner?sin(Math.min(1,ball.age*2.8)*Math.PI)*32:0));
if(owner===user&&user.x>125){
let [u,v,q]=P(500,corner(),13);
oval('#fffbe0',u,v,12,12,2);oval(gold,u,v,4);
if(charge<0&&ttl<=0)txt(touch?'TAP SHOOT':'TAP SPACE TO SHOOT',W/2,H*.16,18,gold)
}
if(!owner){trail.push([bx,by]);if(trail.length>10)trail.shift();trail.forEach(([x,y],i)=>oval('#ffdb7199',x,y,i*.75))}else trail=[];
orb(cl(bx,15,W-15),cl(by,24,H-18),cl(bq*6.2,7,24));
for(let b of burst){let [x,y,q]=P(b.x,b.y,27+(1-b.h)*40);rect(b.f,x,y,cl(q*3,2,9),cl(q*3,2,9))}
if(dash>0)for(let i=0;i<32;i++){let a=i*3.4,r=.32+(i*13%11)/40;line('#cafaff88',2,[W*(.5+cos(a)*r),H*(.5+sin(a)*r)],[W*(.5+cos(a)*(r+.13)),H*(.5+sin(a)*(r+.13))])}
g.save();let z=Math.min(W/1060,H/760,1);if(portrait)z=.65;g.translate(12,portrait?74:12);g.scale(z,z);rect('#07162bd4',0,0,102,161);rect(red,36,0,30,3);rect(blue,36,158,30,3);rect('#ffffff55',0,80,102,1);oval('#ffffff66',51,80,16,16,1);
for(let p of players){let x=51+p.y*.19,y=80-p.x*.146;oval(color(p.a),x,y,4);if(p===user)oval('white',x,y,7,7,1.5)}oval(gold,51+ball.y*.19,80-ball.x*.146,3.7);g.restore();
let size=Math.min(1,Math.max(.49,(W-190)/370),H/500);g.save();g.translate(W/2,5);g.scale(size,size);
poly(navy,-183,0,183,0,161,52,-161,52);rect(gold,-161,50,322,2);txt('AZURE   '+score[0],-106,34,24,blue);txt(score[1]+'   EMBER',106,34,24,red);
let n=Math.max(0,Math.ceil(clock-1e-8));txt(ot?'OT':Math.floor(n/60)+':'+String(n%60).padStart(2,'0'),0,34,25,storm?red:gold);
g.restore();
let prompt=lastTeam===1?(combo>=2?'⚡ DOUBLE GOAL':combo?'1/2 PASSES':'ATTACK ↑'):'DEFEND ↓';
let yy=touch?(H<500?H-16:H-164):H-24;
rect('#07142cec',W/2-125,yy-17,250,26);txt((storm?'RUSH • ':'')+prompt+'   /   BOOST '+(cd>0?cd.toFixed(1)+'s':'READY'),W/2,yy+2,15,gold);
if(!touch&&W>800){txt('WASD   FLY      X   PASS / SWITCH',154,H-20,16);txt('SHIFT   BOOST     SPACE   SHOOT / TACKLE',W-172,H-20,16)}
if(!touch){rect('#07142cdb',W/2-72,yy-45,144,23);txt('E  ·  SKY VAULT '+(vaultCD>0?vaultCD.toFixed(1)+'s':'READY'),W/2,yy-28,14,blue)}
if(touch){$('vault').textContent=vaultCD>0?vaultCD.toFixed(1)+'s':'VAULT';$('pass').textContent=owner===user?'PASS':'SWITCH';$('fire').textContent=owner===user?'SHOOT':'TACKLE'}
if(ttl>0){let y=freeze>0?cy:59*size+24;g.shadowColor=navy;g.shadowBlur=8;txt(msg,W/2,y,freeze>0?Math.min(48,W/10):20,gold,freeze>0?'C':'B');g.shadowBlur=0}
}
let last=performance.now();
function frame(now){
let dt=Math.min(.1,(now-last)/1000);last=now;dtFrame=dt;t+=dt;
if(m==="game"){let n=Math.ceil(dt*120);for(let j=0;j<n&&m==='game';j++)step(dt/n)}
if(m!=='paused'&&m!=='end'){
if(m==='game')stadium();else{
g.drawImage(bg,0,0,W,H);
let tall=W<H,s=Math.min(W*.139,H*.159),x=W*(tall?.5:.737),y=H*(tall?.576:.61)+sin(t*1.6)*9;
for(let i=0;i<85;i++)oval('#ffe6a6cc',W-((t*74+i*145)%W),H*(.6+.33*sin(i*.71)),.6+i%2);
glow(x,y,H*.35,'#f8b36688');
model(x,y,s,-.94+.16*sin(t*.72),-.18,1,.19);
orb(x+s*1.52,y-s*(1.19+cos(t)*.12),s*.23)
}
}requestAnimationFrame(frame)}
requestAnimationFrame(frame)
