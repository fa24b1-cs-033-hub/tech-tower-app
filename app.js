function get(k,f){try{return JSON.parse(localStorage.getItem(k))||f}catch(e){return f}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert("Storage is not available")}}
var state={budget:get("tt_budget",250000),sel:get("tt_sel",{}),saved:get("tt_saved",[]),custom:get("tt_custom",[])};
function allParts(){return PARTS.concat(state.custom)}
function partById(id){return allParts().find(function(p){return p.id===id})||null}
function fmt(n){return "PKR "+Math.round(n).toLocaleString("en-US")}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function count(){return CATS.filter(function(c){return partById(state.sel[c.id])}).length}
function $(i){return document.getElementById(i)}
function link(h,t){return '<a class="btn" href="#'+h+'">'+t+'</a>'}
function card(t,s,c){return '<div class="card '+(c||"")+'">'+t+(s?'<small>'+s+'</small>':'')+'</div>'}
function go(h){location.hash=h}
function setSel(s){state.sel=Object.assign({},s);put("tt_sel",state.sel);go("summary")}
var screens={
welcome:["TechTower",function(){return '<div class="splash"><img src="icon-192.png" alt=""><h2>TechTower</h2><p>Plan your PC within your budget.</p>'+link("home","Get started")+'</div>'}],
home:["Home",function(){return '<label>Your budget: <b id="bv">'+fmt(state.budget)+'</b></label><input type="range" id="budget" min="50000" max="500000" step="5000" value="'+state.budget+'"><p id="tier">'+tierFor(state.budget).name+'</p>'+link("builder","Start building")+link("prebuilt","See pre-built PCs")+link("add","Add custom part")}],
builder:["PC Builder",function(){return '<p>'+count()+' of 7 parts selected</p>'+CATS.map(function(c){var p=partById(state.sel[c.id]);return '<a class="card" href="#parts/'+c.id+'">'+c.label+' ›<small>'+(p?esc(p.name)+" • "+fmt(p.price):"Tap to choose")+'</small></a>'}).join("")+link("summary","View summary")}],
parts:["Choose part",function(cat){return allParts().filter(function(p){return p.cat===cat}).map(function(p){return '<button class="card '+(state.sel[cat]===p.id?"sel":"")+'" data-pick="'+esc(p.id)+'">'+esc(p.name)+'<small>'+esc(p.specs)+'</small><b>'+fmt(p.price)+'</b></button>'}).join("")}],
summary:["Build summary",function(){var t=totalOf(state.sel),r=state.budget-t;return CATS.map(function(c){var p=partById(state.sel[c.id]);return card(c.label,p?esc(p.name):"Not selected")}).join("")+card("Total <b>"+fmt(t)+"</b>",(r<0?"Over budget by ":"Remaining ")+fmt(Math.abs(r)),r<0?"err":"")+link("check","Check compatibility")+link("fps","Estimate FPS")+'<input id="name" placeholder="Build name" maxlength="40"><button class="btn" id="save">Save build</button><button class="btn" id="clear">Clear build</button>'}],
check:["Compatibility",function(){var a=checkCompat(state.sel);if(!count())return card("No parts selected yet")+link("builder","Choose parts");return (a.length?a.map(function(x){return card(esc(x.msg),"",x.sev)}).join(""):card("✓ No compatibility issues found"))+link("summary","Back to summary")}],
fps:["FPS estimate",function(){if(estimateFPS(state.sel,"gta")===null)return card("Select a CPU and a GPU first")+link("builder","Choose parts");return Object.keys(GAMES).map(function(k){return card(GAMES[k].label,'<span class="big">'+estimateFPS(state.sel,k)+'</span> FPS')}).join("")+'<p>Estimates at 1080p, not benchmark results.</p>'}],
prebuilt:["Pre-built PCs",function(){return PREBUILTS.map(function(b,i){return card(b.name+" <b>"+fmt(totalOf(b.parts))+"</b>",b.desc)+'<button class="btn" data-pre="'+i+'">Use '+b.name+'</button>'}).join("")}],
saved:["Saved builds",function(){return state.saved.length?state.saved.map(function(b,i){return card(esc(b.name),fmt(totalOf(b.parts)))+'<button class="btn" data-load="'+i+'">Load</button><button class="btn" data-del="'+i+'">Delete</button>'}).join(""):card("No saved builds yet")+link("builder","Build a PC")}],
add:["Add custom part",function(){return '<select id="cat">'+CATS.map(function(c){return '<option value="'+c.id+'">'+c.label+'</option>'}).join("")+'</select><input id="pn" placeholder="Part name"><input id="pp" type="number" placeholder="Price (PKR)"><input id="ps" placeholder="Details"><button class="btn" id="add">Add part</button><p>Custom parts have no compatibility data, so check them yourself.</p>'}],
about:["About",function(){return card("TechTower – PC Builder Pro","HCI and CG project by Khadeeja Tahir (FA24B1-CS-033)")+card("Prices and FPS","Sample values for demonstration. Confirm prices before buying.")}]
};
function render(){
 var h=location.hash.slice(1).split("/"),k=screens[h[0]]?h[0]:"welcome",s=screens[k];
 $("title").textContent=s[0];$("view").innerHTML=s[1](h[1]);$("view").scrollTop=0;
 $("back").hidden=k==="welcome";document.querySelector("nav").style.display=k==="welcome"?"none":"flex";
 document.querySelectorAll("nav a").forEach(function(a){a.className=a.hash==="#"+k?"on":""});
}
$("view").addEventListener("input",function(e){if(e.target.id==="budget"){state.budget=+e.target.value;put("tt_budget",state.budget);$("bv").textContent=fmt(state.budget);$("tier").textContent=tierFor(state.budget).name}});
$("view").addEventListener("click",function(e){
 var b=e.target.closest("button");if(!b)return;var d=b.dataset;
 if(d.pick){var c=partById(d.pick).cat;state.sel[c]=d.pick;put("tt_sel",state.sel);go("builder")}
 if(d.pre)setSel(PREBUILTS[d.pre].parts);
 if(d.load)setSel(state.saved[d.load].parts);
 if(d.del){state.saved.splice(d.del,1);put("tt_saved",state.saved);render()}
 if(b.id==="clear"){state.sel={};put("tt_sel",state.sel);render()}
 if(b.id==="save"){
  if(count()<7)return alert("Select all 7 parts first.");
  if(checkCompat(state.sel).some(function(x){return x.sev==="err"}))return alert("Fix the compatibility errors first.");
  state.saved.unshift({name:$("name").value.trim()||"My Build",parts:Object.assign({},state.sel)});put("tt_saved",state.saved);go("saved")}
 if(b.id==="add"){var n=$("pn").value.trim(),p=+$("pp").value;if(!n||!(p>0))return alert("Enter a name and price.");
  state.custom.push({id:"c"+Date.now(),cat:$("cat").value,name:n,price:p,specs:$("ps").value});put("tt_custom",state.custom);go("parts/"+$("cat").value)}
});
$("back").onclick=function(){history.length>1?history.back():go("home")};
window.onhashchange=render;render();
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js");
