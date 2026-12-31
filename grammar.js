TR.push(...`القواعد|القواعد|Grammar|Grammatik
القراءة|القراءة|Reading|Lesen
الكتابة|الكتابة|Writing|Schreiben
رجع|رجوع|Back|Zurück
الجواب النموذجي|الإجابة النموذجية|Model answer|Musterlösung`.split("\n").map(r=>r.split("|")));
// [العنوان, الشرح, أمثلة, الغلط الشائع, أسئلة: [سؤال, الصحيح, غلط, غلط]]
const GR=[
["الحروف والنطق","الألمانية فيها 26 حرف + ä ö ü ß. غالبا كتقرا كيف ما كتكتب.",["W = V: Wasser","V = F غالبا: Vater","Z = تْس: Zehn","ei = آي: nein","ie = إي طويلة: vier","sch = ش: Schule"],"ما تقراش W بحال الإنجليزية.",[["W كتنطق بحال","V","W الإنجليزية","F"],["ie فـ vier","إي","آي","إي-إ"],["Z فـ zehn","تْس","ز","ج"]]],
["Artikel: der, die, das","كل اسم عندو أداة: der (مذكر)، die (مؤنث والجمع)، das (محايد). حفظ الأداة مع الكلمة.",["der Tisch","die Tür","das Buch","ein / eine / ein"],"الأداة ما كتبعش العربية: das Mädchen.",[["___ Buch","das","der","die"],["___ Mutter","die","der","das"],["___ Vater","der","die","das"]]],
["الضمائر و sein","ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.",["Ich bin Reda.","Du bist nett.","Wir sind hier."],"Sie بحرف كبير = حضرتك.",[["Ich ___ müde.","bin","bist","ist"],["Du ___ hier.","bist","bin","sind"],["Wir ___ zwei.","sind","seid","ist"]]],
["Präsens","حيد en من الفعل وزيد: ich -e, du -st, er -t, wir -en, ihr -t, sie -en.",["ich lerne","du lernst","er lernt","wir lernen"],"بعض الأفعال كيتبدلو: du liest, er isst.",[["Er ___ in Tetouan.","wohnt","wohne","wohnst"],["Du ___ Deutsch.","lernst","lernt","lerne"],["Ich ___ Tee.","trinke","trinkst","trinken"]]],
["ترتيب الجملة والأسئلة","الفعل فالمرتبة التانية. فسؤال نعم/لا الفعل هو الأول.",["Ich komme aus Marokko.","Heute lerne ich.","Woher kommst du?","Kommst du?"],"غلط: Heute ich lerne.",[["اختار الصحيح","Morgen arbeite ich.","Morgen ich arbeite.","Ich morgen arbeite."],["___ heißt du?","Wie","Wo","Wer"],["___ wohnst du?","Wo","Was","Wie"]]]];
// [العنوان, النص, الترجمة, سؤال, الصحيح, غلط]
const RD=[
["Reda","Hallo! Ich heiße Reda. Ich komme aus Tetouan. Ich lerne jeden Tag Deutsch.","سلام! سميتي Reda. أنا من تطوان. كنتعلم الألمانية كل نهار.","Woher kommt Reda?","Aus Tetouan","Aus Berlin"],
["Ranias Tag","Rania steht um sieben Uhr auf. Sie trinkt Tee und isst Brot. Dann lernt sie Deutsch.","Rania كتفيق مع السبعة. كتشرب أتاي وكتاكل الخبز. من بعد كتقرا الألمانية.","Was trinkt Rania?","Tee","Kaffee"],
["Eine E-Mail","Liebe Sara, am Sonntag habe ich Zeit. Kommst du zu mir? Wir kochen zusammen. Viele Grüße, Rania","عزيزتي سارة، نهار الحد عندي الوقت. تجي عندي؟ نطيبو مجموعين. تحياتي، Rania","Wann hat Rania Zeit?","Am Sonntag","Am Montag"]];
const WR=[["قدم راسك فـ3 جمل.","Ich heiße Reda. Ich komme aus Marokko. Ich wohne in Tetouan."],["كتب على عائلتك فجوج جمل.","Das ist meine Familie. Ich habe einen Bruder."],["عرض صاحبك يشرب أتاي.","Hallo Ali, möchtest du Tee? Komm am Freitag! Viele Grüße"]];
const page=(h,b)=>{app(`<div id="stay"><button onclick="show('road')">رجع</button><h1>${h}</h1>${b}</div>`);scrollTo(0,0)};
function gram(i){const g=GR[i];page(g[0],card(g[0],`<p>${g[1]}</p>${g[2].map(x=>`<p><bdi>${x}</bdi></p>`).join("")}<p>⚠️ ${g[3]}</p>`)+g[4].map((q,n)=>`<div class="card"><p><bdi>${q[0]}</bdi></p>${mix(q.slice(1)).map(o=>`<button class="full" onclick="ans(this,${i},${n})"><bdi>${o}</bdi></button>`).join("")}</div>`).join(""));GA=[]}
let GA=[];
function ans(b,i,n){if(GA[n]!==undefined)return;const q=GR[i][4][n];GA[n]=b.textContent===q[1];b.style.background=GA[n]?"var(--ok)":"var(--no)";if(!GA[n])b.parentElement.insertAdjacentHTML("beforeend",`<p>✓ <bdi>${q[1]}</bdi></p>`);
 if(GA.filter(x=>x!==undefined).length==GR[i][4].length){const u=me();u.gr=u.gr||{};u.gr[i]=GA.filter(x=>x).length;save()}}
function readT(i){const r=RD[i];page(r[0],`<div class="card"><p class="l" style="font-size:20px">${r[1].split(" ").map(w=>`<span onclick="say(this.textContent)">${w}</span>`).join(" ")}</p><button onclick="say(RD[${i}][1])">🔊 سمع</button><details><summary>الترجمة</summary>${r[2]}</details></div><div class="card"><p class="l">${r[3]}</p>${mix([r[4],r[5]]).map(o=>`<button class="full" onclick="this.style.background=this.textContent==RD[${i}][4]?'var(--ok)':'var(--no)'"><bdi>${o}</bdi></button>`).join("")}</div>`)}
function writeT(i){page("الكتابة",`<div class="card"><p>${WR[i][0]}</p><textarea class="l" style="width:100%;min-height:120px;font:inherit" oninput="try{localStorage.w${i}=this.value}catch(e){}">${(localStorage["w"+i]||"").replace(/</g,"&lt;")}</textarea><details><summary>الجواب النموذجي</summary><p class="l">${WR[i][1]}</p></details></div>`)}
const list=(a,f,s)=>a.map((x,i)=>`<button class="full" onclick="${f}(${i})"><span>${x[0]}</span> ${s?s(i):""}</button>`).join("");
const road2=road;road=()=>road2().replace('<div class="card"><svg',m=>card("القواعد",list(GR,"gram",i=>me().gr?.[i]!==undefined?`✅ ${me().gr[i]}/3`:""))+card("القراءة",list(RD,"readT"))+card("الكتابة",list(WR,"writeT"))+m);
