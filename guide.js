// مسار اليوم: خطوة بخطوة
TR.push(...`مسار اليوم|مسار اليوم|Today's path|Dein Weg heute
بدا من هنا ▶|ابدأ من هنا ▶|Start here ▶|Hier starten ▶
ساليتي مسار اليوم 🎉|أنهيت مسار اليوم 🎉|Today's path complete 🎉|Für heute geschafft 🎉
القاعدة|القاعدة|Grammar rule|Grammatik
الدرس|الدرس|Lesson|Lektion
نص للقراءة|نص للقراءة|Reading text|Lesetext
هضر وسجل|تحدث وسجّل|Speak and record|Sprich und nimm auf
كتب|اكتب|Write|Schreib
✔ ساليت، دوز للي موراها|✔ انتهيت، التالي|✔ Done, next step|✔ Fertig, weiter
مراجعة|مراجعة|Review|Wiederholen
حوار|حوار|Dialogue|Dialog
امتحان|اختبار|Test|Test`.split("\n").map(r=>r.split("|")));
const NAMES=["القاعدة","الدرس","نص للقراءة","هضر وسجل","كتب"],ICON=["📐","👨‍🏫","📖","🎙️","✍️"];
let CUR=-1;
const today=()=>{const u=me();if(u.day?.d!==key())u.day={d:key(),ok:[]};return u.day.ok};
const nextStep=()=>[0,1,2,3,4].find(i=>!today().includes(i));
const dayNo=()=>Object.keys(me().log).filter(d=>d<key()).length;
const gi=()=>{const i=GR.findIndex((g,i)=>me().gr?.[i]===undefined);return i<0?dayNo()%GR.length:i};
const doneBtn=()=>`<button class="p full" onclick="finish()">✔ ساليت، دوز للي موراها</button>`;
const add=h=>$("app").insertAdjacentHTML("beforeend",h);
function go(i){content();loc();CUR=i;const u=me();
 if(i==1){if(u.s&&u.s.i>=u.s.steps.length)u.s=null;return start()}
 if(i==3)return show("talk");
 if(i==0)gram(gi());else if(i==2)readT(dayNo()%RD.length);else writeT(dayNo()%WR.length);
 add(doneBtn())}
function finish(){const ok=today();if(CUR>=0&&!ok.includes(CUR))ok.push(CUR);save();const n=nextStep();if(n===undefined){CUR=-1;return show("home")}go(n)}
const plan=()=>{const n=nextStep(),ok=today();return `<div class="card"><h2>مسار اليوم</h2>${NAMES.map((x,i)=>`<button class="full" style="${i===n?"border:2px solid var(--ac)":""}" onclick="go(${i})"><span>${ok.includes(i)?"✅":ICON[i]}</span> <span>${x}</span></button>`).join("")}${n===undefined?"<h2>ساليتي مسار اليوم 🎉</h2>":`<button class="p full" style="padding:18px;font-size:20px" onclick="go(${n})">بدا من هنا ▶</button>`}</div>`};
const homeG=home;home=()=>`<h1>مرحبا ${name(0)} 👋</h1>`+plan()+homeG().replace(/<h1>[\s\S]*?<\/button>/,"").replace(stats(),"");
const showG=show;show=p=>{showG(p);if(p=="home")CUR=-1;if(p=="set")add(stats());if(p=="talk"&&CUR==3)add(doneBtn())};
const STAGE=[["مراجعة",["rev"]],["الكلمات",["learn","pick","listen"]],["حوار",["talk"]],["كتب",["write"]],["امتحان",["exam"]]];
const roomG=room;room=()=>{roomG();const s=me().s,st=s.steps[s.i];
 if(!st){if(!today().includes(1)){today().push(1);save()}$("board").insertAdjacentHTML("beforeend",`<button class="full" onclick="CUR=1;finish()">✔ ساليت، دوز للي موراها</button>`);return}
 $("board").insertAdjacentHTML("afterbegin",`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:13px;margin-bottom:12px">${STAGE.map(([n,k],i)=>`<span style="padding:3px 9px;border-radius:9px;${k.includes(st.k)?"background:#f3f7f0;color:#1b2230;font-weight:700":"opacity:.6"}">${i+1}. <span>${n}</span></span>`).join("")}</div>`)};
