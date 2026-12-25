const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const root="app/src/main/assets/www/",html=fs.readFileSync(root+"index.html","utf8"),sim3d=fs.readFileSync(root+"sim3d.js","utf8");
const elems=new Map(),storage=new Map();
function el(id,tag="div"){
 const classes=new Set();
 return {id,tag,value:id==="quizMode"?"concepts":"",innerHTML:"",textContent:"",disabled:false,hidden:false,checked:false,dataset:{},placeholder:"",style:{},
 classList:{add:x=>classes.add(x),remove:x=>classes.delete(x),toggle:(x,on)=>on?classes.add(x):classes.delete(x),contains:x=>classes.has(x)},
 addEventListener(type,fn){this["on"+type]=fn},getContext(){return new Proxy({}, {get:()=>()=>{},set:()=>true})}};
}
for(const m of html.matchAll(/<([a-z][a-z0-9]*)[^>]*\sid="([^"]+)"/gi))elems.set(m[2],el(m[2],m[1]));
const organs=Array.from({length:7},(_,i)=>Object.assign(el("organ"+i),{dataset:{organ:String(i)}}));
const doc={documentElement:{lang:"en"},getElementById:id=>elems.get(id),querySelector:()=>null,querySelectorAll:s=>s==="[data-organ]"?organs:[],addEventListener(){}};
const win={Chem3D:{ready:()=>true,add:()=>{},run:()=>{},reset:()=>{}}};const context=vm.createContext({document:doc,window:win,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},setTimeout:()=>0,clearTimeout:()=>{},console});
for(const file of ["data.js","core.js","app.js"])vm.runInContext(fs.readFileSync(root+file,"utf8"),context,{filename:file});
const get=id=>elems.get(id);
assert.match(html,/id="resetBeaker"/);assert.match(html,/id="sim3dCanvas"/);assert.match(html,/src="sim3d.js"/);assert.match(sim3d,/getContext\("webgl"/);assert.match(sim3d,/gl_Position=mvp\*model\*vec4\(p,1\.0\)/);assert.match(sim3d,/pointermove/);assert.match(sim3d,/wheel/);assert.match(sim3d,/ready\(\)/);assert.match(sim3d,/function stir\(\)/);assert.match(sim3d,/setTemperature/);assert.match(html,/id="stirSim"/);assert.match(html,/id="warmSim"/);assert.match(html,/id="coolSim"/);assert.match(sim3d,/performance\.now\(\)/);assert.match(sim3d,/tick\*1\.7/);
assert.equal(get("compoundCount").textContent,1579);assert.match(get("simA").innerHTML,/water · H2O/i);assert.match(get("simA").innerHTML,/Copper sulfate/);
assert.match(get("periodicGrid").innerHTML,/data-el="118"/);
assert.match(get("compareResult").innerHTML,/O · Oxygen/);
assert.equal(get("chemicalList").innerHTML.split('class="list-item"').length-1,60);
get("moreChemicals").onclick();assert.equal(get("chemicalList").innerHTML.split('class="list-item"').length-1,120);
get("elementCategory").value="Noble gas";get("elementCategory").onchange();assert.match(get("periodicGrid").innerHTML,/He/);assert.doesNotMatch(get("periodicGrid").innerHTML,/data-el="3"/);
get("compareElement").value="26";get("compareElement").onchange();assert.match(get("compareResult").innerHTML,/Iron/);
get("language").onclick();assert.equal(doc.documentElement.lang,"hi");assert.match(get("elementDetail").innerHTML,/हाइड्रोजन/);
get("lessonSelect").value="8";get("lessonSelect").onchange({target:get("lessonSelect")});assert.match(get("lessonTitle").textContent,/विसरण/);
get("labNotes").value="Diffusion observation";get("saveLabNotes").onclick();assert.equal(JSON.parse(storage.get("chemLabNotes8")),"Diffusion observation");
get("bodyChemistrySelect").value="1";get("bodyChemistrySelect").onchange();assert(organs[1].classList.contains("chem-linked"));assert(!organs[4].classList.contains("chem-linked"));
const raw=fs.readFileSync("study-packs/latest.json","utf8");
win.onStudyPack(raw,null);assert.equal(JSON.parse(storage.get("chemStudyPack")).questions.length,177);
win.onStudyPack('{"schema":1,"version":999,"questions":[{"type":"script"}]}',null);assert.equal(JSON.parse(storage.get("chemStudyPack")).version,2);
assert.match(get("simMissionList").innerHTML,/उदासीनीकरण|Acid–base neutralization/);assert.equal(typeof get("simA").onchange,"function");assert.equal(typeof get("simB").onchange,"function");assert.equal(typeof get("addSimA").onclick,"function");assert.equal(typeof get("addSimB").onclick,"function");get("addSimA").onclick();assert(get("addSimA").classList.contains("added"));get("addSimB").onclick();assert(get("addSimB").classList.contains("added"));get("simA").value="hydrochloric acid";get("simB").value="sodium hydroxide";get("runSimulation").onclick();assert.match(get("simEquation").textContent,/HCl/);get("resetBeaker").onclick();assert.equal(get("simEquation").textContent,"—");assert.match(get("simResult").textContent,/Beaker cleared|बीकर खाली है/);assert.equal(JSON.parse(storage.get("chemSimDone")).length,1);get("reactionA").value="HCl";get("reactionB").value="NaOH";get("findReaction").onclick();assert.match(get("reactionMatch").innerHTML,/HCl/);
get("reactionA").value="unknown";get("reactionB").value="mystery";get("findReaction").onclick();assert.match(get("reactionMatch").textContent,/अज्ञात|unknown/);
win.onStudyPack(null,"network");assert.equal(JSON.parse(storage.get("chemStudyPack")).version,2);
console.log("PASS: UI initialization, pagination, filters, comparison, language, notebook, body links and pack update state (mock DOM).");
