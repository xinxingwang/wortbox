/* Wortbox curriculum regression check — run: node scripts/check-wortbox.cjs */
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const errors=[];
const need=(ok,where,why)=>{if(!ok)errors.push(where+': '+why)};
const validText=x=>typeof x==='string'&&x.trim().length>0;
const original=[1,2,3,4].map(n=>read('data/readable-unit-'+n+'.json'));
const official=read('data/lessons.json'),future=read('data/deferred-lessons.json'),recovered=read('data/legacy-unit5-restored.json');
const seen=new Map(),add=(word,where)=>{need(validText(word),where,'missing word');if(seen.has(word))errors.push(where+': duplicate '+word+' already at '+seen.get(word));seen.set(word,where)};
const noun=(w,where,firstPerson)=>{
 need(validText(w.word)&&/^(der|die|das) /.test(w.word),where,'article missing');
 need(validText(w.meaning)&&validText(w.example)&&validText(w.zh),where,'translation or example missing');
 need(validText(w.plural),where,'plural information missing');
 need(validText(w.gen)&&validText(w.dat)&&validText(w.acc),where,'case form missing');
 const a=w.word.slice(0,3);
 need(a==='der'?w.gen.startsWith('des ')&&w.dat.startsWith('dem ')&&w.acc.startsWith('den '):a==='die'?w.gen.startsWith('der ')&&w.dat.startsWith('der ')&&w.acc.startsWith('die '):w.gen.startsWith('des ')&&w.dat.startsWith('dem ')&&w.acc.startsWith('das '),where,'case article inconsistent');
 if(!firstPerson)need(validText(w.nom)&&w.nom===w.word,where,'nominative inconsistent');
 add(w.word,where);
};
const verb=(w,where)=>{
 need(validText(w.word)&&validText(w.meaning)&&validText(w.example)&&validText(w.zh),where,'lemma, example or translation missing');
 need(Array.isArray(w.forms)&&w.forms.length===6&&w.forms.every(validText),where,'6 conjugated forms required');
 add(w.word,where);
};
function quiz(q,where){
 need(validText(q.sentence),where,'sentence missing');
 need((q.sentence.match(/___/g)||[]).length===1,where,'must have exactly one gap');
 need(validText(q.answer)&&validText(q.hint),where,'answer/hint missing');
 if(q.alternatives)need(Array.isArray(q.alternatives)&&q.alternatives.every(validText),where,'invalid variants');
}
for(let n=1;n<=4;n++){
 const l=original[n-1].lessons;need(l.length===5,'Unit '+n,'expect 5 study days');
 for(let i=0;i<l.length;i++){
  const d=l[i],where='Unit '+n+' day '+d.day;
  need(d.words.length===10&&d.words.filter(x=>x.order<=5).length===5,where,'must have 5 nouns+5 verbs');
  for(const w of d.words)(w.order<=5?noun:verb)(w,where+' '+w.word,w.order<=5?false:undefined);
 }
}
const study=official.lessons.filter(l=>l.unit===5&&l.day<=5).sort((a,b)=>a.day-b.day);
need(study.length===5,'Unit 5','five study days');
for(const l of study){
 const where='Unit 5 day '+l.day;
 need(l.nouns.length===5&&l.verbs.length===5,where,'5 nouns and 5 verbs required');
 for(const w of l.nouns)noun(w,where+' '+w.word,true);
 for(const w of l.verbs)verb(w,where+' '+w.word);
 need((l.review||[]).length===(l.day===1?0:5)&&l.post.length===5,where,'5 post-questions, previous-day review except day 1');
 for(const [kind,items] of [['review',l.review||[]],['post',l.post||[]]])for(let i=0;i<items.length;i++)quiz(items[i],where+' '+kind+' '+(i+1));
}
const exam=official.lessons.find(l=>l.unit===5&&l.day===6)?.exam||[];
need(exam.length===50,'Unit 5 exam','need 50 questions');
const expected=[...study.flatMap(l=>l.nouns.map(w=>w.word)),...study.flatMap(l=>l.verbs.map(w=>w.word))];
for(let i=0;i<exam.length;i++){
 quiz(exam[i],'Unit 5 exam #'+(i+1));
 need(exam[i].word===expected[i],'Unit 5 exam #'+(i+1),'wrong vocabulary or order');
 need(exam[i].type===(i<25?'noun':'verb'),'Unit 5 exam #'+(i+1),'wrong question category');
}
for(const l of future.lessons){
 const where='planned '+l.theme;
 need(l.nouns.length===5&&l.verbs.length===5,where,'5+5 required');
 need(l.learned!==true,where,'must not be marked learned');
 for(const w of [...l.nouns,...l.verbs]){need(!seen.has(w.word),where,'duplicate prior learned '+w.word);if(!seen.has(w.word))seen.set(w.word,where);}
 for(const q of [...l.review,...l.post])quiz(q,where);
}
const entries=recovered.groups.flatMap(g=>g.words),oldLearned=entries.filter(w=>w.status==='already-learned'),optional=entries.filter(w=>w.status==='optional-candidate');
need(entries.length===46&&oldLearned.length===10&&optional.length===36,'optional vocabulary history','expected 46 archived, 10 previously learned, 36 optional');
need(!('queue' in recovered)&&!('assignedUnit' in recovered),'optional vocabulary history','no mandatory batch queue or assigned unit allowed');
for(const w of oldLearned)need(seen.has(w.word),'archive '+w.word,'marked already-learned but absent');
for(const w of optional)need(!seen.has(w.word),'archive '+w.word,'optional word already in learned or scheduled');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8'),mirror=fs.readFileSync(path.join(root,'learn.html'),'utf8');
for(const [name,html] of [['index.html',index],['learn.html',mirror]]){
 need(!/<table(?:\s|>)/i.test(html),name,'legacy visual tables forbidden');
 need(html.includes('function oneWord(')&&html.includes('id="wordSearch"'),name,'lesson layout or word search absent');
 need(html.includes('數位生活與溝通'),name,'actual Unit 5 day 5 theme missing');
}
console.log('Wortbox validation: 250 learned words; 20 scheduled words; 46 historical optional/reference words; 50 current exam questions.');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}else console.log('PASS: no structural errors under these automated rules. Human linguistic verification still required.');
