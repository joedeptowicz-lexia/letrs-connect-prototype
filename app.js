{
const {TOPICS,IMG,AUTHORS,SESSIONS,SPOTS,ITEMS,EVENTS,STEPS}=window.LC;

/* ---------- State ---------- */
const store={get(k,d){try{const v=localStorage.getItem("lc3-"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("lc3-"+k,JSON.stringify(v))}catch(e){}}};
const defaultProg=()=>Object.fromEntries(SESSIONS.map(s=>["x"+s.id,s.prog]));
const st={
  view:"home",q:"",chip:"all",pages:{},
  fav:new Set(store.get("fav",[])),
  prog:Object.assign(defaultProg(),store.get("prog",{})),
  concept:store.get("concept","A"),
  coach:store.get("coach",false),
  f:{},loaded:{},step:null,stab:"outline"
};
const save=()=>{store.set("fav",[...st.fav]);store.set("prog",st.prog);store.set("concept",st.concept);store.set("coach",st.coach)};
const blankFilter=()=>({q:"",topic:"",prog:"",cat:"",sort:"recent",favOnly:false});

/* ---------- Helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ic=(n,fill)=>`<svg class="ic" aria-hidden="true" focusable="false"><use href="#i-${n}${fill?"-fill":""}"></use></svg>`;
const FILLED=new Set(["theaters","picture_as_pdf","lock","person","check_box","pause","play_arrow","volume_up","volume_off","cancel","circle","school","description","article","event"]);
const I=(n,fill)=>ic(n,fill||FILLED.has(n));
const mmss=t=>{t=Math.max(0,Math.floor(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
const A=k=>AUTHORS[k];
const still=k=>IMG.stills[[...String(k)].reduce((a,c)=>a+c.charCodeAt(0),0)%IMG.stills.length];
const spot=id=>SPOTS.find(s=>s.id===+id);
const sess=id=>SESSIONS.find(s=>s.id===+id);
const item=id=>ITEMS.find(i=>i.id===id);
const sp=s=>st.prog["s"+s.id]||0;
const xp=s=>st.prog["x"+s.id]||0;
const favKey=o=>o.dur?"s"+o.id:typeof o.id==="number"?"ses"+o.id:o.id;
let toastT;
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3400)}
function matches(o,q){if(!q)return true;const hay=[o.title,o.desc,o.topic,o.kind,o.a&&A(o.a).name,o.host].filter(Boolean).join(" ").toLowerCase();return q.toLowerCase().split(/\s+/).every(w=>hay.includes(w))}
function perPage(){const w=Math.min(1170,document.documentElement.clientWidth-32);return Math.max(1,Math.min(4,Math.floor((w+16)/(236+16))))}

/* ---------- Ordering ---------- */
function sessionsOrdered(){return [...SESSIONS].sort((a,b)=>{const ra=xp(a)>=100?2:xp(a)>0?0:1,rb=xp(b)>=100?2:xp(b)>0?0:1;return ra-rb||b.added-a.added})}
function spotsOrdered(){return [...SPOTS].sort((a,b)=>{const ra=sp(a)>=90?2:sp(a)>=10?0:1,rb=sp(b)>=90?2:sp(b)>=10?0:1;return ra-rb||b.added-a.added})}
const NEWEST_S=new Set([...SESSIONS].sort((a,b)=>b.added-a.added).slice(0,4).map(s=>s.id));
const NEWEST_P=new Set([...SPOTS].sort((a,b)=>b.added-a.added).slice(0,4).map(s=>s.id));

/* ---------- Pieces ---------- */
function heart(key,label,extra=""){const on=st.fav.has(key);return `<button class="heart ${extra}" type="button" data-fav="${key}" aria-pressed="${on}" aria-label="${on?"Remove":"Add"} ${esc(label)} ${on?"from":"to"} favorites">${ic("favorite",on)}</button>`}
function auMark(k){return `<span class="au" style="--au:${A(k).color}" aria-hidden="true"><i></i></span>`}

function sessionCard(s){
  const p=xp(s);
  const badge=p>=100?`<span class="badge done">${ic("check")}Completed</span>`:p>0?`<span class="badge pct">${p}% Complete</span>`:NEWEST_S.has(s.id)?`<span class="badge">NEW!</span>`:"";
  const label=p>=100?"Review Session":p>0?"Continue Session":"Preview Session";
  return `<article class="sc">
    <div class="th"><img src="${IMG[s.a]}" alt="" loading="lazy">${p>0&&p<100?`<span class="pbar"><i style="width:${p}%"></i></span>`:""}</div>
    ${badge}${heart("ses"+s.id,s.title)}
    <h3>${esc(s.title)}</h3><p class="who"><span class="sq" style="--au:${A(s.a).color}" aria-hidden="true"></span>${esc(A(s.a).name)}</p>
    <div class="btnzone"><button class="btn ${p>0&&p<100?"solid":""}" type="button" data-session="${s.id}" aria-label="${label}: ${esc(s.title)}">${label}</button></div>
  </article>`;
}
function art(s){
  if(s.kind==="slide")return `<div class="art" aria-hidden="true"><span class="loop"></span><div class="slide">${s.slide}</div><span class="bk">${ic("menu_book")}</span></div>`;
  return `<div class="art" aria-hidden="true"><span class="ban"></span><img class="mark" src="img/letrs-logo.png" alt=""><div class="frame"><img src="${IMG[s.a]}" alt=""></div><span class="nm">${esc(A(s.a).name)}</span><span class="loop"></span></div>`;
}
function spotCard(s,ctx){
  const p=sp(s);
  const badge=p>=90?`<span class="badge done">${ic("check")}Completed</span>`:p>=10?`<span class="badge pct">${p}% Complete</span>`:NEWEST_P.has(s.id)?`<span class="badge">NEW!</span>`:"<span></span>";
  return `<article class="spw">
    ${art(s)}<span class="grad"></span><span class="hov"></span>
    <button class="open" type="button" data-spot="${s.id}" data-ctx="${ctx}" aria-label="Expand to watch: ${esc(s.title)}"></button>
    <span class="xw" aria-hidden="true">Expand to Watch</span>
    <div class="tp">${badge}${heart("s"+s.id,s.title)}</div>
    <div class="bt"><h3>${esc(s.title)}</h3><p class="by">${auMark(s.a)}${esc(A(s.a).name)}<span class="min">${Math.max(1,Math.round(s.dur/60))} min</span></p></div>
    ${p>=10&&p<90?`<span class="pbar"><i style="width:${p}%"></i></span>`:""}
  </article>`;
}
function typePill(i){
  if(i.type==="modeling")return `<span class="pill mv">${I("theaters")}Modeling Video</span>`;
  const cls=i.kind==="Application"?"app":i.kind==="Research"?"res":"";
  return `<span class="pill ${cls}">${I("picture_as_pdf")}${esc(i.kind)}</span>`;
}
function itemCard(i){
  const ft=i.type==="modeling"
    ?`<button class="act" type="button" data-watch="${i.id}">${ic("play_circle")}Watch</button><span class="size">${i.min<1?"&lt;1":i.min} min</span>`
    :`<button class="act" type="button" data-pdf="${i.id}">${I("picture_as_pdf")}View</button>${i.session?`<button class="act" type="button" data-session="${i.session}">${I("check_box")}View Session</button>`:""}<span class="size">${i.size}</span>`;
  return `<article class="ic-card"><div class="tr">${i.isNew?`<span class="pill new">NEW</span>`:""}${typePill(i)}${heart(i.id,i.title)}</div>
    <h3>${esc(i.title)}</h3><p class="d">${esc(i.desc)}</p><div class="ft">${ft}</div></article>`;
}
function eventCard(e){
  return `<article class="ev"><div class="im"><img src="${IMG[e.img]}" alt="" loading="lazy"></div><div>
    <div class="tr"><span class="gp"><b>Recorded:</b>&nbsp;${e.date}</span><span class="gp" title="${esc(e.host)}">${I("person")}${esc(e.host)}</span>${heart(e.id,e.title)}</div>
    <h3>${esc(e.title)}</h3><p class="d">${esc(e.desc)}</p>
    <div class="acts">${e.rec?`<button class="act" type="button" data-toast="Event recordings open in a video player in the live product.">${ic("play_circle")}Watch Recording</button>`:""}${e.res?`<button class="act" type="button" data-toast="In the live product, this opens the event's discussion guide.">${I("picture_as_pdf")}View Resources</button>`:""}</div>
  </div></article>`;
}

/* ---------- Home ---------- */
const ROWS=[
  {key:"sessions",title:"Sessions",sub:"Engage in 90-minute learning experiences and earn professional development credit.",list:()=>sessionsOrdered(),card:sessionCard,all:"sessions"},
  {key:"spotlights",title:"Spotlights",sub:"Discover brief, timely video updates from LETRS authors and experts.",list:()=>spotsOrdered(),card:s=>spotCard(s,"home"),all:"spotlights"},
  {key:"modeling",title:"Modeling Videos",sub:"Observe effective classroom instruction through videos from your LETRS course.",list:()=>ITEMS.filter(i=>i.type==="modeling"),card:itemCard,all:"modeling-videos"},
  {key:"resources",title:"Resources",sub:"Access printable tools, templates, and resources from your LETRS course.",list:()=>ITEMS.filter(i=>i.type==="resource"),card:itemCard,all:"resource-library"},
  {key:"research",title:"Research",sub:"Examine articles and studies that connect research to reading instruction.",list:()=>ITEMS.filter(i=>i.type==="research"),card:itemCard,all:"research"}
];
function homeFilter(o){
  if(st.chip==="fav"&&!st.fav.has(favKey(o)))return false;
  if(st.chip!=="all"&&st.chip!=="fav"&&o.topic!==st.chip)return false;
  return matches(o,st.q);
}
function rowHTML(r){
  const list=r.list().filter(homeFilter);if(!list.length)return "";
  const n=perPage(),max=Math.max(0,Math.ceil(list.length/n)-1),pg=Math.min(st.pages[r.key]||0,max);st.pages[r.key]=pg;
  const from=pg*n+1,to=Math.min(list.length,pg*n+n);
  return `<section class="row" aria-labelledby="h-${r.key}"><div class="rh"><div><h2 id="h-${r.key}">${r.title}</h2><p>${r.sub}</p></div>
    <div class="pager"><span class="count" aria-live="polite">${from} – ${to} of ${list.length}</span>
    <button class="arr" type="button" data-page="${r.key}" data-dir="-1" aria-label="Previous ${r.title}" ${pg===0?"disabled":""}>${ic("chevron_left")}</button>
    <button class="arr" type="button" data-page="${r.key}" data-dir="1" aria-label="Next ${r.title}" ${pg>=max?"disabled":""}>${ic("chevron_right")}</button>
    <button class="va" type="button" data-nav="${r.all}" aria-label="View all ${r.title}">View All</button></div></div>
    <div class="grid" style="--c:${n}">${list.slice(pg*n,pg*n+n).map(r.card).join("")}</div></section>`;
}
function homeView(){
  const pool=[...SESSIONS,...SPOTS,...ITEMS].filter(o=>matches(o,st.q));
  const favN=pool.filter(o=>st.fav.has(favKey(o))).length;
  const done=SESSIONS.filter(s=>xp(s)>=100).length;
  const ev=EVENTS.filter(e=>(st.chip==="all"||st.chip==="fav"&&st.fav.has(e.id))&&matches(e,st.q));
  const rows=ROWS.map(rowHTML).join("");
  return `<div class="wrap home">
  <div class="welcome"><div><h1 class="hi">Welcome Back, Leilani Rogers</h1>
    <p class="lic"><span class="tag">LETRS Connect</span><span><b>Access Ends:</b> 09/01/2027 1:00 AM ET</span><button class="ext" style="margin:0;padding:0" type="button" data-toast="Your license details open here in the live product." aria-label="License details">${ic("link")}</button></p></div>
    <button class="ext" type="button" data-toast="The Community Center opens in a new tab in the live product.">${ic("open_in_new")}Community Center</button></div>
  <div class="searchrow"><div class="sbox" role="search">${ic("search")}<label class="sr" for="q">Search LETRS Connect</label><input id="q" type="search" placeholder="Search" value="${esc(st.q)}" autocomplete="off">${st.q?`<button class="clear" type="button" data-clear aria-label="Clear search">${ic("cancel",1)}</button>`:""}</div>
    <div class="done-box" aria-label="${done} of 8 sessions completed"><b>Completed Sessions</b><span class="dots" aria-hidden="true">${[1,2,3,4,5,6,7,8].map(n=>`<span class="${n<=done?"on":""}">${n}</span>`).join("")}</span></div></div>
  <div class="chiprow"><button class="arr" type="button" data-chips="-1" aria-label="Scroll filters left">${ic("chevron_left")}</button>
    <div class="chips" id="chips" role="group" aria-label="Filter by literacy component">
      <button class="chip" type="button" data-chip="all" aria-pressed="${st.chip==="all"}">${st.q?`All Results (${pool.length})`:"All"}</button>
      <button class="chip fav ${favN?"has":""}" type="button" data-chip="fav" aria-pressed="${st.chip==="fav"}" ${favN||st.chip==="fav"?"":"disabled"}>${ic("favorite",1)}Favorites (${favN})</button>
      ${TOPICS.map(t=>{const n=pool.filter(o=>o.topic===t).length;return n?`<button class="chip" type="button" data-chip="${t}" aria-pressed="${st.chip===t}">${t} (${n})</button>`:""}).join("")}
    </div><button class="arr" type="button" data-chips="1" aria-label="Scroll filters right">${ic("chevron_right")}</button></div>
  ${rows}
  ${ev.length?`<section class="row" aria-labelledby="h-ev"><div class="rh"><div><h2 id="h-ev">Events</h2><p>Participate in live online events, or watch previous live events and access discussion guides.</p></div></div><div class="evgrid">${ev.map(eventCard).join("")}</div></section>`:""}
  ${!rows&&!ev.length?`<div class="empty" style="margin-top:32px"><p>No results${st.q?` for “${esc(st.q)}”`:""}. Try another word or clear your filters.</p><button class="btn auto" type="button" data-clear>Clear search</button></div>`:""}
  </div>`;
}

/* ---------- List pages ---------- */
const PAGES={
  sessions:{title:"Sessions",label:"Literacy Components",all:"All Sessions",progress:true,src:()=>SESSIONS,card:sessionCard,p:xp,done:100},
  spotlights:{title:"Spotlights",label:"Literacy Component",all:"All Spotlights",progress:true,src:()=>SPOTS,card:s=>spotCard(s,"page"),p:sp,done:90},
  "modeling-videos":{title:"Modeling Videos",label:"Literacy Component",src:()=>ITEMS.filter(i=>i.type==="modeling"),card:itemCard},
  "resource-library":{title:"Resource Library",label:"Literacy Component",category:true,src:()=>ITEMS.filter(i=>i.type!=="modeling"),card:itemCard}
};
function listView(key){
  const P=PAGES[key],f=st.f[key]||(st.f[key]=blankFilter());
  const base=P.src();
  let list=base.filter(o=>matches(o,f.q)&&(!f.topic||o.topic===f.topic)&&(!f.cat||o.kind===f.cat)&&(!f.favOnly||st.fav.has(favKey(o))));
  if(P.progress&&f.prog){list=list.filter(o=>{const p=P.p(o);return f.prog==="new"?p<(P.done===90?10:1):f.prog==="done"?p>=P.done:p>=(P.done===90?10:1)&&p<P.done})}
  list.sort(f.sort==="alpha"?(a,b)=>a.title.localeCompare(b.title):(a,b)=>(b.added||0)-(a.added||0));
  const favN=base.filter(o=>st.fav.has(favKey(o))).length,n=perPage();
  const opt=(v,l,cur)=>`<option value="${esc(v)}" ${cur===v?"selected":""}>${esc(l)}</option>`;
  const cats=[...new Set(base.map(o=>o.kind))].sort();
  const third=P.progress?`<div class="fld"><label for="f-prog">Progress</label><select id="f-prog" data-f="prog">${opt("",`${P.all} (${base.length})`,f.prog)}${opt("new","Not Started",f.prog)}${opt("started","In Progress",f.prog)}${opt("done","Completed",f.prog)}</select>${ic("arrow_drop_down").replace('class="ic"','class="ic dd"')}</div>`
    :P.category?`<div class="fld"><label for="f-cat">Category</label><select id="f-cat" data-f="cat">${opt("",`All Categories (${base.length})`,f.cat)}${cats.map(c=>opt(c,c,f.cat)).join("")}</select>${ic("arrow_drop_down").replace('class="ic"','class="ic dd"')}</div>`:"";
  const loading=!st.loaded[key];
  const cards=loading?Array.from({length:n},()=>`<div class="skel" style="aspect-ratio:${key==="spotlights"?"281/463":"281/300"}"></div>`).join("")
    :list.map(P.card).join("");
  return `<div class="band"><div class="wrap"><h1>${P.title}</h1></div></div>
  <div class="wrap">
    <div class="filters" style="${P.progress||P.category?"":"grid-template-columns:repeat(3,minmax(0,1fr))"}">
      <div class="fld">${ic("search")}<label class="sr" for="f-q">Search ${P.title}</label><input id="f-q" data-f="q" type="search" placeholder="Search" value="${esc(f.q)}" autocomplete="off"></div>
      <div class="fld"><label for="f-topic">${P.label}</label><select id="f-topic" data-f="topic">${opt("","All Literacy Components",f.topic)}${TOPICS.filter(t=>base.some(o=>o.topic===t)).map(t=>opt(t,t,f.topic)).join("")}</select>${ic("arrow_drop_down").replace('class="ic"','class="ic dd"')}</div>
      ${third}
    </div>
    <div class="sortrow" role="group" aria-label="Sort">
      <button class="chip sort" type="button" data-sort="alpha" aria-pressed="${f.sort==="alpha"}">${ic("sort")}Alphabetical</button>
      <button class="chip sort" type="button" data-sort="recent" aria-pressed="${f.sort==="recent"}">${ic("sort")}Recently Added</button>
      <button class="switch" type="button" role="switch" aria-checked="${f.favOnly}" data-favonly><span class="trk"></span>Favorites (${favN})${ic("favorite",1)}</button>
    </div>
    ${loading||list.length?`<div class="grid" style="--c:${n}">${cards}</div>`:`<div class="empty"><p>Nothing matches these filters.</p><button class="btn auto" type="button" data-resetf>Clear filters</button></div>`}
  </div>`;
}

/* ---------- Session page ---------- */
const BIO=a=>`${A(a).name.split(",")[0]} is a ${A(a).role.toLowerCase()} who has supported teachers and school teams in dozens of districts. Their work focuses on turning reading research into routines teachers can use the next day. This biography is placeholder text for the prototype.`;
function stepsDone(s){return Math.floor(xp(s)/100*STEPS.length)}
function sessionView(id){
  const s=sess(id);if(!s)return homeView();
  const done=stepsDone(s),started=xp(s)>0,cur=st.step==null?(started?Math.min(done,STEPS.length-1):0):st.step;
  const fav=st.fav.has("ses"+s.id);
  const stepList=STEPS.map((n,i)=>{const locked=i>done&&!(i===0);const isDone=i<done;
    return `<li><button type="button" data-step="${i}" ${i===cur?'aria-current="step"':""} class="${locked?"locked":""}" ${locked?'aria-disabled="true"':""} aria-label="${esc(n)}${locked?", locked":isDone?", complete":""}">${locked?I("lock"):isDone?ic("check"):'<span class="dot" aria-hidden="true"></span>'}<span>${esc(n)}</span></button></li>`}).join("");
  const about=cur===0;
  const body=about?`<div class="meta"><h2>About the Session</h2><span class="min">1 min</span><span class="of">1 of ${STEPS.length}</span></div>
      <h3>${esc(s.title)}</h3>
      <p>This session introduces the research behind ${esc(s.topic.toLowerCase())} instruction and shows what it looks like in a real classroom. You'll watch short videos, try a practice activity and finish with a Check for Understanding. Expect to spend about 90 minutes.</p>
      <h4>Learning Objectives</h4><ul><li>Explain why ${esc(s.topic.toLowerCase())} matters for reading success.</li><li>Recognize effective routines in a classroom example.</li><li>Plan one routine to try with your own students.</li></ul>
      <div class="bio"><img src="${IMG[s.a]}" alt="${esc(A(s.a).name)}"><div><p><b>${esc(A(s.a).name)}</b><br>${esc(A(s.a).role)}</p><p>${esc(BIO(s.a))}</p></div></div>
      <p class="disc">The opinions expressed in the videos are those of the authors. All names and content in this prototype are placeholders.</p>
      <p>Download the session guide to complete as you work through this session.</p>
      <div class="hand"><b>Session Guide</b><span class="size">294.89 KB</span><button class="act" type="button" data-toast="In the live product, this opens the PDF in a new tab.">${I("picture_as_pdf")}View</button></div>
      <div class="hand"><b>Practice Activity Handout</b><span class="size">194.61 KB</span><button class="act" type="button" data-toast="In the live product, this opens the PDF in a new tab.">${I("picture_as_pdf")}View</button></div>`
    :`<div class="meta"><h2>${esc(STEPS[cur])}</h2><span class="min">8 min</span><span class="of">${cur+1} of ${STEPS.length}</span></div>
      <h3>${esc(STEPS[cur])}</h3><p>Session steps play videos, activities and checks in the live product. In this prototype, finishing a step unlocks the next one so you can see how gating works.</p>
      <div class="vidstep"><img src="${still(String(cur))}" alt="">${I("play_circle")}</div>`;
  const action=about?(started?`<button class="btn solid auto" type="button" data-gostep="${Math.min(done,STEPS.length-1)}">Continue Session</button>`:`<button class="btn solid auto" type="button" data-startsess="${s.id}">Start Session</button>`)
    :cur<done?`<button class="btn solid auto" type="button" data-gostep="${Math.min(cur+1,STEPS.length-1)}">Next Step</button>`:`<button class="btn solid auto" type="button" data-finishstep="${cur}">Complete Step</button>`;
  return `<div class="band shead"><div class="wrap"><h1>${esc(s.title)}</h1><button class="favbtn" type="button" data-fav="ses${s.id}" aria-pressed="${fav}">${ic("favorite",fav)}${fav?"Favorited":"Favorite"}</button></div></div>
  <div class="wrap"><div class="slay">
    <aside class="side"><div class="tabs" role="tablist"><button role="tab" type="button" aria-selected="${st.stab==="outline"}" data-stab="outline">Outline</button><button role="tab" type="button" aria-selected="${st.stab==="journal"}" data-stab="journal">Journal</button></div>
      ${st.stab==="outline"?`<ol class="steps">${stepList}</ol>`:`<p style="padding:20px 10px;color:var(--ink2);font-size:14px">Notes you write during this session appear here. The Journal isn't part of this prototype.</p>`}</aside>
    <div class="sbody">${body}<div class="snav"><button class="lnk" type="button" data-nav="sessions">Back to Sessions</button>${action}</div></div>
  </div></div>`;
}

/* ---------- Render and routing ---------- */
const VIEWS=["home","sessions","spotlights","modeling-videos","resource-library"];
function render(){
  const m=$("#main"),a=document.activeElement,aid=a&&a.id,sel=a&&a.selectionStart;
  const v=st.view;
  m.innerHTML=v==="home"?homeView():v.startsWith("session-")?sessionView(v.slice(8)):PAGES[v]?listView(v):homeView();
  document.querySelectorAll("nav.main>button,.menu-wrap>button").forEach(b=>b.removeAttribute("aria-current"));
  const navKey=v==="home"?'[data-nav="home"]':["sessions","spotlights","modeling-videos"].includes(v)||v.startsWith("session-")?'[data-menu="learn"]':v==="resource-library"?'[data-menu="resources"]':null;
  if(navKey)document.querySelector("nav.main "+navKey)?.setAttribute("aria-current","page");
  if(aid){const el=document.getElementById(aid);if(el){el.focus({preventScroll:true});if(sel!=null&&el.setSelectionRange)try{el.setSelectionRange(sel,sel)}catch(e){}}}
  syncChips();
  const names={home:"Home",sessions:"Sessions",spotlights:"Spotlights","modeling-videos":"Modeling Videos","resource-library":"Resource Library"};
  document.title=(v.startsWith("session-")?sess(v.slice(8))?.title:names[v]||"Home")+" | LETRS Connect";
  if(PAGES[v]&&!st.loaded[v]){setTimeout(()=>{st.loaded[v]=true;if(st.view===v)render()},450)}
  coach();
}
function go(v,{keepScroll=false}={}){
  if(v==="research"){st.f["resource-library"]=Object.assign(blankFilter(),{cat:"Research"});v="resource-library"}
  else if(PAGES[v]&&v!==st.view&&!st.f[v])st.f[v]=blankFilter();
  closeMenus();st.view=v;st.step=null;st.stab="outline";setHash(v);render();
  if(!keepScroll)window.scrollTo(0,0);$("#main").focus({preventScroll:true});
}
function setHash(h){try{if(location.hash.slice(1)!==h)history.replaceState(null,"","#"+h)}catch(e){}}
function routeFromHash(){
  const h=location.hash.slice(1);
  const ps=h.match(/^spotlight-(\d+)$/);
  if(ps&&spot(ps[1])){if(P.el.hidden)openPlayer(+ps[1],"home",null);return}
  if(VIEWS.includes(h)||/^session-\d+$/.test(h)&&sess(h.slice(8))){if(!P.el.hidden)closePlayer(true);if(h!==st.view)go(h)}
}

function syncChips(){
  const c=$("#chips");if(!c)return;const l=document.querySelector('[data-chips="-1"]'),r=document.querySelector('[data-chips="1"]');
  const over=c.scrollWidth>c.clientWidth+2;l.hidden=r.hidden=!over;
  l.disabled=c.scrollLeft<4;r.disabled=c.scrollLeft+c.clientWidth>=c.scrollWidth-4;
  if(!c.dataset.w){c.dataset.w=1;c.addEventListener("scroll",syncChips,{passive:true})}
}

/* ---------- Coachmark ---------- */
function coach(){
  document.querySelectorAll(".coach,.scrim-page").forEach(e=>e.remove());
  if(st.view!=="resource-library"||st.coach||window.innerWidth<700)return;
  const learn=document.querySelector('[data-menu="learn"]').getBoundingClientRect();
  const w=Math.min(518,window.innerWidth-32),left=Math.max(16,Math.min(learn.left+learn.width/2+34-w,window.innerWidth-w-16));
  const el=document.createElement("div");el.className="coach";el.setAttribute("role","dialog");el.setAttribute("aria-labelledby","coach-t");
  el.style.left=left+"px";el.style.top=(learn.bottom+10)+"px";el.style.setProperty("--ar",(left+w-(learn.left+learn.width/2)-10)+"px");
  el.innerHTML=`<h2 id="coach-t">Modeling Videos Have a New Home</h2><p>Modeling videos have moved out of the Resource Library to a dedicated page under the Learn menu, where you'll also find sessions and Spotlights.</p><button class="btn solid auto" type="button" data-coach>Dismiss Notification</button>`;
  const sc=document.createElement("div");sc.className="scrim-page";
  document.body.append(sc,el);el.querySelector("button").focus({preventScroll:true});
}

/* ---------- Menus ---------- */
function closeMenus(){document.querySelectorAll(".menu").forEach(m=>m.hidden=true);document.querySelectorAll("[data-menu]").forEach(b=>b.setAttribute("aria-expanded","false"))}
function toggleMenu(k,btn){const m=$("#menu-"+k),open=m.hidden;closeMenus();if(open){m.hidden=false;btn.setAttribute("aria-expanded","true");m.querySelector("button").focus()}}

/* ---------- Player ---------- */
const P={el:$("#player"),id:null,list:[],t:0,playing:false,muted:false,speed:1,panel:null,cc:false,menu:false,timer:null,ret:null,rel:false};
const SPEEDS=[[.5,".5"],[.75,".75"],[1,"Normal"],[1.25,"1.25"],[1.5,"1.5"]];
const sentences=s=>s.tr.match(/[^.!?]+[.!?]+/g).map(x=>x.trim());
const caption=(s,t)=>{const ss=sentences(s);return ss[Math.min(ss.length-1,Math.floor(t/s.dur*ss.length))]};
function openPlayer(id,ctx,opener){
  P.ret=opener;
  P.list=ctx==="page"?[...document.querySelectorAll("#main [data-spot]")].map(b=>+b.dataset.spot):spotsOrdered().map(s=>s.id);
  if(!P.list.includes(+id))P.list=SPOTS.map(s=>s.id);
  closeMenus();P.el.hidden=false;document.body.style.overflow="hidden";load(+id);
  $("#p-close").focus();
}
function load(id){
  const s=spot(id);P.id=id;const p=sp(s);P.t=p>=10&&p<90?p/100*s.dur:0;P.playing=false;P.panel=null;P.menu=false;
  draw();setHash("spotlight-"+id);startTimer();
}
function closePlayer(silent){
  stopTimer();P.el.hidden=true;P.el.innerHTML="";document.body.style.overflow="";
  if(!silent){setHash(st.view);render();const b=P.ret&&document.body.contains(P.ret)?P.ret:document.querySelector(`#main [data-spot="${P.id}"]`);(b||$("#main")).focus({preventScroll:true})}
}
function startTimer(){stopTimer();P.timer=setInterval(()=>{if(!P.playing)return;const s=spot(P.id);P.t=Math.min(s.dur,P.t+.25*P.speed);tick();if(P.t>=s.dur){P.playing=false;controls()}},250)}
function stopTimer(){clearInterval(P.timer)}
function tick(){
  const s=spot(P.id),pct=Math.round(P.t/s.dur*100),k="s"+s.id,before=st.prog[k]||0;
  if(pct>before&&pct>=10){st.prog[k]=Math.min(100,pct);save()}
  if(before<90&&pct>=90)toast("Spotlight complete.");
  const sk=$("#p-seek");if(sk){sk.value=P.t;sk.style.setProperty("--p",P.t/s.dur*100+"%");sk.setAttribute("aria-valuetext",mmss(P.t)+" of "+mmss(s.dur))}
  const t=$("#p-time");if(t)t.textContent=mmss(P.t)+" / "+mmss(s.dur);
  const c=$("#p-cap");if(c)c.textContent=caption(s,P.t);
}
function rb(key,icon,label,pressed,inner){return `<button class="rb" type="button" data-rail="${key}" aria-pressed="${pressed}" aria-label="${esc(label)}">${inner||ic(icon,key==="fav"&&pressed)}<span class="tip" aria-hidden="true">${esc(label)}</span></button>`}
function relCards(s,n=3){
  const ses=sess(s.rel[0]),items=s.rel.slice(1).map(item);
  return [sessionCard(ses),...items.map(itemCard)].slice(0,n).join("");
}
function draw(){
  const s=spot(P.id),au=A(s.a),B=st.concept==="B",i=P.list.indexOf(P.id),fav=st.fav.has("s"+s.id);
  const speedInner=P.speed===1?null:`<span class="spd">${P.speed}x</span>`;
  const rail=(B?rb("find","search","Find More Like This",P.panel==="find"):"")
    +rb("fav","favorite",fav?"Remove from Favorites":"Add to Favorites",fav)
    +rb("rel",P.panel==="rel"?"menu_book":"format_indent_increase","Related Content",B||!wide()?P.panel==="rel":P.rel)
    +(B?rb("info","info","About This Spotlight",P.panel==="info"):"")
    +rb("speed","speed","Playback Speed",P.menu,speedInner)
    +rb("tr","chat","Video Transcript",P.panel==="tr")
    +rb("cc","closed_caption","Closed Captions",P.cc);
  const menu=P.menu?`<div class="smenu" role="menu" aria-label="Playback speed">${SPEEDS.map(([v,l])=>`<button type="button" role="menuitemradio" aria-checked="${P.speed===v}" data-speed="${v}">${P.speed===v?ic("check"):'<span class="nock"></span>'}${l}</button>`).join("")}</div>`:"";
  const overlay=P.panel==="tr"?`<div class="trans" tabindex="0" role="region" aria-label="Video transcript"><b>Video Transcript:</b> ${esc(s.tr)}</div>`
    :P.panel==="info"?`<div class="infop" tabindex="0" role="region" aria-label="About this spotlight"><div class="p-auth">${auMark(s.a)}${esc(au.name)}</div><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></div>`
    :P.panel==="find"?`<div class="findp"><p>Find More Like This</p><div class="row2">${findPills(s)}</div></div>`
    :P.panel==="rel"?`<div class="relover" role="region" aria-label="Related content">${relCards(s)}</div>`:"";
  P.el.innerHTML=`<div class="pscrim" data-pclose></div>
    ${B?`<h2 class="sr" id="p-title">${esc(s.title)}</h2>`:`<div class="p-info"><div class="p-auth">${auMark(s.a)}${esc(au.name)}</div><h2 id="p-title">${esc(s.title)}</h2><p>${esc(s.desc)}</p></div>
    <div class="p-more"><p>Find More Like This</p>${findPills(s)}</div>`}
    <button class="p-close" id="p-close" type="button" aria-label="Close Spotlight">${ic("close")}</button>
    <div class="stage"><div class="vwrap">
      <div class="vbox" data-vclick>${art(s)}<span class="vshade"></span>
        ${P.cc&&!P.panel?`<div class="cap" id="p-cap" aria-hidden="true">${esc(caption(s,P.t))}</div>`:""}
        ${overlay}
        <div class="vctrl" id="p-ctrl"></div>
      </div>
      <div class="rail" role="toolbar" aria-orientation="vertical" aria-label="Spotlight tools">${rail}${menu}</div>
      ${!B&&P.rel&&wide()?`<div class="relcol" role="region" aria-label="Related content">${relCards(s,2)}</div>`:""}
    </div></div>
    <div class="p-nav"><button type="button" data-pnav="-1" aria-label="Previous Spotlight" ${i<=0?"disabled":""}>${ic("arrow_upward")}</button><button type="button" data-pnav="1" aria-label="Next Spotlight" ${i>=P.list.length-1?"disabled":""}>${ic("arrow_downward")}</button></div>`;
  controls();
}
function wide(){return window.innerWidth>=1100}
function findPills(s){return s.find.map(q=>`<button class="fpill" type="button" data-find="${esc(q)}">${ic("search")}Search “${esc(q)}”</button>`).join("")}
function controls(){
  const s=spot(P.id),c=$("#p-ctrl");if(!c)return;
  c.innerHTML=`<button type="button" data-play aria-label="${P.playing?"Pause":"Play"}">${I(P.playing?"pause":"play_arrow")}</button>
    <button type="button" data-mute aria-label="${P.muted?"Unmute":"Mute"}">${I(P.muted?"volume_off":"volume_up")}</button>
    <span class="t" id="p-time">${mmss(P.t)} / ${mmss(s.dur)}</span>
    <input class="seek" id="p-seek" type="range" min="0" max="${s.dur}" step="1" value="${P.t}" aria-label="Seek">`;
  tick();
}
function rail(k){
  if(k==="fav"){toggleFav("s"+P.id);draw()}
  else if(k==="speed"){P.menu=!P.menu;draw();if(P.menu){P.el.querySelector(".smenu [aria-checked=true]")?.focus();return}}
  else if(k==="cc"){P.cc=!P.cc;draw()}
  else if(k==="rel"&&st.concept==="A"&&wide()){P.rel=!P.rel;draw()}
  else{P.panel=P.panel===k?null:k;draw()}
  P.el.querySelector(`[data-rail="${k}"]`)?.focus();
}
function stepSpot(d){const i=P.list.indexOf(P.id)+d;if(i<0||i>=P.list.length)return;load(P.list[i]);const b=P.el.querySelector(`[data-pnav="${d}"]`);(b&&!b.disabled?b:$("#p-close")).focus()}

/* ---------- Modeling video modal ---------- */
const M={el:$("#modal"),ret:null,t:0,playing:false,timer:null};
function watch(id,ret){
  const i=item(id),dur=Math.max(30,i.min*60);M.ret=ret;M.t=0;M.playing=true;
  M.el.innerHTML=`<div class="pscrim" data-mclose></div><div class="mvp"><div class="hd"><div><span class="pill mv">${I("theaters")}Modeling Video</span><h2 id="m-title">${esc(i.title)}</h2><p>${esc(i.desc)}</p></div>
    <button class="prevb" type="button" data-mclose>${P.el.hidden?ic("close")+"Close":ic("chevron_left")+"Previous"}</button></div>
    <div class="mvv"><img src="${still(i.id)}" alt=""><span class="vshade"></span><div class="vctrl" id="m-ctrl"></div></div></div>`;
  M.el.hidden=false;document.body.style.overflow="hidden";
  const draw=()=>{const c=$("#m-ctrl");if(c)c.innerHTML=`<button type="button" data-mplay aria-label="${M.playing?"Pause":"Play"}">${I(M.playing?"pause":"play_arrow")}</button><span class="t">${mmss(M.t)} / ${mmss(dur)}</span><input class="seek" type="range" min="0" max="${dur}" value="${M.t}" style="--p:${M.t/dur*100}%" aria-label="Seek" data-mseek>`};
  M.draw=draw;draw();clearInterval(M.timer);
  M.timer=setInterval(()=>{if(!M.playing)return;M.t=Math.min(dur,M.t+.25);const sk=M.el.querySelector("[data-mseek]");if(sk){sk.value=M.t;sk.style.setProperty("--p",M.t/dur*100+"%")}const t=M.el.querySelector("#m-ctrl .t");if(t)t.textContent=mmss(M.t)+" / "+mmss(dur)},250);
  M.el.querySelector(".prevb").focus();
}
function closeModal(){clearInterval(M.timer);M.el.hidden=true;M.el.innerHTML="";if(P.el.hidden)document.body.style.overflow="";if(M.ret&&document.body.contains(M.ret))M.ret.focus()}
function toggleFav(k){const on=!st.fav.has(k);on?st.fav.add(k):st.fav.delete(k);save();if(on)requestAnimationFrame(()=>document.querySelectorAll(`[data-fav="${k}"]`).forEach(b=>b.classList.add("pop")));toast(on?"Added to Favorites.":"Removed from Favorites.")}

/* ---------- Events ---------- */
document.addEventListener("click",e=>{
  const t=e.target.closest("button,a");
  if(!t){if(!e.target.closest(".menu"))closeMenus();if(e.target.closest("[data-vclick]")&&!e.target.closest(".relover,.trans,.infop,.findp")){P.playing=!P.playing;controls()}return}
  const d=t.dataset;
  if(!t.closest(".menu-wrap"))closeMenus();
  if(!t.closest(".proto")){$("#proto-panel").hidden=true;$(".proto-btn").setAttribute("aria-expanded","false")}
  if(d.toast!==undefined){e.preventDefault();toast(d.toast);return}
  if(t.classList.contains("logo")){e.preventDefault();if(!P.el.hidden)closePlayer(true);go("home");return}
  if(d.menu){toggleMenu(d.menu,t);return}
  if(d.nav){if(!P.el.hidden)closePlayer(true);if(!M.el.hidden)closeModal();go(d.nav);return}
  if(d.coach!==undefined){st.coach=true;save();coach();document.querySelector('[data-menu="learn"]').focus();return}
  if(d.fav){toggleFav(d.fav);if(!P.el.hidden){draw();P.el.querySelector(`[data-fav="${d.fav}"]`)?.focus()}else{render();document.querySelector(`#main [data-fav="${d.fav}"]`)?.focus()}return}
  if(d.chip){st.chip=d.chip;st.pages={};render();document.querySelector(`[data-chip="${CSS.escape(d.chip)}"]`)?.focus();return}
  if(d.chips){$("#chips").scrollBy({left:+d.chips*320});return}
  if(d.clear!==undefined){st.q="";st.chip="all";render();$("#q")?.focus();return}
  if(d.page){st.pages[d.page]=(st.pages[d.page]||0)+ +d.dir;render();const b=document.querySelector(`[data-page="${d.page}"][data-dir="${d.dir}"]`);(b&&!b.disabled?b:document.querySelector(`[data-page="${d.page}"]:not([disabled])`))?.focus();return}
  if(d.spot){openPlayer(d.spot,d.ctx,t);return}
  if(d.session){if(!P.el.hidden)closePlayer(true);if(!M.el.hidden)closeModal();go("session-"+d.session);return}
  if(d.watch){watch(d.watch,t);return}
  if(d.pdf){toast("In the live product, this opens the PDF in a new tab.");return}
  if(d.sort||d.favonly!==undefined||d.resetf!==undefined){const f=st.f[st.view];if(d.sort)f.sort=d.sort;if(d.favonly!==undefined)f.favOnly=!f.favOnly;if(d.resetf!==undefined)st.f[st.view]=blankFilter();render();(document.querySelector(d.sort?`[data-sort="${d.sort}"]`:"[data-favonly]")||$("#f-q"))?.focus();return}
  if(d.step){const s=sess(st.view.slice(8)),i=+d.step;if(i>stepsDone(s)&&i!==0){toast("Finish the steps before this one to unlock it.");return}st.step=i;render();document.querySelector(`[data-step="${i}"]`)?.focus();return}
  if(d.stab){st.stab=d.stab;render();document.querySelector(`[data-stab="${d.stab}"]`)?.focus();return}
  if(d.startsess){const k="x"+d.startsess;st.prog[k]=Math.max(st.prog[k]||0,Math.ceil(100/STEPS.length));save();st.step=1;render();toast("Session started. The next step is unlocked.");return}
  if(d.gostep){st.step=+d.gostep;render();window.scrollTo(0,0);return}
  if(d.finishstep){const s=sess(st.view.slice(8)),i=+d.finishstep,k="x"+s.id;st.prog[k]=Math.min(100,Math.max(xp(s),Math.round((i+1)/STEPS.length*100)));save();st.step=Math.min(i+1,STEPS.length-1);render();toast(xp(s)>=100?"Session complete. Your certificate is ready in the live product.":"Step complete. The next step is unlocked.");return}
  // Player
  if(t.id==="p-close"||d.pclose!==undefined){closePlayer();return}
  if(d.rail){rail(d.rail);return}
  if(d.speed){P.speed=+d.speed;P.menu=false;draw();P.el.querySelector('[data-rail="speed"]').focus();return}
  if(d.pnav){stepSpot(+d.pnav);return}
  if(d.play!==undefined){if(P.t>=spot(P.id).dur)P.t=0;P.playing=!P.playing;controls();P.el.querySelector("[data-play]").focus();return}
  if(d.mute!==undefined){P.muted=!P.muted;controls();P.el.querySelector("[data-mute]").focus();return}
  if(d.find){closePlayer(true);st.q=d.find;st.chip="all";st.pages={};go("home");$("#q")?.focus();return}
  // Modal
  if(d.mclose!==undefined){closeModal();return}
  if(d.mplay!==undefined){M.playing=!M.playing;M.draw();M.el.querySelector("[data-mplay]").focus();return}
  // Prototype panel
  if(t.classList.contains("proto-btn")){const p=$("#proto-panel");p.hidden=!p.hidden;t.setAttribute("aria-expanded",String(!p.hidden));return}
  if(d.concept){st.concept=d.concept;save();syncConcept();if(!P.el.hidden)draw();toast(`Spotlight player set to Concept ${st.concept}.`);return}
  if(t.id==="reset"){st.prog=defaultProg();st.fav.clear();st.coach=false;save();if(!P.el.hidden)draw();render();toast("Progress and favorites reset.");return}
});
document.addEventListener("input",e=>{
  const t=e.target;
  if(t.id==="q"){st.q=t.value.trim();st.chip="all";st.pages={};render();return}
  if(t.dataset.f==="q"){st.f[st.view].q=t.value.trim();render();return}
  if(t.id==="p-seek"){P.t=+t.value;tick();return}
  if(t.dataset.mseek!==undefined){M.t=+t.value;t.style.setProperty("--p",M.t/(+t.max)*100+"%");return}
});
document.addEventListener("change",e=>{const t=e.target;if(t.tagName==="SELECT"&&t.dataset.f){st.f[st.view][t.dataset.f]=t.value;render();document.getElementById(t.id)?.focus()}});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&document.querySelector(".menu:not([hidden])")){const open=document.querySelector(".menu:not([hidden])");const btn=open.previousElementSibling;closeMenus();btn.focus();return}
  if(e.key==="Escape"&&!$("#proto-panel").hidden){$("#proto-panel").hidden=true;$(".proto-btn").focus();return}
  const menu=document.querySelector(".menu:not([hidden])");
  if(menu&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();const b=[...menu.querySelectorAll("button")],i=b.indexOf(document.activeElement);b[(i+(e.key==="ArrowDown"?1:-1)+b.length)%b.length].focus();return}
  const layer=!M.el.hidden?M.el:!P.el.hidden?P.el:document.querySelector(".coach");
  if(!layer)return;
  if(e.key==="Escape"){e.preventDefault();if(layer===M.el)closeModal();else if(layer===P.el){if(P.menu){P.menu=false;draw();P.el.querySelector('[data-rail="speed"]').focus()}else if(P.panel){P.panel=null;draw();$("#p-close").focus()}else closePlayer()}else{st.coach=true;save();coach()}return}
  if(e.key==="Tab"){const f=[...layer.querySelectorAll("button:not([disabled]),input,[tabindex='0']")].filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}return}
  if(layer===P.el&&e.target.type!=="range"&&!P.menu&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();stepSpot(e.key==="ArrowDown"?1:-1)}
});
let rz;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(P.el.hidden&&M.el.hidden)render()},150)});
window.addEventListener("hashchange",routeFromHash);

/* ---------- Boot ---------- */
function syncConcept(){document.querySelectorAll("[data-concept]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.concept===st.concept)))}
syncConcept();
const h0=location.hash.slice(1);
if(VIEWS.includes(h0)||/^session-\d+$/.test(h0)&&sess(h0.slice(8))){st.view=h0;if(PAGES[h0])st.f[h0]=blankFilter()}
render();
const m0=h0.match(/^spotlight-(\d+)$/);if(m0&&spot(m0[1]))openPlayer(+m0[1],"home",null);
}
