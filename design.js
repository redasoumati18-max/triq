// الواجهة الجديدة: ألوان، هيدر، داشبورد، بحث المفردات
TR.push(...`مبيان الأداء|مبيان الأداء|Performance|Leistung
دقايق القراية|دقائق الدراسة|Minutes studied|Lernminuten
الأسبوع|الأسبوع|Week|Woche
الشهر|الشهر|Month|Monat
السنة|السنة|Year|Jahr
سرعة النطق|سرعة النطق|Speech speed|Sprechtempo
بطيء|بطيء|Slow|Langsam
عادي|عادي|Normal|Normal
سريع|سريع|Fast|Schnell
بدا من هنا ▶|ابدأ من هنا ▶|Start here ▶|Hier starten ▶`.split("\n").map(r=>r.split("|")));
document.head.insertAdjacentHTML("beforeend",`<style>
:root{--bg:#F4F7F6;--card:#fff;--ink:#0F172A;--mu:#64748B;--ac:#10B981;--line:#DCE5E2;--ok:#10B981;--no:#F43F5E;--sf:#EEF2F1}
[data-theme=dark]{--bg:#0B1120;--card:#131C31;--ink:#F8FAFC;--mu:#94A3B8;--line:#263349;--sf:#1E293B}
body{padding:0 0 30px}main{max-width:460px;padding:0 14px;display:flex;flex-direction:column}
#hdr{position:sticky;top:0;z-index:20;background:var(--bg);padding:calc(env(safe-area-inset-top) + 10px) 14px 6px;display:flex;justify-content:space-between;align-items:center;max-width:460px;margin:auto}
.lock #hdr{display:none}.lock main{padding-top:calc(env(safe-area-inset-top) + 10px)}
.badge{background:linear-gradient(135deg,#34D399,#059669);color:#fff;font-weight:900;border-radius:12px;padding:9px;margin-inline-end:8px}
main nav{order:-1;position:sticky;top:calc(env(safe-area-inset-top) + 62px);z-index:19;background:var(--sf);border:1px solid var(--line);border-radius:14px;padding:4px;gap:3px;margin:4px 0}
main nav button{padding:8px 0;font-size:12px;font-weight:800;background:transparent;border-radius:10px}
main nav button[style*="--ac"]{background:var(--ac);color:#fff!important}
.card{border-radius:20px;box-shadow:0 8px 24px -14px #0008}.row>.card{background:var(--sf)}
button{border-radius:12px;background:var(--sf)}
.p{background:linear-gradient(#34D399,#10B981);border-color:#059669;box-shadow:0 4px 0 #059669;font-weight:900}
.seg{display:flex;gap:4px}.seg button{flex:1;padding:6px;font-size:12px}
.pill{background:var(--sf);border-radius:99px;padding:5px 10px;font-size:12px;font-weight:800}
</style>`);
document.body.insertAdjacentHTML("afterbegin",`<header id="hdr"><div style="display:flex;align-items:center"><span class="badge">DE</span><div><b>الطريق إلى ألمانيا</b><div class="mu" style="font-size:11px">Weg nach Deutschland</div></div></div><div><span class="pill" id="hst"></span> <button onclick="theme()">🌓</button></div></header>`);
let RG="w",CM=0;
const mins=(u,from,to)=>{let n=0;for(let i=from;i<to;i++)n+=(u.time||{})[plus(-i)]||0;return Math.round(n/60)};
function perf(){const N=RG=="y"?12:RG=="m"?4:7,size=RG=="y"?30:RG=="m"?7:1,S=D.u.map(u=>[...Array(N)].map((_,i)=>mins(u,(N-1-i)*size,(N-i)*size))),max=Math.max(10,...S.flat());
 const path=v=>v.map((n,i)=>{const x=20+i*300/(N-1),y=115-n/max*95;if(!i)return`M${x} ${y}`;const px=20+(i-1)*300/(N-1),py=115-v[i-1]/max*95,c=(px+x)/2;return`C${c} ${py} ${c} ${y} ${x} ${y}`}).join("");
 return card("مبيان الأداء",`<div class="mu">دقايق القراية</div><div class="seg">${[["w","الأسبوع"],["m","الشهر"],["y","السنة"]].map(([k,n])=>`<button class="${RG==k?"p":""}" onclick="RG='${k}';show('home')">${n}</button>`).join("")}</div><svg viewBox="0 0 340 135" width="100%" direction="ltr"><path d="${path(S[0])}L320 115L20 115Z" fill="#10B981" opacity=".18"/>${S.map((v,i)=>`<path d="${path(v)}" fill="none" stroke="${i?"#38BDF8":"#10B981"}" stroke-width="3"/>`).join("")}${S[0].map((n,i)=>`<circle cx="${20+i*300/(N-1)}" cy="${115-n/max*95}" r="4" fill="#10B981"/>`).join("")}<text x="20" y="14" font-size="11" fill="var(--mu)">${max} min</text></svg><div class="mu">● ${name(0)} <span style="color:#38BDF8">● ${name(1)}</span></div>`)}
function calendar(){const u=me(),n=new Date(),f=new Date(n.getFullYear(),n.getMonth()+CM,1),y=f.getFullYear(),m=f.getMonth();let c="<span></span>".repeat((f.getDay()+6)%7);
 for(let i=1;i<=new Date(y,m+1,0).getDate();i++){const d=new Date(y,m,i),k=key(d),col=u.log[k]?"var(--ok)":k>=u.since&&k<key()&&d.getDay()!==u.rest?"var(--no)":"var(--sf)";c+=`<button style="background:${col}" onclick="day('${k}')">${i}</button>`}
 return card("الكالندر",`<div class="row"><button onclick="CM--;show('home')">‹</button><b>${m+1}/${y}</b><button onclick="CM++;show('home')">›</button></div><div class="cal">${c}</div><div id="day" class="mu"></div>`)}
home=()=>{const u=me(),n=done(u),pct=Math.round(n/LESSONS.length*100),bar=p=>`<div class="bar"><i style="width:${Math.min(100,p)}%"></i></div>`;
 return `<div class="card"><div class="row"><div><h1 style="margin:0">مرحبا ${name(0)} 👋</h1><span class="mu">A1 · ${n}/${LESSONS.length}</span></div><span class="pill">${pct}%</span></div>${bar(sec()/GOAL*100)}<div class="mu">⏱ ${Math.floor(sec()/60)} / 90</div><h2>${isRev()?"مراجعة السيمانة":"حصة اليوم"}</h2><button class="p full" onclick="begin()">بدا من هنا ▶</button></div>
 <div class="row">${[["أيام متتالية","🔥 "+streak()],["الكلمات",Object.keys(u.srs).length],["للمراجعة اليوم",due().length]].map(([a,b])=>`<div class="card"><h2>${b}</h2><span class="mu">${a}</span></div>`).join("")}</div>
 ${card("التقدم ديالنا",[0,1].map(i=>`<div class="mu">${name(i)}: ${done(D.u[i])}/${LESSONS.length}</div>${bar(done(D.u[i])/LESSONS.length*100)}`).join(""))}${perf()}${calendar()}${n==LESSONS.length?card("🏅 شهادة تشجيع (ماشي رسمية)",`<h1>${name(0)}</h1>A1 · ${key()}`):""}`};
let QW="";
const norm=x=>x.toLowerCase().replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss").replace(/[أإآ]/g,"ا");
function filterW(v){QW=v;document.querySelectorAll("[data-s]").forEach(r=>r.style.display=r.dataset.s.includes(norm(v))?"":"none")}
words=()=>{const u=me(),on=(f,w)=>(u[f]||[]).includes(w)?"var(--ac)":"var(--sf)";setTimeout(()=>filterW(QW),0);
 return `<div id="stay"><input class="full" style="width:100%" placeholder="🔍 ${LG()>1?"Search / Suchen":"قلب على كلمة..."}" value="${QW.replace(/"/g,"")}" oninput="filterW(this.value)"><button class="p full" onclick="flash()">بطاقات المراجعة</button><div class="card">${allW.map((w,i)=>`<div class="row" data-s="${norm(w[0]+" "+w[1])}"><span><b class="l">${w[0]}</b> ${PL[w[0]]?`<bdi class="mu">(die ${PL[w[0]]})</bdi>`:""}<br><span class="mu">${w[1]}</span></span><span style="white-space:nowrap"><button onclick="say(allW[${i}][0])">🔊</button> <button style="background:${on("fav",w[0])}" onclick="mark('fav',${i})">⭐</button> <button style="background:${on("hard",w[0])}" onclick="mark('hard',${i})">🔥</button></span></div>`).join("")}</div></div>`};
say=x=>{if(!window.speechSynthesis)return;const s=speechSynthesis,u=new SpeechSynthesisUtterance(x),v=s.getVoices().filter(v=>v.lang.startsWith("de"));u.lang="de-DE";u.voice=v.find(v=>/premium|enhanced/i.test(v.name+v.voiceURI))||v.find(v=>/anna|petra|markus/i.test(v.name))||v[0]||null;u.rate=me()?.rate||.85;s.cancel();s.speak(u)};
const showD=show;show=p=>{showD(p);$("hst").textContent="🔥 "+streak();if(p=="set")add(card("سرعة النطق",`<div class="seg">${[[.65,"بطيء"],[.85,"عادي"],[1,"سريع"]].map(([r,n])=>`<button class="${(me().rate||.85)==r?"p":""}" onclick="me().rate=${r};save();show('set');say('Guten Morgen!')">${n}</button>`).join("")}</div>`))};
