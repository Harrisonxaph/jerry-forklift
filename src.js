import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const $=s=>document.querySelector(s),icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const speaker='M3 9H7L12 5V19L7 15H3Z'
$('#sound').innerHTML=icon(speaker+' M16 9Q19 12 16 15M19 6Q25 12 19 18')
$('#pause').innerHTML=icon('M8 5V19H9V5ZM15 5V19H16V5Z')
$('#restart').innerHTML=icon('M4 4V10H10M4 10A8 8 0 1 1 5 17')
const phone=matchMedia('(pointer:coarse),(max-width:900px)')
const scene=new T.Scene(),cam=new T.PerspectiveCamera(57,1,.045,100),renderer=new T.WebGLRenderer({antialias:true})
document.body.append(renderer.domElement)
function resize(){cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?78:57;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,phone.matches?1.15:1.45));renderer.setSize(innerWidth,innerHeight)}
onresize=()=>{resize();lastDraw=false};resize()
scene.background=new T.Color(0xc1d5df);scene.fog=new T.FogExp2(0xb9cddd,.022)
scene.add(new T.HemisphereLight(0xe4efff,0xffdfbd,1.85))
const sun=new T.DirectionalLight(0xffedd3,2.35);sun.position.set(-7,11,5);scene.add(sun)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-15,right:15,top:20,bottom:-20,far:60});sun.shadow.mapSize.setScalar(phone.matches?1024:2048);sun.shadow.normalBias=.014;sun.position.multiplyScalar(2)
const dark=0x202631,black=0x10131a,yellow=0xffad00,steel=0x657281,blue=0x175499,orange=0xe45913,white=0xfff9ec,wood=0xb28757
const group=(p=scene,x=0,y=0,z=0)=>{let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,24,16),mats={},batches={}
function mat(m){return m.isMaterial?m:mats[m]??=new T.MeshStandardMaterial({color:m,roughness:.72})}
function mesh(p,geo,x,y,z,m){let a=new T.Mesh(geo,mat(m));p.add(a);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;return a}
function box(p,x,y,z,w,h,d,m,rad=0){
let a=mesh(p,rad?new RoundedBoxGeometry(w,h,d,2,rad):cube,x,y,z,m);if(!rad)a.scale.set(w,h,d);return a}
function sphere(p,x,y,z,w,h,d,m){let o=mesh(p,ball,x,y,z,m);o.scale.set(w,h,d);return o}
function cyl(p,x,y,z,r,h,m,axis='y'){let a=mesh(p,new T.CylinderGeometry(r,r,h,32),x,y,z,m);if(axis==='x')a.rotation.z=Math.PI/2;if(axis==='z')a.rotation.x=Math.PI/2;return a}
function block(x,y,z,w,h,d,m){(batches[m]??=[]).push([x,y,z,w,h,d])}
function texture(w,h,draw){let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function decal(p,x,y,z,w,h,tex,ry=0,rx=0){let a=mesh(p,new T.PlaneGeometry(w,h),x,y,z,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));a.rotation.set(rx,ry,0);a.castShadow=false;return a}
function sign(p,x,y,z,w,h,s,bg,fg='#ffffff',ry=0){return decal(p,x,y,z,w,h,texture(512,128,c=>{c.fillStyle=bg;c.fillRect(0,0,512,128);c.fillStyle=fg;c.font='900 99px sans-serif';c.textAlign='center';c.fillText(s,256,100,480)}),ry)}
let seed=76;function random(){return(seed=seed*16807%2147483647)/2147483647}
let concrete=texture(1024,1024,c=>{
c.fillStyle='#959596';c.fillRect(0,0,1024,1024)
for(let i=0;i<155000;i++){let s=i<3000?random()*52:random()*3;c.fillStyle='rgba('+(random()<.5?'30,28,26':'255,255,255')+','+(s>3?.021:.14)+')';c.fillRect(random()*1024,random()*1024,s,s)}
c.strokeStyle='#595c5e';c.lineWidth=2;c.strokeRect(0,0,1024,1024)
for(let i=0;i<100;i++){c.fillStyle='#31363720';c.fillRect(random()*1024,random()*1024,random()*75,1)}})
concrete.wrapS=concrete.wrapT=T.RepeatWrapping;concrete.repeat.set(8,15)
box(scene,0,-.06,0,32,.12,60,new T.MeshStandardMaterial({map:concrete,roughness:.86}))
const glow=new T.MeshBasicMaterial({color:0xfffdf2}),lightTex=texture(256,256,c=>{let g=c.createRadialGradient(128,128,1,128,128,128);g.addColorStop(0,'#fffbeb');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,256,256)})
function pool(x,y,z,w,d,opacity){let a=decal(scene,x,y,z,w,d,lightTex,0,-Math.PI/2);a.material.opacity=opacity}
for(let s of [-1,1]){
block(0,5,s*29,32,10,.3,0x9ba4ab);block(s*15,5,0,.4,10,58,0x89979d)
for(let i=-14;i<15;i+=.42)block(i,5,s*28.82,.04,10,.06,0x899298)
for(let i=-10;i<=10;i+=5){
block(i,2.25,s*28.6,4.6,4.5,.25,dark)
for(let j=0;j<30;j++)block(i,.08+j*.14,s*28.4,4.2,.129,.14,steel)
sign(scene,i,5,s*28.3,1.6,.73,'0'+(i/5+3),'#223143','white',s===1?Math.PI:0)
box(scene,i,7.5,s*28.25,4.8,1.6,.1,glow)
for(let j=-2;j<=2;j++)block(i+j,7.5,s*28.15,.055,1.7,.1,steel)}
for(let a of [9.6]){
let x=s*a
for(let j=-7;j<=7;j++){
let z=j*3.65
for(let k of [-1,1]){block(x+k*.92,3.7,z,.14,7.4,.14,blue);block(x+k*.92,.32,z,.22,.64,.22,yellow)}
if(j===7)break
for(let y of [.15,2.12,4.09,6.06]){
block(x,y,z+1.825,2,.15,3.65,orange)
block(x,y+.09,z+1.825,1.82,.045,3.5,wood)
for(let k=0;k<3;k++){
let h=.64+random()*.91,b=z+.65+1.16*k
if(random()<.12)continue
let m=[0xb78251,0xc99259,0x9e6d46,0xe0ae73][Math.floor(random()*4)]
block(x,y+.2,b,1.7,.15,1.08,wood)
block(x,y+.28+h/2,b,1.62,h,1.05,m)
block(x,y+.28+h/2,b,1.63,h+.01,.1,0xe0ba84)
block(x-s*.82,y+.56,b-.23,.02,.21,.28,0xe6e0d5)
block(x-s*.84,y+.55,b-.23,.01,.04,.21,dark)
if(k===1)block(x-s*1.01,y,z+1.825,.03,.105,.37,white)
}}}}
block(s*7.85,.003,0,.095,.006,52,yellow)
for(let z=-26;z<27;z+=2)block(s*7.55,.005,z,.065,.01,.9,white)
}
block(0,9.8,0,32,.2,60,0x68737c)
for(let z=-26;z<=26;z+=4){
block(0,8.8,z,31,.42,.18,dark);block(0,8.58,z,31,.06,.42,steel)
for(let x of [-8,-2,2,8]){
block(x,8.32,z,.05,.55,.05,dark);block(x,8,z,.54,.13,2.7,dark)
box(scene,x,7.91,z,.47,.055,2.64,glow)
pool(x,.012,z,6,8,.17)}
for(let x=-14;x<=14;x+=2)block(x,9.4,z,.13,.32,4,steel)}
for(let [m,arr] of Object.entries(batches)){let a=new T.InstancedMesh(cube,mat(+m),arr.length);arr.forEach(([x,y,z,w,h,d],i)=>a.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z)));scene.add(a);a.castShadow=![0x68737c,0x9ba4ab,0x899298,0x89979d].includes(+m);a.receiveShadow=true}
const truck=group(),mast=group(truck,0,0,-1.04),fork=group(mast),wheels=[]
box(truck,0,.54,0,1.54,.71,2.48,yellow,.16)
box(truck,0,.4,1.06,1.57,.55,.64,dark,.16)
box(truck,0,.84,1,1.6,.57,.79,yellow,.15)
box(truck,0,.85,.41,1.36,.45,.85,black,.08)
box(truck,0,1.11,.54,.85,.16,.67,dark,.08)
box(truck,0,1.36,.84,.83,.55,.14,dark,.066)
sign(truck,0,.89,1.398,.93,.21,'RUSSELL','#1d2228')
for(let i=0;i<4;i++)box(truck,0,.32+i*.055,1.389,.91,.026,.03,black)
for(let s of [-1,1]){
for(let z of [-.73,.87]){
let g=group(truck,s*.705,.34,z);wheels.push(g)
cyl(g,0,0,0,.35,.28,black,'x');cyl(g,s*.15,0,0,.205,.04,steel,'x');cyl(g,s*.18,0,0,.12,.04,dark,'x')
for(let j=0;j<24;j++){let a=j*Math.PI/12;box(g,0,.343*Math.cos(a),.343*Math.sin(a),.29,.025,.06,dark).rotation.x=a}}
for(let z of [-.77,.86])box(truck,s*.675,1.65,z,.09,1.64,.1,dark,.02)
box(truck,s*.67,2.45,.05,.12,.13,1.8,dark,.02)
box(truck,s*.6,.93,1.377,.21,.13,.04,0xbb2011,.02)
box(truck,s*.6,.95,1.4,.14,.038,.01,0xff6843)
box(mast,s*.54,1.28,0,.14,2.5,.16,dark)
box(mast,s*.54,1.29,.085,.068,2.4,.02,steel)
cyl(mast,s*.41,1.22,0,.043,2.35,steel)
box(fork,s*.35,.037,-.72,.135,.054,1.32,steel,.014)
box(fork,s*.35,.39,-.11,.135,.75,.08,dark)
}
for(let z of [-.8,.9])box(truck,0,2.44,z,1.44,.12,.11,dark,.02)
for(let x=-.5;x<=.5;x+=.25)box(truck,x,2.46,.05,.048,.055,1.7,dark)
cyl(truck,-.57,2.58,.74,.107,.14,black);cyl(truck,-.57,2.71,.74,.09,.15,orange)
box(mast,0,2.47,0,1.1,.11,.13,dark)
for(let y of [.16,.72])box(fork,0,y,-.08,1.13,.11,.12,dark)
box(truck,0,1.07,-.66,1.21,.41,.37,dark,.045)
cyl(truck,0,1.31,-.398,.033,.6,black).rotation.x=.45
let steering=mesh(truck,new T.TorusGeometry(.22,.027,10,36),0,1.5,-.28,black);steering.rotation.x=-1.12
const tan=0xa34718,head=group(truck,0,1.97,.25)
sphere(truck,0,1.46,.36,.307,.47,.31,white)
cyl(truck,0,1.737,.28,.245,.104,0xca231b)
sphere(head,0,.02,0,.34,.328,.338,white)
sphere(head,0,-.062,-.31,.193,.139,.251,white)
sphere(head,0,-.07,-.53,.112,.078,.069,black)
sphere(head,0,-.166,-.31,.15,.06,.171,0x361c12)
sphere(head,0,-.21,-.404,.086,.035,.119,0xea7376)
for(let s of [-1,1]){
sphere(head,s*.191,.073,-.085,.175,.231,.219,tan)
sphere(head,s*.193,.05,-.263,.056,.062,.052,black)
sphere(head,s*.206,.074,-.301,.015,.015,.015,white)
sphere(head,s*.265,.155,.056,.134,.123,.173,tan)
sphere(head,s*.332,.052,.096,.092,.203,.133,0x793212).rotation.z=-s*.31
sphere(truck,s*.219,1.481,.055,.092,.1,.309,white).rotation.x=.14
sphere(truck,s*.204,1.515,-.224,.104,.088,.095,white)}
const load=group(),target=group()
for(let i of [-.66,0,.66])box(load,i,.076,0,.124,.15,1.21,wood)
for(let i=-3;i<=3;i++)box(load,0,.162,i*.18,1.54,.044,.157,0xd69a5f)
box(load,0,.785,0,1.4,1.2,1.14,0xc58c51,.018)
for(let s of [-1,1]){
box(load,s*.467,.79,0,.055,1.21,1.151,0x353738)
box(load,0,.784,s*.575,.122,1.18,.009,0xe3b881)}
box(load,0,1.39,0,.122,.008,1.14,0xe3b881)
let sticker=texture(256,180,c=>{c.fillStyle='#fffefa';c.fillRect(0,0,256,180);c.fillStyle='#181615';c.font='bold 32px sans-serif';c.fillText('FRAGILE',12,43);for(let i=0;i<68;i++)c.fillRect(13+i*3.4,70,random()*3,67);c.font='17px monospace';c.fillText('RSL  061 - 8873',13,162)})
decal(load,.245,.93,.583,.314,.224,sticker)
sign(load,-.252,.52,.583,.239,.144,'↑↑','#68411400','#462c16')
const mint=new T.MeshBasicMaterial({color:0x52ffac})
for(let s of [-1,1]){box(target,s*1.55,.02,0,.09,.025,3.2,mint);box(target,0,.02,s*1.55,3.2,.025,.09,mint)}
sign(target,0,.03,0,2.5,.7,'DROP ZONE','#104c40','#8bffbf').rotation.x=-Math.PI/2
target.scale.set(1.45,1,1.45)
const duck=group(load,0,1.39,0), tennis=group(load,0,1.39,0),bone=group(load,0,1.39,0)
sphere(duck,0,.34,0,.58,.36,.45,0xffcf05)
sphere(duck,.12,.75,.09,.355,.35,.337,0xffdb12)
sphere(duck,.14,.69,.42,.25,.083,.19,0xff6312)
for(const side of [-1,1]){
 sphere(duck,.12+side*.15,.835,.38,.043,.055,.04,black)
 sphere(duck,side*.46,.34,0,.17,.225,.33,0xffa205)
}
sphere(tennis,0,.55,0,.56,.56,.56,0xc1ef18)
for(const side of [-1,1]){
 const seam=mesh(tennis,new T.TorusGeometry(.456,.017,8,40),0,.55+side*.33,0,white)
 seam.rotation.x=Math.PI/2
 for(const dy of [-.14,.14])sphere(bone,side*.55,.37+dy,0,.23,.23,.23,white)
}
cyl(bone,0,.37,0,.165,1.12,white,'x')
const toys=[duck,tennis,bone]
let x,z,yaw,v,h,tilt,count,drops,time,held,active,lateral,depth,sv,fv,fall,vy,timer,msg,muted=false,audio
const keys={},modal=$('dialog'),pin=$('#pin'),stats=document.querySelectorAll('b')
function spawn(){steer=0;x=yaw=h=tilt=v=fall=0;z=count?15:10;held=false;load.position.set([0,-2.3,2.6][count],0,4);load.rotation.set(0,0,0);target.position.set([1.3,4.5,-5][count],0,[-12,-17,-21][count]);timer=0}
function reset(){for(const k in controls)press(k,false);lastDraw=false;modal.close();active=false;count=drops=time=0;spawn()}
function draw(t){
toys.forEach((toy,i)=>{
 toy.visible=i===Math.min(count,2)
 toy.rotation.z=.08*Math.sin(t*4)+steer*.42
 toy.position.y=1.39+Math.abs(Math.sin(t*5))*(held?.1:.025)
})
truck.position.set(x,0,z);truck.rotation.y=yaw;fork.position.y=h;mast.rotation.x=tilt
head.rotation.y=active?-.68+steer:-1.72
cam.position.copy(new T.Vector3(cam.aspect<1?1.75:2.65,3.45,cam.aspect<1?5.35:4.04).applyQuaternion(truck.quaternion).add(truck.position))
if(Math.abs(cam.position.x)>8.29||Math.abs(cam.position.z)>27.8){let offset=cam.position.clone().sub(truck.position);let scale=Math.min(1,(8.29-Math.sign(offset.x)*x)/Math.abs(offset.x),(27.8-Math.sign(offset.z)*z)/Math.abs(offset.z));cam.position.copy(truck.position).addScaledVector(offset,scale);cam.position.y=3.45+(1-scale)*2.6}
cam.lookAt(new T.Vector3(cam.aspect<1?-.65:.37,cam.aspect<1?-.42:.82,-4.5).applyQuaternion(truck.quaternion).add(truck.position))
cam.updateMatrixWorld()
let pos=(held?target:load).position.clone();pos.y+=held?1:2.69+.06*Math.sin(t*3);const distance=Math.round(Math.hypot(pos.x-x,pos.z-z))
pos.project(cam)
pin.style.left=Math.max(8,Math.min(92,50+pos.x*50))+'%';pin.style.top=Math.max(22,Math.min(76,50-pos.y*50))+'%';pin.textContent=(held?'DROP ZONE':'PICK UP')+' · '+distance+' m'
$('.info b').textContent=count+' / 3';stats[1].textContent=drops;stats[2].textContent=clock()
$('strong').textContent=Math.round(Math.abs(v)*3.6);$('#height').textContent=h.toFixed(2)+' m'
renderer.render(scene,cam)}
function clock(){return [Math.floor(time/60),Math.floor(time%60)].map(a=>String(a).padStart(2,'0')).join(':')}

function squeak(){
 if(!audio||muted)return
 for(const delay of [0,.14]){
 const o=audio.createOscillator(),g=audio.createGain(),start=audio.currentTime+delay
 o.type='sawtooth';o.frequency.setValueAtTime(380,start);o.frequency.exponentialRampToValueAtTime(155,start+.115)
 g.gain.setValueAtTime(.045,start);g.gain.exponentialRampToValueAtTime(.0001,start+.12)
 o.connect(g).connect(audio.destination);o.start(start);o.stop(start+.13)
 }}
function beep(f,d=.1){if(muted||!audio)return
let o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.15,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}
const controls={},aliases={ArrowUp:'W',ArrowDown:'S',ArrowLeft:'A',ArrowRight:'D',' ':'Space'}
function press(k,on){if(!controls[k]||on&&modal.open)return;keys[k]=on;controls[k].classList.toggle('on',on);if(on){active=true;audio??=new AudioContext();audio.resume()}}
for(let [list,label] of [[['W','S'],'Drive'],[['A','D'],'Steer'],[['Q','E'],'Lower / Lift'],[['Z','X'],'Tilt'],[['Space'],'Brake']]){
for(let k of list){let b=controls[k]=document.createElement('button');b.dataset.key=k
const labelButton=()=>{b.textContent=phone.matches?{A:'◀',D:'▶',Q:'Lower',E:'Lift',Z:'Tilt −',X:'Tilt +',Space:'Brake',S:'Rev',W:'Drive'}[k]:k}
phone.addEventListener('change',labelButton);labelButton()
b.oncontextmenu=e=>e.preventDefault()
b.onpointercancel=()=>press(k,false)
b.onpointerup=()=>press(k,false)
b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(k,true)};b.onlostpointercapture=()=>press(k,false);$('section').append(b)}
$('section').insertAdjacentHTML('beforeend','<span>'+label+'</span>')}
function pause(){for(let k in controls)press(k,false);$('h2').textContent=count===3?'Employee of the Mutt':'Paused';$('p').textContent=count===3?'3 delivered • '+drops+' drops • '+clock():'Keep loads low and slow down before turning.';$('dialog button').textContent=count===3?'New shift':'Resume';modal.showModal()}
$('dialog button').onclick=()=>count===3?reset():modal.close()
modal.oncancel=e=>{if(count===3)e.preventDefault()}
$('#pause').onclick=pause;$('#restart').onclick=reset
$('#sound').onclick=()=>{muted=!muted;$('#sound').innerHTML=icon(speaker+(muted?' M16 9L22 15M16 15L22 9':' M16 9Q19 12 16 15M19 6Q25 12 19 18'))}
window.onkeydown=window.onkeyup=e=>{if(e.repeat)return;let k=aliases[e.key]||e.key.toUpperCase()
if(k==='P'&&e.type==='keydown'){if(!modal.open)pause();else if(count<3)modal.close()}
if(k==='R'&&e.type==='keydown')reset()
if(!e.ctrlKey&&!e.metaKey&&!modal.open&&Object.hasOwn(controls,k)){e.preventDefault();press(k,e.type==='keydown')}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active&&!modal.open)pause()})
window.onblur=()=>{if(active&&!modal.open)pause()}
const clamp=(a,b,d)=>Math.min(d,Math.max(a,b)),axis=(a,b)=>(keys[a]?1:0)-(keys[b]?1:0)
let steer=0,fx=0,fz=0
function message(s,d=1){msg=s;timer=d}
function friction(a,f){return Math.sign(a)*Math.max(0,Math.abs(a)-f)}
function step(dt){
if(!active||modal.open)return
time+=dt;timer-=dt
let old=v,drive=axis('W','S'),lastX=x,lastZ=z,lastYaw=yaw
v=keys.Space?friction(v,6*dt):drive?clamp(v+drive*dt*(v*drive<0?3:1.95),-2.9,5.2):friction(v,dt*1.85)
steer+=(axis('A','D')*.58-steer)*dt*8
let turn=v*Math.tan(steer)/1.81
yaw+=turn*dt
let sn=Math.sin(yaw),cs=Math.cos(yaw)
x-=sn*v*dt-.64*(sn-Math.sin(lastYaw));z-=cs*v*dt-.64*(cs-Math.cos(lastYaw))
let forward=(x-load.position.x)*sn+(z-load.position.z)*cs,side=(load.position.x-x)*cs-(load.position.z-z)*sn
// Ease into a pallet or delivery bay even when Drive stays pressed.
if(!held&&!fall&&forward>1.7&&forward<4&&Math.abs(side)<.6&&v>0)
 v=Math.min(v,Math.max(.65,(forward-2)*2))
if(held&&v>0&&!keys.Space){
 const gap=target.position.clone().sub(load.position)
 const ahead=-gap.x*sn-gap.z*cs
 const cross=gap.x*cs-gap.z*sn
 if(Math.abs(cross)<1.65&&ahead>-.7&&ahead<6){
  const safeSpeed=Math.sqrt(5*Math.max(0,ahead-.35))
  if(v>safeSpeed)v=Math.max(safeSpeed,Math.min(old,v)-2.7*dt,0)
 }
}
let limit=1.48
if(held&&Math.abs(x-sn*depth+cs*lateral)>7.65&&Math.abs(x-sn*depth+cs*lateral)>Math.abs(load.position.x)||Math.abs(x)+Math.abs(sn)*limit>7.68||Math.abs(z)+Math.abs(cs)*limit>27.35||!held&&!fall&&Math.abs(side)<1.42&&Math.abs(forward)<1.84&&Math.abs(forward)<Math.abs(forward+v*dt)){
x=lastX;z=lastZ;yaw=lastYaw;v=0;sn=Math.sin(yaw);cs=Math.cos(yaw)}
let lift=axis('E','Q')
tilt=clamp(tilt+axis('X','Z')*.23*dt,-.16,.14)
h=clamp(h+lift*.66*dt,0,1.57)
let diff=load.rotation.y-yaw
let aligned=Math.abs(side)<.47&&Math.abs(Math.sin(diff))<.39
let ready=aligned&&forward<2.61&&forward>=1.78&&Math.abs(tilt)<.105
if(!held&&!fall){
if(forward>1.7&&forward<3&&Math.abs(side)<1.27){
if(h>.23)message('Lower the forks',.18)
else if(Math.abs(tilt)>=.105)message('Tilt forks back to level',.18)
else if(!aligned)message('Reverse and line up both forks',.18)
else if(ready)message('Pallet engaged   •   Hold Lift',.18)
else message('Creep forward into the pallet',.18)
if(ready&&h>.06&&h<.24&&lift>0){
held=true;depth=1.94;lateral=side*.18;sv=fv=0;tilt=0;squeak();timer=0}
else if(forward<2.95&&v>0&&(!aligned||h>.23||Math.abs(tilt)>.105)){
load.position.x=clamp(load.position.x-sn*v*dt,-6.7,6.7);load.position.z=clamp(load.position.z-cs*v*dt,-25,25)
}}
}
if(held){
let grip=2.75-h*.72
sv=friction(sv+turn*v*dt*(1+h*.5),dt*grip)*Math.exp(-dt*2.5)
fv=friction(fv+old-v-9.81*Math.sin(tilt)*dt,dt*grip*.88)*Math.exp(-dt*2.35)
lateral+=sv*dt;depth=Math.max(1.84,depth+fv*dt)
if(depth<=1.84)fv=0
load.position.set(x-sn*depth+cs*lateral,Math.max(0,h-.085+Math.sin(tilt)*.92),z-cs*depth-sn*lateral)
load.rotation.set(tilt,yaw,-sv*.088,'YXZ')
let inZone=Math.abs(load.position.x-target.position.x)<1.65&&Math.abs(load.position.z-target.position.z)<1.65
if(Math.abs(lateral)>.21||depth>2.17)message('Load slipping!   Ease off the controls',.15);if(inZone)message('Stop and lower the forks',.1)
if(Math.abs(lateral)>.53||depth>2.49){
held=false;fall=1;drops++;vy=.32;fx=cs*sv-sn*(v+fv);fz=-sn*sv-cs*(v+fv);beep(94,.47);message('Whoops! Five-second rule!',1.6)
}else if(lift<0&&h<.08){
held=false;load.position.y=0;load.rotation.set(0,yaw,0)
if(inZone&&Math.abs(v)<1.6){count++;beep(860,.5);if(count===3)pause();else{spawn();message(count===1?'Quack delivered!':'Fetch champion!',1.6)}}
else if(inZone)message('Stop before unloading')}
}else if(fall){
vy-=9.81*dt;load.position.y+=vy*dt;load.position.x+=fx*dt;load.position.z+=fz*dt;load.rotation.z+=2.4*dt
if(load.position.y<0){load.position.y=0;load.position.x=clamp(load.position.x,-6.7,6.7);load.position.z=clamp(load.position.z,-25,25);load.rotation.set(0,yaw,0);fall=0;beep(68,.34)}}
wheels.forEach((a,i)=>{a.rotation.order='YXZ';a.rotation.x-=v*dt/.35;if(i%2)a.rotation.y=-steer})
}
let lastDraw=false,last=0
function frame(ms){
let d=Math.min(.1,(ms-last)/1000);last=ms
while(d>0){step(Math.min(d,.01));d-=.01}
if((!modal.open||count===3)&&(active||!lastDraw)){lastDraw=true;
$('#tip').textContent=timer>0?msg:held?'Keep the load low  •  Deliver to the green bay':'Line up the forks and slide under the pallet'
draw(ms/1000)}
requestAnimationFrame(frame)}
reset();frame(0)
