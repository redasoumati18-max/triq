// شكل Gemini + النظام الأسبوعي + المكتبة + كلمات الميدان
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),doneCount=done;
TR.push(...`المكتبة|المكتبة|Library|Bibliothek
وقّف|إيقاف مؤقت|Pause|Pause
كمل|أكمل|Resume|Weiter
خرج|خروج|Exit|Beenden
الحصة واقفة|الحصة متوقفة|Session paused|Stunde pausiert
اليوم راحة|اليوم راحة|Rest day|Ruhetag
دوز الامتحان|ابدأ الاختبار|Take the exam|Prüfung starten
عاود المراجعة|أعد المراجعة|Review again|Nochmal wiederholen
امتحان السيمانة|اختبار الأسبوع|Weekly exam|Wochenprüfung
الحياة فألمانيا|الحياة في ألمانيا|Life in Germany|Alltag
كلمات الميدان|كلمات المجال|Job words|Fachwörter`.split("\n").map(r=>r.split("|")));
let doorTimers = [], actx = null;
function getCtx(){
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    return actx;
  } catch(e) { return null; }
}
function playKnock(){
  const ctx = getCtx(); if (!ctx) return;
  try {
    const t = ctx.currentTime, osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(175, t);
    osc.frequency.exponentialRampToValueAtTime(68, t + 0.08);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.32, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(t); osc.stop(t + 0.11);
  } catch(e) {}
}
function playLatch(){
  const ctx = getCtx(); if (!ctx) return;
  try {
    [0, 0.055].forEach((off, i) => {
      const t = ctx.currentTime + off, osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(i ? 920 : 1250, t);
      osc.frequency.exponentialRampToValueAtTime(240, t + 0.03);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t); osc.stop(t + 0.05);
    });
  } catch(e) {}
}
function playDoorOpen(){
  const ctx = getCtx(); if (!ctx) return;
  try {
    const t0 = ctx.currentTime, len = Math.floor(ctx.sampleRate * 0.9), buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.25;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type = "lowpass";
    flt.frequency.setValueAtTime(220, t0); flt.frequency.exponentialRampToValueAtTime(520, t0 + 0.4); flt.frequency.exponentialRampToValueAtTime(160, t0 + 0.9);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.001, t0); g.gain.linearRampToValueAtTime(0.12, t0 + 0.2); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.9);
    src.connect(flt); flt.connect(g); g.connect(ctx.destination); src.start(t0);
    [0.08, 0.34, 0.62].forEach((d, i) => {
      const t = t0 + d, o = ctx.createOscillator(), og = ctx.createGain();
      o.type = "triangle"; const b = 360 + i * 45;
      o.frequency.setValueAtTime(b, t); o.frequency.exponentialRampToValueAtTime(b * 0.86, t + 0.14);
      og.gain.setValueAtTime(0.001, t); og.gain.linearRampToValueAtTime(0.035, t + 0.03); og.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      o.connect(og); og.connect(ctx.destination); o.start(t); o.stop(t + 0.17);
    });
  } catch(e) {}
}
function playDoorSequence(onDone){
  doorTimers.forEach(clearTimeout); doorTimers = [];
  getCtx();
  const door = $("door"), hint = $("knockHint");
  if (!door || !hint) return onDone();
  door.classList.remove("off", "open", "shake");
  hint.textContent = "دق... دق... دق...";
  void door.offsetWidth;
  [250, 500, 750, 1250, 1500, 1750].forEach(ms => doorTimers.push(setTimeout(() => {
    playKnock();
    door.classList.remove("shake"); hint.classList.remove("pulse");
    void door.offsetWidth;
    door.classList.add("shake"); hint.classList.add("pulse");
  }, ms)));
  doorTimers.push(setTimeout(() => { hint.textContent = ""; playLatch(); }, 2150));
  doorTimers.push(setTimeout(() => { door.classList.add("open"); playDoorOpen(); }, 2280));
  doorTimers.push(setTimeout(() => { door.classList.add("off"); onDone(); }, 3850));
}

function gemMap() {
  const stops = [
    { id: "A0", city: "تطوان", icon: "🕌", x: 86, y: 456 },
    { id: "A1", city: "الجزيرة الخضراء", icon: "⛴️", x: 84, y: 392 },
    { id: "A2", city: "برشلونة", icon: "⛪", x: 178, y: 348 },
    { id: "B1", city: "باريس", icon: "🗼", x: 168, y: 236 },
    { id: "B2", city: "فرانكفورت", icon: "🏙️", x: 254, y: 174 },
    { id: "C1", city: "دورتموند", icon: "⚽", x: 236, y: 126 },
    { id: "C2", city: "برلين", icon: "🏛️", x: 300, y: 88 }
  ];
  const a = doneCount(D.u[0]), b = doneCount(D.u[1]);
  const totalL = Math.max(1, LESSONS.length);
  const f = Math.max(0, Math.min(1, Math.min(a, b) / totalL));
  const segs = stops.length - 1;
  const idx = Math.min(segs - 1, Math.floor(f * segs));
  const local = f * segs - idx;
  const pA = stops[idx], pB = stops[idx + 1];
  const cx = pA.x + (pB.x - pA.x) * local;
  const cy = pA.y + (pB.y - pA.y) * local;
  const donePts = stops.slice(0, idx + 1).map(s => s.x + "," + s.y).join(" ") + " " + cx.toFixed(1) + "," + cy.toFixed(1);
  const allPts = stops.map(s => s.x + "," + s.y).join(" ");

  const pins = stops.map((s, i) => {
    const isDone = i < idx || (i === idx && f >= i / segs && (i === 0 ? Math.min(a, b) > 0 : true));
    const fill = isDone ? "#22c55e" : "#1e3a5f";
    const stroke = isDone ? "#dcfce7" : "#facc15";
    return `<g transform="translate(${s.x},${s.y})">
      <path d="M-12,-28 L12,-28 L12,-10 L0,0 L-12,-10 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" filter="url(#softShadow)"/>
      <text y="-14" text-anchor="middle" font-size="13">${s.icon}</text>
      <rect x="-34" y="4" width="68" height="16" rx="6" fill="rgba(13,13,15,0.88)" stroke="${isDone ? '#22c55e' : '#facc15'}" stroke-width="1"/>
      <text y="15.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">${s.city} ${s.id}</text>
    </g>`;
  }).join("");

  const pct = Math.round(f * 100);
  return `<div class="card">
    <div class="row"><h2>${t("road")}</h2><span class="pill">${pct}%</span></div>
    <div class="map-box">
      <svg class="map-svg" viewBox="0 0 360 500" direction="ltr" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2b6cb0"/>
            <stop offset="50%" stop-color="#1e4e79"/>
            <stop offset="100%" stop-color="#163a5f"/>
          </linearGradient>
          <linearGradient id="moroccoGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#d6b36a"/>
            <stop offset="100%" stop-color="#b78e46"/>
          </linearGradient>
          <linearGradient id="spainGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#c9b465"/>
            <stop offset="100%" stop-color="#88a856"/>
          </linearGradient>
          <linearGradient id="franceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5d9c4b"/>
            <stop offset="100%" stop-color="#7fb356"/>
          </linearGradient>
          <linearGradient id="germanyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3e7c44"/>
            <stop offset="100%" stop-color="#57984c"/>
          </linearGradient>
          <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.45"/>
          </filter>
        </defs>
        <rect width="360" height="500" fill="url(#seaGrad)"/>
        <g class="waves" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" stroke-linecap="round">
          <path d="M18,75 q10,-5 20,0 t20,0"/>
          <path d="M22,190 q12,-5 24,0 t24,0"/>
          <path d="M250,360 q12,-5 24,0 t24,0"/>
          <path d="M265,405 q10,-4 20,0 t20,0"/>
          <path d="M16,425 q10,-4 20,0 t20,0"/>
        </g>
        <path d="M12,442 C48,428 115,432 168,440 C215,446 270,458 345,452 L345,500 L12,500 Z" fill="url(#moroccoGrad)" stroke="#5c4520" stroke-width="2.5"/>
        <path d="M25,392 C35,345 70,310 135,305 C185,302 220,318 208,360 C195,398 145,412 85,408 C52,406 28,402 25,392 Z" fill="url(#spainGrad)" stroke="#535c2a" stroke-width="2.5"/>
        <path d="M108,308 C115,250 112,202 152,182 C192,162 232,175 238,225 C242,268 215,305 170,312 C142,315 118,314 108,308 Z" fill="url(#franceGrad)" stroke="#2e5425" stroke-width="2.5"/>
        <path d="M210,192 C205,135 215,82 255,62 C295,42 332,68 338,118 C342,162 315,198 272,204 C242,208 216,204 210,192 Z" fill="url(#germanyGrad)" stroke="#224926" stroke-width="2.5"/>
        <g stroke="#334155" stroke-width="1">
          <polygon points="175,302 190,278 205,302" fill="#94a3b8"/>
          <polygon points="184,288 190,278 196,288" fill="#f8fafc"/>
          <polygon points="222,226 238,196 254,226" fill="#94a3b8"/>
          <polygon points="231,209 238,196 245,209" fill="#f8fafc"/>
          <polygon points="242,230 258,204 274,230" fill="#cbd5e1"/>
          <polygon points="252,214 258,204 264,214" fill="#ffffff"/>
        </g>
        <g fill="#2d6a2e" stroke="#1b431d" stroke-width="1">
          <circle cx="136" cy="240" r="8"/><circle cx="148" cy="246" r="7"/><circle cx="128" cy="252" r="7"/>
          <circle cx="290" cy="145" r="8"/><circle cx="302" cy="152" r="7"/><circle cx="282" cy="158" r="7"/>
          <circle cx="235" cy="95" r="7"/><circle cx="247" cy="90" r="8"/>
        </g>
        <g class="ferry" transform="translate(46,412)">
          <rect x="0" y="6" width="24" height="8" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="1.2"/>
          <rect x="6" y="1" width="12" height="6" rx="1.5" fill="#dd0000"/>
          <circle cx="10" cy="10" r="1.2" fill="#0f172a"/>
          <circle cx="16" cy="10" r="1.2" fill="#0f172a"/>
        </g>
        <g transform="translate(180,26)" filter="url(#softShadow)">
          <path d="M-112,-14 L112,-14 L104,0 L112,14 L-112,14 L-104,0 Z" fill="#e6cfa3" stroke="#6b4e23" stroke-width="2"/>
          <text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#3a2810">الطريق إلى ألمانيا — Weg nach Deutschland</text>
        </g>
        <polyline points="${allPts}" fill="none" stroke="rgba(0,0,0,0.42)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="${allPts}" fill="none" stroke="#e2d1a7" stroke-width="7" stroke-dasharray="10 7" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="${donePts}" fill="none" stroke="#FFCE00" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${pins}
        <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})" filter="url(#softShadow)">
          <circle r="14" fill="#DD0000" stroke="#FFCE00" stroke-width="2.5"/>
          <text y="5" text-anchor="middle" font-size="14">🚗</text>
        </g>
      </svg>
    </div>
    <div class="map-legend mu">
      <span><b style="color:#DD0000">●</b> ${esc(name(0))}: ${a}/${LESSONS.length}</span>
      <span><b style="color:#FFCE00">●</b> ${esc(name(1))}: ${b}/${LESSONS.length}</span>
    </div>
    <p class="mu" style="text-align:center;margin:8px 0 0">${a === b ? "راكم فـ نفس النقطة، يلا بجوج!" : "السيارة كتسنى " + esc(name(a < b ? 0 : 1)) + " باش تمشيو بجوج."}</p>
  </div>`;
}


const FIELD={Reda:[["der Motor","المحرك"],["die Bremse","الفران"],["der Reifen","البنو"],["das Öl","الزيت"],["die Batterie","الباطري"],["die Werkstatt","الگاراج"],["der Schraubenschlüssel","الساروت ديال الفيسات"],["Die Bremse ist kaputt.","الفران خاسر."],["der Lkw","الكاميو"],["der Fahrer","الشيفور"],["der Führerschein","البيرمي"],["die Ladung","السلعة المشحونة"],["die Autobahn","الأوطوروت"],["tanken","عمر المازوط"],["die Pause","الراحة"],["Wo ist die Lieferadresse?","فين عنوان التسليم؟"]],
"Rania":[["die Küche","الكوزينة"],["der Koch","الطباخ"],["die Köchin","الطباخة"],["das Messer","الموس"],["der Topf","الطنجرة"],["die Pfanne","المقلة"],["der Herd","الفرنو"],["schneiden","قطع"],["braten","قلى"],["backen","طيب فالفران"],["das Salz","الملحة"],["das Mehl","الدقيق"],["das Gemüse","الخضرة"],["das Fleisch","اللحم"],["sauber","نقي"],["Die Suppe ist fertig.","الشوربة واجدة."]]};
const day0=()=>Math.floor(Date.now()/864e5);
function lifeSteps(n){const a=AL[(day0()+n)%AL.length],f=FIELD[name(0)]||FIELD.Reda;
 return [...a.slice(1).map(p=>({k:"life",h:"الحياة فألمانيا",de:p[0],ar:p[LG()>1?2:1]})),...[0,1,2,3].map(j=>{const w=f[((day0()+n)*4+j)%f.length];return{k:"life",h:"كلمات الميدان",de:w[0],ar:w[1]}})]}
const active=()=>me().s?.sess;
function pause(){const s=me().s;s.left=Math.max(0,(s.brk||0)-Date.now());save();app(`<div id="stay" class="card" style="text-align:center"><h1>⏸</h1><h2>الحصة واقفة</h2><button class="p full" onclick="resume()">كمل</button><button class="full" onclick="leave()">خرج</button></div>`)}
function resume(){const s=me().s;if(s.left)s.brk=Date.now()+s.left;room()}
function leave(){document.body.classList.remove("lock");save();show("home")}
const roomB=room;room=()=>{roomB();const on=!!$("board");$("hdr").style.display=on?"none":"";if(on&&active())$("app").insertAdjacentHTML("afterbegin",`<div class="row"><button class="full" onclick="pause()">⏸ <span>وقّف</span></button><button class="full" onclick="leave()">✕ <span>خرج</span></button></div>`);
 if(!me().s&&isRev()&&$("board"))$("board").innerHTML=`<h1>🏆</h1><button class="p full" onclick="wexam()">دوز الامتحان</button><button class="full" onclick="again2()">عاود المراجعة</button>`};
function again2(){const u=me();u.s={v:2,sess:1,d:key(),i:0,steps:reviewSteps(),miss:[],ex:[],new:0,turn:1,brkAt:sec(),extra:1};room()}
let WX;
function weekWords(){const ids=Object.entries(me().log).filter(([d])=>d>=plus(-6)).flatMap(([,v])=>v.map(x=>x.lesson)),w=LESSONS.filter(l=>ids.includes(l.id)).flatMap(l=>l.w);return w.length?w:allW.filter(w=>me().srs[w[0]])}
function wexam(){content();loc();const w=mix(weekWords()).slice(0,10);if(!w.length)return show("home");WX={w,i:0,n:0,miss:[]};ask()}
function ask(){const w=WX.w[WX.i];if(!w){const u=me();u.exams=[...(u.exams||[]),{d:key(),score:WX.n,total:WX.w.length}];save();return app(`<div id="stay" class="card" style="text-align:center"><h2>امتحان السيمانة</h2><h1>${WX.n}/${WX.w.length}</h1><p>${WX.miss.map(m=>`<bdi>${m[0]} = ${m[1]}</bdi>`).join("<br>")}</p><button class="p full" onclick="show('home')">✓</button></div>`)}
 const k=WX.i%3;WX.o=mix([w,...mix(allW.filter(x=>x!==w)).slice(0,2)]);
 app(`<div id="stay" class="card" style="text-align:center"><div class="mu">${WX.i+1}/${WX.w.length}</div>${k==2?`<h2>${w[1]}</h2><input id="in" class="full" style="width:100%" autocapitalize="off" autocorrect="off" lang="de"><button class="p full" onclick="ans2($('in').value)">✓</button>`:`${k==1?`<button onclick="say(WX.w[WX.i][0])">🔊 سمع</button>`:`<div class="de">${w[0]}</div>`}${WX.o.map((o,j)=>`<button class="full" onclick="ans2(WX.o[${j}][0])"><bdi>${o[1]}</bdi></button>`).join("")}`}</div>`)}
function ans2(v){const w=WX.w[WX.i];if(v.trim().toLowerCase()===w[0].toLowerCase())WX.n++;else WX.miss.push(w);WX.i++;ask()}
begin=()=>{const u=me();if(new Date().getDay()===6)return;if(isRev()&&!u.s&&sec()>=GOAL){app(`<div class="card"><div id="stay"></div><button class="p full" onclick="wexam()">دوز الامتحان</button><button class="full" onclick="again2();">عاود المراجعة</button></div>`);return}
 if(!(u.s?.sess&&u.s.d===key()))u.s={v:2,sess:1,d:key(),i:0,steps:[],miss:[],ex:[],new:0,turn:0,brkAt:sec()};playDoorSequence(room)};
const homeB=home;home=()=>{let h=homeB();if(new Date().getDay()===6)h=h.replace(/<button class="p full" onclick="begin\(\)">[\s\S]*?<\/button>/,"<h2>اليوم راحة</h2>");return h};
const KW=["طبيب صحة اسنان مريض صيدلية","كرا دار سكن برطمة","بنك حساب فلوس","بلدية وراق تسجيل","تكوين خدمة مقابلة عمل","مطعم قهوة ماكلة"];
const clean=x=>norm(String(x)).replace(/ة/g,"ه").replace(/(^| )ال/g,"$1");
function INDEX(){return [...LESSONS.flatMap(l=>l.w.map(w=>[w[0],w[1],`${l.t} ${w[1]} ${w.da} ${w[2]} ${w[3]}`])),...AL.flatMap((a,i)=>a.slice(1).map(p=>[p[0],p[1],`${a[0]} ${KW[i]} الحياة في المانيا ${p[1]}`])),...FIELD.Reda.map(w=>[w[0],w[1],"ميكانيك سيارات شاحنه سائق "+w[1]]),...FIELD["Rania"].map(w=>[w[0],w[1],"طبخ كوزينه مطبخ "+w[1]]),...GR.map((g,i)=>["📐 "+g[0],"",g.slice(0,3).join(" ")+" قاعده قواعد",i])]}
let SR=[];
function search(v){const q=clean(v.trim());SR=q?INDEX().filter(r=>clean(r[0]+" "+r[2]).includes(q)).slice(0,30):[];$("res").innerHTML=SR.map((r,i)=>`<div class="row"><span><b class="l">${r[0]}</b><br><span class="mu">${r[1]}</span></span><button onclick="${r[3]!==undefined?`gram(${r[3]})`:`say(SR[${i}][0])`}">${r[3]!==undefined?"▶":"🔊"}</button></div>`).join("")||(q?"<p>والو</p>":"")}
const roadB=road;road=()=>`<div class="card"><div id="stay"></div><input class="full" style="width:100%" placeholder="🔍 ${LG()>1?"Search":"قلب على درس، جملة، ميدان..."}" oninput="search(this.value)"><div id="res"></div></div>`+roadB().replace(/<div class="card"><svg[\s\S]*?<\/svg>[\s\S]*?<\/div>/,"");
const NAV=[...document.querySelectorAll("#nav button")].map(b=>[b,b.textContent]);
const showB=show;show=p=>{const u=me();u.rest=6;$("hdr").style.display="";document.body.classList.remove("lock");
 if(p=="map"){tab="map";content();loc();app(gemMap())}else{showB(p);if(p=="set")document.querySelector('[onchange*="rest"]')?.previousElementSibling?.remove(),document.querySelector('[onchange*="rest"]')?.remove()}
 NAV.forEach(([b,n])=>{b.textContent=n;tr(b);b.className=b.dataset.tab==p?"active":""});$("hst").textContent="🔥 "+streak()};
