const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], byId=id=>document.getElementById(id);
function read(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return v===null?fallback:v}catch{return fallback}}
function write(key,v){try{localStorage.setItem(key,JSON.stringify(v));return true}catch{return false}}
let lang=read("chemLang","en")==="hi"?"hi":"en", score=read("chemScore",{xp:Number(read("chemPoints",0))||0,answered:0,correct:0}), saved=read("chemSaved",[]), pack=null;
try{const raw=read("chemStudyPack",null);if(raw)pack=ChemCore.validatePack(raw)}catch{}
const tr=(en,hi)=>lang==="hi"?hi:en;
const escapeHtml=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=f=>f.replace(/[0-9]/g,x=>"₀₁₂₃₄₅₆₇₈₉"[Number(x)]);
const normal=s=>s.toLowerCase().replace(/[₀₁₂₃₄₅₆₇₈₉]/g,x=>String("₀₁₂₃₄₅₆₇₈₉".indexOf(x)));
const colors={"Nonmetal":"#c9efdf","Noble gas":"#e4dafa","Alkali metal":"#ffd8d3","Alkaline earth":"#ffe5b7","Metalloid":"#d7e9be","Transition metal":"#cde3f8","Post-transition metal":"#d3e8ec","Halogen":"#eadcf9","Lanthanide":"#f9dfec","Actinide":"#f1d7eb","Unknown":"#e2e5e9"};
let selectedElement=1, activeOrgan=0, activeLesson=0, stage=0, currentScreen="home", libraryLimit=60;
const categoryHi={"Nonmetal":"अधातु","Noble gas":"उत्कृष्ट गैस","Alkali metal":"क्षार धातु","Alkaline earth":"क्षारीय मृदा धातु","Metalloid":"उपधातु","Transition metal":"संक्रमण धातु","Post-transition metal":"संक्रमणोत्तर धातु","Halogen":"हैलोजन","Lanthanide":"लैंथेनाइड","Actinide":"एक्टिनाइड","Unknown":"अज्ञात","Compound":"यौगिक","Salt":"लवण","Acid":"अम्ल","Base":"क्षार","Organic":"कार्बनिक","Inorganic":"अकार्बनिक","Organic acid":"कार्बनिक अम्ल","Oxidizer":"ऑक्सीकारक","Carbohydrate":"कार्बोहाइड्रेट","Polyol":"पॉलीऑल","Amino acid":"अमीनो अम्ल","Vitamin":"विटामिन","Oxide":"ऑक्साइड","Pigment":"वर्णक","Lipid":"लिपिड","Nucleobase":"न्यूक्लियोबेस","Ester":"एस्टर","Nucleoside":"न्यूक्लियोसाइड","Mineral":"खनिज","Polymer unit":"बहुलक इकाई","Dipeptide (formula model)":"डाइपेप्टाइड (सूत्र मॉडल)","Tripeptide (formula model)":"ट्राइपेप्टाइड (सूत्र मॉडल)"};
const categoryLabel=k=>tr(k,categoryHi[k]||k);
const elementName=e=>tr(e[1],elementNamesHi[e[2]-1]);
const elementUse=e=>tr(e[5],elementUsesHi[e[2]-1]);
const elementSearchText=e=>[...e,elementNamesHi[e[2]-1],elementUsesHi[e[2]-1]].join(" ");
const locationText=e=>{const l=ChemCore.elementLocation(e[2]);return tr("Period ","आवर्त ")+l.period+" · "+(l.group===null?categoryLabel(e[4]):tr("Group ","समूह ")+l.group)};
function updateScore(){if(byId("xpHome"))byId("xpHome").textContent=score.xp;if(byId("quizScore"))byId("quizScore").textContent=score.xp+" XP";if(byId("quizProgress"))byId("quizProgress").textContent=score.correct+"/"+score.answered+" "+tr("correct","सही")}
function navigate(id){if(!byId(id)||!byId(id).classList.contains("screen"))return;currentScreen=id;$$(".screen").forEach(x=>x.classList.toggle("active",x.id===id));$$("nav button").forEach(x=>x.classList.toggle("selected",x.dataset.go===id));if(id==="saved")renderSaved();if(id==="lab")drawLab();window.scrollTo(0,0)}
window.chemBack=()=>{if(currentScreen==="home")return false;navigate("home");return true};
document.addEventListener("click",e=>{const go=e.target.closest("[data-go]");if(go)navigate(go.dataset.go);const s=e.target.closest("[data-save]");if(s){toggleSave(s.dataset.save);renderElementDetail();renderChemicals();renderSaved();}});
function toggleSave(id){const set=new Set(saved);if(set.has(id))set.delete(id);else set.add(id);saved=[...set];write("chemSaved",saved)}
function saveButton(id){return '<button class="save" data-save="'+id+'" aria-label="'+(saved.includes(id)?"Remove saved card":"Save card")+'">'+(saved.includes(id)?"★":"☆")+'</button>'}
function renderElements(){
 const q=normal(byId("elementSearch").value.trim()),cat=byId("elementCategory").value||"all",grid=byId("periodicGrid"),search=!!q||cat!=="all";
 grid.classList.toggle("search",search);
 const filtered=elements.filter(e=>(cat==="all"||e[4]===cat)&&(!q||normal([e[0],e[1],elementNamesHi[e[2]-1]].join(" ")).includes(q)||String(e[2])===q));
 grid.innerHTML=filtered.map(e=>{let [r,col]=ChemCore.position(e[2]);return '<button data-el="'+e[2]+'" class="element '+(selectedElement===e[2]?"picked":"")+'" style="background:'+colors[e[4]]+(search?"":";grid-row:"+r+";grid-column:"+col)+'" aria-label="'+escapeHtml(elementName(e))+'"><small>'+e[2]+'</small><strong>'+e[0]+'</strong></button>'}).join("");
 if(!filtered.length)grid.innerHTML='<div class="empty">'+tr("No match","कोई परिणाम नहीं")+'</div>';
}
function renderElementDetail(){
 const e=elements[selectedElement-1];
 byId("elementDetail").innerHTML='<div class="item-head"><h2>'+escapeHtml(elementName(e))+' · '+e[0]+'</h2>'+saveButton("e"+e[2])+'</div><span class="pill">'+tr("Atomic number","परमाणु क्रमांक")+' '+e[2]+'</span><span class="pill">'+categoryLabel(e[4])+'</span><p>'+locationText(e)+'</p><p><b>'+tr("Approx. atomic mass","सन्निकट परमाणु द्रव्यमान")+'</b> '+e[3]+' u</p><p><b>'+tr("Uses","उपयोग")+':</b> '+escapeHtml(elementUse(e))+'</p>';
 renderComparison();
}
function renderElementFilters(){
 const s=byId("elementCategory"),v=s.value||"all";s.innerHTML='<option value="all">'+tr("All element families","सभी तत्व परिवार")+'</option>'+Object.keys(colors).map(k=>'<option value="'+k+'">'+categoryLabel(k)+'</option>').join("");s.value=v;
 byId("legend").innerHTML=Object.entries(colors).map(([k,v])=>'<span style="background:'+v+'">'+categoryLabel(k)+'</span>').join("");
 const comp=byId("compareElement"),pick=comp.value||"8";comp.innerHTML=elements.map(e=>'<option value="'+e[2]+'">'+e[0]+' · '+escapeHtml(elementName(e))+'</option>').join("");comp.value=pick;
}
function renderComparison(){
 const a=elements[selectedElement-1],b=elements[Number(byId("compareElement").value)-1];if(!b)return;
 byId("compareResult").innerHTML='<div class="compare-grid">'+[a,b].map(e=>'<div><h3>'+e[0]+' · '+escapeHtml(elementName(e))+'</h3><p>'+tr("Atomic number: ","परमाणु क्रमांक: ")+e[2]+'</p><p>'+tr("Mass: ","द्रव्यमान: ")+e[3]+' u</p><p>'+locationText(e)+'</p><p>'+categoryLabel(e[4])+'</p></div>').join("")+'</div>';
}
byId("elementCategory").onchange=renderElements;byId("compareElement").onchange=renderComparison;
byId("elementSearch").addEventListener("input",renderElements);byId("periodicGrid").addEventListener("click",e=>{const b=e.target.closest("[data-el]");if(!b)return;selectedElement=Number(b.dataset.el);renderElements();renderElementDetail();byId("elementDetail").scrollIntoView({block:"nearest",behavior:"smooth"})});
function compoundCard(c,i){return '<article class="list-item"><div class="item-head"><h3>'+escapeHtml(c[0])+'</h3>'+saveButton("c"+i)+'</div><span class="pill">'+escapeHtml(fmt(c[1]))+'</span><span class="pill">'+escapeHtml(categoryLabel(c[2]))+'</span><p><b>'+tr("Uses","उपयोग")+':</b> '+escapeHtml(c[3])+'</p><p>'+escapeHtml(c[4])+'</p></article>'}
function elementCard(e){return '<article class="list-item"><div class="item-head"><h3>'+escapeHtml(elementName(e))+' · '+e[0]+'</h3>'+saveButton("e"+e[2])+'</div><span class="pill">'+categoryLabel(e[4])+'</span><p>'+tr("Atomic number","परमाणु क्रमांक")+' '+e[2]+' · '+e[3]+' u</p><p>'+escapeHtml(elementUse(e))+'</p></article>'}
const categories=[...new Set(chemicals.map(c=>c[2]))].sort();
function renderCategory(){const s=byId("categoryFilter"),v=s.value||"all";s.innerHTML='<option value="all">'+tr("All reference cards","सभी संदर्भ कार्ड")+'</option><option value="elements">'+tr("Elements","तत्व")+'</option><option value="compounds">'+tr("All compounds","सभी यौगिक")+'</option>'+categories.map(c=>'<option value="'+escapeHtml(c)+'">'+escapeHtml(categoryLabel(c))+'</option>').join("");s.value=v}
function renderChemicals(){
 const q=normal(byId("chemicalSearch").value.trim()),cat=byId("categoryFilter").value;
 let rows=[];if(cat==="all"||cat==="elements")rows.push(...elements.filter(e=>normal(elementSearchText(e)).includes(q)).map(e=>()=>elementCard(e)));
 if(cat!=="elements")rows.push(...chemicals.map((c,i)=>({c,i})).filter(({c})=>(cat==="all"||cat==="compounds"||c[2]===cat)&&normal(c.join(" ")+" "+categoryLabel(c[2])).includes(q)).map(({c,i})=>()=>compoundCard(c,i)));
 byId("libraryCount").textContent=rows.length+" "+tr("reference cards","संदर्भ कार्ड")+" · "+tr("Showing ","प्रदर्शित ")+Math.min(libraryLimit,rows.length);
 byId("chemicalList").innerHTML=rows.slice(0,libraryLimit).map(fn=>fn()).join("")||'<p class="empty">'+tr("No matching cards","कोई कार्ड नहीं मिला")+'</p>';
 byId("moreChemicals").hidden=libraryLimit>=rows.length;
}
function resetLibrary(){libraryLimit=60;renderChemicals()}
byId("chemicalSearch").addEventListener("input",resetLibrary);byId("categoryFilter").addEventListener("change",resetLibrary);
byId("moreChemicals").onclick=()=>{libraryLimit+=60;renderChemicals()};
function renderSaved(){byId("savedList").innerHTML=saved.map(id=>id[0]==="e"&&elements[Number(id.slice(1))-1]?elementCard(elements[Number(id.slice(1))-1]):id[0]==="c"&&chemicals[Number(id.slice(1))]?compoundCard(chemicals[Number(id.slice(1))],Number(id.slice(1))):"").join("")||'<p class="empty">'+tr("Tap a star in the library to save a card.","कार्ड सहेजने के लिए तारे पर टैप करें।")+'</p>'}
function showOrgan(){const o=bodySystems[activeOrgan];$$("[data-organ]").forEach(b=>{b.classList.toggle("active",Number(b.dataset.organ)===activeOrgan);b.textContent=bodySystems[Number(b.dataset.organ)][lang==="hi"?1:0]});byId("organDetail").innerHTML='<strong>'+o[lang==="hi"?1:0]+'</strong><p>'+tr(o[2],organHi[activeOrgan][0])+'</p><p><b>'+tr("Safety","सुरक्षा")+':</b> '+tr(o[3],organHi[activeOrgan][1])+'</p>'}
$$("[data-organ]").forEach(b=>b.onclick=()=>{activeOrgan=Number(b.dataset.organ);showOrgan()});
function renderBodyChemistry(){
 const select=byId("bodyChemistrySelect"),v=select.value||"0";select.innerHTML=bodyChemistry.map((item,i)=>'<option value="'+i+'">'+escapeHtml(item[lang])+'</option>').join("");select.value=v;
 const item=bodyChemistry[Number(select.value)];byId("bodyChemistryDetail").textContent=tr(item.enText,item.hiText);$$("[data-organ]").forEach(x=>x.classList.toggle("chem-linked",item.organs.includes(Number(x.dataset.organ))));
}
byId("bodyChemistrySelect").onchange=renderBodyChemistry;
const weights=Object.fromEntries(elements.map(e=>[e[0],e[3]]));
byId("calcMolarity").onclick=()=>{const n=Number(byId("moles").value),v=Number(byId("volume").value);byId("molarityResult").textContent=byId("moles").value!==""&&Number.isFinite(n)&&n>=0&&Number.isFinite(v)&&v>0&&Number.isFinite(n/v)?(n/v).toPrecision(5)+" mol/L":tr("Enter a nonnegative amount and positive volume.","सही मात्रा और आयतन भरें।")};
byId("calcMass").onclick=()=>{try{byId("massResult").textContent=ChemCore.formulaMass(byId("formula").value,weights).toFixed(3)+" g/mol (approx.)"}catch(e){byId("massResult").textContent=e.message}};
let question=null,answered=false,conceptIndex=0,comparisonIndex=Math.floor(Math.random()*13806),symbolIndex=0,packIndex=0;
function compare(a,b){return [tr("Which has the greater atomic number?","किसका परमाणु क्रमांक अधिक है?"),[elementName(elements[a-1]),elementName(elements[b-1])],a>b?0:1,elements[a-1][0]+" = "+a+"; "+elements[b-1][0]+" = "+b]}
function symbol(n){const el=elements[n-1];let ops=[el[0],elements[(n+31)%118][0],elements[(n+67)%118][0],elements[(n+91)%118][0]];const shift=n%4;ops=[...ops.slice(shift),...ops.slice(0,shift)];return [tr("What is the symbol for ","किसका प्रतीक है: ")+elementName(el)+"?",ops,ops.indexOf(el[0]),el[1]+" = "+el[0]]}
function chooseQuestion(){const mode=byId("quizMode").value;if(mode==="comparison"){let p=ChemCore.comparisonPair(comparisonIndex++%13806);return compare(...p)}if(mode==="symbols")return symbol(symbolIndex++%118+1);if(mode==="pack"){if(!pack)return null;let q=pack.questions[packIndex++%pack.questions.length];return q.type==="symbol"?symbol(q.atomicNumber):compare(q.atomicNumber,q.otherAtomicNumber)}let q=baseQuestions[conceptIndex++%baseQuestions.length];return [q[lang==="hi"?1:0],q[2],q[3],q[4]]}
function showQuestion(reuse=false){if(!reuse){question=chooseQuestion();answered=false}const card=byId("quizCard");if(!question){card.innerHTML='<p class="empty">'+tr("Import a study pack in Updates first.","पहले अपडेट में अध्ययन पैक आयात करें।")+'</p>';return}card.innerHTML='<h2>'+escapeHtml(question[0])+'</h2>'+question[1].map((x,i)=>'<button class="quiz-option" data-answer="'+i+'">'+escapeHtml(x)+'</button>').join("")+'<div id="quizFeedback" aria-live="polite"></div>';if(reuse&&answered){showQuestion(false)}}
byId("quizMode").onchange=()=>showQuestion();byId("quizCard").onclick=e=>{if(e.target.id==="nextQ"){showQuestion();return}let b=e.target.closest("[data-answer]");if(!b||answered||!question)return;answered=true;let i=Number(b.dataset.answer),ok=i===question[2];score.answered++;if(ok){score.correct++;score.xp+=10}write("chemScore",score);updateScore();$$(".quiz-option").forEach(x=>{x.disabled=true;if(Number(x.dataset.answer)===question[2])x.classList.add("ok");else if(x===b)x.classList.add("wrong")});byId("quizFeedback").innerHTML='<div class="result"><b>'+tr(ok?"Correct! +10 XP":"Not quite.",ok?"सही! +10 XP":"फिर अभ्यास करें।")+'</b><p>'+escapeHtml(question[3])+'</p></div><button class="primary" id="nextQ">'+tr("Next question","अगला प्रश्न")+'</button>'};
function packStatus(){byId("packStatus").textContent=pack?tr("Study pack","अध्ययन पैक")+" v"+pack.version+" · "+pack.questions.length+" "+tr("questions","प्रश्न"):tr("No imported study pack. Built-in content is available offline.","कोई बाहरी पैक नहीं। मूल सामग्री ऑफलाइन उपलब्ध है।")}
byId("packFile").onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>250000)throw Error("Pack exceeds 250 KB");let p=ChemCore.validatePack(JSON.parse(await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error("Could not read study pack"));reader.readAsText(file)})));if(pack&&p.version<=pack.version)throw Error("Choose a newer pack version");if(!write("chemStudyPack",p))throw Error("Could not save pack");pack=p;packIndex=0;packStatus();if(byId("quizMode").value==="pack")showQuestion();byId("importStatus").textContent=tr("Pack imported successfully.","पैक आयात हो गया।")}catch(err){byId("importStatus").textContent=err.message}finally{byId("packFile").value=""}};
byId("clearPack").onclick=()=>{if(!write("chemStudyPack",null)){byId("importStatus").textContent="Could not remove pack";return}pack=null;packStatus();if(byId("quizMode").value==="pack")showQuestion();byId("importStatus").textContent=tr("Imported pack removed.","पैक हटा दिया गया।")};
function renderReactions(){
 const list=byId("reactionList");
 list.innerHTML=reactionRecords.map(r=>'<article class="list-item"><div class="item-head"><h3>'+escapeHtml(tr(r.name,r.namesHi))+'</h3></div><span class="pill">'+escapeHtml(r.type)+'</span><p><b>'+tr("Equation","समीकरण")+':</b> '+escapeHtml(r.equation)+'</p><p><b>'+tr("Observation","अवलोकन")+':</b> '+escapeHtml(tr(r.observation,r.observationHi))+'</p><p>'+escapeHtml(tr(r.note,r.noteHi))+'</p></article>').join("")+
 reactionConcepts.map(r=>'<article class="list-item"><h3>'+escapeHtml(r[0])+'</h3><span class="pill">'+escapeHtml(r[1])+'</span><p><b>'+tr("Observation","अवलोकन")+':</b> '+escapeHtml(r[2])+'</p><p>'+escapeHtml(r[3])+'</p></article>').join("");
}
function findReaction(){
 const a=byId("reactionA").value.trim(),b=byId("reactionB").value.trim(),out=byId("reactionMatch");
 if(!a||!b){out.textContent=tr("Enter both substances. This lookup only checks curated examples.","दोनों पदार्थ भरें। यह खोज केवल चुने हुए उदाहरण जाँचती है।");return}
 const key=s=>normal(s).replace(/\s+/g,"");
 const has=(aliases,value)=>aliases.some(x=>key(x)===key(value));
 const match=reactionRecords.find(r=>(has(r.a,a)&&has(r.b,b))||(has(r.a,b)&&has(r.b,a)));
 if(!match){out.textContent=tr("No verified entry for this exact pair in the current reference set. Result: unknown / insufficient data — not proof that no reaction occurs. Never mix unknown chemicals.","इस सटीक जोड़ी के लिए वर्तमान संदर्भ संग्रह में सत्यापित प्रविष्टि नहीं है। परिणाम: अज्ञात / अपर्याप्त जानकारी — इसका अर्थ यह नहीं कि अभिक्रिया नहीं होती। अज्ञात रसायन कभी न मिलाएँ।");return}
 out.innerHTML='<strong>'+escapeHtml(tr(match.name,match.namesHi))+'</strong><p><b>'+tr("Equation","समीकरण")+':</b> '+escapeHtml(match.equation)+'</p><p><b>'+tr("Observation","अवलोकन")+':</b> '+escapeHtml(tr(match.observation,match.observationHi))+'</p><p>'+escapeHtml(tr(match.note,match.noteHi))+'</p>';
}
byId("findReaction").onclick=findReaction;
const simDone=new Set(read("chemSimDone",[]));
function simChoices(){
 const seen=new Set(),out=[];
 reactionRecords.forEach(r=>[r.a,r.b].forEach(a=>{
  const value=a[0],k=normal(value);if(seen.has(k))return;seen.add(k);
  const formula=a.length>1?a[a.length-1]:"";
  out.push({value,label:formula&&formula.toLowerCase()!==value.toLowerCase()?value+" · "+formula:value});
 }));
 // Offer every real compound reference in the offline library; only curated reaction pairs return a reaction result.
 chemicals.filter(c=>c[2]!=="Dipeptide (formula model)").forEach(c=>{
  const value=c[0],k=normal(value);if(seen.has(k))return;seen.add(k);
  out.push({value,label:value+" · "+c[1]});
 });
 return out;
}
function renderSimulator(){
 const choices=simChoices(),a=byId("simA"),b=byId("simB");
 const oldA=a.value,oldB=b.value;
 const opts=choices.map(x=>'<option value="'+escapeHtml(x.value)+'">'+escapeHtml(x.label)+'</option>').join("");
 a.innerHTML=opts;b.innerHTML=opts;
 a.value=choices.some(x=>x.value===oldA)?oldA:(choices[0]?.value||"");
 b.value=choices.some(x=>x.value===oldB)?oldB:(choices[1]?.value||choices[0]?.value||"");
 if(byId("simProgress"))byId("simProgress").textContent=simDone.size+" / "+reactionRecords.length;
 if(byId("simProgressBar"))byId("simProgressBar").style.width=(simDone.size/reactionRecords.length*100)+"%";
 if(byId("simLevel"))byId("simLevel").textContent=String(Math.min(8,Math.floor(simDone.size/2)+1)).padStart(2,"0");
}
function runSimulation(){
 if(!window.Chem3D||!window.Chem3D.ready()){
  byId("simFeedback").textContent=tr("Add Substance A and B to the 3D beaker before running.","चलाने से पहले पदार्थ A और B को 3D बीकर में डालें।");return;
 }
 const av=byId("simA").value,bv=byId("simB").value;
 const match=reactionRecords.find(r=>(r.a.some(x=>normal(x)===normal(av))&&r.b.some(x=>normal(x)===normal(bv)))||(r.a.some(x=>normal(x)===normal(bv))&&r.b.some(x=>normal(x)===normal(av))));
 const result=byId("simResult"),eq=byId("simEquation"),stage=byId("beakerStage"),liquid=byId("beakerLiquid"),bubbles=byId("beakerBubbles");
 if(!match){
  byId("simFeedback").textContent=tr("No verified simulation is available for this pair. This means unknown, not 'no reaction'.","इस जोड़ी का सत्यापित सिमुलेशन उपलब्ध नहीं है। इसका अर्थ अज्ञात है, 'कोई अभिक्रिया नहीं' नहीं।");
  result.textContent=tr("No verified result. Choose a listed lab mission instead; never mix unknown chemicals.","सत्यापित परिणाम नहीं। सूची में दिया लैब मिशन चुनें; अज्ञात रसायन कभी न मिलाएँ।");
  eq.textContent="—";stage.className="beaker-stage beaker-stage-3d";if(liquid)liquid.className="beaker-liquid";if(bubbles)bubbles.innerHTML="";byId("beakerCaption").textContent=tr("No verified model","सत्यापित मॉडल नहीं");window.Chem3D?.reset();return;
 }
 const idx=reactionRecords.indexOf(match);window.Chem3D?.run(match);simDone.add(idx);write("chemSimDone",[...simDone]);renderSimulator();
 const kind=match.type.toLowerCase().replace(/[^a-z]+/g,"-");
 stage.className="beaker-stage beaker-stage-3d effect-"+kind+" running";
 if(liquid)liquid.className="beaker-liquid";if(bubbles)bubbles.innerHTML=match.type==="Gas evolution"?Array.from({length:9},(_,i)=>'<i style="--n:'+i+'"></i>').join(""):"";
 byId("beakerCaption").textContent=tr(match.type,match.type==="Gas evolution"?"गैस बनना":match.type==="Precipitation"?"अवक्षेपण":match.type==="Neutralization"?"उदासीनीकरण":match.type==="Oxidation"?"ऑक्सीकरण":match.type);
 byId("simFeedback").textContent=tr("Simulation complete · Lab mission saved on this device.","सिमुलेशन पूरा · लैब मिशन इस डिवाइस पर सहेजा गया।");
 result.textContent=tr(match.observation,match.observationHi);eq.textContent=match.equation;byId("addSimA").classList.add("added");byId("addSimB").classList.add("added");
}
function resetSimulator(message=true){
 window.Chem3D?.reset();
 byId("beakerStage").className="beaker-stage beaker-stage-3d";
 byId("beakerCaption").textContent=tr("Drag to rotate · Pinch to zoom","घुमाने के लिए खींचें · ज़ूम के लिए पिंच करें");
 byId("simResult").textContent=tr("Beaker cleared. Add both substances to begin a new experiment.","बीकर खाली है। नया प्रयोग शुरू करने के लिए दोनों पदार्थ डालें।");
 byId("simEquation").textContent="—";
 byId("simFeedback").textContent=message?tr("Beaker emptied. Select and add substances again.","बीकर खाली किया गया। पदार्थ चुनकर फिर डालें।"):"";
 byId("addSimA").classList.remove("added");
 byId("addSimB").classList.remove("added");
}
byId("addSimA").addEventListener("click",()=>byId("addSimA").classList.add("added"));
byId("addSimB").addEventListener("click",()=>byId("addSimB").classList.add("added"));
byId("simA").addEventListener("change",()=>resetSimulator(false));
byId("simB").addEventListener("change",()=>resetSimulator(false));
byId("addSimA").addEventListener("click",()=>{window.Chem3D?.add("A");byId("addSimA").classList.add("added");byId("simFeedback").textContent=tr("Substance A added to the 3D beaker.","पदार्थ A को 3D बीकर में डाल दिया गया।")});
byId("addSimB").addEventListener("click",()=>{window.Chem3D?.add("B");byId("addSimB").classList.add("added");byId("simFeedback").textContent=tr("Substance B added to the 3D beaker.","पदार्थ B को 3D बीकर में डाल दिया गया।")});
byId("resetBeaker").onclick=()=>resetSimulator(true);
byId("runSimulation").onclick=runSimulation;

function applyLanguage(){document.documentElement.lang=lang;$$("[data-en][data-hi]").forEach(x=>x.textContent=x.dataset[lang]);$$("[data-placeholder-hi]").forEach(x=>{if(!x.dataset.placeholderEn)x.dataset.placeholderEn=x.placeholder;x.placeholder=lang==="hi"?x.dataset.placeholderHi:x.dataset.placeholderEn});byId("language").textContent=lang==="hi"?"English":"हिंदी";renderCategory();renderElementFilters();renderElements();renderElementDetail();renderChemicals();renderSaved();renderReactions();renderSimulator();showOrgan();renderBodyChemistry();packStatus();updateScore();showQuestion()}
byId("language").onclick=()=>{lang=lang==="en"?"hi":"en";write("chemLang",lang);applyLanguage()};
byId("compoundCount").textContent=chemicals.length;applyLanguage();

/* Additional classroom calculators (mathematical only). */
byId("calcNormality").onclick=()=>{
 const m=Number(byId("normalM").value),n=Number(byId("normalN").value);
 byId("normalityResult").textContent=byId("normalM").value!==""&&byId("normalN").value!==""&&Number.isFinite(m)&&Number.isFinite(n)&&m>=0&&Number.isInteger(n)&&n>0?(m*n).toPrecision(6)+" N":tr("Enter a nonnegative molarity and positive integer n-factor.","सही मोलरता और धनात्मक पूर्णांक n-factor भरें।");
};
byId("calcDilution").onclick=()=>{
 const ids=["dC1","dV1","dC2","dV2"], vals=ids.map(id=>byId(id).value.trim()===""?null:Number(byId(id).value));
 const missing=vals.map((v,i)=>v===null?i:-1).filter(i=>i>=0);
 if(missing.length!==1||vals.some(v=>v!==null&&(!Number.isFinite(v)||v<=0))){byId("dilutionResult").textContent=tr("Enter exactly three positive values and leave one field blank.","ठीक तीन धनात्मक मान भरें और एक खाली छोड़ें।");return}
 const [c1,v1,c2,v2]=vals, k=missing[0];let answer;
 if(k===0)answer=c2*v2/v1;else if(k===1)answer=c2*v2/c1;else if(k===2)answer=c1*v1/v2;else answer=c1*v1/c2;
 if(!Number.isFinite(answer)||answer<=0){byId("dilutionResult").textContent=tr("Could not calculate a valid value.","मान की गणना नहीं हो सकी।");return}
 byId(ids[k]).value=Number(answer.toPrecision(7));
 byId("dilutionResult").textContent=ids[k].toUpperCase()+" = "+answer.toPrecision(6);
};

// The native Android bridge only downloads a bounded data-only JSON pack over HTTPS.
// Both imported and downloaded records pass the same strict schema validator.
const onlineButton=byId("checkPack"),autoPack=byId("autoPack"),onlineStatus=byId("onlinePackStatus");
autoPack.checked=read("chemAutoPack",false)===true;
autoPack.onchange=()=>write("chemAutoPack",autoPack.checked);
let packCheckTimer=null;
function checkOnlinePack(){
 if(!window.AppUpdates||typeof window.AppUpdates.checkForUpdates!=="function"){
  onlineStatus.textContent=tr("Online updates are available in the Android app.","ऑनलाइन अपडेट Android ऐप में उपलब्ध हैं।");return;
 }
 if(onlineButton.disabled)return;
 onlineButton.disabled=true;onlineStatus.textContent=tr("Checking…","जाँच हो रही है…");
 clearTimeout(packCheckTimer);packCheckTimer=setTimeout(()=>{onlineButton.disabled=false;onlineStatus.textContent=tr("Connection timed out. Offline content is unchanged.","समय सीमा समाप्त। ऑफलाइन सामग्री सुरक्षित है।")},30000);
 try{window.AppUpdates.checkForUpdates()}catch(e){clearTimeout(packCheckTimer);onlineButton.disabled=false;onlineStatus.textContent=tr("Update check unavailable.","अपडेट जाँच उपलब्ध नहीं है।")}
}
window.onStudyPack=(raw,error)=>{
 clearTimeout(packCheckTimer);onlineButton.disabled=false;
 if(error||typeof raw!=="string"){onlineStatus.textContent=tr("Could not connect. Offline content is unchanged.","कनेक्शन नहीं हो सका। ऑफलाइन सामग्री सुरक्षित है।");return}
 try{
  const p=ChemCore.validatePack(JSON.parse(raw));
  if(pack&&p.version<=pack.version){onlineStatus.textContent=tr("Study pack is up to date.","अध्ययन पैक नवीनतम है।");return}
  if(!write("chemStudyPack",p))throw Error("Could not save pack");
  pack=p;packIndex=0;packStatus();if(byId("quizMode").value==="pack")showQuestion();
  onlineStatus.textContent=tr("Study pack installed: ","अध्ययन पैक इंस्टॉल: ")+"v"+p.version+" · "+p.questions.length+" "+tr("questions","प्रश्न");
 }catch(e){onlineStatus.textContent=tr("Invalid update. Offline content is unchanged.","अमान्य अपडेट। ऑफलाइन सामग्री सुरक्षित है।")}
};
onlineButton.onclick=checkOnlinePack;
if(autoPack.checked)checkOnlinePack();
