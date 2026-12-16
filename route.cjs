let document={querySelectorAll(){}}
let s=require('fs').readFileSync('src.js','utf8')
let body=s.slice(s.indexOf('let x,z,yaw'),s.indexOf('function beep'))+s.slice(s.indexOf('const clamp='),s.indexOf('let lastDraw'))
let controls={},T=require('three'),load=new T.Group,target=new T.Group,$=()=>({close(){}}),beep=()=>{},pause=()=>{},lastDraw=false,wheels=[]
eval(body+`
reset();active=true
function go(speed,heading){
keys.A=yaw+steer*.16*v/1.81<heading-.008;keys.D=yaw+steer*.16*v/1.81>heading+.008
keys.W=v<speed;step(.01)
}
for(let i=0;i<3;i++){
let X=load.position.x
for(let j=0;j<900&&z>6.25;j++)go(1.1,z>7.7?-Math.atan2(X-x,Math.max(.44,z-6.2))*1.25:0)
for(let j=0;j<100;j++)go(0,0)
console.log('approach',x,z,yaw)
keys.E=true;for(let j=0;j<61;j++)step(.01);keys.E=false
if(!held)break
for(let j=0;j<1600&&z>-7.13;j++)go(1.45,-Math.atan2(target.position.x-x,Math.max(2,z+8))*.92)
for(let j=0;j<130;j++)go(0,yaw)
console.log('end',load.position,drops)
keys.Q=true;for(let j=0;j<58;j++)step(.01);keys.Q=false
if(count!==i+1)break
}
if(count!==3) throw Error("Delivery route failed")
`)
