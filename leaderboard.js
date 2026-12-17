/* Toast Jump – Bestenliste
   Standard: lokal im Browser (localStorage), Top 25 Zeiten pro Level auf diesem Gerät.
   Optional: Setze LB_API auf die Adresse deines eigenen Servers, dann wird eine gemeinsame Bestenliste benutzt.
     GET  {LB_API}/top?level=3   ->  [{"n":"Name","t":53400}, ...]   (sortiert, schnellste Zeit zuerst, t in ms)
     POST {LB_API}/score         ->  {"level":3,"n":"Name","t":53400,"p":"spieler-id"}                         */
const LB_API="";
const LB_KEY="toastjump.lb.v1";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lbLocal={
  all(){try{return JSON.parse(localStorage.getItem(LB_KEY))||{}}catch(e){return{}}},
  top(i){return(this.all()[i+1]||[]).slice(0,25)},
  add(i,e){const a=this.all(),l=a[i+1]||[];l.push(e);l.sort((x,y)=>x.t-y.t);a[i+1]=l.slice(0,25);try{localStorage.setItem(LB_KEY,JSON.stringify(a))}catch(x){}}
};
async function lbRemote(i){const r=await fetch(LB_API+"/top?level="+(i+1));if(!r.ok)throw new Error("lb");return await r.json()}
async function submitTime(i,t){
  const e={n:S.name,t:Math.round(t),d:Date.now(),p:S.pid},top=lbLocal.top(i),isNew=!top.length||e.t<top[0].t;
  lbLocal.add(i,e);
  if(LB_API){try{await fetch(LB_API+"/score",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({level:i+1,n:e.n,t:e.t,p:e.p})})}catch(x){}}
  return isNew?"new":"keep";
}
async function board(i){
  S.lbLv=i;
  show('<div class="box lbs"><h1>🏆 Leaderboard</h1><div class="chips">'+LV.map((_,j)=>'<button class="chip'+(j==i?' on':'')+'" data-l="'+j+'">'+(j+1)+'</button>').join("")+'</div><p class="lbh">Level '+(i+1)+' · Top 25 nach Zeit'+(LB_API?'':' · dieses Gerät')+'</p><div class="rows" id="rows">Lädt…</div><button class="go alt" id="bk">Zurück</button></div>');
  document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>board(+b.dataset.l));
  $("bk").onclick=menu;
  const on=document.querySelector(".chip.on");if(on&&on.scrollIntoView)on.scrollIntoView({block:"nearest",inline:"center"});
  const rows=$("rows");let list;
  try{list=LB_API?await lbRemote(i):lbLocal.top(i)}catch(e){list=lbLocal.top(i)}
  if(S.lbLv!==i)return;
  if(!list.length){rows.textContent="Noch keine Zeiten. Schaffe das Level, um dich einzutragen!";return}
  rows.innerHTML=list.slice(0,25).map((d,k)=>'<div class="row'+(d.p==S.pid||d.n==S.name?' me':'')+'"><span class="rk">'+(k<3?["🥇","🥈","🥉"][k]:k+1)+'</span><span class="nm">'+esc(d.n)+'</span><span class="tm">'+fmt(d.t)+'</span></div>').join("");
}
