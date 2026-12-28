(()=> {
"use strict";
const canvas=document.getElementById("sim3dCanvas");
if(!canvas)return;
const gl=canvas.getContext("webgl",{alpha:true,antialias:true,preserveDrawingBuffer:false});
const status=document.getElementById("sim3dStatus");
if(!gl){
 status.textContent="2D FALLBACK LAB";
 const ctx=canvas.getContext("2d");
 if(!ctx){status.textContent="SIMULATOR NOT SUPPORTED";return;}
 let addedA=false,addedB=false,reaction=null,thermal=0,stirUntil=0,rot=0,zoom=1,drag=false,lastX=0;
 function resize2d(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),d=Math.min(window.devicePixelRatio||1,2);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}ctx.setTransform(d,0,0,d,0,0)}
 function draw2d(){resize2d();const w=canvas.clientWidth,h=canvas.clientHeight,t=performance.now()/1000;ctx.clearRect(0,0,w,h);const cx=w/2,cy=h*.49,s=Math.min(w/230,h/300)*zoom;ctx.save();ctx.translate(cx,cy);ctx.rotate(rot*.16);
 ctx.shadowColor="#174a4a22";ctx.shadowBlur=18;ctx.fillStyle="#ffffff80";ctx.strokeStyle="#57999a";ctx.lineWidth=4;
 ctx.beginPath();ctx.moveTo(-62*s,-91*s);ctx.lineTo(-56*s,76*s);ctx.quadraticCurveTo(-54*s,94*s,-34*s,96*s);ctx.lineTo(34*s,96*s);ctx.quadraticCurveTo(54*s,94*s,56*s,76*s);ctx.lineTo(62*s,-91*s);ctx.stroke();ctx.fill();ctx.shadowBlur=0;
 ctx.strokeStyle="#8ababb";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-62*s,-91*s);ctx.lineTo(62*s,-91*s);ctx.stroke();
 if(addedA||addedB){const level=(addedA&&addedB)?0.45:0.28;ctx.save();ctx.beginPath();ctx.moveTo(-56*s,-91*s);ctx.lineTo(-51*s,76*s);ctx.quadraticCurveTo(-49*s,90*s,-32*s,91*s);ctx.lineTo(32*s,91*s);ctx.quadraticCurveTo(49*s,90*s,51*s,76*s);ctx.lineTo(56*s,-91*s);ctx.closePath();ctx.clip();const col=thermal>0?"#d98a55":thermal<0?"#6aa9d5":reaction?.type==="Precipitation"?"#e2e5cf":"#54b9a7";ctx.fillStyle=col+"cc";ctx.fillRect(-60*s,91*s-level*185*s,120*s,190*s);ctx.strokeStyle="#eaffff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-55*s,91*s-level*185*s+Math.sin(t*2)*2*s);ctx.quadraticCurveTo(0,91*s-level*185*s-3*s,55*s,91*s-level*185*s+Math.sin(t*2)*2*s);ctx.stroke();ctx.restore();}
 for(let i=0;i<7;i++){if((i<4&&!addedA)||(i>=4&&!addedB))continue;const a=i*2.4+t*(performance.now()<stirUntil?1.3:.22)*(i%2?1:-1);ctx.beginPath();ctx.arc(Math.cos(a)*31*s,Math.sin(a*1.4)*10*s+((i%3)-1)*17*s,5*s,0,Math.PI*2);ctx.fillStyle=i<4?"#5c9ee8":"#eaa65e";ctx.fill();}
 if(reaction?.type==="Gas evolution"){for(let i=0;i<12;i++){const y=((t*38+i*19)%(150))*s;ctx.beginPath();ctx.arc(Math.sin(i*7+t)*22*s,65*s-y,3*s,0,Math.PI*2);ctx.strokeStyle="#ffffff";ctx.stroke();}}
 if(reaction?.type==="Precipitation"){ctx.fillStyle="#e6e2c8";for(let i=0;i<28;i++){ctx.beginPath();ctx.arc(((i*17)%80-40)*s,70*s+Math.sin(i)*7*s,2.5*s,0,Math.PI*2);ctx.fill();}}
 ctx.restore();requestAnimationFrame(draw2d)}
 function add(which){if(which==="A")addedA=true;else addedB=true;status.textContent=(addedA?"A":"—")+" + "+(addedB?"B":"—")+" ADDED"}
 function run(r){reaction=r||null;status.textContent=r?"REACTION · "+r.type.toUpperCase():"NO VERIFIED MODEL"}
 function reset(){addedA=false;addedB=false;reaction=null;thermal=0;stirUntil=0;status.textContent="ADD A SUBSTANCE"}
 function stir(){stirUntil=performance.now()+4500;status.textContent="STIRRING · VISUAL MODEL"}
 function setTemperature(v){thermal=Math.max(-1,Math.min(1,v));status.textContent=thermal>0?"WARM · VISUAL ONLY":thermal<0?"COOL · VISUAL ONLY":"ROOM TEMPERATURE"}
 document.getElementById("addSimA")?.addEventListener("click",()=>add("A"));document.getElementById("addSimB")?.addEventListener("click",()=>add("B"));
 document.getElementById("stirSim")?.addEventListener("click",stir);document.getElementById("warmSim")?.addEventListener("click",()=>setTemperature(1));document.getElementById("coolSim")?.addEventListener("click",()=>setTemperature(-1));
 document.getElementById("resetBeaker")?.addEventListener("click",reset);
 document.getElementById("runSimulation")?.addEventListener("click",()=>{if(!addedA||!addedB)status.textContent="ADD BOTH SUBSTANCES FIRST"});
 window.Chem3D={add,run,stir,setTemperature,ready:()=>addedA&&addedB,reset};
 canvas.addEventListener("pointerdown",e=>{drag=true;lastX=e.clientX;canvas.setPointerCapture?.(e.pointerId)});canvas.addEventListener("pointermove",e=>{if(drag){rot+=(e.clientX-lastX)*.012;lastX=e.clientX}});canvas.addEventListener("pointerup",()=>drag=false);canvas.addEventListener("pointercancel",()=>drag=false);canvas.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(.7,Math.min(1.5,zoom+e.deltaY*.001))},{passive:false});
 if(window.ResizeObserver)new ResizeObserver(resize2d).observe(canvas);draw2d();return;
}
const vs=`attribute vec3 p;attribute vec3 n;uniform mat4 mvp;uniform mat4 model;varying vec3 normal;varying vec3 pos;void main(){vec4 w=model*vec4(p,1.0);pos=w.xyz;normal=mat3(model)*n;gl_Position=mvp*model*vec4(p,1.0);}`;
const fs=`precision mediump float;uniform vec4 color;uniform float alpha;varying vec3 normal;varying vec3 pos;void main(){vec3 L=normalize(vec3(-0.45,0.8,0.7));float d=max(dot(normalize(normal),L),0.0);float rim=pow(1.0-abs(normalize(normal).z),2.0);vec3 c=color.rgb*(0.48+0.52*d)+vec3(0.16,0.28,0.32)*rim;gl_FragColor=vec4(c,alpha*color.a);}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
const loc={p:gl.getAttribLocation(prog,"p"),n:gl.getAttribLocation(prog,"n"),mvp:gl.getUniformLocation(prog,"mvp"),model:gl.getUniformLocation(prog,"model"),color:gl.getUniformLocation(prog,"color"),alpha:gl.getUniformLocation(prog,"alpha")};
function mesh(data){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return b}
function sphere(r=1,lat=18,lon=24){const d=[];for(let y=0;y<lat;y++)for(let x=0;x<lon;x++){const a=y/lat*Math.PI,b=(y+1)/lat*Math.PI,c=x/lon*Math.PI*2,e=(x+1)/lon*Math.PI*2;const v=(t,q)=>[Math.sin(t)*Math.cos(q),Math.cos(t),Math.sin(t)*Math.sin(q)];const quad=[v(a,c),v(b,c),v(b,e),v(a,c),v(b,e),v(a,e)];quad.forEach(p=>d.push(...p.map(z=>z*r),...p));}return mesh(d)}
function cylinder(r=1,h=1,segments=48,top=true,bottom=true){const d=[];for(let i=0;i<segments;i++){const a=i/segments*Math.PI*2,b=(i+1)/segments*Math.PI*2,pa=[Math.cos(a)*r,-h/2,Math.sin(a)*r],pb=[Math.cos(b)*r,-h/2,Math.sin(b)*r],ta=[pa[0],h/2,pa[2]],tb=[pb[0],h/2,pb[2]],na=[Math.cos(a),0,Math.sin(a)],nb=[Math.cos(b),0,Math.sin(b)];[[pa,na],[pb,nb],[tb,nb],[pa,na],[tb,nb],[ta,na]].forEach(v=>d.push(...v[0],...v[1]));if(top)d.push(0,h/2,0,0,1,0,...tb,0,1,0,...ta,0,1,0);if(bottom)d.push(0,-h/2,0,0,-1,0,...pb,0,-1,0,...pa,0,-1,0);}return mesh(d)}
const sphereMesh=sphere(.06),glassMesh=cylinder(.76,1.72,64,false,false),railMesh=cylinder(.028,1.68,12,true,true),liquidMesh=cylinder(.68,1.02,64,true,true),baseMesh=cylinder(.78,.09,64,true,true),neckMesh=cylinder(.76,.08,64,false,false),bubbleMesh=sphere(.045,10,12),crystalMesh=sphere(.055,10,12);
function I(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}
function mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function perspective(f,asp,n,far){const t=1/Math.tan(f/2);return[t/asp,0,0,0,0,t,0,0,0,0,(far+n)/(n-far),-1,0,0,2*far*n/(n-far),0]}
function look(eye){let [x,y,z]=eye;let l=Math.hypot(x,y,z);x/=l;y/=l;z/=l;let xx=z,xy=0,xz=-x;l=Math.hypot(xx,xy,xz);xx/=l;xz/=l;const yx=y*xz-z*xy,yy=z*xx-x*xz,yz=x*xy-y*xx;return[xx,yx,x,0,xy,yy,y,0,xz,yz,z,0,0,0,-3.35,1]}
function translate(x,y,z,sx=1,sy=1,sz=1){return[sx,0,0,0,0,sy,0,0,0,0,sz,0,x,y,z,1]}
let rot=0.35,tilt=-0.12,zoom=1.0,addedA=false,addedB=false,reaction=null,bubbles=[],crystals=[],stirUntil=0,thermal=0;
function draw(m,color,alpha=1,model=I()){gl.bindBuffer(gl.ARRAY_BUFFER,m);gl.enableVertexAttribArray(loc.p);gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(loc.n);gl.vertexAttribPointer(loc.n,3,gl.FLOAT,false,24,12);gl.uniformMatrix4fv(loc.model,false,new Float32Array(model));gl.uniform4fv(loc.color,new Float32Array(color));gl.uniform1f(loc.alpha,alpha);gl.drawArrays(gl.TRIANGLES,0,gl.getBufferParameter(gl.ARRAY_BUFFER,gl.BUFFER_SIZE)/24)}
function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),d=Math.min(window.devicePixelRatio||1,1.8);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);gl.viewport(0,0,canvas.width,canvas.height)}}
function render(){const now=performance.now(),tick=now*0.001,stir=now<stirUntil?1:0;resize();gl.clearColor(.91,.96,.96,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);const P=perspective(.78,canvas.width/canvas.height,.1,30),V=look([Math.sin(rot)*3.5*zoom,1.0+tilt*2,Math.cos(rot)*3.5*zoom]),VP=mul(P,V);gl.uniformMatrix4fv(loc.mvp,false,new Float32Array(VP));
draw(baseMesh,[.36,.63,.65,1],.8,translate(0,-.93,0));
if(addedA||addedB){const height=addedA&&addedB?.63:.42;const tint=thermal>0?[.82,.48,.25,1]:thermal<0?[.28,.56,.82,1]:reaction?(reaction.type==="Precipitation"?[.84,.88,.78,1]:reaction.type==="Oxidation"?[.72,.39,.2,1]:reaction.type==="Gas evolution"?[.4,.8,.78,1]:[.35,.72,.67,1]):[.25,.69,.64,1];draw(liquidMesh,tint,.74,translate(0,-.88+height/2+Math.sin(tick*1.7)*.012,0,1,height+Math.sin(tick*1.7)*.012,1));}
if(reaction){for(const c of crystals)draw(crystalMesh,[.86,.88,.8,1],.96,translate(c[0],c[1],c[2],c[3],c[3],c[3]));for(let i=0;i<bubbles.length;i++){const b=bubbles[i],y=-.66+((b[1]+.66+tick*(.22+(i%4)*.035+thermal*.12+stir*.16))%1.18);draw(bubbleMesh,[.72,.96,1,1],.72,translate(b[0]+Math.sin(tick*1.8+i)*.018,y,b[2],b[3],b[3],b[3]));}}
if(addedA){for(let i=0;i<7;i++){const a=i*2.4;draw(sphereMesh,[.42,.77,.95,1],.9,translate(Math.cos(a+tick*(.12+stir*.75))*.43,-.28+Math.sin(a)*.06+Math.sin(tick*1.5+i)*.025,Math.sin(a+tick*(.12+stir*.75))*.43,.10,.10,.10));}}
if(addedB){for(let i=0;i<7;i++){const a=i*2.4+1;draw(sphereMesh,[.97,.67,.35,1],.92,translate(Math.cos(a-tick*(.1+stir*.65))*.45,-.13+Math.sin(a)*.07+Math.sin(tick*1.35+i)*.022,Math.sin(a-tick*(.1+stir*.65))*.45,.095,.095,.095));}}
draw(glassMesh,[.38,.72,.76,1],.36,translate(0,-.02,0));
draw(railMesh,[.28,.61,.66,1],.92,translate(-.72,-.02,0));
draw(railMesh,[.28,.61,.66,1],.92,translate(.72,-.02,0));
draw(neckMesh,[.36,.72,.75,1],.88,translate(0,.88,0));
requestAnimationFrame(render)}
function setStatus(t){if(status)status.textContent=t}
function stir(){stirUntil=performance.now()+4500;setStatus("STIRRING · VISUAL MODEL")}
function setTemperature(value){thermal=Math.max(-1,Math.min(1,value));setStatus(thermal>0?"WARM · VISUAL ONLY":thermal<0?"COOL · VISUAL ONLY":"ROOM TEMPERATURE · VISUAL MODEL")}
function add(which){if(which==="A")addedA=true;else addedB=true;setStatus((addedA?"A":"—")+" + "+(addedB?"B":"—")+" IN BEAKER")}
function run(r){reaction=r||null;if(!r){setStatus("SELECT A REFERENCE MISSION");return}const gas=r.type==="Gas evolution";bubbles=gas?Array.from({length:18},(_,i)=>{const a=i*2.4;return[Math.cos(a)*(.12+(i%4)*.11),-.55+(i%6)*.19,Math.sin(a)*(.12+(i%4)*.11),.035+(i%3)*.012]}):[];crystals=r.type==="Precipitation"?Array.from({length:34},(_,i)=>[(i%7-3)*.15,-.68+Math.floor(i/7)*.045,((i*17)%7-3)*.14,.045]):[];addedA=true;addedB=true;setStatus("REACTION MODEL · "+r.type.toUpperCase())}
document.getElementById("addSimA")?.addEventListener("click",()=>add("A"));document.getElementById("addSimB")?.addEventListener("click",()=>add("B"));
const runButton=document.getElementById("runSimulation");runButton?.addEventListener("click",()=>{if(!addedA||!addedB){setStatus("ADD BOTH SUBSTANCES FIRST");return}});
document.getElementById("stirSim")?.addEventListener("click",stir);document.getElementById("warmSim")?.addEventListener("click",()=>setTemperature(1));document.getElementById("coolSim")?.addEventListener("click",()=>setTemperature(-1));
window.Chem3D={add,run,stir,setTemperature,ready(){return addedA&&addedB},reset(){addedA=false;addedB=false;reaction=null;bubbles=[];crystals=[];thermal=0;stirUntil=0;setStatus("ADD A SUBSTANCE")}};
let down=false,px=0,py=0,lastPinch=0;
canvas.addEventListener("pointerdown",e=>{down=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener("pointermove",e=>{if(!down)return;rot+=(e.clientX-px)*.009;tilt=Math.max(-.5,Math.min(.5,tilt+(e.clientY-py)*.004));px=e.clientX;py=e.clientY});
canvas.addEventListener("pointerup",()=>down=false);canvas.addEventListener("pointercancel",()=>down=false);
canvas.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(.72,Math.min(1.6,zoom+e.deltaY*.001))},{passive:false});
let touchStart=0;canvas.addEventListener("touchmove",e=>{if(e.touches.length===2){const dx=e.touches[0].clientX-e.touches[1].clientX,dy=e.touches[0].clientY-e.touches[1].clientY,d=Math.hypot(dx,dy);if(touchStart)zoom=Math.max(.72,Math.min(1.6,zoom+(touchStart-d)*.006));touchStart=d}},{passive:true});canvas.addEventListener("touchend",()=>touchStart=0);
if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);render();
})();