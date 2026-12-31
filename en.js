// الترجمة الإنجليزية للمحتوى، بنفس ترتيب الدروس
const EX=`Hello, Reda!|Good morning, Rania!|Good evening!|Bye, see you tomorrow!|Thank you very much!|A water, please.
I am Reda.|Are you Rania?|My name is Reda.|I am called Rania.|I come from Morocco.|I live in Tetouan.
A coffee, please.|There are two of us.|I have three books.|It is four o'clock.|Five euros, please.|I study six days.
This is my family.|My mother is cooking.|My father works.|I have one brother.|My sister is here.|This is my wife.
This is a book.|The table is big.|The chair is new.|The teacher is nice.|We are learning German.|I am writing a letter.
I drink water.|The bread is fresh.|The tea is hot.|The milk is cold.|We eat together.|What are you drinking?
I am coming at seven.|It is eight o'clock.|The bus comes at nine.|That costs ten euros.|We are eleven people.|It is twelve o'clock.
On Monday I study.|Today is Tuesday.|On Friday we eat couscous.|On Sunday I sleep in.|Today I am working.|Tomorrow I have time.
The apple is red.|The sky is blue.|The tea is green.|The house is white.|The coffee is black.|The banana is yellow.
The house is big.|The flat is small.|My room is bright.|I cook in the kitchen.|The bed is new.|The door is open.
I sleep eight hours.|He works a lot.|We cook together.|I am reading a book.|I am going home.|The children are playing.
The city is beautiful.|The street is long.|Where is the station?|The supermarket is here.|Go left.|The bank is on the right.
I am buying bread.|How much is that?|That is too expensive.|The bread is cheap.|I have no money.|I am eating an apple.
I am tired.|He is ill.|We are happy.|I am hungry.|I am thirsty.|I am going to the doctor.`.split(/[|\n]/);
const DL=`Hello! How are you?|Good, thanks. And you?|Good too.
What is your name?|My name is Rania. And you?|My name is Reda. Where are you from?|I am from Morocco.
How much is the coffee?|Two euros.
Do you have siblings?|Yes, I have a sister.
What is that?|That is a book.
Would you like tea?|Yes, please. Thanks!
What time is it?|It is ten o'clock.
Are you free on Sunday?|Yes, on Sunday I have time.
What colour is the car?|The car is red.
What is your flat like?|It is small but nice.
What are you doing today?|I am working and then cooking.
Excuse me, where is the station?|Go straight on and then left.
I would like two apples, please.|Sure. That is one euro.
How are you?|Not so good. I am ill.`.split(/[|\n]/);
const G=[["Sounds and spelling","German has 26 letters plus ä ö ü ß. It is mostly read as written.",["W = V: Wasser","V = usually F: Vater","Z = ts: Zehn","ei = eye: nein","ie = long ee: vier","sch = sh: Schule"],"Don't read W as in English.",[["W sounds like","V","English W","F"],["ie in vier","ee","eye","ee-eh"],["Z in zehn","ts","z","j"]]],
["Articles: der, die, das","Every noun has an article: der (masculine), die (feminine and plural), das (neuter). Learn it with the word.",null,"The article may surprise you: das Mädchen."],
["Pronouns and sein",null,null,"Sie with a capital = formal you."],
["Present tense","Drop -en from the verb and add: ich -e, du -st, er -t, wir -en, ihr -t, sie -en.",null,"Some verbs change: du liest, er isst."],
["Word order and questions","The verb comes second. In yes/no questions it comes first.",null,"Wrong: Heute ich lerne.",[["Choose the correct one","Morgen arbeite ich.","Morgen ich arbeite.","Ich morgen arbeite."],["___ heißt du?","Wie","Wo","Wer"],["___ wohnst du?","Wo","Was","Wie"]]]];
const RT=["Hello! My name is Reda. I am from Tetouan. I study German every day.","Rania gets up at seven. She drinks tea and eats bread. Then she studies German.","Dear Sara, I have time on Sunday. Will you come to my place? We'll cook together. Best wishes, Rania"];
const WT=["Introduce yourself in 3 sentences.","Write two sentences about your family.","Invite a friend for tea."];
const EXL=LESSONS.flatMap(l=>l.w),DLL=LESSONS.flatMap(l=>l.d);
EXL.forEach((w,i)=>w.x=[w[3],EX[i]||w[3]]);DLL.forEach((d,i)=>d.x=[d[1],DL[i]||d[1]]);
const GR0=GR.map(g=>[...g]),RD0=RD.map(r=>r[2]),WR0=WR.map(w=>w[0]);
function content(){const e=LG()>1?1:0;EXL.forEach(w=>w[3]=w.x[e]);DLL.forEach(d=>d[1]=d.x[e]);
 GR.forEach((g,i)=>GR0[i].forEach((v,k)=>g[k]=e?(G[i][k]??v):v));RD.forEach((r,i)=>r[2]=e?RT[i]:RD0[i]);WR.forEach((w,i)=>w[0]=e?WT[i]:WR0[i])}
const show1=show;show=p=>{content();show1(p)};const room1=room;room=()=>{content();room1()};
