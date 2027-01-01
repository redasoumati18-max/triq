// حصة متصلة ديال 90 دقيقة
const GOAL=5400,NEW_PER_DAY=2;
TR.push(...`حصة اليوم|حصة اليوم|Today's session|Heutige Stunde
نهار المراجعة|يوم المراجعة|Review day|Wiederholungstag
مراجعة السيمانة|مراجعة الأسبوع|Weekly review|Wochenwiederholung
ساليتي 90 دقيقة 🎉|أنهيت 90 دقيقة 🎉|90 minutes done 🎉|90 Minuten geschafft 🎉
خرج دابا|اخرج الآن|Leave now|Jetzt beenden`.split("\n").map(r=>r.split("|")));
T.da.rest="نهار المراجعة";
const sec=()=>me().time[key()]||0,isRev=()=>new Date().getDay()===0;
const box=(w,ok)=>{const u=me(),b=ok?Math.min((u.srs[w]?.[0]??-1)+1,3):0;u.srs[w]=[b,plus([1,3,7,21][b])]};
function pool(){const u=me();if(isRev()){const ids=Object.entries(u.log).filter(([d])=>d>=plus(-6)).flatMap(([,v])=>v.map(x=>x.lesson)),w=LESSONS.filter(l=>ids.includes(l.id)).flatMap(l=>l.w.map(x=>x[0]));if(w.length)return w}
 const k=Object.keys(u.srs).filter(w=>allW.some(x=>x[0]===w));return k.length?k:LESSONS[0].w.map(x=>x[0])}
function reviewSteps(){const p=mix(pool()).slice(0,12);return p.map((w,i)=>({k:["pick","listen","rev"][i%3],w}))}
function block(s){const u=me(),t=s.turn++,q=(k,w)=>({k,w:w[0]});s.id=null;
 if(isRev())return t%3==2?[{k:"read",r:t%RD.length},{k:"speak",w:mix(pool())[0]}]:reviewSteps();
 if(t%2==0){const l=SEQ().find(l=>!u.done.includes(l.id));
  if(l&&s.new<NEW_PER_DAY){s.new++;s.id=l.id;const g=(Object.keys(u.log).length+s.new-1)%GR.length;
   return [...(l.ep?[{k:"vid",n:l.ep}]:[]),{k:"gram",g},...GR[g][4].map((_,n)=>({k:"gq",g,n})),...l.w.slice(0,3).map(w=>q("learn",w)),...l.w.slice(0,3).map(w=>q("pick",w)),...l.w.slice(3).map(w=>q("learn",w)),...l.w.slice(3).map(w=>q("listen",w)),{k:"talk"},...mix(l.w).slice(0,3).map(w=>q("write",w)),...mix(l.w).map(w=>q("exam",w))]}
  return reviewSteps()}
 const n=(t-1)/2;return [...lifeSteps(n),{k:"read",r:n%RD.length},...mix(pool()).slice(0,4).map(w=>({k:"speak",w})),{k:"wf",i:n%WR.length},...reviewSteps().slice(0,6)]}
function commit(s){const u=me();if(s.id){if(!u.done.includes(s.id))u.done.push(s.id);LESSONS.find(l=>l.id===s.id).w.forEach(w=>box(w[0],!s.miss.includes(w[0])));(u.log[key()]=u.log[key()]||[]).push({lesson:s.id,score:s.ex.filter(x=>x.ok).length,total:s.ex.length,miss:[...s.miss]})}
 else s.steps.filter(x=>x.k=="rev").forEach(x=>box(x.w,!s.miss.includes(x.w)))}
const skel=(s)=>{app(`<div class="row"><span class="mu" id="hold">⏱ <span id="clock"></span></span></div><div class="bar"><i style="width:${Math.min(100,sec()/GOAL*100)}%"></i></div><p>👨‍🏫 <b id="talk"></b></p><div class="board" id="board"></div>`);clock()};
const lessonRoom=room;
room=()=>{content();loc();const s=me().s;document.body.classList.toggle("lock",!!s?.sess);if(!s?.sess)return lessonRoom();
 if(s.i>=s.steps.length){if(s.steps.length)commit(s);s.steps=[];
  if(sec()>=GOAL){if(!me().log[key()])me().log[key()]=[{lesson:"rev",score:0,total:0}];me().s=null;save();skel();$("talk").textContent="ساليتي 90 دقيقة 🎉";$("board").innerHTML=`<h1>🏆</h1><button onclick="show('home')">خرج دابا</button>`;return}
  s.miss=[];s.ex=[];s.steps=block(s);s.i=0;save()}
 if(sec()-s.brkAt>=1500){s.brkAt=sec();s.brk=Date.now()+300000;save()}
 const st=s.steps[s.i];if(s.brk>Date.now()){skel();return rest()}
 if(!["gram","gq","read","speak","wf","life","vid"].includes(st.k)){lessonRoom();const c=$("clock");if(c?.parentElement)c.parentElement.id="hold";return}
 skel();const nx=`<br><button onclick="next()">${t("next")}</button>`,B=(m,h)=>{$("talk").textContent=m;$("board").innerHTML=h+nx};
 const opts=(q,a)=>mix(a).map(o=>`<button class="full" onclick="pickS(this,${a[0]===o})"><bdi>${o}</bdi></button>`).join("");
 if(st.k=="gram"){const g=GR[st.g];B("القاعدة",`<h2>${g[0]}</h2><p>${g[1]}</p>${g[2].map(x=>`<p><bdi>${x}</bdi></p>`).join("")}<p>⚠️ ${g[3]}</p>`)}
 else if(st.k=="gq"){const q=GR[st.g][4][st.n];B("القاعدة",`<h2><bdi>${q[0]}</bdi></h2>${opts(q[0],q.slice(1))}`)}
 else if(st.k=="read"){const r=RD[st.r];B("نص للقراءة",`<p class="l">${r[1]}</p><button onclick="say(RD[${st.r}][1])">🔊 سمع</button><details><summary>الترجمة</summary>${r[2]}</details><p class="l">${r[3]}</p>${opts(r[3],[r[4],r[5]])}`)}
 else if(st.k=="speak"){const w=W(st.w);P=w;B("هضر وسجل",`<div class="de" style="font-size:22px">${w[2]}</div><p>${w[3]}</p><button onclick="say(P[2])">🔊 سمع</button> <button id="rec" onclick="record()">سجل صوتك</button><audio id="au" controls style="width:100%"></audio>`)}
 else if(st.k=="vid")B("الفيديو",vidBox(st.n));
 else if(st.k=="life"){B(st.h,`<div class="de" style="font-size:22px">${st.de}</div><p>${st.ar}</p><button onclick="say(me().s.steps[me().s.i].de)">🔊 سمع</button>`)}
 else B("كتب",`<p>${WR[st.i][0]}</p><textarea class="l" style="width:100%;min-height:100px;font:inherit"></textarea><details><summary>الجواب النموذجي</summary><p class="l">${WR[st.i][1]}</p></details>`)};
function pickS(b,ok){b.style.background=ok?"#9fd8b5":"#f0b0ab"}
function begin(){const u=me();if(!(u.s?.sess&&u.s.d===key()))u.s={v:2,sess:1,d:key(),i:0,steps:[],miss:[],ex:[],new:0,turn:0,brkAt:sec()};room()}
const homeS=home;home=()=>homeS().replace(plan(),()=>`<div class="card"><h2>${isRev()?"مراجعة السيمانة":"حصة اليوم"}</h2><div class="bar"><i style="width:${Math.min(100,sec()/GOAL*100)}%"></i></div><p class="mu">${Math.floor(sec()/60)} / 90</p><button class="p full" style="padding:20px;font-size:21px" onclick="begin()">بدا من هنا ▶</button></div>`);
// الخروج السري: ضغطة طويلة على الساعة
let HT;document.addEventListener("pointerdown",e=>{if(e.target.closest?.("#hold"))HT=setTimeout(()=>{document.body.classList.remove("lock");show("home")},2000)});
["pointerup","pointercancel"].forEach(n=>document.addEventListener(n,()=>clearTimeout(HT)));
document.head.insertAdjacentHTML("beforeend",`<style>.lock [onclick="show('home')"]{display:none}#hold{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;padding:10px}</style>`);
