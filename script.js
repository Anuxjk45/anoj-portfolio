const $=i=>document.getElementById(i),root=document.documentElement;

/* ---------- projects (yahan apne projects badlo) ---------- */
const P=[
{c:"fullstack",i:"🌱",n:"P-01",t:"VillFresh – Fresh Produce E-commerce",b:["E-commerce platform for fresh fruits and vegetables sourced from villages","Authentication, product listing, cart and order management"],g:["React.js","Node.js","Express.js","MongoDB"],d:1},
{c:"academic",i:"📊",n:"P-02",t:"Student Attendance Performance System",b:["Records student attendance and generates attendance reports","Tracks academic performance in one place"],g:["HTML","CSS","JavaScript","Database"],d:1},
{c:"web",i:"💻",n:"P-03",t:"Personal Portfolio Website",b:["Responsive site showcasing skills, education, internship and projects","Interactive grid background, light and dark themes"],g:["HTML","CSS","JavaScript"]}];
P.forEach(p=>$("projGrid").insertAdjacentHTML("beforeend",`<article class="card rv" data-c="${p.c}"><div class="pimg">${p.i}</div><div class="row"><span class="pn">${p.n}</span><span class="ar">↗</span></div><h3 style="margin-top:6px">${p.t}</h3><ul class="bl2">${p.b.map(x=>`<li>${x}</li>`).join("")}</ul><div class="tags">${p.g.map(x=>`<span>${x}</span>`).join("")}</div><p style="margin-top:16px"><a class="l" href="https://github.com/" target="_blank" rel="noopener">Source ↗</a>${p.d?'<a class="l" href="#">Live demo ↗</a>':""}</p></article>`));
$("filters").onclick=e=>{const f=e.target.dataset.f;if(!f)return;[...$("filters").children].forEach(b=>b.classList.toggle("on",b===e.target));[...$("projGrid").children].forEach(c=>c.style.display=f==="all"||c.dataset.c===f?"":"none")};

/* ---------- typing effect ---------- */
const W=["Java Developer","Web Developer","DSA Enthusiast","Problem Solver"];let wi=0,ci=0,dl=false;
(function k(){const w=W[wi];$("typing").textContent=w.slice(0,ci);if(!dl&&ci===w.length){dl=true;return setTimeout(k,1500)}if(dl&&ci===0){dl=false;wi=(wi+1)%W.length}ci+=dl?-1:1;setTimeout(k,dl?35:85)})();

/* ---------- scroll reveal + active nav ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(x=>io.observe(x));
const lk=[...document.querySelectorAll(".links a")];
document.querySelectorAll("main section").forEach(s=>{new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)lk.forEach(a=>a.classList.toggle("on",a.dataset.s===s.id))}),{rootMargin:"-45% 0px -50% 0px"}).observe(s)});

/* ---------- profile photo ---------- */
const PHOTO="me.jpg";
function setPhoto(u){if(!u)return;$("pimg").src=u;$("pimg").hidden=false;$("pin").hidden=true}setPhoto(PHOTO);

/* ===== warped grid + hexagon crosshair ===== */
const cv=$("bg"),x=cv.getContext("2d"),S=56,ST=14;let Wd,Ht,gc="59,130,246";
function size(){const d=Math.min(devicePixelRatio||1,2);Wd=innerWidth;Ht=innerHeight;cv.width=Wd*d;cv.height=Ht*d;x.setTransform(d,0,0,d,0,0)}
size();addEventListener("resize",size);
function readCol(){gc=getComputedStyle(root).getPropertyValue("--gr").trim()||gc}readCol();
let m={x:Wd*.7,y:Ht*.4},t={x:Wd*.7,y:Ht*.4},waves=[],ang=0,press=0;
addEventListener("pointermove",e=>{t.x=e.clientX;t.y=e.clientY});
addEventListener("pointerdown",e=>{if(e.target.closest("input,textarea"))return;t.x=e.clientX;t.y=e.clientY;waves.push({x:e.clientX,y:e.clientY,r:0});press=1});
addEventListener("pointerup",()=>press=0);
function warp(px,py){const dx=px-m.x,dy=py-m.y,d2=dx*dx+dy*dy,s=.4*Math.exp(-d2/36100);let ox=-dx*s,oy=-dy*s;for(const w of waves){const wx=px-w.x,wy=py-w.y,wd=Math.hypot(wx,wy)||1,e=Math.exp(-((wd-w.r)**2)/1800)*(1-w.r/720)*26;ox+=wx/wd*e;oy+=wy/wd*e}return[px+ox,py+oy]}
const pulses=[];const mk=()=>{const v=Math.random()<.5;return{v,i:Math.floor(Math.random()*((v?Wd:Ht)/S)),p:-Math.random()*400,s:2+Math.random()*3}};
for(let i=0;i<16;i++)pulses.push(mk());
let fc=0;
function frame(){
m.x+=(t.x-m.x)*.14;m.y+=(t.y-m.y)*.14;ang+=.02;if(++fc%90===0)readCol();
x.clearRect(0,0,Wd,Ht);const oy=-(scrollY*.3)%S;
x.lineWidth=1;x.strokeStyle=`rgba(${gc},.14)`;x.beginPath();
for(let g=0;g<=Wd+S;g+=S){let f=1;for(let y=-ST;y<=Ht+ST;y+=ST){const p=warp(g,y);f?x.moveTo(p[0],p[1]):x.lineTo(p[0],p[1]);f=0}}
for(let g=oy;g<=Ht+S;g+=S){let f=1;for(let X=-ST;X<=Wd+ST;X+=ST){const p=warp(X,g);f?x.moveTo(p[0],p[1]):x.lineTo(p[0],p[1]);f=0}}
x.stroke();
const gr=x.createRadialGradient(m.x,m.y,0,m.x,m.y,340);gr.addColorStop(0,`rgba(${gc},.75)`);gr.addColorStop(1,`rgba(${gc},0)`);x.strokeStyle=gr;x.stroke();
pulses.forEach((q,n)=>{q.p+=q.s;if(q.p>(q.v?Ht:Wd)+80)pulses[n]=mk();if(q.p<0)return;const a=q.v?warp(q.i*S,q.p):warp(q.p,q.i*S+oy),b=q.v?warp(q.i*S,q.p-70):warp(q.p-70,q.i*S+oy),lg=x.createLinearGradient(b[0],b[1],a[0],a[1]);lg.addColorStop(0,`rgba(${gc},0)`);lg.addColorStop(1,`rgba(${gc},1)`);x.strokeStyle=lg;x.lineWidth=2;x.beginPath();x.moveTo(b[0],b[1]);x.lineTo(a[0],a[1]);x.stroke()});
x.lineWidth=1.5;
for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.r+=9;x.strokeStyle=`rgba(${gc},${Math.max(0,.7*(1-w.r/720))})`;x.beginPath();x.arc(w.x,w.y,w.r,0,6.283);x.stroke();if(w.r>720)waves.splice(i,1)}
x.save();x.translate(m.x,m.y);x.strokeStyle=`rgba(${gc},.95)`;x.lineWidth=1.3;
x.beginPath();for(let i=0;i<6;i++){const a=ang+i*Math.PI/3;i?x.lineTo(Math.cos(a)*(20-press*5),Math.sin(a)*(20-press*5)):x.moveTo(Math.cos(a)*20,Math.sin(a)*20)}x.closePath();x.stroke();
x.beginPath();x.arc(0,0,4+press*3,0,6.283);x.stroke();
for(let k=0;k<2;k++){x.beginPath();x.arc(0,0,32,-ang*1.5+k*Math.PI,-ang*1.5+k*Math.PI+1.2);x.stroke()}
x.beginPath();[[-46,0,-38,0],[46,0,38,0],[0,-46,0,-38],[0,46,0,38]].forEach(l=>{x.moveTo(l[0],l[1]);x.lineTo(l[2],l[3])});x.stroke();
x.restore();requestAnimationFrame(frame)}
frame();

/* ---------- theme label + icon ---------- */
const TI={dark:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'};
const isDark=()=>root.dataset.theme?root.dataset.theme==="dark":!matchMedia("(prefers-color-scheme:light)").matches;
function setTI(){const d=isDark();$("ti").innerHTML=d?TI.dark:TI.light;$("tt").textContent=d?"Dark Mode":"Light Mode"}
setTI();

/* ---------- theme toggle (circle reveal) ---------- */
$("theme").onclick=e=>{const dark=root.dataset.theme?root.dataset.theme==="dark":!matchMedia("(prefers-color-scheme:light)").matches,nx=dark?"light":"dark",ap=()=>{root.dataset.theme=nx;readCol();setTI()};
if(!document.startViewTransition){ap();return}
const px=e.clientX,py=e.clientY,tr=document.startViewTransition(ap);
tr.ready.then(()=>{const r=Math.hypot(Math.max(px,innerWidth-px),Math.max(py,innerHeight-py));root.animate({clipPath:[`circle(0 at ${px}px ${py}px)`,`circle(${r}px at ${px}px ${py}px)`]},{duration:750,easing:"ease-in-out",pseudoElement:"::view-transition-new(root)"})}).catch(()=>{})};

/* ---------- menu, back-to-top, photo flip, footer year ---------- */
$("menu").onclick=()=>$("links").classList.toggle("open");$("links").onclick=()=>$("links").classList.remove("open");
addEventListener("scroll",()=>$("top").style.display=scrollY>500?"block":"none");
$("top").onclick=()=>scrollTo({top:0,behavior:"smooth"});
$("pf").onclick=()=>{$("pf").animate([{transform:"rotateY(0)"},{transform:"rotateY(360deg) scale(1.06)"},{transform:"rotateY(360deg)"}],{duration:900,easing:"ease-in-out"})};
$("yr").textContent=new Date().getFullYear();

/* ---------- contact form (email app khulega) ---------- */
$("m").oninput=()=>{const l=$("m").value.trim().length;$("cn").textContent=l+"/10+";$("sb").disabled=l<10};
$("cf").onsubmit=ev=>{ev.preventDefault();location.href="mailto:anojkrbgp00@gmail.com?subject="+encodeURIComponent("Portfolio message from "+$("n").value)+"&body="+encodeURIComponent("Name: "+$("n").value+"\nEmail: "+$("e").value+"\n\n"+$("m").value);$("fs").textContent="Opening your email app…"};