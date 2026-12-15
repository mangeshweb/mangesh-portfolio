/* ===== EDIT HERE: all content lives in these data blocks ===== */
var CFG={resume:"https://drive.google.com/file/d/1nYe8xHGQrRTK5A9o8zDbkUG69S52XVG-/view?usp=sharing",email:"mangeshwaghmare69@gmail.com"};
var PLACEHOLDER="Project description to be added. Edit this text in the projects list.";
var PROJECTS=[
{n:"Abhishek Vidyalaya Junior College",u:"https://abhishekvidyalayajrcollege.in/",t:"scratch",tags:["WordPress","Responsive"],d:"Website for a junior college, built from scratch. "+PLACEHOLDER},
{n:"VAKILKAAM",u:"https://vakilkaam.in/",t:"scratch",tags:["WordPress","Responsive"],d:"Built from scratch. "+PLACEHOLDER},
{n:"Niryanta Exim",u:"https://niryantaexim.com/",t:"scratch",tags:["WordPress","Business website"],d:"Business website built from scratch. "+PLACEHOLDER},
{n:"Exeleon Magazine",u:"https://exeleonmagazine.com/",t:"collab"},
{n:"Exeleon Women",u:"https://exeleonwomen.com/",t:"collab"},
{n:"Exeleon Fitness",u:"https://exeleonfitness.com/",t:"collab"},
{n:"Bhavans Middle East",u:"https://bhavansmiddleeast.com/",t:"collab"},
{n:"JSS International School Dubai",u:"https://jssisdubai.com/",t:"collab"},
{n:"PSSMB Kindergarten",u:"https://kg.pssmb.com/",t:"collab"},
{n:"Bhavans Al Ain",u:"https://bhavansalain.com/",t:"collab"},
{n:"Bhavans Dubai",u:"https://www.bhavansdubai.com/",t:"collab"}];
var SKILLS=[["🖥","Frontend Development",["HTML5","CSS3","JavaScript","Responsive Web Design","React (learning)"]],
["🧩","WordPress Development",["WordPress","Custom Post Types","Custom Fields","Elementor","Theme Customization","Plugin Customization","WooCommerce"]],
["🗄","Backend and Database",["PHP","MySQL","REST APIs"]],
["🛠","Tools and Workflow",["Git","GitHub","VS Code","Figma","Chrome DevTools"]]];
var SERVICES=[["WordPress Website Development","Fast, maintainable WordPress sites."],["Custom Website Development","Tailored sites built around your requirements."],["Business and Corporate Websites","Clear, professional sites for companies."],["Responsive Website Design","Layouts that work on phones, tablets and desktops."],["WordPress Theme Customization","Adapting themes to your brand and needs."],["Website Redesign","Refreshing outdated sites."],["Website Maintenance","Updates, fixes and ongoing care."],["Website Speed Optimization","Faster loading and smoother browsing."],["Landing Page Development","Focused pages that drive enquiries."]];
/* ===== end of editable content ===== */
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
document.querySelectorAll(".resume").forEach(function(a){a.href=CFG.resume});
$("#em").href="mailto:"+CFG.email;
$("#yr").textContent=new Date().getFullYear();
$("#sk").innerHTML=SKILLS.map(function(s){return '<div class="card skill"><span class="ico">'+s[0]+'</span><h3>'+s[1]+'</h3><ul>'+s[2].map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ul></div>"}).join("");
$("#sv").innerHTML=SERVICES.map(function(s){return '<div class="card"><h3>'+s[0]+"</h3><p>"+s[1]+"</p></div>"}).join("");
function card(p,i){var sc=p.t==="scratch";return '<button class="card proj" data-i="'+i+'" data-t="'+p.t+'"><div class="shot"><span>'+esc(p.n)+'</span></div><div class="pb"><span class="badge'+(sc?" s":"")+'">'+(sc?"Built from scratch":"Contributed to")+"</span><h3>"+esc(p.n)+"</h3><p>"+esc(p.d||"Contribution details to be added.")+"</p></div></button>"}
$("#g1").innerHTML=PROJECTS.map(function(p,i){return p.t==="scratch"?card(p,i):""}).join("");
$("#g2").innerHTML=PROJECTS.map(function(p,i){return p.t==="collab"?card(p,i):""}).join("");
var dg=$("#dg");
document.querySelectorAll(".proj").forEach(function(b){b.onclick=function(){var p=PROJECTS[b.dataset.i];
$("#dt").textContent=p.n;$("#db").textContent=p.t==="scratch"?"Built from scratch":"Contributed to (not solely developed by me)";$("#db").className="badge"+(p.t==="scratch"?" s":"");
$("#dd").textContent=p.d||"Details of my contribution to be added.";$("#dtg").textContent=p.tags?"Tech: "+p.tags.join(", "):"";$("#dl").href=p.u;dg.showModal()}});
$("#dc").onclick=function(){dg.close()};
dg.addEventListener("click",function(e){if(e.target===dg)dg.close()});
document.querySelectorAll("#fl button").forEach(function(b){b.onclick=function(){
document.querySelectorAll("#fl button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
var f=b.dataset.f;document.querySelectorAll(".proj").forEach(function(c){c.style.display=(f==="all"||c.dataset.t===f)?"":"none"});
document.querySelectorAll("[data-sec]").forEach(function(h){h.style.display=(f==="all"||h.dataset.sec===f)?"":"none"});
$("#g1").style.display=(f==="collab")?"none":"";$("#g2").style.display=(f==="scratch")?"none":""}});
$("#bg").onclick=function(){var o=$("#lk").classList.toggle("open");$("#bg").setAttribute("aria-expanded",o)};
document.querySelectorAll("#lk a").forEach(function(a){a.addEventListener("click",function(){$("#lk").classList.remove("open")})});
$("#top").onclick=function(){scrollTo({top:0,behavior:"smooth"})};
addEventListener("scroll",function(){$("#top").classList.toggle("on",scrollY>600)});
$("#cf").addEventListener("submit",function(e){e.preventDefault();var f=e.target;
if(!f.n.value.trim()||!f.e.value.trim()||!f.s.value.trim()||!f.m.value.trim()){$("#note").textContent="Please fill in every field.";return}
location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent(f.s.value)+"&body="+encodeURIComponent(f.m.value+"\n\n"+f.n.value+" ("+f.e.value+")");
$("#note").textContent="Opening your email app. If nothing opens, use WhatsApp or call instead."});
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});document.querySelectorAll(".rv").forEach(function(el){io.observe(el)})}else{document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")})}


/* ---- dynamic layer ---- */
(function(){
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,TOUCH=matchMedia("(hover:none)").matches,root=document.documentElement;
var cv=$("#cv"),cx=cv.getContext&&cv.getContext("2d"),P=[],mx=-999,my=-999,col="#536DFE",run=true;
function accent(){col=getComputedStyle(root).getPropertyValue("--acc").trim()||col}
var th=$("#th");
function setT(t){root.setAttribute("data-theme",t);th.textContent=t==="dark"?"☀":"☾";try{localStorage.setItem("theme",t)}catch(e){}accent()}
var sv=null;try{sv=localStorage.getItem("theme")}catch(e){}
setT(sv||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));
th.onclick=function(){setT(root.getAttribute("data-theme")==="dark"?"light":"dark")};
var pg=$("#prog");
addEventListener("scroll",function(){pg.style.width=(scrollY/Math.max(1,root.scrollHeight-innerHeight)*100)+"%"},{passive:true});
function typer(el,list,pre,sp){var i=0,c=0,d=false;(function t(){var w=list[i];c+=d?-1:1;el.textContent=pre+w.slice(0,c);var ms=d?sp/2:sp;if(!d&&c===w.length){d=true;ms=1500}else if(d&&c===0){d=false;i=(i+1)%list.length;ms=350}setTimeout(t,ms)})()}
if(RM){$("#tw").textContent="$ npm run build"}else{
typer($("#role"),["Web Developer","WordPress Developer","Frontend Developer"],"",90);
typer($("#tw"),["npm run build","git commit -m \"ship it\"","wp theme activate custom","php -l functions.php"],"$ ",70)}
if(cx&&!RM){
function size(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;P=[];var n=Math.min(90,Math.round(cv.width*cv.height/14000));for(var i=0;i<n;i++)P.push({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5})}
size();addEventListener("resize",size);
var hero=$("#home");
hero.addEventListener("mousemove",function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
hero.addEventListener("mouseleave",function(){mx=my=-999});
new IntersectionObserver(function(e){run=e[0].isIntersecting}).observe(hero);
(function frame(){requestAnimationFrame(frame);if(!run)return;var w=cv.width,h=cv.height;cx.clearRect(0,0,w,h);cx.fillStyle=cx.strokeStyle=col;
for(var i=0;i<P.length;i++){var p=P[i],dx=mx-p.x,dy=my-p.y,dm=Math.sqrt(dx*dx+dy*dy);
if(dm<160){p.x+=dx*.004;p.y+=dy*.004}
p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
cx.globalAlpha=.6;cx.beginPath();cx.arc(p.x,p.y,1.8,0,6.283);cx.fill();
for(var j=i+1;j<P.length;j++){var q=P[j],ax=p.x-q.x,ay=p.y-q.y,d=Math.sqrt(ax*ax+ay*ay);if(d<110){cx.globalAlpha=(1-d/110)*.3;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}
cx.globalAlpha=1})()}
if(!RM&&"IntersectionObserver" in window){
var ro=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var el=x.target;el.classList.add("in");ro.unobserve(el);setTimeout(function(){el.classList.remove("rv");el.style.transitionDelay=""},1300)}})},{threshold:.1});
document.querySelectorAll(".card,.step,.chips li,.about h2,#projects h2,.filters").forEach(function(el,i){el.classList.add("rv");el.style.transitionDelay=(i%6)*80+"ms";ro.observe(el)})}
if(!TOUCH&&!RM){
document.querySelectorAll(".card").forEach(function(c){
c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty("--mx",x+"px");c.style.setProperty("--my",y+"px");c.style.transform="perspective(800px) rotateX("+((.5-y/r.height)*6)+"deg) rotateY("+((x/r.width-.5)*8)+"deg) translateY(-4px)"});
c.addEventListener("mouseleave",function(){c.style.transform=""})});
document.querySelectorAll(".btn").forEach(function(b){
b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.15)+"px,"+((e.clientY-r.top-r.height/2)*.25)+"px)"});
b.addEventListener("mouseleave",function(){b.style.transform=""})})}
var lk={};document.querySelectorAll('#lk a[href^="#"]').forEach(function(a){lk[a.getAttribute("href").slice(1)]=a});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)for(var k in lk)lk[k].classList.toggle("act",k===e.target.id)})},{rootMargin:"-45% 0px -50% 0px"});
Object.keys(lk).forEach(function(id){var s=document.getElementById(id);if(s)so.observe(s)});
$("#q").addEventListener("input",function(){var v=this.value.toLowerCase().trim(),n=0;document.querySelectorAll(".proj").forEach(function(c){var m=!v||c.textContent.toLowerCase().indexOf(v)>-1;c.classList.toggle("nomatch",!m);if(m&&c.style.display!=="none")n++});$("#empty").hidden=n>0});
})();
