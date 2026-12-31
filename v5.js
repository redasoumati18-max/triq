// ترجمات الدروس الجداد، التقويم فالمكتبة، علامة الدروس المقروءة
allW.forEach((w,i)=>{if(w[5]){w.en=w[5];AW[i]=w[4];AX[i]=w[6];w.x=[w[3],w[7]]}});
DLL.forEach((d,i)=>{if(d[3]){AD[i]=d[2];d.x=[d[1],d[3]]}});
LESSONS.forEach(l=>{if(l.enT)l.en=l.enT});
Object.assign(PL,{"der Monat":"Monate","das Jahr":"Jahre","der Mechaniker":"Mechaniker","der Koch":"Köche","der Fahrer":"Fahrer","der Beruf":"Berufe","die Arbeit":"Arbeiten","die Firma":"Firmen","der Bus":"Busse","der Zug":"Züge","das Auto":"Autos","das Fahrrad":"Fahrräder","die Fahrkarte":"Fahrkarten","die Uhr":"Uhren","die Stunde":"Stunden","die Minute":"Minuten","der Termin":"Termine","die Jacke":"Jacken","die Hose":"Hosen","das Hemd":"Hemden","der Schuh":"Schuhe","das Kleid":"Kleider","der Kopf":"Köpfe","die Hand":"Hände","der Fuß":"Füße","das Auge":"Augen","der Bauch":"Bäuche","der Zahn":"Zähne"});
const home5=home;home=()=>home5().replace(calendar(),"");
const road5=road;road=()=>{let h=calendar()+road5();me().done.forEach(id=>h=h.replace(`onclick="start('${id}')"`,`style="border:2px solid var(--gold);background:var(--card)" onclick="start('${id}')"`));return h};
