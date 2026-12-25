(() => {
'use strict';
const el = id => document.getElementById(id);
const data = JSON.parse(el('data').textContent);
const code = data.edition;
const gh = 'https://github.com/brandon-eigenlabs/consensus-fast-commons-hub';
const wiki = gh + '/blob/wiki-' + code + '/';
const base = 'https://raw.githubusercontent.com/brandon-eigenlabs/consensus-fast-commons-hub/wiki-' + code + '/';
const challenge = 'https://www.yukon.org/consensus-fast';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/*archived-studies*/
const link = (url,label) => {
 if(typeof url==='string' && (url.startsWith(wiki) || url.startsWith(base))) {
  const original=url.slice(url.startsWith(wiki) ? wiki.length : base.length);
  const [name,fragment]=original.split('#');
  if(data.resultFiles && data.resultFiles.includes(name) && !fragment) {
   url=wiki+'COMMONS.md#file-'+name;
  } else if(data.reportParts && Object.hasOwn(data.reportParts,name)) {
   url=wiki+data.reportParts[name]+(fragment?'--'+fragment:'');
  }
 }
 return /^(https:\/\/|#)/.test(url) ? '<a href="' + esc(url) + '">' + esc(label) + '</a>' : esc(label);
};
/*end-archived-studies*/
const short = id => id.slice(0,8);
const format = n => Number(n).toLocaleString('en-US');
const duration = n => n == null ? 'No score' : format(n) + ' ns';
const ms = n => (n / 1e6).toFixed(6);
const index = new Map();
const studies = new Map(data.studies.map(s => [s.id,s]));
const cats = [['','All records'],['p','Papers'],['review','Studies'],['c','Concepts'],['q','Open questions'],['s','All submissions'],['wins','Promotions']];
const count = n => n + (n === 1 ? ' record' : ' records');
const norm = t => t.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const rtype = r => r.study ? 'Study' : ({s:'Submission',p:'Paper',c:'Concept',q:'Open question'}[r.kind]);
const tname = id => data.topics[id]?.title || id;
const record = (kind,id,fields,sub) => {
 const key = kind + '/' + id;
 const rec = {kind,key,...fields,sub,concepts:fields.concepts || []};
 rec.search = norm([key,rtype(rec),...Object.values(fields).flat().filter(Boolean),...rec.concepts.map(tname)].join(' '));
 index.set(key,rec);
};
const latest = data.submissions.map(s => ({...s,...(data.submissionReviews?.credits?.[s.id] || {})})).reverse();
const promotions = data.submissions.filter(s => s.promotion === 'promoted' && s.official_ns != null);
const best = promotions.reduce((a,b) => a.official_ns <= b.official_ns ? a : b);
for (const s of latest.filter(s => studies.has(s.id))) record('s',short(s.id),{...s,...studies.get(s.id),study:true},short(s.id));
for (const q of data.questions.slice().reverse()) record('q',q.id,q,'');
for (const [id,c] of Object.entries(data.topics)) record('c',id,{id,...c,concepts:[id]},'');
for (const p of data.papers.slice().sort((a,b) => b.year-a.year || a.title.localeCompare(b.title))) record('p',p.id,p,p.year);
for (const s of latest.filter(s => !studies.has(s.id))) record('s',short(s.id),{...s,title:'Submission ' + short(s.id)},s.date);
const records = Array.from(index.values());
const bySub = id => index.get('s/' + short(id));
const menu = items => items.length ? '<div class="menu">' + items.join('') + '</div>' : '';
const route = (url,title,desc) => '<a class="route" href="' + esc(url) + '"><span><strong>' + esc(title) + '</strong><span class="muted">' + esc(desc) + '</span></span></a>';
const brief = r => r.kind === 's' ? (r.study ? short(r.id)+' · ' : '') + duration(r.official_ns)+' · '+r.status+' · '+r.date :
 r.kind === 'p' ? r.authors.slice(0,3).join(', ') + (r.authors.length>3 ? ' et al.' : '')+' · '+r.year :
 r.kind === 'q' ? r.state : 'Concept';
const routes = arr => menu(arr.filter(Boolean).map(r => route('#'+r.key,r.title,brief(r))));
const para = (title,body) => body ? '<h3>'+esc(title)+'</h3><p>'+esc(body)+'</p>' : '';
const section = (title,list) => list.length ? '<h2>'+esc(title)+'</h2>' + routes(list) : '';
const disclosure = (title,list) => list.length ? '<details><summary>'+esc(title)+' ('+list.length+')</summary>' + routes(list) + '</details>' : '';
const pills = ids => '<div class="pills">' + ids.map(id => '<a class="pill" href="#c/' + esc(id) + '">' + esc(tname(id)) + '</a>').join('') + '</div>';
const actions = arr => '<div class="actions">' + arr.join('') + '</div>';
const foot = () => '<footer class="foot"><p>Independent, AI-assisted research notes. Data captured '+esc(data.snapshot)+(code==='034'?'. The full track is closed. Check the primary papers and ':'. Rankings can change. Check the primary papers and ')+link(challenge,'Yukon')+' for current results.</p><p>' +
 [link(gh+'/tree/wiki-'+code,'Markdown wiki ↗'),link(gh+'/tree/edition-'+code,'Signed edition '+code+' ↗'),link(wiki+'queries.md','Example queries ↗'),link(base+'semantic-graph.jsonld','JSON-LD ↗'),link(base+'bibliography.bib','BibTeX ↗'),link(base+'bibliography.csl.json','CSL JSON ↗')].join(' ') +
 '</p><details><summary>Verify this snapshot</summary><p>Use the '+link(wiki+'COMMONS.md','verification recipe')+' to check the underlying files. This reader is a separate view of that material.</p><p>Research Commons edition</p><p class="ident">'+esc(data.digest)+'</p><p>Approval</p><p class="ident">'+esc(data.approval)+'</p></details></footer>';
const option = ([value,name]) => '<option value="'+esc(value)+'">'+esc(name)+'</option>';
el('kind').innerHTML = cats.map(option).join('');
el('topic').innerHTML = [['','All concepts'],...Object.entries(data.topics).map(([id,o])=>[id,o.title]).sort((a,b)=>a[1].localeCompare(b[1]))].map(option).join('');
const paperAliases=new Map(data.papers.flatMap(p=>(p.alsoCitedAs||[]).map(key=>['p/'+key,'p/'+p.id])));
const active = () => paperAliases.get(location.hash.slice(1))||location.hash.slice(1)||'home';
const matches = (r,k,t,terms) => (!k || r.kind===k || k==='review' && r.study || k==='wins' && r.promotion==='promoted') &&
 (!t || r.concepts.includes(t)) && terms.every(term => r.search.includes(term));
function highlight(align=false) {
 const old = el('list').querySelector('[aria-current]');
 if(old) old.removeAttribute('aria-current');
 const r = index.get(active());
 if(!r) return;
 const a = el('result-'+r.key);
 if(a) {
  a.setAttribute('aria-current','page');
  if(align) a.scrollIntoView({block:'nearest'});
 }
}
function filter() {
 const k = el('kind').value, t = el('topic').value, terms=norm(el('search').value).split(/\s+/).filter(Boolean);
 const hits = records.filter(r => matches(r,k,t,terms));
 if(k==='s' || k==='wins') hits.sort((a,b) => latestOrder.get(a.id)-latestOrder.get(b.id));
 // A full ID or its prefix should find the entry itself before its citations.
 if(terms.length===1 && terms[0].length>=4) {
  const key=terms[0];
  const rank=r=>r.id===key?0:r.id.startsWith(key)?1:2;
  hits.sort((a,b)=>rank(a)-rank(b));
 }
 el('count').textContent = count(hits.length);
 el('list').innerHTML = hits.map(r => '<a class="entry" id="result-'+esc(r.key)+'" href="#'+esc(r.key)+'"><span class="meta"><span>'+esc(rtype(r))+'</span><span>'+esc(r.sub)+'</span></span><strong>'+esc(r.title)+'</strong></a>').join('') ||
 '<div class="empty">No matches. Try a shorter phrase, remove a filter or press Reset.</div>';
 el('list').scrollTop=0;
 highlight();
}
const latestOrder = new Map(latest.map((s,i)=>[s.id,i]));
const mobile = matchMedia('(max-width:775px)');
function browse(open,focus=false) {
 const shown = open && mobile.matches;
 document.body.classList.toggle('open',shown);
 el('libraryBtn').setAttribute('aria-expanded',String(shown));
 el('libraryBtn').textContent = shown?'Close':'Browse';
 if(focus) el(open?'search':'article').focus({preventScroll:true});
}
function reset(kind='') {
 el('search').value=''; el('topic').value=''; el('kind').value=kind;
 filter(); browse(true,true);
}
el('clear').onclick = () => reset();
el('kind').onchange=el('topic').onchange=el('search').oninput=filter;
el('libraryBtn').onclick=()=>browse(!document.body.classList.contains('open'),true);
mobile.addEventListener('change',()=>browse(false));
document.addEventListener('keydown',e=>{
 if(e.ctrlKey || e.metaKey || e.altKey) return;
 if(e.key==='/' && !e.target.closest('input,select,textarea,[contenteditable]')) {e.preventDefault();browse(true,true);el('search').select();}
 if(e.key==='Escape' && document.body.classList.contains('open')) browse(false,true);
 if(e.key==='Enter' && e.target===el('search')) el('list').querySelector('a')?.click();
});
document.addEventListener('click',event=>{
 const a=event.target.closest('a[href^="#"]');
 if(!a || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
 if(a.getAttribute('href')==='#article'){ event.preventDefault();browse(false,true);return; }
 event.preventDefault();
 const target = a.getAttribute('href');
 if(location.hash!==target) history.pushState(null,'',target);
 show();
});
let all = false;
function plot() {
 const pane=el('drawing');
 if(!pane || !pane.clientWidth) return;
 const series = all ? promotions : promotions.slice(-12);
 const off = promotions.length-series.length;
 const w=pane.clientWidth,h=w<455?175:188;
 const l=all?48:69,r=w-9,t=21,b=h-26;
 const ns=series.map(s=>s.official_ns);
 const step=all?1e8:2e4;
 const lower=Math.floor(Math.min(...ns)/step)*step;
 const upper=Math.ceil(Math.max(...ns)/step)*step;
 const x=i=>l+(r-l)*i/(series.length-1);
 const y=n=>b-(n-lower)*(b-t)/Math.max(upper-lower,1);
 const chart=['<svg viewBox="0 0 '+w+' '+h+'" role="group" aria-label="Promoted scores in milliseconds by submission order. Each point links to its record.">'];
 for(let i=0;i<=4;i++){
  const n=lower+(upper-lower)*i/4;
  chart.push('<path d="M'+l+' '+y(n)+'H'+r+'" stroke="#315a56" stroke-width="1"/><text x="'+(l-9)+'" y="'+(y(n)+4)+'" text-anchor="end">'+(n/1e6).toFixed(all?0:3)+'</text>');
 }
 const line=series.map((s,i)=>i===0?'M'+l+' '+y(s.official_ns):'H'+x(i)+'V'+y(s.official_ns)).join(' ');
 chart.push('<path d="'+line+'V'+b+'H'+l+'Z" fill="#b0f1c3" opacity=".09"/><path d="'+line+'" fill="none" stroke="#a6e5be" stroke-width="2.25" stroke-linejoin="round"/>');
 const ticks=w<445?3:5;
 for(let i=0;i<ticks;i++){
  const j=Math.round(i*(series.length-1)/(ticks-1));
  chart.push('<text text-anchor="middle" x="'+x(j)+'" y="'+(h-5)+'">#'+(off+j+1)+'</text>');
 }
 series.forEach((s,i)=>{
  const lab = 'Record '+(off+i+1)+', '+short(s.id)+', '+duration(s.official_ns);
  chart.push('<a href="#s/'+short(s.id)+'" data-row="'+i+'" aria-label="'+esc(lab)+'"><title>'+esc(lab)+'</title><circle class="point" cx="'+x(i)+'" cy="'+y(s.official_ns)+'" r="'+(all?2.7:4.5)+'"/><circle cx="'+x(i)+'" cy="'+y(s.official_ns)+'" r="'+Math.max(2,Math.min(15,.51*(r-l)/(series.length-1)))+'" fill="transparent"/></a>');
 });
 pane.innerHTML=chart.join('')+'</svg>';
 const peek=i=>{
  const s=series[i];
  el('peek').innerHTML='#'+(off+i+1)+' &nbsp; '+link('#s/'+short(s.id),short(s.id))+' &nbsp; '+duration(s.official_ns)+' · '+esc(s.date);
 };
 for(const a of pane.querySelectorAll('a')) a.onmouseenter=a.onfocus=()=>peek(Number(a.dataset.row));
 peek(series.length-1);
 el('latest').setAttribute('aria-pressed',String(!all));
 el('all').setAttribute('aria-pressed',String(all));
}
function lab() {
 return '<div class="eyebrow">Interactive example · Seven participants</div><h1>Who can vouch for both groups?</h1>'+
 '<p class="lede">Each group includes five people. Reporter 5 sends a short report with no candidate list. Choose the two people each group leaves out, then see who else the two groups share.</p>'+
 '<section class="bench" aria-label="Quorum comparison">'+
 '<div class="choose"><label>Group A leaves out<select id="omitA" aria-label="Omitted pair in group A"></select></label><label>Group B leaves out<select id="omitB" aria-label="Omitted pair in group B"></select></label></div>'+
 '<div class="patterns"><button data-ex="same">Same group</button><button data-ex="one">One common omission</button><button data-ex="none">Disjoint omissions</button></div>'+
 '<div id="overlap"></div><div id="result" role="status"></div></section>'+
 '<p class="sidenote">The example allows any two participants to be faulty. The lower bound counts only shared honest people other than the reporter.</p>'+
 '<h2>How many groups can one report cover?</h2>'+
 '<p>The two omitted pairs must share a person to leave three other people in common. Each family has to pass this test for every pair of groups it contains. There are 15 possible groups for reporter 5. Their '+format(data.lab.families_checked)+' subfamilies include the empty family.</p>'+
 '<div class="stats">'+[['Passing families',data.lab.families_passing],['Largest size',data.lab.largest[0].group_indices.length],['Families of that size',data.lab.largest.length]].map(([a,n])=>'<div><span>'+a+'</span><b>'+n+'</b></div>').join('')+'</div>'+
 '<p>All five groups in a largest family omit the same person. If the reporter is silent, every group in its family can stall. A live protocol needs another route. Even a shared honest witness helps only if its two reports constrain the same value.</p>'+
 actions([link(wiki+'rosters.md','Read the counting argument ↗'),link(base+'intersections.json','Enumeration data ↗'),link(wiki+'fragments.md','Try the coded counterexample ↗')])+
 section('Related records',['c/intersecting-families','p/erdos-ko-rado','p/byzantine-quorums','s/48487466','s/69b6e091','q/roster-release'].map(k=>index.get(k)));
}
function bindLab() {
 const {reporter,n,f,groups,omitted_pairs:pairs}=data.lab;
 const both=el('omitA'),other=el('omitB');
 both.innerHTML=other.innerHTML=pairs.map((p,i)=>option([i,p.join(' and ')])).join('');
 const position=p=>pairs.findIndex(ids=>ids[0]===p[0]&&ids[1]===p[1]);
 function draw(){
  const a=groups[+both.value], b=groups[+other.value];
  const share=a.filter(i=>b.includes(i)&&i!==reporter);
  function row(name,ids,shared=false) {
   const html=Array.from({length:n},(_,i)=>{
     const has=ids.includes(i),own=i===reporter;
     const title=own?(shared?'Reporter excluded':'Reporter'):(has?'Member '+i:'Absent '+i);
     return '<td><span class="disc'+(own?' reporter':share.includes(i)?' shared':!has?' absent':'')+'" title="'+title+'">'+(own&&shared?'R':has?i:'–')+'</span></td>';
   }).join('');
   return '<tr><th scope="row">'+name+'</th>'+html+'</tr>';
  }
  el('overlap').innerHTML='<table><caption>Reporter 5 is marked R on the last row</caption><tbody>'+row('Group A',a)+row('Group B',b)+row('Shared',share,true)+'</tbody></table>';
  const min=Math.max(0,share.length-f);
  el('result').className=min>0?'pass':'problem';
  el('result').innerHTML='<strong>'+(min?'The overlap test passes':'The overlap test fails')+'</strong><p>Besides reporter 5, the groups share '+share.join(', ').replace(/, ([0-9])$/,' and $1')+'. '+(min?'At least '+min+' of these '+share.length+(min===1?' is':' are')+' honest.':'Both may be faulty.')+'</p>';
 }
 both.onchange=other.onchange=draw;
 const examples={same:[0,1],one:[0,3],none:[2,3]};
 document.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{
  both.value=position([0,1]);other.value=position(examples[b.dataset.ex]);draw();
 });
 both.value=position([0,1]);other.value=position(examples.one);draw();
}
// Bits 0 through 6 name voters. The two fault sets are ordered and may overlap.
/*anchors-lab*/function anchorsLab(){
 return '<div class="eyebrow">Interactive · Late commitment</div>'+
 '<h1>Which reply binds the value?</h1>'+
 '<p class="lede">Four replies have arrived. Before committing as the fifth member, can the receiver show that an ordinary group already supports x?</p>'+
 '<section class="bench anbox" aria-labelledby="anheading">'+
 '<h2 id="anheading">Change the labels on two replies</h2>'+
 '<p>Each label names five participants. Hide a label to keep the reply and ignore the roster.</p>'+
 '<div class="anpresets" role="group" aria-label="Examples"><button id="anconflict">Both omit 4</button><button id="anone">Use 6’s label alone</button><button id="andesignated">Let 3 decide</button><button id="anoriginal">Original check</button></div>'+
 '<div class="aninputs">'+
 '<label>Receiver<select id="anreceiver"><option>0</option><option>3</option><option>4</option></select></label>'+
 '<label><span id="anfromA">Label from 5</span><select id="anfirst"></select></label>'+
 '<label><span id="anfromB">Label from 6</span><select id="ansecond"></select></label>'+
 '<label>Faulty parties<select id="anbad"></select></label></div>'+
 '<div id="anmatrix"></div>'+
 '<p class="annote anlegend"><span><b>V</b> Known vote for x</span><span><b>×</b> Faulty</span><span><b>●</b> Other member</span><span><b>–</b> Outside</span></p>'+
 '<div id="anresult" class="anout" role="status" aria-live="polite" aria-atomic="true"></div>'+
 '<div class="anbarhead"><h3>Across all 22 fault sets</h3><button id="anfind">Show a gap</button></div>'+
 '<div id="anstrip" aria-hidden="true"></div>'+
 '<p id="anstats" class="annote"></p>'+
 '<details><summary>Which facts does the receiver have?</summary>'+
 '<p>The other two acknowledgments remain in place. The receiver has a genuine vote for x, the primary advertisement, matching votes from 0 and 3, and local validation of x. Participant 5 sent a report naming 02356, and 6 sent one naming 03456. Each has a fixed roster even if the sender later acknowledges a different group.</p>'+
 '<p>A genuine reply with one of these four labels implies an ordinary certificate. Each label contains 0, omits 1 and differs from the late group 03456. That excludes a switch, a double check and another late commitment. A genuine voter for x in the ordinary roster pins its value to x.</p>'+
 '<p>The fault set is visible only to the reader. The receiver must be able to act in every compatible case. An inconsistent row cannot arise under these assumptions. A gap means this test leaves the value unresolved.</p></details></section>'+
 '<section class="bench anbox" aria-labelledby="anfifth"><h2 id="anfifth">Does the fifth commitment matter?</h2>'+
 '<p>For this separate check, assume every genuine signer kept in the group commits to x. A faulty participant or one without that commitment may later deny x. Five denials can rule it out.</p>'+
 '<div class="ancutinputs"><label>Omit a commitment<select id="anmissing"></select></label><p id="anwith" class="annote"></p></div>'+
 '<div id="ancut" class="anout" role="status" aria-live="polite" aria-atomic="true"></div>'+
 '<p class="annote">The receiver and faults follow the example above. Only an actual commitment counts. A local vote alone leaves the same gap as omitting the local state.</p></section>'+
 '<section class="bench anbox" aria-labelledby="anbyte"><h2 id="anbyte">One byte, three possible replies</h2>'+
 '<p>Receiver 4 still lacks 2’s vote. At 5, deliver its own report first, then records from 4, 6, 0, 3 and 2. On the last arrival 5 can choose among three valid groups. Each reply costs one payload byte.</p>'+
 '<div class="anbyteform"><label>What reaches 6 late?<select id="andelayed"><option value="4">Vote from 4</option><option value="5">Report from 5</option></select></label>'+
 '<div><span class="anlabel" id="anpick">Reply selected by 5</span><div id="ancodes" role="group" aria-labelledby="anpick"></div></div></div>'+
 '<div id="anbyteout" class="anout" role="status" aria-live="polite" aria-atomic="true"></div>'+
 '<button id="antry">Test this pair above ↑</button><p id="anorders" class="annote"></p></section>'+
 '<p>Read '+link(wiki+'anchors.md#labels','why a label matters')+', '+link(wiki+'anchors.md#cases','try the counterexamples')+' or '+link(wiki+'anchors.md#order','trace the one-byte choices')+'. Compare the '+link(wiki+'late-clock.md#timing','timing experiment')+'.</p>'+
 '<p class="anend">These checks compare evidence in a finite model. Reachable schedules, agreement and termination still need separate proofs. '+link(base+'anchors.json','Download the scripts and tables')+' or '+link(wiki+'anchors.md#repeat','repeat the checks')+'.</p>'+
 menu([route('#q/one-anchor','Which acknowledgment needs its exact roster?','Test a single label when its sender is faulty.'),
       route('#q/last-receiver','Can one byte help the last receiver?','Compare replies of equal length.'),
       route('#c/indirect-certificate','What does an earlier certificate prove?','Separate two rosters with a common value.'),
       route('#c/quorum-choice','Which valid group should the sender choose?','Trace the effect on a different participant.')]);
}
function bindAnchors(){
 const e=k=>document.getElementById('an'+k);
 const f=data.anchors,ex=f.exercise,digits=a=>a.join(''),names=a=>a.join(', ')||'none';
 const options=vals=>vals.map(([v,s])=>'<option value="'+esc(v)+'">'+esc(s)+'</option>').join('');
 const labelOptions=options([...ex.labels.map(q=>[q,q]),['-','Hidden']]);
 e('first').innerHTML=e('second').innerHTML=labelOptions;
 const j=()=>Number(e('receiver').value);
 const pair=()=>[e('first').value,e('second').value];
 const profile=()=>ex.profiles.find(p=>p.receiver===j()&&p.labels.join()===pair().join());
 const current=p=>p.rows.find(r=>digits(r.bad)===e('bad').value);
 const show=(target,state,title,detail)=>{
   target.className='anout '+state;
   target.innerHTML='<strong>'+esc(title)+'</strong><p>'+esc(detail)+'</p>';
 };
 function roster(p,r){
   const sender=ex.slotSenders[j()],people=[0,1,2,3,4,5,6];
   const lines=[['Local group',ex.late,null],...p.labels.map((q,i)=>['From '+sender[i],q,sender[i]])];
   const head=people.map(i=>'<th scope="col">'+i+'</th>').join('');
   const rows=lines.map(([label,q,from])=>{
     const muted=from!==null&&r.bad.includes(from);
     const cells=q==='-'||muted?'<td class="anhide" colspan="7">'+(muted?'Faulty sender':'Hidden label')+'</td>':people.map(i=>{
       const [style,glyph,title]=!q.includes(i)?['anoff','–','Outside this group']:r.bad.includes(i)?['anfail','×','Faulty member']:
         [0,3,j()].includes(i)?['anx','V','Known genuine vote for x']:['another','●','Other member'];
       return '<td class="'+style+'"><span aria-hidden="true">'+glyph+'</span><span class="ansr">'+title+'</span></td>';
     }).join('');
     return '<tr><th scope="row">'+esc(label)+'</th>'+cells+'</tr>';
   }).join('');
   e('matrix').innerHTML='<table class="anrosters"><caption class="ansr">Which participants can establish x in the local group and each acknowledgment</caption><thead><tr><th scope="col">Member</th>'+head+'</tr></thead><tbody>'+rows+'</tbody></table>';
 }
 function explain(p,r){
   const q=r.witness,k=r.anchor,i=r.positive;
   if(r.inconsistent)return ['animpossible','These observations cannot coexist.',
     'An honest sender named 02456, which includes 5 and omits 3. Honest 5’s report requires 3 to be present or to have used its own genuine vote. Here 3 is faulty.'];
   switch(r.proof){
    case 'self':return ['anok','The receiver’s vote binds '+q+'.',
      'Sender '+k+' is genuine. Its ordinary group includes '+j()+', whose own vote for x fixes the group’s value.'];
    case 'shared':return ['anok','Voter '+i+' binds '+q+'.',
      'Sender '+k+' is genuine. Even though the group omits '+j()+', it contains '+i+', a genuine voter for x.'];
    case 'vacant':return ['anok','The local group 03456 supports x.',
      'The known votes cover the genuine members of 0, 3 and 4. Participant 5 is faulty. '+(r.bad.includes(6)?'So is 6.':'Participant 6 has the exact report for 03456.')];
    case 'designated':return ['anok','Voter 3 still binds '+q+'.',
      'The group named by '+k+' omits 3 but includes honest 5. Its report designates 3. A use without 3 in the group requires 3’s own genuine vote for x.'];
    case 'own':return ['anok','Voter 3 supplies the missing link.',
      'Build a witness on 03456. The known votes cover 0, 3 and 4 wherever genuine. Report 5 names 02356 and designates honest voter 3. That voter’s own vote for x permits this use.'+(r.bad.includes(6)?' Participant 6 is faulty.':' Report 6 matches the local group.')];
    case 'single':return ['anok','One report completes 03456.',
      'With 6 faulty, all other genuine positions apart from 5 voted for x. The row from 5 and the local group both omit 1 and retain 3, so the single-report rule applies.'];
    case 'other':return ['anok','Group 02356 supplies another witness.',
      'The known votes cover 0 and 3 wherever genuine. Participant 2 is faulty, so its vote is unnecessary. '+
      (r.bad.includes(5)?'Participant 5 is faulty. No report from 5 is required. ':'The report from 5 matches 02356. ')+
      (r.bad.includes(6)?'Participant 6 is faulty. No report from 6 is required.':'Participant 6 can use its report for 03456 because 2 is faulty.')];
    case 'gap':{
      const other=f.audit.conflicts.find(v=>v.receiver===j()&&v.labels.join()===p.labels.join()&&digits(v.bad)===digits(r.bad));
      if(other){
        const voters=Object.entries(other.honestVotes).filter(([,v])=>v==='y').map(([n])=>n);
        return ['anwarn','A different value can fit '+other.otherWitnesses[0]+'.',
          (voters.length===1?'Genuine voter '+voters[0]+' can back y':'Genuine voters '+voters.join(' and ')+' can back y')+
          ' while '+j()+' votes for x. Participants '+r.bad.join(' and ')+' can equivocate. The label misses the receiver.'];
      }
      return ['anwarn','The replies leave a gap.',
       'The visible labels and known votes do not establish an ordinary witness for x. Keeping the identities alone cannot close this gap in the test.'];
    }
   }
 }
 function cut(){
   const missing=e('missing').value;
   const r=f.fifth.rows.find(v=>v.receiver===j()&&digits(v.bad)===e('bad').value&&String(v.missing??'')===missing);
   const negative=r.cuts[0];
   e('with').textContent='Receiver '+j()+' · Faulty parties '+names(r.bad);
   show(e('cut'),negative?'anwarn':'anok',negative?'Five denials can exclude x.':'Five denials cannot form.',
     'Genuine commitments remain at '+names(r.committed)+'. '+(negative?'The denials can come from '+names(negative)+'.':
        'At most '+(7-r.committed.length)+' participants can deny x.'));
 }
 function draw(){
   const p=profile(),r=current(p);
   roster(p,r);
   show(e('result'),...explain(p,r));
   const covered=p.rows.length-p.gaps-p.inconsistent;
   e('stats').textContent=covered+' covered · '+p.gaps+(p.gaps===1?' gap':' gaps')+' · '+p.inconsistent+' inconsistent. '+
     (p.study?'The timing study uses this pair.':'This is a proposed variation on the study.');
   e('strip').innerHTML=p.rows.map(v=>'<span class="'+(v===r?'anchosen ':'')+(v.inconsistent?'anvoid':v.proof==='gap'?'anhole':'anbound')+'"></span>').join('');
   e('find').disabled=p.gaps===0;
   e('find').textContent=p.gaps===0?'No gaps':r.proof==='gap'?(p.gaps>1?'Next gap':'Try a covered case'):'Show a gap';
   cut();
 }
 function setReceiver(who,a,b,bad,missing){
   e('receiver').value=String(who);
   const slots=ex.slotSenders[who];
   e('fromA').textContent='Label from '+slots[0];e('fromB').textContent='Label from '+slots[1];
   e('first').value=a;e('second').value=b;
   const p=profile();
   e('bad').innerHTML=options(p.rows.map(v=>[digits(v.bad),v.bad.join(' and ')||'None']));
   e('bad').value=p.rows.some(v=>digits(v.bad)===bad)?bad:'';
   e('missing').innerHTML=options([['','Keep all five'],[who,who+' · local state'],...[...ex.late].filter(i=>i!=who).map(i=>[i,i+' · remote state'])]);
   e('missing').value=missing==null?'':String(missing);
   draw();
 }
 e('receiver').onchange=()=>setReceiver(j(),...pair(),e('bad').value,null);
 e('bad').onchange=e('first').onchange=e('second').onchange=draw;
 e('missing').onchange=cut;
 e('conflict').onclick=()=>setReceiver(4,'02356','02356','03',null);
 e('one').onclick=()=>setReceiver(4,'-','02346','36',null);
 e('designated').onclick=()=>setReceiver(3,'02356','-','4',null);
 e('original').onclick=()=>setReceiver(4,'02356','02346','06',null);
 e('find').onclick=()=>{
   const p=profile(),i=p.rows.indexOf(current(p));
   const alternate=p.gaps===1&&p.rows[i].proof==='gap';
   const r=[...p.rows.slice(i+1),...p.rows.slice(0,i+1)].find(v=>!v.inconsistent&&((v.proof==='gap')!==alternate));
   if(r){e('bad').value=digits(r.bad);draw();}
 };
 e('conflict').click();
 const variants=f.labels.choices;
 const at5=[...new Set(variants.map(v=>v.label5))];
 let selected=at5[0];
 e('codes').innerHTML=at5.map(q=>'<button data-ancode="'+esc(q)+'">'+esc(q)+'<small>Byte '+esc(variants.find(v=>v.label5===q).byte5)+'</small></button>').join('');
 const buttons=[...e('codes').children];
 const choice=()=>variants.find(v=>v.label5===selected&&v.missingAt6===Number(e('delayed').value));
 function bytes(){
   const v=choice(),gap=v.uncovered.length>0;
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ancode===selected)));
   const reason=gap?'Both labels omit 4. Faults at 0 and 3 leave a gap.':
      v.usesOnlyLabel5&&v.usesOnlyLabel6?'Either exact label suffices here.':
      'The exact label from '+(v.usesOnlyLabel5?'5':'6')+' suffices here.';
   show(e('byteout'),gap?'anwarn':'anok','Sender 5 names '+v.label5+'. Sender 6 names '+v.label6+'.',
        reason+' '+(v.studyGuard?'The study accepts this pair.':'The study requires a different pair.'));
 }
 buttons.forEach(b=>b.onclick=()=>{selected=b.dataset.ancode;bytes()});
 e('delayed').onchange=bytes;
 e('try').onclick=()=>{
   const v=choice();
   setReceiver(4,v.label5,v.label6,'03',null);
   e('receiver').focus({preventScroll:true});
   e('heading').scrollIntoView({block:'start'});
 };
 const orders=f.labels.orders,all=orders.reduce((n,r)=>n+r.count,0);
 e('orders').textContent='All three replies are available at the first eligible check in '+orders.find(r=>r.atFirstCheck.length===3).count+' of '+all+' arrival orders. The counts describe possible orders without assigning them probabilities.';
 bytes();
}

/*end-anchors-lab*//*upgrades-lab*/function upgradesLab(){
 return '<div class="eyebrow">Interactive · Recovery</div>'+
 '<h1>Can a sender take back its support?</h1>'+
 '<p class="lede">Participant 3 can send 6 a preliminary reply about x before 3 has an ordinary commitment. If 3 later reports that it never committed, how should a reader in recovery count that report?</p>'+
 '<p>The group is 2, 3, 4, 5 and 6. Only a designated recipient may use a preliminary reply. It needs its own ordinary commitment and ordinary acknowledgments from the other three members. At most two of the seven participants can lie.</p>'+
 '<section class="bench upbox" aria-labelledby="upstep1"><h2 id="upstep1">Check the five negative reports</h2>'+
 '<p>Five distinct reports against x form a cut that rules it out. For 3, test an extra condition. A release means that 3 has ruled out sending the preliminary reply to a particular recipient. The recipient’s own negative means that it has ruled out its ordinary commitment to x.</p>'+
 '<div class="upactions" role="group" aria-label="Examples"><button id="upsingle">A return at 6</button><button id="upmixed">Different reasons</button><button id="upunsafe">An unused release</button></div>'+
 '<div class="upfields"><label>Eligible recipients<select id="uptargets"><option value="0">Only 6</option><option value="1">5 and 6</option></select></label>'+
 '<label>To count 3, require<select id="uprule"><option value="paired">A reason per recipient</option><option value="ordinary">No extra evidence</option><option value="either">A reason for at least one</option><option value="pooled">All releases or all negatives</option></select></label></div>'+
 '<p id="uprange" class="upsmall"></p><label for="upslider">Observation <output id="upnumber"></output></label>'+
 '<input type="range" id="upslider" min="1" step="1" value="1"><div id="upshow" aria-live="polite" aria-atomic="true" role="status"></div>'+
 '<p class="upsmall">A return example assumes all permitted negatives arrive. A recovery example assumes no honest ordinary commitment and waits for all honest terminal reports. A missing message supplies no evidence.</p></section>'+
 '<h2>One sender, two packets</h2>'+
 '<p>Return to one eligible recipient. The preliminary reply P from 3 is usable only at 6. Its ordinary upgrade U is usable at either receiver. Both name x. Try delivering the upgrade first, or remove a signer and count packets.</p>'+
 '<section class="bench upbox" aria-label="Packet delivery order"><div class="upactions"><button id="upone">One signer short</button><button id="upstrong">Upgrade first</button><button id="upwrong">Wrong receiver</button></div>'+
 '<div class="upfields"><label>Receiver<select id="upwho"><option>6</option><option>5</option></select></label>'+
 '<label>Arrival order<select id="uporder"><option value="">Neither packet</option><option value="P">P only</option><option value="U">U only</option><option value="PU">P then U</option><option value="UP">U then P</option></select></label></div>'+
 '<label class="uptick"><input id="upown" type="checkbox" checked> Receiver has committed x</label>'+
 '<p>Which other acknowledgments arrived?</p><div id="upothers" class="upactions" role="group" aria-label="Other signers"></div>'+
 '<div id="uppolicy" aria-live="polite" aria-atomic="true" role="status"></div>'+
 '<p class="upsmall">The restricted rule counts each sender once. An ordinary upgrade remains useful after a preliminary reply, including when it arrived first. A later packet cannot erase it.</p></section>'+
 '<p>Read the '+link(wiki+'upgrades.md','recovery argument')+', inspect the '+link(wiki+'restricted-reply.md','timing comparison')+' or download '+link(base+'upgrades.json','the Lean fragment, tests and queue model')+'.</p>'+
 menu([route('#q/two-options','Can these shortcuts coexist?','Identify the extra row needed for each recipient.'),
       route('#q/late-upgrade','Can the same sender count twice?','Trace a delayed preliminary reply.'),
       route('#c/conditional-denial','What closes an option?','Compare two kinds of terminal evidence.')]);
}
function bindUpgrades(){
 const e=k=>document.getElementById('up'+k),d=data.upgrades,values=a=>a.join(', ')||'none';
 const group=()=>d.exercise.groups[Number(e('targets').value)],rules=()=>e('rule').value;
 function draw(){
  const g=group(),k=rules(),stats=g.counts[k],n=Number(e('slider').value),r=g.rows[n-1];
  const first=r.kind==='return',cut=r.cuts[k][0],conflict=first&&!!cut,stuck=!first&&!cut&&!r.unresolvedFaulty.length;
  e('number').textContent=n+' of '+g.rows.length;
  e('range').textContent='Across '+g.returnCases+' return observations this rule excludes a returned value in '+stats.conflict+'. Across '+g.originCases+' recovery observations it leaves '+stats.noOrigin+' with no supporting receipt or commitment.';
  const permit=g.targets.map(i=>r.released.includes(i)||r.against.includes(i));
  const allow=k==='ordinary'||(k==='paired'?permit.every(Boolean):k==='either'?permit.some(Boolean):g.targets.every(i=>r.released.includes(i))||g.targets.every(i=>r.against.includes(i)));
  const title=first?'Participant '+r.recipient+' already returned x':'No honest ordinary commitment';
  const explain=conflict?'This cut would exclude a returned value.':stuck?'Recovery keeps x open without a supporting receipt.':
     first?'The return survives this check.':cut?'Recovery can exclude x.':'A live receipt covers a faulty recipient.';
  const evidence=g.targets.map(i=>{
    const how=[];if(r.released.includes(i))how.push('3 releases '+i);
    if(r.against.includes(i))how.push(i+' rules out its commitment');
    return '<div><b>For '+i+'</b> '+(how.length?how.join('. ')+'.':'No reason available.')+'</div>';
  }).join('');
  let detail=cut?'One cut uses '+values(cut)+'.':'No cut is available.';
  if(!cut&&!first&&r.unresolvedFaulty.length)detail+=' The missing position can be held by '+values(r.unresolvedFaulty)+'.';
  e('show').innerHTML='<h3>'+title+'</h3><p>Faults in this example · '+values(r.bad)+'</p>'+
    '<div class="upreason">'+evidence+'</div><div class="upstrip" aria-label="Ordinary negative evidence">'+
    [0,1,2,3,4,5,6].map(i=>{
      const yes=r.against.includes(i),held=i===3&&!allow&&yes,used=cut&&cut.includes(i);
      return '<div class="'+(used?'upused':held?'upheld':'')+'"><b>'+i+'</b>'+(held?'Held':used?'In cut':yes?'Ready':'Absent')+'</div>';
    }).join('')+'</div><p class="upsmall">Ready means the negative is eligible. Held means 3’s negative lacks the requested evidence.</p>'+
    '<p class="upanswer'+(conflict||stuck?' upwarning':'')+'"><b id="upoutcome">'+explain+'</b> '+detail+'</p>';
 }
 function select(i,k,find){
   e('targets').value=i;e('rule').value=k;
   const g=group();e('slider').max=g.rows.length;
   e('slider').value=find?1+g.rows.findIndex(find):1;
   draw();
 }
 const basic=r=>r.kind==='return'&&r.recipient===6&&r.bad.join('')==='24';
 e('single').onclick=()=>select('0','ordinary',basic);
 e('mixed').onclick=()=>select('1','pooled',r=>r.kind==='origin'&&r.bad.join('')==='05'&&r.released.join('')==='5');
 e('unsafe').onclick=()=>select('1','either',basic);
 e('rule').onchange=draw;e('targets').onchange=()=>select(e('targets').value,rules());e('slider').oninput=draw;
 e('single').onclick();
 const choices=[['scoped','Restricted rule'],['global','Allow P at both'],['double','Count both packets'],['first','Keep the first'],['last','Keep the last'],['skipSelf','Skip own commitment']];
 const others=()=>[2,4,11-Number(e('who').value)];
 let received=[];
 function render(){
  const receiver=Number(e('who').value),order=e('order').value,own=e('own').checked;
  const match=d.upgrades.rows.find(r=>r.receiver===receiver&&r.own===own&&r.order===order&&r.others.join('')===received.join(''));
  const allowed=match?.returnUnder||[];
  const ok=allowed.includes('scoped');
  const badge=choices.map(([k,name])=>{
    const yes=allowed.includes(k);
    return '<div class="'+(ok!==yes?'upwarning':'')+'">'+name+'<b data-uppolicy="'+k+'">'+(yes?'Return':'Wait')+'</b></div>';
  }).join('');
  for(const b of e('others').querySelectorAll('button'))b.setAttribute('aria-pressed',String(received.includes(+b.dataset.upother)));
  const example=match?.counterexamples?.[0];
  const why=example?'For example, if '+values(example.bad)+' are faulty, recovery could get a cut from '+values(example.cut)+'.':'';
  const usable=order.includes('U')||receiver===6&&order.includes('P');
  e('policy').innerHTML='<div class="upcounts">'+badge+'</div><p id="upsigned">'+(received.length+Number(own)+Number(usable))+' distinct approvals under the restricted rule. '+why+'</p>';
 }
 function reset(receiver,own,order,selected){
   e('who').value=String(receiver);e('own').checked=own;e('order').value=order;received=selected||others();
   e('others').innerHTML=others().map(i=>'<button data-upother="'+i+'" aria-label="Signer '+i+'">'+i+'</button>').join('');
   for(const b of e('others').querySelectorAll('button'))b.onclick=()=>{
     let i=+b.dataset.upother;received=received.includes(i)?received.filter(x=>x!==i):[...received,i].sort((a,b)=>a-b);render();
   };
   render();
 }
 e('one').onclick=()=>reset(6,true,'PU',[2,5]);e('strong').onclick=()=>reset(5,true,'UP');e('wrong').onclick=()=>reset(5,true,'P');
 e('who').onchange=()=>reset(Number(e('who').value),e('own').checked,e('order').value);
 e('own').onchange=e('order').onchange=render;e('one').onclick();
}

/*end-upgrades-lab*//*replay-lab*/function replayLab(){
 return '<div class="eyebrow">Interactive · Recovery evidence</div>'+
 '<h1>Can one record fit two answers?</h1>'+
 '<p class="lede">Imagine a recovery team that receives five consistent reports. Could observer 6 have returned x in one history and y in another, with exactly the same five votes to explain later?</p>'+
 '<p>In the middle history, 6 stays silent. The primary 0 goes silent after sending different values to different reporters. The five reporters each voted x or y. Some sent a symbol first. It leaves several votes possible until the sender provides the value. In the two outside histories, observer 6 is honest and sees only the early evidence. Each history has its own two faulty identities.</p>'+
 '<section class="bench rpbox" aria-label="Compare three histories"><h2>Choose the early evidence</h2>'+
 '<p class="rpsmall">Pick one to three symbolic senders. The others must name the target to 6. The primary, 0, also names the target. An honest primary fixes the votes of every honest reporter.</p>'+
 '<div id="rpsenders" class="rpbuttons" role="group" aria-label="Symbolic senders">'+[1,2,3,4,5].map(i=>'<button data-rpsender="'+i+'" aria-label="Sender '+i+'">'+i+'</button>').join('')+'</div>'+
 '<label for="rprule">What does 6 require from the symbols?</label>'+
 '<select id="rprule"><option value="loose">All admit the target</option><option value="filtered" selected>Unique after deletion</option><option value="raw">Unique before deletion</option><option value="pair">Unique in every pair</option></select>'+
 '<p id="rptest" class="rpsmall"></p><div class="rpbuttons" aria-label="Examples" role="group"><button id="rpdelete">Two symbols with deletion</button><button id="rpthree">Three without deletion</button></div>'+
 '<div id="rpresult" aria-live="polite" role="status" aria-atomic="true"></div>'+
 '<div id="rpnav" class="rpbuttons"><button id="rpprev">Previous example</button><button id="rpnext">Next example</button></div>'+
 '<div id="rpproof"></div>'+
 '<p class="rpsmall">The counts group the same vote and candidate sets with the same two fault lists. A faulty sender can display different sets to 6, so one such record can produce several examples. The counts carry no probability.</p></section>'+
 '<h2>What would turn this into an agreement violation?</h2>'+
 '<p>Show that each early answer is reachable. Then find one fair middle execution with a return that can be replayed, up to that return, in both outside histories. Every honest local step must match, including oracle responses. The table checks only the records.</p>'+
 '<p>Follow the '+link(wiki+'replay.md','worked replay')+', measure the '+link(wiki+'second-reply.md','cost of a second symbol')+' or download the '+link(base+'replay.json','tests and queue model')+'.</p>'+
 menu([route('#q/third-symbol','Would checking every pair suffice?','Find which senders must be honest on both sides.'),
       route('#q/middle-branch','Can you replay one return?','Compare local probabilities with a common history.'),
       route('#c/robust-decoding','What can the receiver infer?','Ask who supplied the evidence for deletion.')]);
}
function bindReplay(){
 const f=data.replay.fixture,e=k=>document.getElementById('rp'+k),buttons=[...e('senders').querySelectorAll('button')];
 let symbols=[1,2],pos=0;
 const arr=x=>[...x].sort((a,b)=>a-b),fmt=x=>x.join(', '),show=s=>s==='xy'?'x, y':s;
 function draw(){
  const m=symbols.length,rule=e('rule').value,g=f.groups[m-1],order=[0,...symbols,...f.reporters.filter(i=>!symbols.includes(i)),6];
  const ids=a=>arr(a.map(i=>order[i])),reports=r=>f.reporters.map(i=>r.votes[order.indexOf(i)-1]);
  for(const b of buttons){
   const yes=symbols.includes(+b.dataset.rpsender);
   b.setAttribute('aria-pressed',String(yes));b.disabled=yes?m===1:m===3;
  }
  e('test').textContent={
   loose:'Each symbolic set must contain the target seen by 6. A second common value may survive.',
   filtered:'If both values survive, a faulty explicit voter can advertise the rival while backing the target. In this test 6 deletes that advertisement from the intersection.',
   raw:'Intersect all the sets seen by 6. The target must be the only common value, without using other advertisements.',
   pair:'Require at least two symbols. Intersect each pair separately. Every pair must leave only the target.'
  }[rule];
  const rows=g.rows.filter(r=>['x','y'].every(t=>rule==='loose'||(rule==='pair'?m>=2&&r[t].shown.filter(s=>s==='xy').length<=1:r[t][rule==='raw'?'raw':'after']===t)));
  const middle=new Set(rows.map(r=>JSON.stringify([r.votes,r.sets,r.x.bad,r.y.bad]))).size;
  if(pos>=rows.length)pos=0;
  if(pos<0)pos=rows.length-1;
  e('nav').hidden=rows.length<2;
  e('result').innerHTML='<b>'+middle+' matching records</b> '+(rows.length?'Example '+(pos+1)+' of '+rows.length:'No example in this search');
  if(!rows.length){
    const reason=m===1?'Four explicit voters would each have to be faulty on at least one side. That uses all four slots, leaving 0 and the symbolic voter honest on both sides. Their votes cannot change together.':
    'At least one fault slot must go to 0. Each of the '+(5-m)+' explicit voters uses at least one more. At least two symbol senders are honest in both outside histories. Both of their sets must contain x and y. '+(m===2?'Their intersection retains both values.':'That pair fails the test.');
    e('proof').innerHTML='<h3>Count the four fault slots</h3><p>'+reason+'</p><p class="rpsmall">This excludes one kind of replay. Other histories or different faults could defeat a proposed rule.</p>';
    return;
  }
  const r=rows[pos],votes=reports(r);
  const entry=(i,v,set,fault)=>'<div class="rpentry'+(fault?' rpfault':'')+'"><b>'+i+'</b><span>'+(set?'{'+show(set)+', z<sub>'+i+'</sub>}':v)+'</span>'+(fault?'<small>faulty</small>':'')+'</div>';
  function view(t){
    const outside=t!=='m',b=outside?ids(r[t].bad):[0,6],sets=outside?r[t].shown:r.sets;
    let head='<h3>'+(outside?'6 seeks '+t:'Middle')+'</h3><p>Faults '+fmt(b)+'</p>';
    const lines=f.reporters.map(i=>entry(i,outside?t:votes[i-1],sets[symbols.indexOf(i)],b.includes(i))).join('');
    if(!outside)return '<section>'+head+lines+'<p>True votes in order<br><strong id="rpvotes">'+votes.join(' ')+'</strong></p></section>';
    const raw=r[t].raw,del=rule==='filtered'&&raw==='xy'?ids(r[t].deleters)[0]:null;
    const step=del?'Sender '+del+' advertises '+(t==='x'?'y':'x')+'. Delete it.':'';
    return '<section>'+head+lines+'<p>Intersection<br><strong id="rpraw'+t+'">'+show(raw)+'</strong></p>'+(step?'<p>'+step+'</p>':'')+
      '<p>Survives<br><strong id="rpleft'+t+'">'+show(del?t:raw)+'</strong></p></section>';
  }
  e('proof').innerHTML='<p>Read across a sender’s line. A symbolic sender must include its true vote in the middle set. Its set has a private extra value z with its own index. These extras disappear in an intersection of two different sets.</p>'+
     '<div class="rpviews">'+view('x')+view('m')+view('y')+'</div>'+
     '<p class="rpsmall">The fault lists include 0 when the primary can tell different stories. A faulty sender may also repeat its genuine report. Explicit senders show a single value.</p>';
 }
 for(const b of buttons)b.onclick=()=>{
    const i=+b.dataset.rpsender;
    symbols=symbols.includes(i)?symbols.filter(x=>x!==i):arr([...symbols,i]);pos=0;draw();
 };
 e('rule').onchange=()=>{pos=0;draw()};
 e('prev').onclick=()=>{pos--;draw()};e('next').onclick=()=>{pos++;draw()};
 e('delete').onclick=()=>{symbols=[1,2];e('rule').value='filtered';pos=0;draw()};
 e('three').onclick=()=>{symbols=[1,2,3];e('rule').value='raw';pos=0;draw()};
 draw();
}

/*end-replay-lab*//*crossover-lab*/function crossoverLab(){
 return '<div class="eyebrow">Interactive · Network queues</div>'+
 '<h1>Which reply should arrive first?</h1>'+
 '<p class="lede">Sender 3 can delay a short message and let a different vote go first. The same delay helps one receiver and slows another.</p>'+
 '<p>These are two separate executions. Each starts the two senders together. A byte costs 80 ns on each link and one message takes 40,000 ns to process. The upload links are independent. Each receiver has one download link and one processor.</p>'+
 '<section class="bench cvbox" aria-label="Change the wire size and the delay"><h2>Change sender 3</h2>'+
 '<label class="cvfield"><input id="cvsmall" type="checkbox" checked> Shorten the frame from 73 to 72 bytes</label>'+
 '<label class="cvfield" for="cvhold">Wait before uploading <output id="cvtime" for="cvhold"></output></label>'+
 '<input id="cvhold" type="range" min="0" max="6000" step="500" value="5500">'+
 '<div class="cvbuttons" role="group" aria-label="Delay presets"><button data-cvdelay="0">No wait</button><button data-cvdelay="1500">First crossing</button><button data-cvdelay="5500">Tested delay</button></div>'+
 '<div id="cvresult" role="status" aria-live="polite" aria-atomic="true"></div>'+
 '<p class="cvaside">Each change is relative to sending 73 bytes with no delay. The bars below show processor order. A dark block finishes the required work. The two examples have different origins.</p>'+
 '<div id="cvclocks"></div><p id="cvinterpret"></p>'+
 '<p class="cvaside">The table shows nanoseconds with whole propagation legs removed. It keeps the rest of each queue fixed. Only the original and tested pair have a measured full execution here.</p></section>'+
 '<h2>Could the sender tell?</h2><p>Sender 3 knows its own vote and validated advertisements. It cannot read either receiver’s queue. Compare a local condition on those advertisements with a condition on their exact arrival order.</p>'+
 '<section class="bench cvbox" aria-label="Local order of advertisements"><div class="cvbuttons" role="group" aria-label="Voter"><button data-cvactor="3">Voter 3</button><button data-cvactor="4">Voter 4</button></div>'+
 '<p id="cvprevious"></p><div id="cvprefixes" class="cvbuttons" role="group" aria-label="Local event prefix"></div>'+
 '<div id="cvtest" role="status" aria-live="polite"></div>'+
 '<p class="cvaside">H marks a local checkpoint. Each digit is a sender. This small model stops at the first action and leaves out the length test. A full replay would also need the encoded vote.</p></section>'+
 '<p>Read the '+link(wiki+'crossover.md','two queue traces')+', compare the '+link(wiki+'both-changes.md','separate and combined results')+' or download '+link(base+'crossover.json','the replay and source')+'.</p>'+
 menu([route('#q/callback-crossover','Is the crossing worth the wait?','Find who becomes last when an upload moves.'),
       route('#q/checkpoint-order','Does a checkpoint matter?','Compare decisions under two event orders.'),
       route('#c/critical-path-switch','Why did the saving shrink?','Trace the new chain of events that ends last.')]);
}
function bindCrossover(){
 const e=k=>document.getElementById('cv'+k), records=data.crossover;
 const num=t=>t.toLocaleString('en-US'), diff=t=>t<0?num(-t)+' ns earlier':t>0?num(t)+' ns later':'Unchanged';
 const btn=(tag,choice)=>document.querySelectorAll('[data-cv'+tag+']').forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute('data-cv'+tag)===String(choice))));
 function queue(id,width,hold){
  const first=id===49,k=first?1:2;
  const order=[{sender:3,width,upload:1381600+hold+80*k*width},
       {sender:first?5:4,width:first?88:136,upload:1381600+80*k*(first?88:136)}].sort((a,b)=>a.upload-b.upload);
  let dl=0,cpu=first?1472960:1398880,ack;
  for(const item of order){
   item.download=dl=Math.max(dl,item.upload)+80*item.width;
   item.cpu=cpu=Math.max(cpu,dl)+40000;
   item.needed=item.sender===(first?5:4);
   if(item.needed)ack=cpu;
  }
  return {order,ack};
 }
 function update(){
  const width=e('small').checked?72:73, hold=Number(e('hold').value);
  e('time').value=num(hold)+' ns';btn('delay',hold);
  const both=[49,53].map((id,i)=>{
   const d=queue(id,width,hold), base=records.queue[id].before, dt=d.ack-base.ack;
   const display='<div class="cv'+(dt<0?'fast':dt>0?'slow':'same')+'">Receiver '+i+'<b>'+diff(dt)+'</b></div>';
   const show='<h3>Receiver '+i+' · '+(i?'Needs 3 and 4':'Needs 5')+'</h3>'+
    '<div class="cvbar">'+d.order.map(v=>'<span class="'+(v.needed?'cvfinish':'')+'">Sender '+v.sender+'</span>').join('')+'</div>'+
    '<table id="cvtrace'+i+'"><thead><tr><th scope="col">End of</th>'+d.order.map(v=>'<th scope="col">From '+v.sender+'</th>').join('')+'</tr></thead><tbody>'+
    [['Upload','upload'],['Download','download'],['Processing','cpu']].map(([label,key])=>'<tr><th scope="row">'+label+'</th>'+d.order.map(v=>'<td>'+num(v[key])+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+
    '<p class="cvaside">'+(i?'Two uploads to reach 1. The preceding callback ends at 1,398,880 ns.':'One upload to reach 0. The preceding callback ends at 1,472,960 ns.')+'</p>';
   return {dt,display,show};
  });
  e('result').innerHTML=both.map(x=>x.display).join('');
  e('clocks').innerHTML=both.map(x=>x.show).join('');
  const a=(88-width)*80;
  e('interpret').textContent='At receiver 0, a delay greater than '+num(a)+' ns puts 5 first. '+(hold>a?'The endorsement finishes a full callback earlier. ':'The endorsement still waits for 3. ')+
   (width===72?'At 1, two uploads and one download save 240 ns before accounting for the wait. ':'At 1, the first reply incurs the whole delay. ')+
   (width===72&&hold===5500?'In the full traces this saved 9,360 ns in example 49 and added 5,260 ns in example 53.':'');
 }
 document.querySelectorAll('[data-cvdelay]').forEach(b=>b.addEventListener('click',()=>{e('hold').value=b.dataset.cvdelay;update()}));
 e('hold').addEventListener('input',update);e('small').addEventListener('change',update);update();
 let voter=3,which=1;
 function prefix(index){
  which=index;btn('prefix',index);
  const stats=records.orders[voter], item=stats.examples[index], c=stats.oneCheckpoint;
  e('test').innerHTML='<h3>Vote for '+item.choice+'</h3>'+
   '<div class="cvconditions">'+[['Membership','membership'],['First advertisers','advertisers'],['Exact sequence','literal']].map(([label,key])=>'<div>'+label+'<b>'+(item[key]?'Pass':'Fail')+'</b></div>').join('')+'</div>'+
   '<p>Of '+num(c.completeOrders)+' full orders with one checkpoint, '+c.membership+' pass the membership test and '+c.literal+' match the exact sequence. A checkpoint accounts for the '+c.diff+' disagreements. Different tails of one prefix count separately.</p>';
 }
 function actor(i){
  voter=i;btn('actor',i);
  e('previous').textContent='Voter '+i+' looks for the preceding participant '+(i-1)+', the primary 0 and the reserve 1. A positive for 1 is required. Compare membership, starting with '+(i-1)+' then 0 among advertisers, and starting with '+(i-1)+' 0 1 among all events.';
  e('prefixes').innerHTML=records.orders[i].examples.map((v,j)=>'<button data-cvprefix="'+j+'">'+[...v.prefix].map(esc).join(' · ')+'</button>').join('');
  prefix(which);
 }
 document.querySelectorAll('[data-cvactor]').forEach(b=>b.addEventListener('click',()=>actor(Number(b.dataset.cvactor))));
 e('prefixes').addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)prefix(Number(b.dataset.cvprefix))});actor(3);
}

/*end-crossover-lab*//*deadline-lab*/function deadlineLab(){
 return '<div class="eyebrow">Interactive · Hint schedules</div>'+
 '<h1>Which hint arrives in time?</h1>'+
 '<p class="lede">Two schedules cover all 23 positions by the last broadcast. Ask for position 17 a little earlier and only one can help.</p>'+
 '<p>Sender 6 advertises its own proposal at position 1. It learns the next values one at a time. Each hint packet can carry up to eight entries. Count validations at the sender, including position 1.</p>'+
 '<section class="bench dlbox" aria-label="Compare three sender schedules"><h2>Choose a deadline</h2>'+
 '<div class="dlrange"><label for="dlstep">Send by validation <output id="dlshow" for="dlstep">17</output></label><input id="dlstep" type="range" min="8" max="24" value="17" step="1"></div>'+
 '<div id="dlkey"><span><b>✓</b> Sent</span><span><b>›</b> Later</span><span><b>×</b> Skipped</span></div>'+
 '<div id="dlchart"></div>'+
 '<p class="dlnote">Choose a numbered position in any row to compare its first release. A ring marks your choice.</p>'+
 '<p id="dlstatus" role="status" aria-live="polite" aria-atomic="true"></p>'+
 '<div id="dlcompare"></div>'+
 '<p class="dlnote">The gap at 9 can close at validation 16 if 17 waits until 24. Or save 9 for the final batch and send 10 through 17 together. Receiver processing can add further delay.</p></section>'+
 '<h2>When does an index identify a vote?</h2>'+
 '<p>Consider another sender. It sends a claim C, names its vote with an index I, and also sends a full copy R later. The necessary hint H can arrive after the index. Try delivering these four messages in different orders.</p>'+
 '<section class="bench dlbox" aria-label="Four arrival events"><label class="dlsel" for="dlorder">Arrival order</label><select id="dlorder"></select>'+
 '<div id="dlrail"></div><div id="dlresult" role="status" aria-live="polite" aria-atomic="true"></div>'+
 '<label class="dlsel"><input id="dlpause" type="checkbox"> Stop before the full copy arrives</label>'+
 '<p class="dlnote">The receiver uses the correct sender and slot, with an unambiguous full hint and immediate validation. The claim alone does not identify the value. Four of 24 orders favor retaining the index. A later hint helps only if the receiver can still use the earlier message.</p></section>'+
 '<p>Read the '+link(wiki+'deadline.md','two decoding policies')+', compare the '+link(wiki+'when-needed.md','paired replays')+' or download '+link(base+'deadline.json','the source and results')+'.</p>'+
 menu([route('#q/ninth-position','Which position should wait?','Compare demand before and after the last hint.'),
       route('#q/restored-index','What if the index arrives first?','Check what the receiver actually retains.'),
       route('#c/prefetch-timeliness','What matters besides coverage?','Distinguish a useful entry from a timely one.')]);
}
function bindDeadline(){
 const el=x=>document.getElementById('dl'+x), dataSet=data.deadline;
 const plans=[['old','Original'],['wide','Earlier middle batch'],['retained','Defer position 9']].map(([key,name])=>{
  const dates={};
  dataSet.coverage[key].forEach(([t,entries])=>entries.forEach(i=>{dates[i]=t;}));
  return {name,dates};
 });
 let pos=17;
 const places=Array.from({length:23},(_,i)=>i+2);
 el('chart').innerHTML=plans.map(({name},j)=>'<div class="dlrow"><div class="dlhead"><b>'+name+'</b><span id="dlcnt'+j+'"></span></div><div class="dlslots" role="group" aria-label="'+name+'">'+places.map(i=>'<button type="button" data-dl="'+i+'" aria-pressed="false"><span>'+i+'</span><b></b></button>').join('')+'</div></div>').join('');
 function update(){
  const t=Number(el('step').value);
  el('show').value=String(t);
  let best=[],results=[];
  el('chart').querySelectorAll('.dlrow').forEach((row,j)=>{
   const {name,dates}=plans[j];
   const answer=dates[pos];
   if(answer&&answer<=t)best.push(name);
   let count=0;
   row.querySelectorAll('button').forEach(b=>{
    const i=Number(b.dataset.dl), k=dates[i], yes=k&&k<=t;
    if(yes)count++;
    b.setAttribute('aria-pressed',String(pos===i));
    b.className=!k?'dlmiss':yes?'dlready':'dllate';
    b.lastElementChild.textContent=!k?'×':yes?'✓':'›';
    b.title='Position '+i+(k?', sent at '+k:', skipped');
    b.setAttribute('aria-label',b.title);
   });
   el('cnt'+j).textContent=count+' of 23 sent';
   results.push('<div>'+name+'<b>'+(answer?'At '+answer:'Skipped')+'</b></div>');
  });
  el('status').textContent='Position '+pos+' by validation '+t+' · '+(best.length?best.join(' and '):'No schedule meets this deadline')+'.';
  el('compare').innerHTML=results.join('');
 }
 el('chart').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pos=Number(b.dataset.dl);update()}});
 el('step').addEventListener('input',update);update();
 const names=dataSet.decoding.events;
 const orders=s=>s.length?[...s].flatMap(c=>orders(s.replace(c,'')).map(t=>c+t)):[''];
 el('order').innerHTML=orders('CIHR').map(s=>'<option value="'+s+'">'+[...s].join(' → ')+'</option>').join('');
 function decode(){
  const seq=el('order').value, stop=el('pause').checked?seq.indexOf('R'):seq.length;
  el('rail').innerHTML=[...seq].map((x,i)=>'<div class="'+(i>=stop?'dlwait':'')+'"><b>'+x+'</b>'+esc(names[x])+(i>=stop?'<small>Pending</small>':'')+'</div>').join('');
  function found(retry){
   let seen='', k=0;
   for(const c of seq.slice(0,stop)){
    k++;
    if(c==='R'||(c==='I'&&seen.includes('H'))||(retry&&c==='H'&&seen.includes('I')))return c+' at '+k;
    seen+=c;
   }
   return 'Unknown';
  }
  el('result').innerHTML=[['Discard a blocked index',found(false)],['Keep it for the hint',found(true)]].map(([n,t])=>'<div>'+n+'<b>'+t+'</b></div>').join('');
 }
 el('order').addEventListener('change',decode);el('pause').addEventListener('change',decode);decode();
}

/*end-deadline-lab*//*hidden-lab*/function hiddenLab(){
 return '<div class="eyebrow">Interactive · Local evidence</div>'+
 '<h1>What can a hidden vote prove?</h1>'+
 '<p class="lede">A receiver hears a promise from 1 and sees a vote from 3. Together they can exclude a rival commitment while leaving the promised value unknown.</p>'+
 '<p>Take seven participants, with 0 and 2 faulty. Let x, b and z be different values. A group of five is a roster. The label 01256 lists participants 0, 1, 2, 5 and 6.</p>'+
 '<section class="bench hxbox" aria-label="Two views of the same messages"><h2>What reached receiver 5?</h2>'+
 '<div id="hxsenders">'+['Vote x','Symbol','Vote x','Vote b','Unseen','Own x','Row'].map((name,i)=>'<span class="'+((i===0||i===2)?'hxfault':'')+'"><b>'+i+'</b>'+name+'</span>').join('')+'</div>'+
 '<p>At 5, the primary 0 advertises x. Sender 1 advertises b and sends a symbol for the primary value it saw. It promises that this value differs from b. The row at 6 names 12356.</p>'+
 '<h3>Change what 0 showed to 1</h3>'+
 '<div class="hxbuttons" role="group" aria-label="Primary value seen by participant 1"><button data-hxview="0">Show x</button><button data-hxview="1">Show z</button></div>'+
 '<div id="hxviews" role="status" aria-live="polite"></div></section>'+
 '<h2>Which evidence must survive?</h2>'+
 '<p>Suppose 1 voted z and 3 voted b. To test whether a rival survives, the proof can change a label in a comparison. Keep every genuine vote for the rival’s value. Try to realize at least one of two rosters for x.</p>'+
 '<section class="bench hxbox" aria-label="Test a proof comparison">'+
 '<div class="hxbuttons" role="group" aria-label="Which votes must be preserved"><button data-hxkeep="b">Keep b</button><button data-hxkeep="z">Keep z</button><button data-hxkeep="bz">Keep both</button></div>'+
 '<div id="hxmaps" role="status" aria-live="polite"></div>'+
 '<p class="sidenote">All nine choices for the images of the two votes are tested. The comparison that works for one rival can differ from the comparison that works for another. Nobody changes a real vote.</p></section>'+
 '<h2>Drop one check</h2><p>Keep the two faults at 0 and 2. Condition on 1 voting for something other than x. Can the honest members of the competing roster 01234 all vote for the same different value?</p>'+
 '<section class="bench hxbox" aria-label="Remove premises and check one rival roster">'+
 '<label class="hxcheck"><input id="hxown" type="checkbox" checked><span>Exclude b as the vote hidden by 1</span></label>'+
 '<label class="hxcheck"><input id="hxother" type="checkbox" checked><span>Require a matching b vote by 3</span></label>'+
 '<div role="status" aria-live="polite" aria-atomic="true"><p id="hxcount"></p><div id="hxtriples"></div><p id="hxanswer"></p></div>'+
 '<p class="sidenote">Each triple shows the votes of 1, 3 and 4 in order. A marked triple lets them agree on b or z. Faulty participants can equivocate. This checks an implication about sender facts for a single rival roster. It cannot show that a complete protocol reaches the indicated state.</p></section>'+
 '<h2>Are two supporters enough?</h2><p>In a separate counting exercise let 5 and 6 support x. Add each of 0, 1 and 3 separately to make three groups of size three. If both supporters are faulty, 0, 1 and 3 must all be honest.</p>'+
 '<section class="bench hxbox" aria-label="Select up to two faulty participants"><p><b>Choose up to two faults</b></p>'+
 '<div id="hxfaults" aria-label="Possible faulty senders" role="group">'+Array.from({length:7},(_,i)=>'<button data-hxfault="'+i+'" aria-label="Participant '+i+'">'+i+'</button>').join('')+'</div>'+
 '<div id="hxgroups" role="status" aria-live="polite"></div>'+
 '<p class="sidenote">One of the 29 fault sets leaves 5 and 6 both faulty. To make use of that case, a recovery proof needs an actual disagreement at 1 and 3 and a reason each competing decision would rule it out.</p></section>'+
 '<p>Read the '+link(wiki+'hidden.md','worked proof comparisons')+', inspect the '+link(wiki+'after-symbol.md','cost of delayed evidence')+' or download '+link(base+'hidden.json','the fact checker and replay')+'.</p>'+
 menu([route('#q/two-interpretations','Can two rosters exclude every rival?','Preserve the evidence needed for each comparison.'),
       route('#q/pooled-receipts','What does each receiver know?','Separate the sender’s private view from the delivered messages.'),
       route('#q/one-more-backer','What can two supporters prove?','Check the three augmented groups against each possible fault set.')]);
}
function bindHidden(){
 const e=id=>document.getElementById('hx'+id), root=data.hidden,f=root.sevenSenderExercise;
 const select=(attr,active)=>document.querySelectorAll('[data-hx'+attr+']').forEach(el=>el.setAttribute('aria-pressed',String(el.getAttribute('data-hx'+attr)===active)));
 function view(key){
  const s=f.receiptProjections[Number(key)];
  select('view',key);
  e('views').innerHTML='<p><b>Sender 1</b> sees '+esc(s.at1.advertisementFrom0)+' and votes '+esc(s.at1.vote)+'.</p>'+
    '<p><b>Receiver 5</b> sees the same symbol in both cases. It can rule out b. It cannot tell whether 1 saw x or z.</p>';
 }
 function maps(key){
  select('keep',key);
  const ok=f.mapRestrictions.filter(r=>r.realizes.length&&[...key].every(t=>r.preserves.includes(t)));
  e('maps').innerHTML='<p><b>'+ok.length+' of 9 comparisons '+(ok.length?'works':'work')+'</b></p>'+
    (ok.length?'<div class="hxpair"><div><b>Vote at 1</b> z → '+esc(ok[0].imageAt1)+'</div><div><b>Vote at 3</b> b → '+esc(ok[0].imageAt3)+'</div></div><p>Use roster <b>'+esc(ok[0].realizes[0])+'</b>. '+(key==='b'?'Changing 1’s vote preserves every genuine b vote.':'Using 3 in place of 1 preserves every genuine z vote.')+'</p>':
    '<p>Roster 01256 needs the vote of 1 to become x. Roster 02356 needs the vote of 3 to become x. Neither is possible while preserving both z at 1 and b at 3.</p>');
 }
 function sets(){
  const a=e('own').checked,b=e('other').checked;
  const allowed=f.allTriples.filter(t=>(!a||t.v1!=='b')&&(!b||t.v3==='b'));
  const label=t=>t.v1+t.v3+t.v4;
  const rivals=allowed.filter(t=>t.rival).map(label);
  e('count').textContent=allowed.length+' of 18 triples remain';
  e('triples').innerHTML=allowed.map(t=>'<span class="'+(t.rival?'hxbad':'')+'">'+esc(label(t))+(t.rival?' · rival':'')+'</span>').join('');
  e('answer').textContent=rivals.length?'A rival is possible with '+rivals.join(' or ')+'.':'No surviving triple supplies a unanimous rival on 01234.';
 }
 const faults=new Set([5,6]);
 const buttons=[...document.querySelectorAll('[data-hxfault]')];
 function groups(){
  for(const b of buttons){
   const active=faults.has(Number(b.dataset.hxfault));
   b.setAttribute('aria-pressed',String(active));b.disabled=faults.size===2&&!active;
  }
  const C=root.augmentedThreshold.otherBackers;
  const voters=C.filter(i=>!faults.has(i));
  e('groups').innerHTML=root.augmentedThreshold.distinctAddedSenders.map(v=>{
   const list=[v,...C];
   return '<p><b>Group '+list.join('')+'</b> · Honest members '+list.filter(t=>!faults.has(t)).join(', ')+'</p>';
  }).join('')+'<p class="hxresult">'+(voters.length?'At least one supporter is honest.':'Both supporters may be faulty. Each added sender must be honest.')+'</p>';
 }
 for(const b of buttons)b.onclick=()=>{const i=Number(b.dataset.hxfault);if(faults.has(i))faults.delete(i);else if(faults.size<2)faults.add(i);groups()};
 document.querySelectorAll('[data-hxview]').forEach(b=>b.onclick=()=>view(b.dataset.hxview));
 document.querySelectorAll('[data-hxkeep]').forEach(b=>b.onclick=()=>maps(b.dataset.hxkeep));
 e('own').onchange=sets;e('other').onchange=sets;
 view('1');maps('b');sets();groups();
}

/*end-hidden-lab*//*timing-lab*/function timingLab(){
 return '<div class="eyebrow">Interactive · Timing sensitivity</div>'+
 '<h1>Which schedule handles more delay?</h1>'+
 '<p class="lede">Change the same opening in two ways. A release can move by 500 ns, or a sender can add or remove one byte. Which schedule keeps more decisions under 154 ms?</p>'+
 '<section class="bench tmx" aria-label="Compare two schedules with different mixtures of timing changes">'+
 '<div class="tmrow"><label for="tmweight">Share of tests that change a width</label><output for="tmweight" id="tmvalue"></output></div>'+
 '<input type="range" id="tmweight" min="0" max="10000" step="1" value="3500" aria-describedby="tmhow">'+
 '<div class="tmrow tmsub"><span>Only release time</span><span>Only width</span></div>'+
 '<div class="tmchoice" role="group" aria-label="Give equal weight to each control or each family of tests">'+
 '<button id="tmknobs" type="button">20 controls · 35%</button><button id="tmfamilies" type="button">2 families · 50%</button></div>'+
 '<p id="tmhow">There are 7 widths and 13 release controls. Each has 1,282 opening histories with both signs of the change. Within each family every test receives equal weight.</p>'+
 '<div role="status" aria-atomic="true" aria-live="polite"><div id="tmstats"></div><p id="tmdecision"></p></div>'+
 '<p class="sidenote">Lower is better on both scales. A changed opening uses a different action or a different number of callbacks. A miss means the final decision reaches 154 ms or later in this model.</p>'+
 '<h3>Find the turning points</h3><div class="tmchoice" role="group" aria-label="Show the exact break-even share for each outcome"><button id="tmtie0" type="button">Tie on misses</button><button id="tmtie1" type="button">Tie on changed openings</button></div>'+
 '<p id="tmnote">These two weights are exact fractions. The slider rounds their display to two decimal places.</p></section>'+
 '<h2>Move two events at one receiver</h2>'+
 '<p>Participants 0 and 1 have stopped. At 4, the first advertisement arrives from 2. Delay the local checkpoint H and advance the advertisement from 3 by the same amount.</p>'+
 '<section class="bench tmx" aria-label="Order of a checkpoint and an advertisement">'+
 '<div class="tmrow"><label for="tmdelay">Shift of each event</label><output id="tmoffset" for="tmdelay"></output></div>'+
 '<input id="tmdelay" type="range" min="0" max="2400" step="1" value="121">'+
 '<div class="tmchoice" role="group" aria-label="Set equal shifts"><button type="button" data-tm="0">Original</button><button type="button" data-tm="120">120 ns</button><button type="button" data-tm="820">820 ns</button><button type="button" data-tm="2090">2,090 ns</button></div>'+
 '<div id="tmevents" role="status" aria-live="polite" aria-atomic="true"></div>'+
 '<p class="sidenote">This exercise moves only these two events. At a tie, the time alone leaves their order open. Across all histories, moving just one checkpoint by slightly more than 1,120 ns can change the callback count even for sharp.</p></section>'+
 '<h2>Check the denominators</h2><p>Both schedules face 17,948 width tests and 33,332 release tests. The slider changes their relative weight. The comparison assumes one change at a time. It makes no estimate of real error frequencies.</p>'+
 '<p>See the '+link(wiki+'timing.md','worked comparison')+', download the '+link(base+'timing.json','tables and replay code')+' or explore '+link(wiki+'timing-reading.md','five papers about queueing and scheduling')+'.</p>'+
 menu([route('#q/sensitivity-mixture','What changes the ranking?','Specify a distribution and test more than one change at once.'),
       route('#q/restoration-residual','Who needs the delayed copy?','Find the receiver that still needs a vote.')]);
}
function bindTiming(){
 const tables=data.timing, el=k=>document.getElementById('tm'+k);
 const w=el('weight'),delay=el('delay'),names=['retime','sharp'];
 const fmt=n=>n.toLocaleString('en-US'), pct=n=>(n*100).toFixed(2).replace(/\.?0+$/,'')+'%';
 const kind=['misses','changed'],outcomes=['Missed the time limit','Changed the opening'];
 function update(num,den,mode){
  const frac=num/den, rounded=pct(frac), note=mode===undefined?'': ' · '+num+'/'+den;
  el('value').textContent=rounded+note;
  w.value=String(Math.round(frac*10000));
  w.setAttribute('aria-valuetext',rounded+' width tests'+note);
  for(const [id,n] of [['knobs',.35],['families',.5],['tie0',0],['tie1',1]]){
   el(id).setAttribute('aria-pressed',String(id.startsWith('tie')?n===mode:n===frac));
  }
  const choices=[];
  el('stats').innerHTML=kind.map((field,j)=>{
   const t=names.map(name=>tables.perturbations[name]);
   const rate=t.map(o=>num*o.width[field]*o.release.histories+(den-num)*o.release[field]*o.width.histories);
   const scale=den*t[0].release.histories*t[0].width.histories;
   const max=j===0?.011:.033;
   const pick=rate[0]===rate[1]?'Tie':rate[0]<rate[1]?'retime':'sharp';choices.push(pick);
   const diff=(Math.abs(rate[0]-rate[1])*1e6/scale);
   const text=pick==='Tie'?'Tie at '+num+'/'+den:pick+' has '+(diff<.01?'under 0.01':diff.toFixed(2))+' fewer per million';
   return '<div class="tmresult"><div class="tmrow"><h3>'+outcomes[j]+'</h3><span class="tmoutcome">'+text+'</span></div>'+
    rate.map((v,i)=>'<div class="tmbar"><b>'+names[i]+'</b><span aria-hidden="true"><i style="width:'+(100*v/scale/max)+'%"></i></span><strong>'+(100*v/scale).toFixed(4)+'%</strong></div>').join('')+
    '<p class="sidenote">Width counts '+fmt(t[0].width[field])+' vs '+fmt(t[1].width[field])+' · Release counts '+fmt(t[0].release[field])+' vs '+fmt(t[1].release[field])+'</p></div>';
  }).join('');
  el('decision').textContent=choices.includes('Tie')?'One comparison is level. The other favors '+choices.find(s=>s!=='Tie')+'.':choices[0]===choices[1]?choices[0]+' wins both comparisons.':'The two rankings differ. '+choices[0]+' misses less often even though more openings change.';
 }
 w.oninput=()=>update(Number(w.value),10000);
 el('knobs').onclick=()=>update(7,20);el('families').onclick=()=>update(1,2);
 tables.sensitivity.forEach((row,i)=>{el('tie'+i).onclick=()=>{const [a,b]=row.breakEven.split('/').map(Number);update(a,b,i)}});
 function trace(){
  const shift=Number(delay.value);
  el('offset').textContent=fmt(shift)+' ns';
  delay.setAttribute('aria-valuetext',el('offset').textContent);
  el('events').innerHTML=tables.margins.map(data=>{
   const h=data.actor4.H+shift,a=data.actor4['3']-shift,d=a-h;
   const msg=d>0?'H first':d<0?'3 first':'Tie';
   return '<div class="tmevent"><div class="tmrow"><b>'+esc(data.variant)+'</b><strong>'+msg+(d?' by '+fmt(Math.abs(d))+' ns':'')+'</strong></div>'+
    '<div class="tmline" aria-hidden="true"><i style="left:'+((h-299000)/100)+'%">H</i><i style="left:'+((a-299000)/100)+'%">3</i></div>'+
    '<div class="tmrow tmsub"><span>H at '+fmt(h)+' ns</span><span>3 at '+fmt(a)+' ns</span></div></div>';
  }).join('');
  document.querySelectorAll('[data-tm]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.tm)===shift)));
 }
 document.querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>{delay.value=b.dataset.tm;trace()});
 delay.oninput=trace;update(7,20);trace();
}

/*end-timing-lab*//*tolerance-lab*/function toleranceLab(){
 const p=data.tolerance.profile, opts=p.comparisons.map((c,i)=>'<option value="'+i+'">'+esc(p.policies[c.left])+' vs '+esc(p.policies[c.right])+'</option>').join('');
 return '<div class="eyebrow">Interactive · Paired comparisons</div>'+
 '<h1>Which vote saves more time?</h1>'+
 '<p class="lede">Across 8,000 paired trials, a policy that shortens every backup reference wins more trials than a selective one. What happens if the occasional loss costs far more than a typical win?</p>'+
 '<section class="bench tollab" aria-label="Compare paired trial results">'+
 '<div class="tolrow"><label for="tlpair">Compare two policies</label><select id="tlpair">'+opts+'</select></div>'+
 '<p id="tldesc"></p><div class="tlgap"><div class="tolrow"><label for="tlstep">Allowed delay after the faster score</label><output id="tlvalue" for="tlstep"></output></div>'+
 '<input type="range" id="tlstep" min="0" max="1" step="1" value="0" aria-describedby="tlhelp">'+
 '<div id="tlquick"></div><p class="sidenote" id="tlhelp">The slider stops at every observed change in coverage. An exact tie counts for both policies.</p></div>'+
 '<div role="status" aria-live="polite" aria-atomic="true"><div id="tlnumbers"></div><p id="tlverdict"></p></div>'+
 '<p class="sidenote">Bars count trials <b>outside</b> the allowance. They share a scale fixed to the larger count at zero delay for this pair.</p>'+
 '<div class="tltotal"><h3>Count all the time saved</h3><p id="tltimes"></p><p id="tlcost"></p></div></section>'+
 '<h2>Follow one byte through two queues</h2><p>In trial 6,437, receiver 0 needs the vote from 5. The vote from 3 can take a place ahead of 5. Keep the workload fixed and change the length of that one frame.</p>'+
 '<section class="bench tltrace" aria-label="Service order in trial 6437"><div class="tltabs" role="group" aria-label="Vote width from participant 3">'+
 '<button type="button" aria-pressed="true" id="tlwide">73 bytes · Selective</button><button type="button" aria-pressed="false" id="tlnarrow">72 bytes · Uniform</button></div>'+
 '<div aria-live="polite" aria-atomic="true"><p id="tlwhy"></p><div id="tlorder" aria-label="Queue at receiver 0"></div><p id="tlrelease"></p><p id="tlreturn"></p></div>'+
 '<p class="sidenote">The model orders equal arrivals by sender number. Each callback takes 40,000 ns. A single delivery can change the queue even if its vote is unnecessary for the decision.</p></section>'+
 '<h2>Read the evidence</h2><p>The comparison uses synthetic inputs shared across the five policies. The last required return sets an execution time. Each score weights the worst honest time twice and the worst crash, withholding and split times once each, then divides by five and rounds up. These model results are separate from the official scores.</p>'+
 '<p>Follow the '+link(wiki+'tolerance.md','worked trace and replay instructions')+', download the '+link(base+'tolerance.json','histogram and source files')+' or read the '+link(wiki+'queue-reading.md','four related papers and exercises')+'.</p>'+
 menu([route('#q/packet-order','Why did a shorter vote finish later?','Locate the change in service order.'),
       route('#q/rare-losses','How much can a higher win count hide?','Change the input distribution and compare the tails.')]);
}
function bindTolerance(){
 const d=data.tolerance,p=d.profile,el=id=>document.getElementById('tl'+id),fmt=n=>n.toLocaleString('en-US');
 const step=el('step'),pair=el('pair');
 const details=['Relay is the original schedule and encoding.','Close hints ends the pending-validation hint stream one batch earlier.','Pack votes changes only the vote coding and restoration.','Selective closes hints and shortens exact references at 2, 4 and 5.','Uniform adds short references at 1, 3 and 6.'];
 let c,names,scale;
 function show(){
   const [gap,aa,bb]=c.cover[+step.value],n=c.observations;
   const text=fmt(gap)+' ns';
   el('value').textContent=text;step.setAttribute('aria-valuetext',text);
   el('quick').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.index===+step.value)));
   el('numbers').innerHTML=[aa,bb].map((count,i)=>'<div class="tlpolicy"><div class="tolrow"><b>'+esc(names[i])+'</b><span>'+fmt(count)+' of '+fmt(n)+' within</span></div><div class="tloutside"><span aria-hidden="true"><i style="width:'+((n-count)*100/scale)+'%"></i></span><b>'+fmt(n-count)+' outside</b></div></div>').join('');
   el('verdict').textContent=aa===bb?'Both cover the same number of trials.':names[aa>bb?0:1]+' covers '+fmt(Math.abs(aa-bb))+' more trials at '+text+'.';
 }
 function reset(){
   c=p.comparisons[+pair.value];
   names=[p.policies[c.left],p.policies[c.right]];
   const n=c.observations,[,aa,bb]=c.cover[0],k=c.cover.length-1;
   scale=Math.max(n-aa,n-bb,1);
   step.max=String(k);step.value='0';step.disabled=!k;
   el('desc').textContent=[details[c.left],details[c.right]].join(' ');
   const stops=+pair.value===0?[0,4,6,7,k]:[...new Set([0,Math.round(k/3),Math.round(k*2/3),k])];
   el('quick').replaceChildren();
   for(const i of stops){
     const b=document.createElement('button');b.type='button';b.dataset.index=String(i);
     b.textContent=fmt(c.cover[i][0])+' ns';b.addEventListener('click',()=>{step.value=String(i);show()});el('quick').appendChild(b);
   }
   el('help').textContent=k?'The slider stops at every observed change in coverage. An exact tie counts for both policies.':'All 8,000 scores tie. A change in bytes or individual execution times can leave every maximum unchanged.';
   const amt=[c.sum_left_savings,c.sum_right_savings],win=[aa-c.tied,bb-c.tied];
   el('times').textContent=names.map((s,i)=>s+' saved '+fmt(amt[i])+' ns across '+fmt(win[i])+' wins.').join(' ')+' The other '+fmt(c.tied)+' trials tied.';
   const net=amt[0]-amt[1];
   el('cost').textContent=net===0?'The mean time is the same.':names[net>0?0:1]+' saved '+fmt(Math.abs(net))+' ns in total, or '+(Math.abs(net)/n).toFixed(2)+' ns per trial. Changing the allowance leaves this mean fixed.';
   show();
 }
 function trace(narrow){
   const t=d.trace[narrow?'uniform':'selective'],a=d.trace.selective;
   el('wide').setAttribute('aria-pressed',String(!narrow));el('narrow').setAttribute('aria-pressed',String(narrow));
   el('why').textContent=narrow?'Sender 3 now ties 2, 4 and 5. It moves ahead of 5, delaying the needed vote by one callback.':'Sender 3 finishes 80 ns later than 2, 4 and 5. Receiver 0 has enough evidence before 3’s callback.';
   const pos=t.order.indexOf(5);
   el('order').innerHTML=t.order.map((x,i)=>'<div data-sender="'+x+'"><strong>'+x+'</strong><small>'+(x===5?'Needed':x===3?(i<pos?'Ahead':'Later'):'Vote')+'</small></div>').join('');
   el('release').textContent='Receiver 0 releases its acknowledgment at '+fmt(t.ack_ns)+' ns. The first remote acknowledgment at 1 comes from '+t.ack_first+'.';
   el('return').textContent='Last return at 1 · '+fmt(t.last_ns)+' ns. '+(narrow?'That is '+fmt(t.last_ns-a.last_ns)+' ns later, adding '+fmt((t.last_ns-a.last_ns)/5)+' ns to the score.':'This is the lower withholding time for this pair.');
 }
 pair.addEventListener('change',reset);step.addEventListener('input',show);
 el('wide').addEventListener('click',()=>trace(false));el('narrow').addEventListener('click',()=>trace(true));
 reset();trace(false);
}

/*end-tolerance-lab*//*predecessors-lab*/function predecessorsLab(){
 const d=data.predecessors;
 const row=(name,title,items,selected)=>'<fieldset id="pd'+name+'"><legend>'+title+'</legend><div class="pdchoices">'+items.map(([val,text],i)=>'<label><input id="pd'+name+i+'" type="radio" name="pd'+name+'" value="'+val+'"'+(val===selected?' checked':'')+'><span>'+text+'</span></label>').join('')+'</div></fieldset>';
 const codeNames=['A','B','C'];
 const [early,middle,late]=d.stale_errors_by_time.map(format);
 const codes=codeNames.map(k=>[k,k]),times=d.hint_times.map(h=>[h,h]);
 const votes=d.values.map((x,i)=>[x,'<b>'+x+'</b><small id="pdword'+i+'"></small>']);
 const totals=codeNames.map(k=>{
  const e=d.examples[k];
  return '<tr id="pdrow'+k+'"><th scope="row">'+k+'</th><td>'+e.bits+'</td>'+e.totals.map(t=>'<td>'+t+'</td>').join('')+'<td>'+e.total+'</td></tr>';
 }).join('');
 return `<div class="eyebrow">Interactive · Decoding</div>
 <h1>Can you read the vote yet?</h1>
 <p class="lede">An honest sender sends a hint H, the first bit of its vote, then a label V. Both sides agree on the code in advance. What if V arrives first and the only hint is from a previous instance?</p>
 <section class="bench pdlab" aria-label="Decode a vote at one receiver">
  <div class="pdcontrols">
   ${row('code','Code',codes,'A')}
   ${row('time','H arrives at',times,4)}
   ${row('old','Previous H',[[0,0],[1,1]],0)}
  </div>
  ${row('vote','Choose the sender’s vote',votes,'10')}
  <p id="pdhelp">V arrives at time 1 plus its length in bits. An empty label ε still arrives in a packet.</p>
  <ol id="pdclock" aria-label="Packets received at each time"></ol>
  <div id="pdlive" role="status" aria-atomic="true">
   <div id="pdanswer"><h3></h3><p></p></div>
   <p id="pdstale"></p>
   <p id="pdcompare"></p>
  </div>
  <details id="pdrestore">
   <summary>Will resending V help?</summary>
   <p>Replay a fixed case. With code A and vote 10, the receiver gets V = ε first and H = 1 later. No further V arrives. Which rule still works?</p>
   ${row('action','Receiver’s choice',[['keep','Keep V'],['retry','Ask for V again'],['full','Ask for the full vote']],'keep')}
   <p id="pdwhy" role="status" aria-atomic="true"></p>
   <p class="sidenote">Of ${d.delivery.orders.length} delivery orders with both packet types and two to four deliveries, ${d.delivery.dropped_reference.length} put every V before every H. Keeping V handles all ${d.delivery.orders.length}. This checks one delivery condition at one receiver.</p>
  </details>
  <details id="pdcost">
   <summary>Which code is fastest?</summary>
   <p>Try each vote once. The Bits column counts the four V payloads together. Each time column sums the four decoding times for that arrival of H. The last column sums all twelve trials.</p>
   <table id="pdtable" aria-label="Payload bits and total decoding times">
    <thead><tr><th scope="col">Code</th><th scope="col">Bits</th>${d.hint_times.map(h=>'<th scope="col">H at '+h+'</th>').join('')}<th scope="col">Total</th></tr></thead>
    <tbody>${totals}</tbody>
   </table>
   <p>If three senders have H times 1, 2 and 4, agree on A, B and C respectively before sending. The total time is <b>${d.best_separate}</b>. The best single code costs <b>${d.best_fixed.cost}</b>. These times and equal weights belong to this example.</p>
   <p class="sidenote">Across ${format(d.stale_trials_per_time)} trials per hint time, using the old bit whenever a vote had to wait gave ${early}, ${middle} and ${late} wrong answers respectively. Each trial fixes a valid code with labels of at most two bits, a vote and an old bit.</p>
  </details>
 </section>
 <h2>What should the receiver keep?</h2>
 <p>Save an unresolved label with its sender, instance and code. Check it again when the ${link('#c/context-synchronization','matching hint')} arrives. A ${link('#c/blocked-decoding','delayed vote')} may also become clear from an independent message. Count each sender only once. If a faulty sender stays silent, the protocol still needs a way to progress.</p>
 <p class="pdnote">Reading a value leaves validation and the decision rule to check. Explore the ${link(wiki+'predecessors.md','worked examples')} and ${link(base+'predecessors.json','exact counts')}. Read how ${link(wiki+'context-reading.md','other systems handle missing hints')} or ${link('#coordinates','compare labels from two senders')}.</p>`+
 menu([route('#q/context-order','Which hint does a reference mean?','Try a missing entry or a second delivery.'),
  route('#q/usable-vote','Who benefits from a shorter vote?','Separate arrival, decoding and return times.')]);
}

function predecessorTrial(values,code,x,h,old){
 const word=code[values.indexOf(x)],arrive=1+word.length;
 const matches=values.filter((v,i)=>code[i]===word);
 const direct=matches.length===1;
 const wait=!direct&&h>arrive;
 const guess=wait?matches.find(v=>v[0]===old):null;
 const ready=wait?h:arrive;
 return {word,arrive,matches,direct,wait,guess,ready};
}

function bindPredecessors(){
 const d=data.predecessors,root=document.querySelector('.pdlab');
 const elp=s=>el('pd'+s),read=name=>root.querySelector('input[name=pd'+name+']:checked').value;
 const label=w=>w||'ε',bits=n=>n+(n===1?' bit':' bits');
 function draw(){
  const key=read('code'),x=read('vote'),h=Number(read('time')),old=read('old');
  const e=d.examples[key],t=predecessorTrial(d.values,e.code,x,h,old);
  const H=x[0],V=label(t.word);
  for(const [i,w] of e.code.entries()){
   elp('word'+i).textContent='V = '+label(w);
   elp('vote'+i).setAttribute('aria-label','Vote '+d.values[i]+', V = '+label(w)+(w?'':' (empty)'));
  }
  for(const k of ['A','B','C'])elp('row'+k).dataset.chosen=String(k===key);
  elp('clock').innerHTML=[1,2,3,4].map(i=>{
   const events=[...(t.arrive===i?['V = '+V]:[]),...(h===i?['H = '+H]:[])];
   return '<li><span>Time '+i+'</span>'+(events.length?events.map(s=>'<b>'+s+'</b>').join(''):'<small>—</small>')+'</li>';
  }).join('');
  const answer=elp('answer');
  answer.dataset.mode=t.wait?'wait':t.direct?'direct':h===t.arrive?'tie':'prior';
  answer.querySelector('h3').textContent='Read '+x+' at time '+t.ready;
  const options='V = '+V+' fits '+t.matches.join(' or ')+'. ';
  answer.querySelector('p').textContent=t.direct?'Only '+x+' gives V = '+V+'. You can read it as soon as V arrives.':
   options+(t.wait?'Keep V until the current hint arrives. ':h===t.arrive?'Both packets arrive together. ':'The current hint is already here. ')+'H = '+H+' selects '+x+'.';
  const stale=elp('stale');
  stale.dataset.kind=!t.wait?'unused':t.guess===x?'lucky':'wrong';
  stale.textContent=!t.wait?(t.direct?'Changing either hint leaves this reading unchanged.':old===H?'The old bit happens to match. Use the current hint.':'The old bit disagrees. Use the current hint.'):
   'Using the old H = '+old+' would give '+t.guess+'. '+(t.guess===x?'It happens to match. The same V could also mean '+t.matches.find(v=>v!==x)+'.':'That would change the vote.');
  const other=key==='C'?'A':'C',alt=predecessorTrial(d.values,d.examples[other].code,x,h,old);
  const diff=alt.ready-t.ready,delta=alt.word.length-t.word.length;
  const change=delta===0?'the same length':delta>0?bits(delta)+' longer':bits(-delta)+' shorter';
  const timing=diff===0?'the same time':'time '+alt.ready+', '+Math.abs(diff)+(Math.abs(diff)===1?' unit':' units')+(diff<0?' sooner':' later');
  elp('compare').textContent='With code '+other+', V = '+label(alt.word)+' would be '+change+'. You could read '+x+' at '+timing+'.';
 }
 function rescue(){
  const messages={
   keep:'Keep V for this sender and instance. When H arrives, check the saved label again. It gives 10 with no extra transmission.',
   retry:'If you drop V, the vote can remain unread. Even if the sender repeats the same bytes, the first delivery already satisfies the delivery requirement for both copies. A second delivery is possible.',
   full:'If the honest sender sends a distinct, previously unsent packet F carrying 10, fairness requires a delivery of F. A receiver still accepting F can decode it alone. Sending the raw vote adds two payload bits plus any request and framing costs.'
  };
  elp('why').textContent=messages[read('action')];
 }
 root.addEventListener('change',event=>event.target.name==='pdaction'?rescue():draw());
 draw();rescue();
}

/*end-predecessors-lab*//*coordinates-lab*/function coordinatesLab(){
 const values=['00','01','10','11'];
 const maps=[['Same bit','0011','0011'],['Different bits','0011','0101'],['Split values','0122','2201'],['Full labels','0123','0123']];
 const options=[0,1,2,3].map(i=>'<option>'+i+'</option>').join('');
 const cards=[['common','Both honest, same vote'],['source','Both honest, votes may differ'],['one_may_lie','One sender may lie']];
 const counts=data.coordinates.label_counts;
 const totals=[['assignments','All pairs'],['common','Same vote'],['source','Votes may differ'],['one_may_lie','One may lie']];
 const results=totals.map(([key,label])=>'<tr><th scope="row">'+label+'</th>'+counts.map(row=>'<td>'+format(row[key])+'</td>').join('')+'</tr>').join('');
 return `<div class="eyebrow">Interactive · Vote fragments</div>
 <h1>Did anyone vote for x?</h1>
 <p class="lede">A and B each send a label for their vote. Both labels match the candidate x. Does this prove that someone honest voted for x?</p>
 <section class="bench fglab" aria-label="Test the two senders’ labels">
  <div class="fgpresets" role="group" aria-label="Example label rules">${maps.map(([name,a,b],i)=>'<button type="button" id="fgpreset'+i+'" data-a="'+a+'" data-b="'+b+'">'+name+'</button>').join('')}</div>
  <p id="fghelp">Select x in the top row. Edit any label or choose an example. Each row shows what one honest sender would send for each possible vote.</p>
  <table id="fggrid" aria-describedby="fghelp" aria-label="Candidate and label rules">
   <thead><tr><th scope="col">Pick x</th>${values.map((v,i)=>'<th scope="col"><label><input type="radio" name="fgx" id="fgx'+i+'" value="'+i+'"'+(i?'':' checked')+'><span class="fgsr">Candidate </span>'+v+'</label></th>').join('')}</tr></thead>
   <tbody>${['A','B'].map(name=>'<tr><th scope="row">'+name+' sends</th>'+values.map((v,i)=>'<td><label><span class="fgsr">Label from '+name+' for vote '+v+'</span><select id="fg'+name+i+'">'+options+'</select></label></td>').join('')+'</tr>').join('')}</tbody>
  </table>
  <div id="fglive" role="status" aria-atomic="true">
   <div id="fgobserved"></div>
   <p class="fgquestion">Must an honest sender have voted for <strong id="fgcandidate"></strong>?</p>
   ${cards.map(([key,name])=>'<div class="fgcase" id="fg'+key+'"><strong></strong><div><h3>'+name+'</h3><p></p></div></div>').join('')}
  </div>
  <details id="fgsummary">
   <summary>What if we test every candidate?</summary>
   <h3>Which candidates pass with the current rules?</h3>
   <p id="fgall"></p>
   <p>Across all pairs of label rules, how many pass each test for <strong>every x</strong>? Each sender may leave labels unused.</p>
   <table id="fgtotals" aria-label="Number of rule pairs passing each test for all candidates">
    <thead><tr><th scope="col">Labels per sender</th>${counts.map(r=>'<th scope="col">'+r.m+'</th>').join('')}</tr></thead>
    <tbody>${results}</tbody>
   </table>
   <p class="sidenote">With three labels, each sender can identify two votes individually and group the other two together. Try <strong>Split values</strong>. Which sender identifies x on its own?</p>
  </details>
 </section>
 <h2>Where does the guarantee come from?</h2>
 <p>When both honest senders agree, the two labels together can ${link('#c/joint-binding','identify their common vote')}. If the votes can differ, look for a sender whose ${link('#c/singleton-preimage','label fits only x')}. With one possible liar, both senders need such a label. Otherwise the only precise label could come from the liar.</p>
 <p class="fgnote">This test assumes distinct authenticated senders, fixed rules and no other evidence. A protocol could restrict the combinations of votes or supply more information in an earlier message. A vote for x by itself does not establish that the receiver can return x.</p>
 <p class="fgnote sidenote">Read the ${link(wiki+'coordinates.md','worked examples')} and ${link(wiki+'fragment-reading.md','five comparisons from the literature')}. Inspect the ${link(base+'coordinates.json','exact counts')}.</p>`+
 menu([route('#q/fragment-agreement','Must the senders have agreed?','Check which earlier steps would force a shared vote.'),
  route('#q/fragment-origin','What guarantees an honest source?','Try more senders or a larger set of possible votes.')]);
}

function coordinateTest(a,b,x){
 const v=[0,1,2,3];
 const left=v.filter(i=>a[i]===a[x]),right=v.filter(i=>b[i]===b[x]);
 const rival=left.find(i=>i!==x&&right.includes(i));
 const u=left.find(i=>i!==x),w=right.find(i=>i!==x);
 const common=rival===undefined,source=u===undefined||w===undefined,one_may_lie=u===undefined&&w===undefined;
 const mixed=source?null:[u,right.find(i=>i!==x&&i!==u)??w];
 const counter=one_may_lie?null:w!==undefined?{liar:'A',honest:'B',vote:w,label:a[x]}:{liar:'B',honest:'A',vote:u,label:b[x]};
 return {left,right,rival,common,source,one_may_lie,mixed,counter};
}

function bindCoordinates(){
 const $=key=>el('fg'+key),root=document.querySelector('.fglab'),values=['00','01','10','11'];
 const rules=Array.from(root.querySelectorAll('.fgpresets button'));
 const read=name=>values.map((_,i)=>$(name+i).value);
 const choices=xs=>xs.map(i=>values[i]).join(', ');
 const kinds=['common','source','one_may_lie'];
 function draw(){
  const a=read('A'),b=read('B'),x=Number(root.querySelector('input[name=fgx]:checked').value);
  const tests=values.map((_,i)=>coordinateTest(a,b,i)),t=tests[x],candidate=values[x];
  for(const button of rules)button.setAttribute('aria-pressed',String(button.dataset.a===a.join('')&&button.dataset.b===b.join('')));
  for(const [name,labels] of [['A',a],['B',b]]){
   for(const [i,label] of labels.entries())$(name+i).parentNode.dataset.fit=i===x?'chosen':label===labels[x]?'also':'no';
  }
  const describe=(name,labels,matching)=>'<span><b>'+name+' sends '+labels[x]+'</b> <span>Fits '+choices(matching)+'</span></span>';
  $('observed').innerHTML=describe('A',a,t.left)+describe('B',b,t.right);
  $('candidate').textContent=candidate;
  const show=(key,why)=>{
   const card=$(key);
   card.dataset.pass=String(t[key]);
   card.querySelector('strong').textContent=t[key]?'Yes':'No';
   card.querySelector('p').textContent=why;
  };
  show('common',t.common?'Only '+candidate+' gives both labels.':'Both could have voted for '+values[t.rival]+'.');
  const precise=t.left.length===1?'A':'B';
  show('source',!t.source?'A could vote for '+values[t.mixed[0]]+' and B for '+values[t.mixed[1]]+'.':
   t.one_may_lie?'Each label identifies '+candidate+' by itself.':precise+'’s label fits only '+candidate+', so '+precise+' must have voted for it.');
  const r=t.counter;
  show('one_may_lie',!r?'Each label identifies '+candidate+'. At least one sender is honest.':r.liar+' could send '+r.label+' without voting. Honest '+r.honest+' could vote for '+values[r.vote]+'.');
  const labels=['Same vote','Votes may differ','One may lie'];
  $('all').innerHTML=kinds.map((k,j)=>{
   const ok=values.filter((_,i)=>tests[i][k]);
   return '<span><b>'+labels[j]+'</b> '+(ok.length===4?'All four':ok.join(', ')||'None')+'</span>';
  }).join('');
 }
 function set(button){
  for(const name of ['A','B'])values.forEach((_,i)=>{$(name+i).value=button.dataset[name.toLowerCase()][i];});
  draw();
 }
 for(const button of rules)button.addEventListener('click',()=>set(button));
 root.addEventListener('change',draw);
 set($('preset1'));
}

/*end-coordinates-lab*//*relay-lab*/function relayLab(){
 const ids=[3,4,5,6],stats=data.relay.counts[0];
 const checks=[['r','Reply arrived',i=>'Compact reply arrived from '+i],['a','Check 0’s vote',i=>'Sender '+i+' must check 0’s vote before replying'],['b','Check 1’s signal',i=>'Sender '+i+' must check 1’s signal before replying']];
 const rows=checks.map(([kind,name,label])=>'<tr><th scope="row">'+name+'</th>'+ids.map(i=>
  '<td><label><input id="ry'+kind+i+'" type="checkbox"'+(kind==='r'&&i===6?'':' checked')+'><span class="rysr">'+label(i)+'</span></label></td>').join('')+'</tr>').join('');
 const papers=[['sequence','What does a short reply imply?'],['bracha-dolev','When does one packet carry two claims?'],['knowledge-programs','Which facts must be available now?'],['limited-exchange','What if a return suppresses a report?']];
 return `<div class="eyebrow">Interactive · Evidence in acknowledgments</div>
 <h1>What can three relays prove?</h1>
 <p class="lede">Participant 2 voted for y, then committed to x. It already has marked votes for x from 3, 4, 5 and 6. Now the replies arrive. Who had to see the evidence from 0 and 1?</p>
 <section class="bench rylab" aria-label="Explore relay evidence">
  <p id="ryrules"><strong>2 is honest.</strong> Of the six others, up to two can lie. An honest sender of a compact reply has committed to x. Change who replied to 2 and what an honest sender must check first.</p>
  <table class="ryinputs" aria-label="Evidence required of each responding sender" aria-describedby="rychecks">
   <thead><tr><th scope="col">Sender</th>${ids.map(i=>'<th scope="col">'+i+'</th>').join('')}</tr></thead>
   <tbody>${rows}</tbody>
  </table>
  <p class="sidenote" id="rychecks">0’s vote must explicitly name x. A signal from 1 can be a mark or a deferred endorsement. A sender can lie about both checks if faulty.</p>
  <div class="rybuttons" role="group" aria-label="Examples">
   <button id="rytwo" type="button">Two replies</button>
   <button id="ryskip" type="button">Skip a check</button>
   <button id="ryfour" type="button">Four replies</button>
   <button id="ryreset" type="button">Reset</button>
  </div>
  <div id="ryanswer" role="status" aria-atomic="true">
   <div><span id="rycount"></span><strong id="ryminimum"></strong></div>
   <p id="ryseen"></p>
  </div>
  <h3>Could five senders still deny committing to x?</h3>
  <p id="rypremise">Suppose someone else gets five full state reports without a commitment to x. There are two places outside those five. One belongs to 2. Every honest responder also needs a place.</p>
  <p id="ryresult" aria-live="polite" aria-atomic="true"></p>
  <table id="ryworlds" aria-describedby="rycaption">
   <thead><tr><th scope="col">Faulty</th><th scope="col">Five states</th><th scope="col">Honest reply</th><th scope="col">Checks</th></tr></thead>
   <tbody id="rycases"></tbody>
  </table>
  <p class="sidenote" id="rycaption"></p>
  <details class="rymore"><summary>Why ask all three to check both messages?</summary>
   <p>Suppose 3, 4 and 5 reply. Each sender could check both messages, one or the other, or neither. That gives ${stats.assignments} assignments. With a particular set of five reports known in advance, we could identify the one honest responder. As long as it checks both, the other two can each follow any of four rules. That leaves ${stats.one_source_given_one_fixed_disclosure_set} assignments.</p>
   <p>But 2 may never see those reports. Across all ${stats.possible_honest_sets} possible sets, only one assignment always provides an honest witness for both observations. Every responder checks both. This assumes there’s no other evidence for either fact.</p>
  </details>
 </section>
 <h2>Why can 2 use the signal from 1?</h2>
 <p>With three replies and five contrary reports, both faults must be among the responders. That extra hypothesis lets us conclude that 0 and 1 are honest. The honest responder marked x after seeing 0 advertise it. A mark or deferred endorsement from honest 1 refers to the same advertisement because honest 0 advertises only one value.</p>
 <p class="rynote">The three-relay rule requires both checks. Before relying on a compact reply, 2 needs a matching vote and mark from the same sender. The compact reply can arrive before the marked vote. A compact acknowledgment alone could also follow a neutral report. After switching, 2’s old y vote needs special care. Recovery counts a raw vote only with a full state reporting no commitment. Honest 2 committed to x, so it cannot supply that state.</p>
 <p class="rynote sidenote">This exercise tests what follows from the stated evidence. Changing a check explores a hypothetical rule. A protocol proof still has to establish commitment agreement, local validation and progress. Read the ${link(wiki+'relay-facts.md','counting argument')} or inspect the ${link(base+'relay-facts.json','enumerated cases')}.</p>`+
 menu([route('#q/identify-relay','Must the receiver name its honest witness?','Check all possible ways to send the same acknowledgment.'),
  route('#q/send-after-return','Who still sends a full disclosure?','Follow the evidence after a fast return.'),
  route('#recover','What can five reports tell us about six earlier votes?','Compare the effect of hearing from the primary.'),
  ...papers.map(([id,title])=>route('#p/'+id,title,index.get('p/'+id).title))]);
}

function bindRelay(){
 const root=document.querySelector('.rylab'),$=key=>el('ry'+key),ids=[3,4,5,6],others=[0,1,...ids];
 const possible=[[],...others.map(i=>[i]),...others.flatMap((i,j)=>others.slice(j+1).map(k=>[i,k]))];
 const ordered=v=>v.slice().sort((a,b)=>a-b);
 const text=(key,s)=>{$(key).textContent=s;};
 const checked=(kind,i)=>$(kind+i).checked;
 const duties=i=>Number(checked('a',i))+2*Number(checked('b',i));
 const memo=new Map();
 function cases(c){
  const key=c.join('');
  if(memo.has(key))return memo.get(key);
  const all=[];
  for(const faults of possible){
   const honest=c.filter(i=>!faults.includes(i));
   for(const other of others){
    if(honest.some(i=>i!==other))continue;
    all.push({faults,honest,disclosures:others.filter(i=>i!==other)});
   }
  }
  const witnesses=new Map();
  if(c.length===3){
   const roles=[0,1,2,...c,ids.find(i=>!c.includes(i))],rename=a=>ordered(a.map(i=>roles[i]));
   for(const r of data.relay.seven){
    const record={faults:rename(r.faults),disclosures:rename(r.disclosures),honest:rename(r.honest)};
    witnesses.set(record.honest.join(''),record);
   }
  }else{
   for(const r of all){
    const id=r.honest.join('');
    if(!witnesses.has(id)||r.faults.length>witnesses.get(id).faults.length)witnesses.set(id,r);
   }
  }
  const examples=[...witnesses.values()].sort((a,b)=>a.honest.length-b.honest.length||b.honest[0]-a.honest[0]);
  const result={total:all.length,examples};
  memo.set(key,result);
  return result;
 }
 function update(){
  const c=ids.filter(i=>checked('r',i)),n=c.length,bound=Math.max(0,n-2);
  for(const i of ids)for(const k of ['a','b'])$(k+i).disabled=!c.includes(i);
  const a=c.filter(i=>checked('a',i)),b=c.filter(i=>checked('b',i)),both=a.filter(i=>checked('b',i));
  const verdict=n===0?'none':bound===0?'short':both.length>=3?'both':a.length>=3&&b.length>=3?'split':a.length>=3?'vote':b.length>=3?'signal':'unseen';
  $('answer').dataset.result=verdict;
  text('count',n+(n===1?' reply':' replies'));
  text('minimum',bound?'At least '+bound+' honest':'No guarantee');
  const seen={
   none:'A marked vote for x does not itself acknowledge a commitment. No compact reply has arrived.',
   short:n===1?'The only responder could be faulty, even if both checks are required.':'Both responders could be faulty. Requiring both checks at each of them still leaves no honest witness.',
   both:'At least one honest responder saw both 0’s vote for x and 1’s signal.',
   split:'Each message has an honest witness. The two senders required to check both could both be faulty.',
   vote:'An honest responder saw 0’s vote for x. Everyone required to check 1’s signal could be faulty.',
   signal:'An honest responder saw 1’s signal. Everyone required to check 0’s vote could be faulty.',
   unseen:'For either check, every sender assigned that check could be faulty. The two checks can fail under different fault assignments.'
  };
  text('seen',seen[verdict]);
  const {total,examples}=cases(c);
  $('cases').replaceChildren();
  $('worlds').hidden=!total;
  $('caption').hidden=!total;
  if(n===4){
   text('result','No. At least two responders are honest. Together with 2 they occupy three places, one too many. This count works even if a check is dropped.');
   text('caption','');
   return;
  }
  let gap;
  const pair=a=>a.join(' ')||'None';
  for(const r of examples){
   const witness=r.honest[0],mask=r.honest.length?duties(witness):0;
   const row=$('cases').insertRow();
   if(mask!==3){row.className='rygap';if(!gap)gap=r;}
   for(const v of [pair(r.faults),pair(r.disclosures),pair(r.honest),['Neither','0 only','1 only','Both'][mask]])row.insertCell().textContent=v;
  }
  if(n===3){
   if(gap){
    const j=gap.honest[0],missing=['either message','1’s signal','0’s vote'][duties(j)];
    text('result','If '+gap.faults.join(' and ')+' lie, '+j+' is the only honest responder. Its reply cannot establish that it saw '+missing+'.');
   }else{
    text('result','The counts allow it. Exactly one responder is honest in each case. Both faults are among the three responders, so 0 and 1 must be honest if those five reports exist.');
   }
   text('caption','All three possibilities. Only the checks required of the honest responder are guaranteed.');
  }else{
   text('result',n?'The counts allow it. '+(n===2?'Both responders could be faulty.':'The responder could be faulty.')+' Other assignments allow a fault at 0 or 1.':'The counts allow it. Only 2 is known to have committed to x.');
   text('caption','One example per set of honest responders. There are '+total+' possible combinations of faults and report senders. Checks refer to the honest reply, if any.');
  }
 }
 function set(count,skip=false){
  for(const i of ids){
   $('r'+i).checked=i<3+count;
   $('a'+i).checked=true;
   $('b'+i).checked=!(skip&&i===3);
  }
  update();
 }
 $('two').addEventListener('click',()=>set(2));
 $('skip').addEventListener('click',()=>set(3,true));
 $('four').addEventListener('click',()=>set(4));
 $('reset').addEventListener('click',()=>set(3));
 root.addEventListener('change',update);
 update();
}

/*end-relay-lab*//*recover-lab*/function recoverLab(){
 const pick=(key,label,options,selected)=>'<label>'+label+'<select id="rc'+key+'">'+options.map(v=>'<option'+(v===selected?' selected':'')+'>'+v+'</option>').join('')+'</select></label>';
 const papers=[['fast-smr','When must all replicas finish?'],['orcaella','Which counts must survive recovery?'],['ckps','What can a public check establish?'],['dumbo-mvba','What happens after reconstruction?']];
 return `<div class="eyebrow">Interactive · Recovering an earlier vote</div>
 <h1>Can five reports recover six votes?</h1>
 <p class="lede">Up to two of seven parties can lie. If a decision needs six matching votes, could two values explain the same reports?</p>
 <section class="bench rclab" aria-label="Explore possible earlier votes">
  <fieldset class="rcmodes"><legend>What did the receiver learn?</legend>
   <div>${[['absent','No word from 0'],['direct','0 sent x'],['count','Counts only']].map(([k,s],i)=>'<label><input type="radio" name="rcmode" value="'+k+'"'+(i?'':' checked')+'>'+s+'</label>').join('')}</div>
  </fieldset>
  <p id="rcpremise"></p>
  <div id="rcparams" hidden>
   ${pick('q','Votes needed',[5,6,7],6)}${pick('d','Known faults outside',[0,1,2],0)}
  </div>
  <fieldset class="rcmessages"><legend>Reports by sender</legend>
   <div id="rcpicks"></div>
   <p class="sidenote" id="rcsigns"></p>
  </fieldset>
  <div id="rcanswer" role="status" aria-atomic="true">
   <div class="rcverdict"><span>Possible earlier value</span><strong id="rcvalue"></strong></div>
   <p id="rcreason"></p>
   <p id="rcnext"></p>
  </div>
  <div id="rcwitness">
   <table><caption>One explanation per value</caption>
    <thead><tr><th scope="col">Value</th><th scope="col">Faults</th><th scope="col">Earlier voters</th></tr></thead>
    <tbody id="rcbody"></tbody>
   </table>
   <p class="sidenote" id="rccaveat"></p>
  </div>
  <div class="rcbuttons" aria-label="Examples" role="group">
   <button id="rcsample" type="button">Split vote</button>
   <button id="rcsecond" type="button">Late x</button>
   <button id="rcreset" type="button">Reset</button>
  </div>
  <details class="rcfull"><summary id="rcstats"></summary>
   <table aria-label="Numbers of report patterns by possible values">
    <thead><tr><th scope="col">Values</th><th scope="col">None</th><th scope="col">One</th><th scope="col">Two</th></tr></thead>
    <tbody id="rcall"></tbody>
   </table>
   <p class="sidenote" id="rcscope"></p>
  </details>
 </section>
 <h2>What would a receiver still need?</h2>
 <p>Each honest participant votes at most once. Its report preserves its vote or rules one out for good. When 0 is the primary, every honest affirmative vote needs a matching message directly from 0. An honest primary advertises only one value. A faulty sender can tell different parties different things. In the table, underlined identities in a voting group are faulty in that example.</p>
 <p class="rcpara">A possible earlier value tells recovery what it may need to preserve. In the examples, honest primaries propose what they advertise, and honest parties validate before voting. A single honest proposal or validation eventually spreads validation to everyone honest. The receiver still needs agreement, a genuine proposal and its own validation before returning. Try <strong>0 sent x</strong> and <strong>Two y</strong> to see why a unique possibility can still leave progress in doubt.</p>
 <p class="rcpara sidenote">Read the ${link(wiki+'counts.md','worked cases')}, ${link(wiki+'recovery-reading.md','assumptions in four papers')} and ${link(wiki+'two-flights.md','argument from a silent pair')}. Inspect the ${link(base+'counts.json','count data')} and ${link(base+'primary.json','primary cases')}.</p>`+
 menu(papers.map(([id,text])=>route('#p/'+id,text,index.get('p/'+id).title)).concat([
  route('#refusals','What can disagreement rule out?','Compare the votes seen by two receivers.'),
  route('#priority','What if the missing reply was predictable?','Change the proposal while keeping the early evidence fixed.')]));
}

function bindRecover(){
 const {counts,primary}=data.recover,root=document.querySelector('.rclab');
 const $=k=>el('rc'+k),mode=()=>root.querySelector('input[name=rcmode]:checked').value;
 const who=[0,1,2,3,4,5,6],faults=[[],...who.map(i=>[i]),...who.flatMap(i=>who.slice(i+1).map(j=>[i,j]))];
 const sample=counts.same_reports,pattern='xxyy?',choices={count:sample.reports,primary:pattern};
 const distributions=counts.cases.map(t=>{
  const dist={none:0,unique:0,ambiguous:t.ambiguous_reports};
  for(let i=0;i<counts.words_per_case;i++){
   const s=i.toString(3).padStart(5,'0');
   const n=['0','1'].filter(x=>s.split(x).length-1>=t.minimum_true).length;
   if(n<2)dist[n?'unique':'none']++;
  }
  return {...t,dist};
 });
 const values='xyz',matches=n=>n+(n===1?' match':' matches');
 const text=(key,s)=>{$(key).textContent=s;};
 let current='';
 function reports(){
  const k=mode(),raw=k==='count',key=raw?'count':'primary';
  const ids=raw?[0,1,2,3,4]:[1,2,3,4,6];
  if(key!==current){
   current=key;
   $('picks').innerHTML=ids.map((id,j)=>{
    const options=(raw?'xy-':values+'-'+(j===4?'?':'')).split('');
    return '<label><span><span class="rcsr">Report from party </span>'+id+'</span><select id="rcs'+j+'" aria-describedby="rcsigns">'+options.map(x=>
     '<option value="'+x+'"'+(x==='-'?' aria-label="No vote"':x==='?'?' aria-label="No report"':'')+'>'+(x==='-'?'–':x)+'</option>').join('')+'</select></label>';
   }).join('');
   for(let j=0;j<5;j++)$('s'+j).value=choices[key][j];
  }
  const word=choices[key]=ids.map((_,j)=>$('s'+j).value).join('');
  const msg=new Map(ids.flatMap((id,j)=>word[j]==='?'?[]:[[id,word[j]]]));
  if(k==='absent')msg.set(5,'-');
  return {k,word,msg,n:word.includes('?')?4:5};
 }
 function explain({k,msg,word},q,d,v){
  if(k==='count'&&q===6&&!d&&word===sample.reports){
   const h=sample.hypotheses.find(x=>x.earlier===v);
   return [h.faults.split(''),h.earlier_voters.split('')];
  }
  // Enumerate assignments in order of increasing fault count.
  for(const f of faults){
   if(k==='count'&&((d>0&&!f.includes(5))||(d===2&&!f.includes(6))))continue;
   if(k==='absent'&&f.includes(5))continue;
   if(k!=='count'&&!f.includes(0)){
    if(k==='direct'&&v!=='x')continue;
    if([...msg].some(([i,s])=>s!=='-'&&s!==v&&!f.includes(i)))continue;
   }
   const can=who.filter(i=>!msg.has(i)||f.includes(i)||msg.get(i)===v);
   if(can.length>=q)return [f,can.slice(0,q)];
  }
 }
 function draw(){
  const obs=reports(),{k,word,n}=obs,raw=k==='count',direct=k==='direct';
  const q=raw?Number($('q').value):6,d=raw?Number($('d').value):0;
  const alphabet=raw?'xy':values,count=v=>word.split(v).length-1,against=count('y')+count('z');
  const labels=raw?['Both possible','One fault outside']:direct?['Split vote','Two y']:['Split vote','Late x'];
  text('sample',labels[0]);text('second',labels[1]);
  $('params').hidden=!raw;
  text('premise',raw?'Set aside the primary rule. Parties 0 to 4 report. Count only faults already established among 5 and 6.':
   direct?'Use only the reports below and the x received directly from primary 0. Set aside the receiver’s own vote.':
   'Honest party 5 received no message from primary 0. Count its own dash for no vote alongside these reports.');
  text('signs','A dash means no vote.'+(raw?'':' A question mark means no report.'));
  const cases=alphabet.split('').map(v=>[v,explain(obs,q,d,v)]).filter(([,h])=>h);
  const size=cases.length;
  $('answer').dataset.n=size;
  text('value',size?cases.map(([v])=>v).join(' or '):'None');
  let reason,next,caveat,stats;
  if(raw){
   const t=distributions.find(c=>c.old_votes===q&&c.excluded_known_faults===d);
   const minimum=t.minimum_true;
   reason=matches(minimum)+(minimum===1?' is':' are')+' enough. Two parties are missing and up to '+(2-d)+' of the five can lie.';
   if(d===2)reason='All five reporters are honest. An earlier value needs at least '+matches(minimum)+'.';
   next=t.separating_thresholds.length?'A threshold of three always separates an earlier value from a rival. A rival could have at most '+t.maximum_rival+'.':
    'A rival could collect '+t.maximum_rival+' reports. No single count threshold always separates the two.';
   caveat=word===sample.reports&&!d&&q===6?'Even if 0 is known faulty, both examples fit. Move one known fault outside the five to see the difference.':'An honest voter must report its actual vote. A faulty party can vote one way and report another.';
   stats=[['x, y',t.dist]];
  }else{
   const m=n-2;
   const a=direct?primary.candidate_counts:primary[n===4?'observer_among_five':'observer_outside_five'];
   stats=['xy','xyz'].map(v=>[v.split('').join(', '),direct?a[v][n]:a[v]]);
   if(direct){
    reason='If 0 is faulty, '+matches(m)+' suffice. If 0 is honest, only x can fit. It needs '+matches(n-3)+' and at most two contrary votes.';
    const fragile=size===1&&n===4&&((count('x')===1&&cases[0][0]==='x')||(cases[0][0]!=='x'&&count(cases[0][0])===2&&against===2));
    if(fragile){
     next=(cases[0][0]==='x'?'Both 0 and the only x reporter could be faulty.':'Both '+cases[0][0]+' reporters could be faulty even if 0 is honest.')+' Validation may never arrive. In that case a fifth report must arrive if all honest parties report.';
    }else if(n===4&&against){
     next='Either 0 or a contrary reporter is faulty. At least one of 5 and 6 is honest, so a fifth report will arrive if all honest parties report.';
    }else if(n===4){
     next='No one contradicts 0. An earlier quorum would leave a genuine x report. Both remaining parties could stay silent.';
    }else{
     next=!size?'No earlier value fits. Parties must still agree on a valid proposal.':count(cases[0][0])===2?'Either 0 is honest or at least one of the two x reporters is honest.':'Three matches guarantee an honest reporter. Agreement and local validation still matter.';
    }
   }else{
    reason='A quorum must omit party 5. Even with two lies among these '+n+' reports, at least '+m+' must match the earlier value.';
    if(n===4)next='Both 0 and 6 could be faulty and stay silent.'+(size===2?' Try giving 6 a vote for either value.':' Waiting for either one can block progress.');
    else next=size?'Three matches include an honest sender. Agreement and local validation still matter.':'These reports rule out every earlier value. Recovery still needs agreement.';
   }
   caveat=!direct&&word===pattern?'If 0 and 6 are the two faults, the same reports can also occur without either quorum.':'The faulty identities stay fixed within a row. A different row can use a different assignment.';
  }
  text('reason',reason);text('next',next);text('caveat',caveat);
  $('witness').hidden=!size;
  $('body').innerHTML=cases.map(([v,[f,group]])=>{
   const voters=group.map(i=>f.includes(i)?'<b>'+i+'</b>':i).join(' ');
   return '<tr><th scope="row">'+v+'</th><td>'+(f.join(' ')||'None')+'</td><td>'+voters+'</td></tr>';
  }).join('');
  const dist=stats.find(([s])=>s.includes('z')===word.includes('z'))[1];
  const total=dist.none+dist.unique+dist.ambiguous;
  text('stats',dist.ambiguous+' of '+format(total)+' patterns allow two values');
  $('all').innerHTML=stats.map(([s,c])=>'<tr><th scope="row">'+s+'</th><td>'+c.none+'</td><td>'+c.unique+'</td><td>'+c.ambiguous+'</td></tr>').join('');
  text('scope','Each sender can also report a dash. Counts cover every ordered list of '+(raw?5:n)+' editable reports.'+(k==='absent'?' Receiver 5’s dash stays fixed.':'')+' The summary uses '+(word.includes('z')?'three':'two')+' values. Each pattern counts once.');
 }
 function set(k,word,q=6,d=0){
  root.querySelector('input[value="'+k+'"]').checked=true;
  $('q').value=q;$('d').value=d;
  current='';choices[k==='count'?'count':'primary']=word;
  draw();
 }
 root.addEventListener('change',draw);
 $('sample').addEventListener('click',()=>set(mode(),mode()==='count'?sample.reports:pattern));
 $('second').addEventListener('click',()=>{
  if(mode()==='count')set('count',sample.reports,6,1);
  else if(mode()==='direct')set('direct','yy--?');
  else set('absent','xxyyx');
 });
 $('reset').addEventListener('click',()=>{choices.count=sample.reports;set('absent',pattern);});
 draw();
}

/*end-recover-lab*//*priority-lab*/function priorityLab(){
 const d=data.priority;
 const select=(key,text,choices,value)=>'<label>'+text+'<select id="pr'+key+'">'+choices.map(n=>'<option'+(n===value?' selected':'')+'>'+n+'</option>').join('')+'</select></label>';
 return `<div class="eyebrow">Interactive · Early replies</div>
 <h1>Can a hint replace a reply?</h1>
 <p class="lede">The eligible proposal with the lowest random rank wins. A peer sends a packet before hearing any proposal from another participant. Can the winning leader use that packet and skip waiting for the peer’s later reply?</p>
 <section class="bench prlab" aria-label="Explore early replies and the assumptions behind a probability bound">
  <div class="prchoices">
   ${select('leaders','Eligible leaders',[1,2,3,4,5,6,7],7)}
   ${select('private','Private values per peer',d.cases.map(c=>c.private),25)}
   ${select('runs','Runs in the comparison',d.runs,21)}
  </div>
  <p id="prslots"></p>
  <fieldset class="prexample">
   <legend>Which slot holds the winner’s proposal?</legend>
   <div>${['A · rank 0.08','B · rank 0.16'].map((s,i)=>'<label><input type="radio" name="prslot" value="'+s[0]+'"'+(i?'':' checked')+'>'+s+'</label>').join('')}</div>
  </fieldset>
  <p id="prswap" role="status" aria-atomic="true"></p>
  <fieldset class="prassume"><legend>Which assumptions hold?</legend>
   <div><label><input type="checkbox" id="prreplay" checked>Replay applies</label>
    <label><input type="checkbox" id="prpeers" checked>Independent peer lists</label>
    <label><input type="checkbox" id="prtrials" checked>Independent runs</label></div>
  </fieldset>
  <div id="proutput" role="status" aria-atomic="true">
   <div class="prtiles">
    <div><strong id="prmiss"></strong><span>Chance that one run still needs all six replies</span></div>
    <div><strong id="prall"></strong><span>Chance of skipping a reply in every run where the winner must finish</span></div>
   </div>
   <p id="prwhy"></p>
  </div>
  <details class="prcompare">
   <summary>Compare the calculations</summary>
   <table aria-label="Bounds by method">
    <thead><tr><th scope="col">Method</th><th scope="col">One run<br>at least</th><th scope="col">All runs<br>at most</th></tr></thead>
    <tbody id="prtable"></tbody>
   </table>
   <p class="sidenote">The average number of hits gives the first estimate. For independent lists, logarithms help combine misses. Clipping limits the effect of guesses that almost always work. Each method is conservative. The two results use the strongest available row.</p>
  </details>
  <div class="prfoot"><p class="sidenote" id="prscope"></p><button type="button" id="prreset">Reset</button></div>
 </section>
 <h2>What does the example assume?</h2>
 <p>Each peer has a shuffled list with the other six proposals and its private values. Give it the identities of five known proposals for free. The remaining slots include the winner. In the example, A and B both rank ahead of every other eligible leader. Only the hidden assignment changes when you swap them.</p>
 <p><strong>Replay</strong> means two different proposals by the same leader cannot both justify skipping this peer with that same early evidence. Otherwise a third history could force an honest witness to return both values. See the ${link(wiki+'six-response.md','three histories')}.</p>
 <details class="prdetails"><summary>How to read the two bounds</summary>
  <p>Proposal ranks are independent and uniform from 0 to 1. Each peer’s private ranks follow the same distribution independently of those proposals and of one another within its list. With one eligible leader, set the next rank to 1. With more, the next rank is the runner-up’s. The winner’s rank is uniform below it. A close runner-up narrows the search.</p>
  <p>Every peer may pick one slot for this leader. The first estimate counts the chance that all six peers miss. Without independence between peer lists, it uses only a bound on the expected number of correct guesses. Each list must still hide the winning slot among exchangeable values.</p>
  <p>Five of seven participants count toward completion. We give the shortcut full credit when the winning leader is exempt. Imagine an independent uniform exempt pair for each run. The same upper bound covers balanced sets of 21 pairs when the distribution of winners and guesses is the same across pairs.</p>
  <p id="prformula"></p>
 </details>
 <p class="sidenote">These are bounds under a sampling model. A possible skip still needs a safe protocol. Nothing here predicts a particular benchmark run, a crash or a selective broadcast. Read the ${link(wiki+'priority.md','derivation')} or inspect the ${link(base+'priority.json','finite estimates')}.</p>`+
 menu([route('#early','When can the first reply leave?','Check the queue and the cost of an ordinary response.'),
       route('#p/mergeable-executions','Why compare three histories?','See which parts of two executions can be combined.'),
       route('#voter','Who can use 3’s vote?','Distinguish a local check from a message seen by a peer.')]);
}

function bindPriority(){
 const d=data.priority,root=document.querySelector('.prlab'),slot=()=>root.querySelector('input[name=prslot]:checked').value;
 const percent=n=>(n/1000n).toString()+'.'+(n%1000n).toString().padStart(3,'0')+'%';
 function draw(){
  const count=Number(el('prleaders').value),b=Number(el('prprivate').value),runs=Number(el('prruns').value);
  const replay=el('prreplay').checked,peers=el('prpeers').checked,trials=el('prtrials').checked;
  const e=d.cases.find(c=>c.private===b),result=el('proutput'),x=slot();
  el('prslots').textContent='Let 0 win. Peer 6 sees '+(b+6)+' values. Reveal the slots of proposals 1 through 5. Now '+(b+1)+' slots remain. Suppose the early packet could cover A.';
  el('prswap').textContent=!replay?'The hidden proposal is '+x+'. Without replay the two assignments alone give no limit on what the packet covers.':
   x==='A'?'A is the proposal and B is private. The packet might help here. Keep it fixed and try B.':
   'B is the proposal and A is private. A packet that covers A cannot also cover B under replay.';
  el('prscope').textContent=(b===25?'The profile uses 25 private values.':'This private count is hypothetical. The profile uses 25.')+' The slot example illustrates one peer. The bounds average over fresh lists.';
  const base=BigInt(d.unit),power=trials?runs:1;
  function pair(key){
   const miss=BigInt(e[key][count-1]);
   const n=(7n*base-5n*miss)**BigInt(power),m=(7n*base)**BigInt(power);
   return [percent(100000n*miss/base),percent((100000n*n+m-1n)/m)];
  }
  el('prtable').innerHTML=[['simple','Average hits'],['baseline','Base log'],['clipped','Clipped log']].map(([k,name])=>{
   const ok=replay&&(k==='simple'||peers);
   return '<tr data-method="'+k+'"><th scope="row">'+name+'</th>'+(ok?pair(k).map(t=>'<td>'+t+'</td>').join(''):'<td colspan="2">Unavailable</td>')+'</tr>';
  }).join('');
  const bound=!replay?'unavailable':!peers?'simple':e.clipped[count-1]>e.baseline[count-1]?'clipped':'baseline';
  result.dataset.bound=bound;
  if(!replay){
   el('prmiss').textContent='Unknown';el('prall').textContent='Unknown';
   el('prwhy').textContent='The one-slot restriction needs replay. Neither probability follows without it.';
   el('prformula').textContent='Restore replay to see the calculation.';
   return;
  }
  const [one,all]=pair(bound);
  el('prmiss').textContent='At least '+one;
  el('prall').textContent='At most '+all;
  el('prwhy').textContent=(peers?'With independent lists, the '+(bound==='clipped'?'clipped logarithm':'baseline')+' sets the bound.':'Without independent peer lists, only the average number of hits is used.')+
   (runs===1?' This is one run.':trials?' Each of the '+runs+' runs must allow the shortcut or exempt the winner.':'The runs could move together. We keep the single-run upper bound.');
  el('prformula').textContent='Let p be the first lower bound before rounding. The upper bound for one run is 1 − (5/7) × p.'+
    (power===1?' No power beyond 1 is justified here.':' For independent runs, raise that number to the power '+power+'.')+
    ' Percentages round outward to three decimals.';
 }
 root.addEventListener('change',draw);
 el('prreset').addEventListener('click',()=>{
  el('prleaders').value='7';el('prprivate').value='25';el('prruns').value='21';
  for(const key of ['prreplay','prpeers','prtrials'])el(key).checked=true;
  root.querySelector('input[name=prslot][value=A]').checked=true;
  draw();
 });
 draw();
}

/*end-priority-lab*//*voter-lab*/function voterLab(){
 const choose=(key,title,opts)=>'<fieldset><legend>'+title+'</legend><div>'+opts.map(([value,text],i)=>
  '<label><input type="radio" name="vt'+key+'" value="'+value+'"'+(i?'':' checked')+'>'+text+'</label>').join('')+'</div></fieldset>';
 return `<div class="eyebrow">Interactive · Designated voter</div>
 <h1>Who can use 3’s vote?</h1>
 <p class="lede">Report U01 from 5 names group 23456, leaving out 0 and 1. It designates voter 3. Keep the messages fixed and switch from the signer at 3 to the recipient at 6. Can each use the report to fill position 5?</p>
 <section class="bench vtlab" aria-label="Check 5’s report for one proposed value">
  <div class="vtchoices">
   ${choose('who','Who checks the report?',[[3,'3 · local'],[6,'6 · remote']])}
   ${choose('group','Proposed group',[['02456','02456'],['02356','02356']])}
   ${choose('vote','Matching vote from 3',[['yes','Present'],['no','Absent']])}
  </div>
  <table aria-label="Participant positions and evidence for x" aria-describedby="vtkey">
   <thead><tr><th scope="col">Sender</th>${[...'0123456'].map(i=>'<th scope="col">'+i+'</th>').join('')}</tr></thead>
   <tbody id="vtbody"></tbody>
  </table>
  <p class="sidenote" id="vtkey">A tick shows membership. V is an explicit vote for x. R is 5’s report. A dash means absent.</p>
  <div id="vtresult" role="status" aria-atomic="true">
   <div><strong id="vtverdict"></strong><p id="vtreason"></p></div>
   <div><strong id="vtother"></strong><p id="vtcompare"></p></div>
  </div>
  <p id="vtcount"></p>
  <div class="vtcases" role="group" aria-label="Load a recorded case"><span>Recorded cases</span>${data.voter.map((e,i)=>
   '<button type="button" aria-label="Load case '+(i+1)+', participant '+e.receiver+', group '+e.group+', votes '+e.matching_votes+'">'+(i+1)+'</button>').join('')}<span id="vtorigin" class="sidenote"></span></div>
 </section>
 <h2>Why the answers can differ</h2>
 <p>Here the ordinary rule requires 3 in the proposed group, 1 outside it and matching votes at all four positions other than 5. The local rule lets 3 use its own vote even from outside the group. For 6, a message attributed to 3 cannot establish that 3 is honest. Honesty is a premise in the proof. The receiver never tests it.</p>
 <p>Read the ${link(wiki+'voter.md#example','worked example')} with the ${link(base+'voter.json','four recorded cases')}. The other settings apply the same checks to new combinations. You can also ${link(wiki+'voter.md#comparison','compare five rule variants')} and ${link(wiki+'voter.md#replay','repeat that search')}.</p>
 <details class="vtpairs">
  <summary>What if two groups use the same honest report?</summary>
  <p><strong>Two local uses.</strong> The fixed label chooses the same voter twice. An honest 3 cannot vote for two values.</p>
  <p><strong>One local and one ordinary.</strong> The ordinary group must keep 3. If honest 3 already voted locally, it cannot also vote for a different value or send a report.</p>
  <p><strong>Two ordinary uses.</strong> A separate ${link(wiki+'voter.md#ordinary','intersection argument')} must handle them. What would change with ${link(wiki+'voter.md#ordered','two designated voters in order')}?</p>
 </details>
 <p class="sidenote">This checks one report for one value, with other conditions held fixed. It says nothing about delivery order or whether a decision follows. Another rule might already apply. See the ${link(wiki+'voter.md#limits','limits of the example')}.</p>`+
 menu([route('#guard','What if a vote requirement disappears?','Test two opposing claims against the earlier report rules.'),
       route('#p/cheap-paxos','Cheap Paxos','Compare a hash check that a second learner can repeat.'),
       route('#rows','Which reports can be reused?','Trace a shared report through two groups.')]);
}

function bindVoter(){
 const root=document.querySelector('.vtlab'),ids=[...'0123456'],cases=[...root.querySelectorAll('.vtcases button')];
 const radios=key=>[...root.querySelectorAll('input[name=vt'+key+']')];
 const pick=key=>radios(key).find(r=>r.checked).value;
 const load=(key,v)=>{radios(key).find(r=>r.value===String(v)).checked=true;};
 function draw(){
  const i=Number(pick('who')),other=i===3?6:3,q=pick('group'),present=pick('vote')==='yes';
  const u=data.voter[0].reported,v=present?'02346':'0246',inside=[...v].filter(j=>q.includes(j)).join('');
  // For these two groups, strictPermit has no exact or earlier reuse alternative.
  // The single-report permission requires the four other positions to vote.
  const ordinary=q.includes('3')&&!q.includes('1')&&[...q].every(j=>j==='5'||v.includes(j));
  function outcome(who){
   const record=data.voter.findIndex(c=>c.receiver===who&&c.group===q&&c.matching_votes===v);
   const own=who===3&&present,answer=data.voter[record]||{ordinary,own,accept:ordinary||own};
   const branch=answer.ordinary?'ordinary':answer.own?'local':'blocked';
   let why;
   if(answer.ordinary)why='The group includes 3, omits 1 and has four matching votes.'+(answer.own?' The local rule also applies.':'');
   else if(answer.own)why='Signer 3 can check its own vote for x even though the group leaves 3 out.';
   else if(q.includes('3'))why='Position 3 lacks a matching vote. The vote from 4 comes from outside the group.';
   else if(!present)why='The group excludes 3 and there is no matching vote from 3 here.';
   else why='The group excludes 3. Recipient 6 can see 3’s vote but cannot claim it as its own.';
   return {record,branch,answer,why};
  }
  const a=outcome(i),b=outcome(other);
  const row=(key,title,fn)=>'<tr data-row="'+key+'"><th scope="row">'+title+'</th>'+ids.map(j=>{
   const k=fn(j),desc={M:'member',V:'explicit vote for x',R:'report U01','-':'absent'}[k];
   return '<td data-kind="'+k+'"'+(j==='3'?' data-voter="true"':'')+' aria-label="Sender '+j+', '+desc+'">'+(k==='M'?'✓':k==='-'?'–':k)+'</td>';
  }).join('')+'</tr>';
  el('vtbody').innerHTML=row('label','U01',j=>u.includes(j)?'M':'-')+row('group','Group',j=>q.includes(j)?'M':'-')+
   row('votes','For x',j=>j==='5'?'R':v.includes(j)?'V':'-');
  const result=el('vtresult');
  result.dataset.branch=a.branch;
  result.dataset.other=b.branch;
  result.dataset.own=String(a.answer.own);
  el('vtverdict').textContent=(a.answer.accept?'Yes':'No')+' at '+i+' · '+{ordinary:'Ordinary rule',local:'Local rule',blocked:'Neither rule'}[a.branch];
  el('vtreason').textContent=a.why;
  el('vtother').textContent='Same evidence at '+other+' · '+(b.answer.accept?'Yes':'No');
  el('vtcompare').textContent=a.branch!==b.branch?b.why:
   !a.answer.ordinary?'Neither participant can use the local rule without 3’s vote.':
   b.answer.own?'The ordinary rule suffices. Signer 3 can also check its own vote.':
   'Recipient 6 can use the ordinary rule here. Only 3 can use the local rule.';
  el('vtcount').textContent=inside.length+' of '+v.length+' visible votes are inside the group ('+inside+'). '+(q.includes('3')?'4 stays outside the group.':'3 stays outside. The group still has five members.');
  cases.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===a.record)));
  el('vtorigin').textContent=a.record>=0?'Case '+(a.record+1):'Extra comparison';
 }
 cases.forEach((btn,j)=>btn.addEventListener('click',()=>{
  const c=data.voter[j];
  load('who',c.receiver);load('group',c.group);load('vote',c.matching_votes.includes('3')?'yes':'no');
  draw();
 }));
 root.addEventListener('change',draw);
 draw();
}

/*end-voter-lab*//*guard-lab*/function guardLab(){
 return `<div class="eyebrow">Interactive · Reports and votes</div>
 <h1>Which check rules out a second value?</h1>
 <p class="lede">Two groups of five claim different values, x and y. Each honest sender can take just one action. Can both claims fit if at most two senders are faulty?</p>
 <section class="bench grlab" aria-label="Compare opposing evidence with one check off or on">
  <div class="grchoices">
   <label>Check to test
    <select id="grcase">
     <option value="skip-vote-1">Direct vote from 1</option>
     <option value="ignore-priority">Priority order 3, 2, 4</option>
     <option value="skip-vote-2">Direct vote from 2</option>
     <option value="relax-single">Four direct votes</option>
     <option value="drop-omission">Shared omission</option>
    </select>
   </label>
   <fieldset><legend>Compare the same claims</legend><div>
    <label><input type="radio" name="grmode" value="off" checked>Check off</label>
    <label><input type="radio" name="grmode" value="on">Check on</label>
   </div></fieldset>
  </div>
  <p id="grgroups"></p>
  <table aria-label="Evidence for x and y and faults required by these two claims" aria-describedby="grlegend">
   <thead><tr><th scope="col">Sender</th>${[...'0123456'].map(i=>'<th scope="col">'+i+'</th>').join('')}</tr></thead>
   <tbody id="grbody"></tbody>
  </table>
  <p class="sidenote" id="grlegend">P is a direct vote. R counts a report for membership. B also counts the sender’s advertised value. F marks a required fault.</p>
  <div role="status" aria-atomic="true" id="grresult">
   <div><strong id="grobserve"></strong><p id="grrule"></p></div>
   <div><strong id="grverdict"></strong><p id="grwhy"></p><p id="grtotal"></p></div>
  </div>
  <details id="grdetail">
   <summary id="grwhich"></summary>
   <p>Each digit names one sender. A group may accept several labels. An honest sender must use the same label in both groups.</p>
   <p id="grad"></p>
   <p id="grref"></p>
   <dl><dt>For x</dt><dd id="grx"></dd><dt>For y</dt><dd id="gry"></dd><dt>For both</dt><dd id="grboth"></dd></dl>
  </details>
 </section>
 <h2>What does the count mean?</h2>
 <p>Read each row for x or y as a seven-character word, one position per sender. A dash leaves that sender out. The two rows stay fixed when you switch the check on. A sender voting directly for both x and y would have to be faulty. When both rows count a report from the same sender, look for a label that works twice.</p>
 <p>Read the ${link(wiki+'guard.md#priority','full priority rules')} or see why ${link(wiki+'guard.md#shapes','a Triangle label serves three groups')}.</p>
 <p>The ${link(base+'guard.json','recorded search')} pairs 412 words, including each word with itself. The 85,078 pairs also cover a deferred vote and a switch with four marked votes. A pair counts once if the model finds consistent actions with at most two faults for some choice of primary advertisement.</p>
 <p class="sidenote">These are checks on evidence alone. The search does not model message delivery or recovery. A compatible pair may be unreachable. An empty result does not prove agreement. ${link(wiki+'guard.md#results','Compare the counts')} or ${link(wiki+'guard.md#larger','repeat the search')}.</p>`+
 menu([route('#rows','Which reports can be reused?','Compare the shared reporters in two groups of five.'),
       route('#deferred','What about a deferred vote?','Test a symbol when the primary may have shown different values.'),
       route('#s/3cefc635','Triangle','See why the same report can have different roles in three groups.')]);
}

function bindGuard(){
 const root=document.querySelector('.grlab'),pick=el('grcase'),ids=[...'0123456'];
 const groups=ids.flatMap((a,i)=>ids.slice(i+1).map(b=>ids.filter(j=>j!==a&&j!==b).join(''))).sort();
 const group=word=>ids.filter(i=>word[i]!=='-').join('');
 const explain={
  'skip-vote-1':['5','1’s report backs y, but counts only as membership for x.',
   'Group x includes 0 and 1. In the order 3, 2, 4 the first missing sender is 4. For 5 to reuse 12356 here, the full rule needs a direct x vote from 1.'],
  'ignore-priority':['1','Both groups omit 4. That alone is insufficient.',
   'For 1 to reuse 12356, sender 4 must come first among those missing in the order 3, 2, 4. Group x lacks 3. Group y lacks 2.'],
  'skip-vote-2':['5','2’s report backs y, but counts only as membership for x.',
   'The label 23456 omits 0 and 1. Group x leaves out 1 and 6 but includes 0 and 2. For 5 to reuse this label, the full rule needs a direct x vote from 2.'],
  'relax-single':['2','Both groups have reports from 1 and 2.',
   'For 2 to reuse 12345 this way, the other four positions must all vote directly. Sender 1 reports in both groups, leaving only three direct votes in each.'],
  'drop-omission':['2','The two groups leave out different senders.',
   'The label 12345 omits 0 and 6. Reusing it at 2 requires leaving out 6. Group y includes 6. No sender is absent from both groups.']
 };
 // Evaluate the report rule in roles.py for the priority family. The displayed
 // examples contain only direct votes, ordinary reports and bound reports.
 function labels(i,word,mode){
  const q=group(word),order='324';
  return groups.filter(u=>{
   if(i==='0'||!u.includes(i)||!q.includes(i))return false;
   const omit=ids.filter(j=>!u.includes(j)).join(''),k=omit[1];
   if(word[i]==='B'&&!(i==='1'&&omit[0]==='0'&&'5324'.includes(k)||i==='2'&&omit==='01'))return false;
   if(u===q)return true;
   const single=[...q].every(j=>j===i||word[j]==='P');
   if('2345'.includes(i)&&(i!=='2'||omit[0]==='0')&&(single||mode==='relax-single')&&
      (!q.includes(k)||mode==='drop-omission'))return true;
   const prior=[...order.slice(0,order.indexOf(k))].every(j=>q.includes(j));
   if(i==='1'){
    if(omit==='05')return !q.includes('6')&&(!q.includes('0')||!q.includes('5'));
    if(omit[0]!=='0'||q.includes(k))return false;
    return k==='6'||(order.includes(k)&&(prior||mode==='ignore-priority'));
   }
   if(i==='2'&&omit==='01')return !q.includes('1');
   if(!'56'.includes(i))return false;
   if((i==='5'&&omit==='01')||(i==='6'&&omit==='12')){
    if(q.includes('1')||(i==='5'&&q.includes('6')))return false;
    return !q.includes('0')||!q.includes('2')||word[2]==='P'||mode==='skip-vote-2';
   }
   if(omit[0]==='0'&&order.includes(k)){
    if(q.includes(k)||(i==='5'&&q.includes('6')))return false;
    return !prior||!q.includes('0')||!q.includes('1')||word[1]==='P'||mode==='skip-vote-1';
   }
   if(i==='5'&&(omit[0]!=='0'||q.includes('6')||k==='6'))return false;
   const key=i==='6'&&omit==='01'?'0':omit[0]==='0'?k:omit[0];
   return !'1324'.includes(key)&&!q.includes(key);
  });
 }
 function draw(){
  const full=root.querySelector('input[name=grmode]:checked').value==='on';
  const mode=full?'priority':pick.value,[focus,observe,rule]=explain[pick.value];
  const totals=data.guard[mode],e=data.guard[pick.value].example;
  const faults=[],pairs={};
  for(const i of ids){
   const a=e.x[i],b=e.y[i];
   if(a==='-'||b==='-')continue;
   if(a==='P'||b==='P'||(a==='B'&&b==='B')){faults.push(i);continue;}
   const x=labels(i,e.x,mode),y=labels(i,e.y,mode),both=x.filter(u=>y.includes(u));
   pairs[i]={x,y,both};
   if(!both.length)faults.push(i);
  }
  const options=pairs[focus],work=options.both.length>0;
  const names={P:'direct vote',B:'report binding the advertised value',R:'membership report',F:'requires a fault'};
  const row=(key,label,fn)=>'<tr data-row="'+key+'"><th scope="row">'+label+'</th>'+ids.map(i=>{
   const v=fn(i),desc=names[v]||(key==='f'?'no fault required':'outside this group');
   return '<td data-kind="'+v+'"'+(i===focus?' data-focus="true"':'')+' aria-label="Sender '+i+', '+desc+'">'+(v==='-'?'–':v)+'</td>';
  }).join('')+'</tr>';
  el('grbody').innerHTML=row('x','For x',i=>e.x[i])+row('y','For y',i=>e.y[i])+row('f','Faults',i=>faults.includes(i)?'F':'-');
  el('grgroups').textContent='Group x uses '+group(e.x)+'. Group y uses '+group(e.y)+'. Senders '+[...e.faults].join(' and ')+' vote both ways. Focus on sender '+focus+'.';
  el('grobserve').textContent=observe;
  el('grrule').textContent=rule;
  el('grverdict').textContent=faults.length<=2?'Two faults suffice for these words.':'A third fault would be needed.';
  el('grwhy').textContent=work?'Sender '+focus+' can use '+e.actions[focus].split(' ')[1]+' for both groups.':
    'No label works twice for sender '+focus+'. That would require faults at '+faults.join(', ')+'.';
  el('grtotal').textContent=totals.compatible.toLocaleString('en-US')+' of '+totals.pairs.toLocaleString('en-US')+' pairs fit across the whole search.';
  el('grresult').dataset.allowed=String(work);
  el('grad').textContent=e.advertisement==='*'?'Here 0 is faulty and can advertise different values.':'In this example primary 0 advertises x.';
  const section=pick.value==='ignore-priority'?'order':pick.value==='skip-vote-1'?'vote':'priority';
  el('grref').innerHTML=link(wiki+'guard.md#'+section,section==='priority'?'Read the report rules':'Read the worked example');
  el('grwhich').textContent='Compare labels for sender '+focus;
  for(const k of ['x','y','both'])el('gr'+k).textContent=options[k].join('  ')||'None';
 }
 root.addEventListener('change',draw);
 draw();
}

/*end-guard-lab*//*tentative-lab*/function tentativeLab(){
 const choose=(name,title,options)=>'<fieldset><legend>'+title+'</legend><div>'+
  options.map(([value,label],i)=>'<label><input type="radio" name="tn'+name+'" value="'+value+'"'+(i?'':' checked')+'>'+label+'</label>').join('')+'</div></fieldset>';
 return `<div class="eyebrow">Interactive · Tentative acknowledgments</div>
 <h1>Can the receiver check later?</h1>
 <p class="lede">Sender 1’s symbol says “I voted for the first value primary 0 showed me.” Let one follower count both 0 and the symbol before 1 reveals its vote. Can 0 safely accept that early acknowledgment by checking the vote itself?</p>
 <section class="bench tnlab" aria-label="Compare three executions with the same observer">
  <div class="tnchoices">
   ${choose('history','Execution',[['middle','Middle'],['x','X'],['y','Y']])}
   ${choose('example','Observer',[['example','6 · report'],['ownExample','2 · own vote']])}
  </div>
  <label class="tnexact"><input type="checkbox" id="tnexact">Require each signer to use the same five as 0</label>
  <p id="tnstory"></p>
  <table aria-label="Messages used by each receiver" aria-describedby="tnlegend">
   <thead><tr><th scope="col">Sender</th>${[...'0123456'].map(i=>'<th scope="col">'+i+'</th>').join('')}</tr></thead>
   <tbody id="tnbody"></tbody>
  </table>
  <p id="tnlegend" class="sidenote"></p>
  <div id="tnresult" role="status" aria-atomic="true">
   <div><strong id="tnview"></strong><p id="tnwhy"></p></div>
   <div><strong id="tnverdict"></strong><p id="tnlimit"></p></div>
  </div>
 </section>
 <h2>What must stay the same?</h2>
 <p>Start in the middle. After sending conflicting messages, 0 and 4 stop. Assume a fair continuation in which the observer returns some value <em>v</em>. This can include a late vote from 1, a correction and full recovery.</p>
 <p>In X and Y the faulty pair change. They copy the middle messages toward the observer and the other honest senders who repeat that history. Delay any extra deliveries until the observer returns. Keep validations, random choices and ideal service replies compatible. If both replays work, that same observer returns the same <em>v</em> in all three executions.</p>
 <p class="sidenote">The ${link(base+'tentative.json','checker')} covers ${data.tentative.rowCoverage} of ${data.tentative.rosterSignerPairs} placements of the early signer with an observer’s report. The last needs an unmarked vote for the observer’s own value. These counts check possible roles. The ${link(wiki+'tentative.md','replay argument')} also needs reachable histories. The usual rule excludes 0 from a follower’s group relying on the symbol.</p>`+
 menu([route('#deferred','Why leave out the primary?','Compare two groups when the symbol stands in for one vote.'),
       route('#s/3cefc635','Triangle','Inspect the submission used for the separate timing comparison.'),
       route('#p/byz-generals','Who sees the conflicting messages?','Trace which participants could distinguish a faulty sender.'),
       route('#p/easy-proofs','How does a replay work?','Compare the messages sent between groups of participants.'),
       route('#p/mergeable-executions','Which histories fit together?','Check that each repeated delivery has a matching send.')]);
}

function bindTentative(){
 const root=document.querySelector('.tnlab'),ids=[...'0123456'];
 const choice=k=>root.querySelector('input[name=tn'+k+']:checked').value;
 const list=s=>[...s].join(', '),pair=s=>[...s].join(' and ');
 function draw(){
  const h=choice('history'),r=data.tentative[choice('example')],exact=el('tnexact').checked;
  const obs=String(r.observer),early=String(r.tentative),report=r.report.label,middle=h==='middle';
  const faulty=r[h+'Faults'],group=r[h+'Support'],acks=r[h+'Acks'],signer=h==='x'?early:'1';
  const kept=ids.filter(i=>!faulty.includes(i)&&!r.middleFaults.includes(i));
  const labels={F:'faulty',S:'symbol from 1',R:'report without a value',x:'vote for x',y:'vote for y','✓':'acknowledgment for '+h};
  const row=(key,label,read)=>'<tr data-row="'+key+'"><th scope="row">'+label+'</th>'+ids.map(i=>{
   const v=read(i)||'–',meaning=v==='–'?(key==='faults'?'honest':'unused'):(v==='y'&&i===obs?'unmarked vote for own y':labels[v]);
   return '<td data-kind="'+v+'" aria-label="Sender '+i+', '+meaning+'">'+v+'</td>';
  }).join('')+'</tr>';
  el('tnbody').innerHTML=row('faults','Faults',i=>faulty.includes(i)&&'F')+
   (h==='y'?'':row('x','At '+early,i=>r.xSupport.includes(i)&&(i==='1'?'S':'x')))+
   (h==='x'?'':row('y','At 1',i=>r.ySupport.includes(i)&&(report&&i===obs?'R':'y')))+
   (middle?'':row('acks','At 0',i=>acks.includes(i)&&'✓'));
  el('tnlegend').textContent='F marks a fault. '+(middle?'x and y are votes. ':h+' marks a vote. ')+
   (h==='y'?'':'S is 1’s symbol. ')+(report&&h!=='x'?'R is a report. ':'')+(middle?'':'✓ is an acknowledgment for '+h+'.');
  el('tnstory').textContent=middle?
   pair(faulty)+' are faulty. Primary 0 shows x to '+pair(r.yFaults)+', y to '+pair(r.xFaults)+'. Sender 4 backs both. Observer '+obs+' hears neither 0 nor 4.':
   'Faulty '+pair(faulty)+' back '+h+' at 0 and 4. They repeat their middle messages so that '+list(kept)+' can keep the same observations through '+obs+'’s return.';
  let view,why,verdict,limit;
  if(middle){
   view=early+' counts the symbol for x. Sender 1 voted y.';
   why=report?'At '+obs+', sender '+r.report.firstAds[0]+'’s ad arrives first. The report labeled '+report+' can support '+r.ySupport+' because both groups omit '+r.report.firstAds[0]+'.':
    'Observer '+obs+' votes for its own y before hearing 0. This example needs 1 to accept that unmarked vote.';
   verdict=exact?'Both proposed returns at 0 are blocked.':'Can observer '+obs+' return one value v?';
   limit=exact?'These early messages can still arrive. Compare X and Y to see which acknowledgment fails the new check.':
    'Try X and Y. Agreement would force v = x in X and v = y in Y, yet x and y are distinct.';
  }else{
   view='Sender '+signer+' uses '+group+'. At 0 the five are '+acks+'.';
   why=h==='x'?'Faulty 1 gives 0 an explicit x while sending '+early+' the symbol and later y. The early acknowledgment reaches 0 before any correction.':
    'Honest 1 gives 0 its explicit y. Its ordinary acknowledgment uses '+(report?obs+'’s report.':obs+'’s own vote for y.');
   if(exact){
    verdict='The group check blocks '+h.toUpperCase()+'.';
    limit='Sender '+signer+'’s group differs from '+acks+'. This stops this return. Safety under all schedules remains open.';
   }else{
    verdict='0 returns '+h+'. Agreement requires v = '+h+'.';
    limit='The vote check at 0 passes. If '+obs+' sees the same history as in the middle, it must return the same v there too.';
   }
  }
  el('tnresult').dataset.exact=String(exact);
  for(const [id,text] of Object.entries({view,why,verdict,limit}))el('tn'+id).textContent=text;
 }
 root.addEventListener('change',draw);
 draw();
}

/*end-tentative-lab*//*deferred-lab*/function deferredLab(){
 const choose=(name,title,options)=>'<fieldset><legend>'+title+'</legend><div>'+
  options.map(([value,label],i)=>'<label><input type="radio" name="df'+name+'" value="'+value+'"'+(i?'':' checked')+'>'+label+'</label>').join('')+'</div></fieldset>';
 return `<div class="eyebrow">Interactive · Deferred votes</div>
 <h1>Can a symbol stand in for a vote?</h1>
 <p class="lede">You saw primary 0 advertise x. Sender 1’s vote has yet to arrive, but you have its symbol. If 1 is honest, the symbol means “I voted for the first value 0 showed me.” Could that value be y?</p>
 <section class="bench dflab" aria-label="Test a deferred vote in two groups of five">
  <p class="sidenote">A needs three positives for x. Can B support y? At most two senders are faulty. Choose 0’s status to explore the proof. The receiver does not know it.</p>
  <div class="dfchoices">
   ${choose('first','Group A',[['12356','Omit 0'],['01256','Include 0']])}
   ${choose('votes','Positives in A',[[3,'Three'],[2,'Two']])}
   ${choose('primary','Primary 0',[['faulty','Faulty'],['honest','Honest']])}
   <label>Group B<select id="dfsecond"></select></label>
  </div>
  <table aria-label="Evidence in A and membership in B" aria-describedby="dflegend">
   <thead><tr><th scope="col">Sender</th>${[0,1,2,3,4,5,6].map(i=>'<th scope="col">'+i+'</th>').join('')}</tr></thead>
   <tbody id="dfbody"></tbody>
  </table>
  <p id="dflegend" class="sidenote">S (symbol) and x (vote) are proposed positives. R is a report without a value. ✓ marks each member of B.</p>
  <div id="dfresult" role="status" aria-atomic="true">
   <div><strong id="dfverdict"></strong><p id="dfreason"></p></div>
   <div><strong id="dfshared"></strong><p id="dfcompare"></p></div>
  </div>
 </section>
 <h2>Why does leaving 0 out help?</h2>
 <p>Each of the five senders in A must contribute its own vote or admissible report. Three must be positive for x. The proposed rule lets 1’s symbol stand in for one vote when A omits 0.</p>
 <p>In the starting example, suppose honest 1 voted for y. Only a faulty 0 could have advertised two values. The proof can now look for an honest sender among {0, 2, 3} instead of {1, 2, 3}. Every three include an honest sender, so either 2 or 3 voted for x. The packets and the membership of A stay the same.</p>
 <h2>Could B support y?</h2>
 <p>An honest sender can cast one vote or issue one report. It cannot do both. For two different groups to support different values, every honest sender they share, apart from a possible exception at 1, would have to reuse the same report.</p>
 <p>Reusing a report requires a common omission. That leaves four shared senders. In the starting example both groups include 6, so only 6 can reuse a report. If B omits 6, only 5 can do so, and both groups must still omit 4. Try B with senders 0, 1, 2, 3 and 5.</p>
 <p class="sidenote">This exercise compares two regular groups under the stated report rules. It checks the counting argument. A decision also needs valid messages, a reachable state and a separate recovery argument.</p>`+
 menu([route('#rows','When can one report serve two groups?','Try changing which senders can reuse a report.'),
       route('#s/505094bd','Where did the symbol come from?','Compare the earlier shortcut that needs marked votes from the other followers.'),
       route('#p/threshold-decomposition','Which facts follow from the counts alone?','Separate intersection bounds from the meaning of a vote.'),
       route('#p/paxos-epr','How can a proof track earlier votes?','See how derived relations can record facts about a protocol’s history.')]);
}

function bindDeferred(){
 const root=document.querySelector('.dflab'),pick=el('dfsecond'),ids=[...'0123456'];
 const answer=name=>root.querySelector('input[name=df'+name+']:checked').value;
 const groups=ids.flatMap((a,i)=>ids.slice(i+1).map(b=>ids.filter(j=>j!==a&&j!==b).join(''))).sort();
 function draw(){
  const a=answer('first'),b=pick.value||'12456',votes=Number(answer('votes')),faulty=answer('primary')==='faulty';
  const omit=!a.includes('0'),valid=omit&&votes===3;
  const positives=[...a].filter(j=>j!=='1').slice(0,votes-1);
  const overlap=g=>[...a].filter(j=>g.includes(j));
  const common=overlap(b);
  if(pick.dataset.first!==a){
   pick.replaceChildren();
   for(const size of [3,4,5]){
    const optgroup=document.createElement('optgroup');
    optgroup.label=size===5?'Same five':size+' shared senders';
    for(const g of groups)if(overlap(g).length===size)optgroup.append(new Option([...g].join(' '),g));
    pick.append(optgroup);
   }
   pick.dataset.first=a;
   pick.value=b;
  }
  const labels={S:'symbol from 1',x:'explicit vote for x',R:'report without a value','–':'outside','✓':'member of B'};
  const row=(label,value)=>'<tr><th scope="row">'+label+'</th>'+ids.map(i=>{
   const v=value(i);
   return '<td data-role="'+v+'" aria-label="Sender '+i+', '+(labels[v]||'in both groups')+'">'+v+'</td>';
  }).join('')+'</tr>';
  el('dfbody').innerHTML=row('A',i=>!a.includes(i)?'–':i==='1'?'S':positives.includes(i)?'x':'R')+
   row('B',i=>b.includes(i)?'✓':'–')+row('Both',i=>common.includes(i)?i:'–');
  let title,why;
  if(!omit){
   title=votes===3?'A cannot count the symbol with 0 present.':'A includes 0 and lacks a third positive.';
   why=!faulty?'Honest 0 did vote for x here. The receiver cannot tell that 0 is honest, so the rule still excludes this use of the symbol.':
    votes===3?'Faulty 0 and 2 could supply both explicit votes for x while an honest 1 saw y. No honest x vote is guaranteed.':
    'Faulty 0 could supply the only explicit vote for x while an honest 1 saw y.';
  }else if(votes===2){
   title='Two positives do not guarantee an honest vote for x.';
   why=faulty?'Suppose 0 and 2 are faulty. Sender 1 could honestly have voted for y, leaving only faulty 2 to vote for x.':
    'With 0 honest, both 1 and 2 could be faulty. All three honest members of A could have sent reports.';
  }else{
   title='A has at least one honest vote for x.';
   why=faulty?'Since faulty 0 is outside A, at most one fault remains inside. Even if 1 saw y, at least one of 2 and 3 honestly voted for x.':
    'Honest 0 advertised only x. If 1 is honest, it already voted for x. At least one of 1, 2 and 3 is honest.';
  }
  const budget=faulty&&!common.includes('0')?1:2;
  const honest=common.length-budget;
  let compare;
  if(!valid){
   compare='This counts shared identities only. Choose three positives and omit 0 from A to test whether B could support y.';
  }else if(a===b){
   compare='B includes the honest x voter from A. That sender cannot also vote for y or issue a report. The same five cannot support y.';
  }else{
   const reporter=common.length===4?(b.includes('6')?'6':b.includes('5')&&!b.includes('4')?'5':null):null;
   const skip=faulty&&common.includes('1');
   const left=common.filter(i=>!(skip&&i==='1')&&i!==reporter);
   for(const i of common)if(!left.includes(i)){
    const cell=el('dfbody').rows[2].querySelectorAll('td')[i];
    cell.dataset.aside='true';
    cell.setAttribute('aria-label','Sender '+i+', in both groups, set aside for the comparison');
   }
   const start=reporter?'Set aside '+(skip?'1 and ':'')+'the only possible shared reporter, '+reporter+'.':
    (skip?'Set aside 1. ':'')+'No honest report can serve both groups.';
   compare=start+' At least one of {'+left.join(', ')+'} is honest. That sender cannot support both x and y.';
  }
  el('dfresult').dataset.valid=String(valid);
  el('dfverdict').textContent=title;
  el('dfreason').textContent=why;
  el('dfshared').textContent=common.length+' shared senders · At least '+honest+' honest';
  el('dfcompare').textContent=compare;
 }
 root.addEventListener('change',draw);
 draw();
}

/*end-deferred-lab*//*refusals-lab*/function refusalsLab(){
 return `<div class="eyebrow">Interactive · Voting evidence</div>
 <h1>Can another receiver still get five votes?</h1>
 <p class="lede">Receiver 0 keeps the first vote from each sender. It starts with two for x, two for y and one for z. Could receiver 6 still collect five votes for x?</p>
 <section class="bench rflab" aria-label="Compare the votes seen by 0 and 6">
  <div class="rfpresets" role="group" aria-label="Starting votes">
   <button type="button" data-rfvotes="xxyyz">2–2–1 split</button>
   <button type="button" data-rfvotes="xyyzz">Four oppose x</button>
   <button type="button" data-rfvotes="yyyzz">Five oppose x</button>
  </div>
  <fieldset>
   <legend>How many senders can give different answers?</legend>
   <div class="rfoptions">${[0,1,2].map(n=>'<label><input type="radio" name="rffaults" value="'+n+'"'+(n===2?' checked':'')+'>'+n+'</label>').join('')}</div>
  </fieldset>
  <p id="rfhelp" class="sidenote">Both receivers are honest. Select a vote at 0 to cycle through x, y and z. The second row shows the most favorable case for x at 6.</p>
  <table aria-label="Votes from senders 0 through 4" aria-describedby="rfhelp rfmissing">
   <thead><tr>${[0,1,2,3,4].map(i=>'<th scope="col">Sender '+i+'</th>').join('')}</tr></thead>
   <tbody>
    <tr><th colspan="5">Votes at 0</th></tr>
    <tr id="rflocal">${[0,1,2,3,4].map(i=>'<td><button type="button" data-rfid="'+i+'"></button></td>').join('')}</tr>
    <tr><th colspan="5">Possible votes at 6</th></tr>
    <tr id="rfremote"><td></td><td></td><td></td><td></td><td></td></tr>
   </tbody>
  </table>
  <p class="sidenote" id="rfmissing">* A changed vote. Both totals also allow x from 5 and 6, whose votes 0 has yet to count.</p>
  <div id="rfresult" role="status" aria-atomic="true">
   <dl>
    <div><dt>Most x at 0</dt><dd id="rfmax0"></dd></div>
    <div><dt>Most x at 6</dt><dd id="rfmax6"></dd></div>
   </dl>
   <div><strong id="rfverdict"></strong><p id="rfreason"></p></div>
  </div>
 </section>
 <h2>Which fact can 0 rely on?</h2>
 <p>In the starting split, three of the five recorded votes oppose x. The last two votes can bring 0 only to four. This is enough for 0 to refuse to support x using its own records.</p>
 <p>Now select “Four oppose x”. With two possible faults, two of those objections can disappear at 6. If all five oppose x, at least three honest objections survive. No honest receiver can then collect five votes for x.</p>
 <p class="sidenote">The example counts fixed votes from distinct identities. It assumes an honest sender never changes its vote. A missing message, a report that can support several values or a later acknowledgment needs a separate rule. Even five votes may be only one step toward a decision.</p>`+
 menu([route('#p/uniform-adopt-commit','When can a sender announce no candidate?','See how one fixed vote per sender constrains its own future commitment.'),
       route('#p/fast-tendermint-repairs','When can a whole round be ruled out?','Count the objections that must survive at another receiver.'),
       route('#early','Can the leader skip a reply?','Compare what a receiver learns with what a packet costs.')]);
}

function bindRefusals(){
 const controls=[...document.querySelectorAll('#rflocal button')];
 const remote=[...document.querySelectorAll('#rfremote td')];
 const presets=[...document.querySelectorAll('[data-rfvotes]')];
 let votes=[...'xxyyz'];
 function draw(){
  const f=Number(document.querySelector('input[name=rffaults]:checked').value);
  const changed=[];
  const other=votes.map((v,i)=>{
   if(i!==0 && v!=='x' && changed.length<f){changed.push(i);return 'x';}
   return v;
  });
  controls.forEach((button,i)=>{
   const v=votes[i],flip=other[i]!==v;
   button.textContent=v;
   button.dataset.x=String(v==='x');
   button.setAttribute('aria-label','Sender '+i+' at 0 voted '+v+'. Change to '+({x:'y',y:'z',z:'x'})[v]);
   remote[i].textContent=other[i]+(flip?'*':'');
   remote[i].dataset.changed=String(flip);
   remote[i].setAttribute('aria-label','Sender '+i+' at 6 could vote '+other[i]+(flip?', changed from '+v:''));
  });
  for(const p of presets)p.setAttribute('aria-pressed',String(votes.join('')===p.dataset.rfvotes));
  const local=2+votes.filter(v=>v==='x').length;
  const more=other.concat('x','x').flatMap((v,i)=>v==='x'?[i]:[]);
  const possible=more.length;
  el('rfmax0').textContent=local+' of 7';
  el('rfmax6').textContent=possible+' of 7';
  const names=changed.length===0?'No observed vote changes.':changed.length===1?'Sender '+changed[0]+' changes its vote to x.':'Senders '+changed.join(' and ')+' change their votes to x.';
  const need=local>=5?(local===7?'0 already has five votes for x.':'Both receivers could reach five.') :
   possible>=5?'Only receiver 6 could reach five.':'Neither receiver can reach five.';
  const witness=possible>=5?'At 6, senders '+more.slice(0,5).join(', ')+' could supply five votes for x.':
   (7-possible)+' objections must remain, even at 6.';
  el('rfverdict').textContent=need;
  el('rfreason').textContent=names+' '+witness;
  el('rfresult').dataset.gap=String(local<5&&possible>=5);
 }
 controls.forEach((button,i)=>button.onclick=()=>{votes[i]=({x:'y',y:'z',z:'x'})[votes[i]];draw();});
 for(const input of document.querySelectorAll('input[name=rffaults]'))input.onchange=draw;
 for(const p of presets)p.onclick=()=>{votes=[...p.dataset.rfvotes];draw();};
 draw();
}

/*end-refusals-lab*//*early-lab*/function earlyLab(){
 return `<div class="eyebrow">Interactive · Message timing</div>
 <h1>Can the leader skip one reply?</h1>
 <p class="lede">Participant 0 wants to return x. Try shrinking each reply, then replace the last reply with a pledge sent before participant 6 heard the proposal.</p>
 <section class="bench ealab" aria-label="Time the replies at participant 0">
  <div class="eacontrols">
   <fieldset>
    <legend>Payload per reply</legend>
    <div class="eaoptions">${[0,1,64].map(n=>'<label><input type="radio" name="eabytes" value="'+n+'"'+(n===1?' checked':'')+'>'+n+' B</label>').join('')}</div>
   </fieldset>
   <label for="earecord">What 6 sends
    <select id="earecord">
     <option value="reply">Reply after the opening</option>
     <option value="either">Pledge for either value</option>
     <option value="only">Pledge for x only</option>
    </select>
   </label>
  </div>
  <div class="ealine"><span>First reply reaches 0</span><b id="eafirst"></b></div>
  <ol class="easlots" aria-label="One slot per sender, in example order">${[1,2,3,4,5,6].map(j=>'<li aria-label="Reply from '+j+'">'+j+'</li>').join('')}</ol>
  <div class="ealine"><span id="eacount"></span><b id="eawork"></b></div>
  <div class="ealine"><span>Initialization</span><b>+10,000 ns</b></div>
  <div id="earesult" role="status" aria-atomic="true">
   <span>Earliest finish for x in this schedule</span>
   <strong id="eafinish"></strong>
   <p id="eadelta"></p>
   <p id="eaqual"></p>
  </div>
  <p class="sidenote">Each numbered slot costs 40,000 ns. Assume 0 stays busy from the first reply onward and has already processed any pledge. This clock models one schedule.</p>
  <details id="eacalc">
   <summary>How soon can the first reply arrive?</summary>
   <p>Even an empty opening based on a local input needs a 40,000 ns step, a 50 ms hop and two transfers of 71 bytes at 80 ns per byte. It reaches a follower at <b id="eaopen"></b> or later.</p>
   <p>The 31 validation events enter the same queue at <b id="eabatch"></b>. A follower handles all 31 and the opening before replying, so it can send at <b id="earelease"></b> at the earliest.</p>
   <p id="ealink"></p>
  </details>
 </section>
 <h2>What does 6 know?</h2>
 <p>Imagine a second history where participant 5 leads and wants to return y. Can the same record from 6 count in both histories?</p>
 <section class="eaevidence" aria-label="What each leader can count">
  <dl>
   <div><dt>0 wants x</dt><dd id="eax"></dd></div>
   <div><dt>5 wants y</dt><dd id="eay"></dd></div>
  </dl>
  <div role="status" aria-atomic="true">
   <strong id="eaverdict"></strong>
   <p id="eareason"></p>
  </div>
 </section>
 <h2>When the same record is a problem</h2>
 <p>Let faulty leaders 0 and 5 show x to 1 and 2, and y to 3 and 4. Neither sends anything to 6. Let the five honest participants continue until 6 returns a value v.</p>
 <p>Now make 3 and 4 faulty instead. They can help 0 return x while reproducing their earlier messages to 6. In a separate execution, make 1 and 2 faulty to help 5 return y. Delay extra leader traffic in both executions. If the history at 6 stays identical, agreement would require v to equal both x and y.</p>
 <p class="sidenote">The replay assumes each pair can reply without hearing the other pair’s openings. It also needs compatible inputs and oracle results, a fair continuation and the ability to postpone those deliveries. A rule requiring extra evidence needs a fresh analysis.</p>`+
 actions([link(wiki+'early.md','Replay assumptions and rank examples ↗'),link(base+'early.json','Data and Python check ↗')])+
 menu([route('#waves','Follow a replay in three executions','Explore another two-wave argument with different fault sets.'),
       route('#q/symbolic-vote','When can a symbol stand for a vote?','Compare a short reply with an independent pledge.')]);
}

function bindEarly(){
 const node=id=>el('ea'+id),timing=data.early;
 const scenarios={
  reply:['Reply for x','Reply for y','The replies can differ','6 has heard a proposal. Even an empty reply can depend on what 6 received. This comparison cannot assume the same history at 6.'],
  either:['Same pledge','Same pledge','Two fast returns would conflict','6 can send the same pledge without hearing either leader. If it lets each leader finish with five replies, the replay below forces two different values for one return.'],
  only:['Pledge for x','Needs more evidence','Only the x shortcut remains','This pledge cannot justify a fast return for y. A separate check must still rule out an ordinary return for y, including one helped by a later report from 6.']
 };
 node('open').textContent=duration(timing.first_opening_at_least_ns);
 node('batch').textContent=duration(timing.batch_ns);
 node('release').textContent=duration(timing.response_at_least_ns);
 function draw(){
  const mode=node('record').value,prior=mode!=='reply';
  const payload=Number(document.querySelector('input[name="eabytes"]:checked').value);
  const frame=71+payload,linkCost=2*frame*80,work=(prior?5:6)*40000;
  const first=timing.response_at_least_ns+50000000+linkCost;
  const finish=first+work+10000,delta=finish-timing.six_one_byte_ns;
  const slot=document.querySelector('.easlots li:last-child');
  slot.textContent=prior?'–':'6';
  slot.dataset.prior=String(prior);
  slot.setAttribute('aria-label',prior?'6 sent a pledge earlier':'Reply from 6');
  node('first').textContent=duration(first);
  node('count').textContent=prior?'Handle five replies':'Handle six replies';
  node('work').textContent='+'+duration(work);
  node('finish').textContent=duration(finish);
  node('delta').textContent=delta===0?'Reference case with six one-byte replies':duration(Math.abs(delta))+(delta<0?' earlier':' later')+' than six one-byte replies';
  node('qual').textContent={reply:'6 can respond to what it heard.',either:'The same pledge could support two conflicting returns.',only:'The pledge names x. A return for y needs more evidence.'}[mode];
  node('link').textContent='Each reply uses '+frame+' wire bytes including 71 bytes of overhead. The two transfers take '+duration(linkCost)+' in total. Add 50 ms of propagation to reach 0 at '+duration(first)+'. The first handler finishes at '+duration(first+40000)+'.';
  const info=scenarios[mode];
  ['x','y','verdict','reason'].forEach((id,i)=>{node(id).textContent=info[i];});
 }
 for(const input of document.querySelectorAll('.eacontrols input, #earecord'))input.onchange=draw;
 draw();
}

/*end-early-lab*/function rowsLab(){
 return `<div class="eyebrow">Interactive · Quorum families</div>
 <h1>When can one row count twice?</h1>
 <p class="lede">A row names five senders without naming a value. Try letting two senders reuse their rows, first separately and then together.</p>
 <section class="bench rwlab" aria-label="Compare two supports">
  <div class="choose">
   <label>Rule to test<select id="rwcase">
    <option value="combine">Combine permissions</option>
    <option value="wide-five">Widen sender 5’s role</option>
    <option value="two-positives">Accept two positives</option>
    <option value="two-switchers">Allow two switches</option>
    <option value="unbound-zero">Drop the primary check</option>
   </select></label>
   <label id="rwpick">Original → new group · senders<select id="rwpair"></select></label>
  </div>
  <p class="sidenote" id="rwhelp"></p>
  <div id="rwcontrols" role="group" aria-label="Change permissions" aria-describedby="rwhelp"></div>
  <div id="rwresult" role="status" aria-atomic="true">
   <strong id="rwverdict"></strong><p id="rwreason"></p>
  </div>
  <table class="rwgrid" aria-label="Candidate reports by sender" aria-describedby="rwlegend">
   <thead><tr><th scope="col">Sender</th>${[0,1,2,3,4,5,6].map(i=>'<th scope="col">'+i+'</th>').join('')}</tr></thead>
   <tbody id="rwbody"></tbody>
  </table>
  <p class="sidenote" id="rwlegend"></p>
  <p class="sidenote" id="rwcount"></p>
 </section>
 <h2>Which sender fixes the value?</h2>
 <p>Both groups need five reports. Every honest sender has one fixed vote or one original row. Faulty senders can give a different answer to each recipient. Here the same two identities are faulty on both sides.</p>
 <p>Two different groups of five can share three or four senders. With three in common, even one shared row could leave only two faulty votes in the overlap. With four in common, one shared row still leaves an honest voter. A second shared row can hide the split.</p>
 <p>The regular rule needs three matching votes among five. A switch instead lets one nonprimary sender acknowledge a different value after four other nonprimary voters endorse it as the advertisement they saw from 0.</p>
 <p class="sidenote">This diagnostic allows independent choices of votes and rows. A split means the evidence can fit two values. Establishing whether an execution reaches that state, returns or recovers requires separate arguments.</p>`+
 actions([link(wiki+'strict.md','Derivation and examples ↗'),link(base+'strict.json','Data and Python check ↗')])+
 menu([route('#q/shared-row-budget','Which extra group can a row support?','Check every affected pair before comparing timing.'),
       route('#q/switch-ack-binding','What does a switch promise?','Distinguish the original vote from a later acknowledgment.'),
       route('#switches','Compare backup voters','Explore earlier rules for switching sides.')]);
}

function bindRows(){
 const {pairs,cases,accepted,tested}=data.rows;
 const pick=el('rwpair'),mode=el('rwcase'),toggles=el('rwcontrols');
 const presets={
  'wide-five':['Let 5 reuse its row on either side','5 and 6 both sent the row 12356. Both proposed groups omit 4.',
   'Both rows can hide the split','5 and 6 can now use the same original in both groups. Faulty 0 and 1 can back both values.',
   'Sender 5 cannot serve both groups','Sender 5 can use 12356 on its original group or on 01235, which omits 4 and 6. Neither target fits.'],
  'two-positives':['Let two votes suffice','The same five senders appear on both sides. Three honest senders supply the same rows.',
   'Only the faulty senders need to vote','Both 0 and 2 can vote for each value. The other three positions carry no value.',
   'Each side lacks a third vote','Three positive votes would require at least one honest sender to fix a single value.'],
  'two-switchers':['Let both 1 and 2 switch','1 and 2 voted for x. The primary 0 can show y to 5 and 6.',
   'Both values fit the reports','1 and 2 keep their votes for x and switch to y using marks from 3, 5 and 6. Faulty 3 can support both sides.',
   'The switch lacks a fourth mark','Only three other senders mark y. The regular support for x still has five votes.'],
  'unbound-zero':['Ignore 0’s advertisement','Honest 0 advertised y. The proposed group for x tries to count a vote from 0.',
   'The primary can be counted against its own message','1 retains a vote for x but can switch to y with four marks. Only 2 and 3 need to equivocate.',
   'The primary check rejects x','The group for x contains 0. Its value must match the honest primary’s advertisement of y.']
 };
 for(const [u,v,ids] of pairs) pick.add(new Option(u+' → '+v+' · '+ids[0]+', '+ids[1],String(pick.length)));
 function draw(){
  const [a,b]=Array.from(toggles.querySelectorAll('input'),x=>x.checked);
  const demo=mode.value==='combine',rule=presets[mode.value];
  const rec=cases[demo?'strict':mode.value];
  let x,y,faults,title,why,note;
  const split=demo?a&&b:a;
  if(demo){
   const [u,v,senders]=pairs[+pick.value], [i,j]=senders;
   const shared=[...u].filter(t=>v.includes(t));
   faults=shared.filter(t=>!senders.includes(t)).map(Number);
   const role=g=>Array.from('0123456',t=>!g.includes(t)?'-':((a&&i===t)||(b&&j===t))?'R':'P').join('');
   x=role(u);y=role(v);
   const voters=a?j:b?i:i+' and '+j;
   title=split?'Two different values fit':(a||b?'Sender '+voters+' rules out a split':'Two honest votes rule out a split');
   why=split?i+' and '+j+' can reuse '+u+'. Faulty '+faults.join(' and ')+' can support both values. The remaining voters are '+[...u].find(t=>!v.includes(t))+' for x and '+[...v].find(t=>!u.includes(t))+' for y.':
    'Four senders overlap. After the two faults and '+(a||b?'one row':'no rows')+', '+voters+' would have to vote for both x and y.';
   note=format(accepted)+' of '+format(tested)+' single additions passed. These '+pairs.length+' examples combine two that passed separately.';
  }else{
   ({x,y,faults}=rec.first);
   [title,why]=rule.slice(split?2:4,split?4:6);
   const totals=split?rec:cases.strict;
   note=(split?'With this change':'Under the strict rule')+', '+format(totals.count)+' of '+format(totals.pairs)+' comparisons admit a split.';
  }
  const meanings={R:'original row',P:'positive vote',M:'marked positive',U:'switching voter','-':'absent',F:'faulty',H:'honest'};
  const tr=(name,s,v)=>'<tr><th scope="row">'+name+'</th>'+[...s].map((k,i)=>{
   const cell=k==='P'?v:k==='-'?'–':k;
   return '<td data-role="'+esc(k)+'" aria-label="Sender '+i+', '+meanings[k]+(k==='P'||k==='M'?' for '+v:'')+'">'+esc(cell)+'</td>';
  }).join('')+'</tr>';
  el('rwbody').innerHTML=tr('For x',x,'x')+tr('For y',y,'y')+tr('Status',Array.from('0123456',(_,i)=>faults.includes(i)?'F':'H').join(''));
  el('rwlegend').textContent='x, y votes · '+(y.includes('U')?'M marks y · U switches':'R row')+' · F faulty · H honest · – absent';
  el('rwresult').dataset.split=String(split);
  el('rwverdict').textContent=title;
  el('rwreason').textContent=why;
  el('rwcount').textContent=note;
 }
 function reset(){
  const demo=mode.value==='combine',rule=presets[mode.value];
  el('rwpick').hidden=!demo;
  el('rwhelp').textContent=demo?'Each digit is one sender. Select who may reuse the original row in the new group.':rule[1]+' Clear the box to restore the strict rule.';
  const labels=demo?[...pairs[+pick.value][2]].map(i=>'Allow '+i):[rule[0]];
  toggles.innerHTML=labels.map((label,i)=>'<label><input type="checkbox" '+(i?'':'checked')+'>'+esc(label)+'</label>').join('');
  draw();
 }
 mode.onchange=pick.onchange=reset;
 toggles.onchange=draw;
 reset();
}

function coverAnalyze(fast,other,recovery){
 const shared=fast&other&recovery;
 const size=n=>{let k=0;for(;n;n&=n-1)k++;return k;};
 const faults=[];
 for(let i=0;i<128;i++)if(size(i)<=2)faults.push(i);
 const pairs=[];
 let left=8;
 for(const a of faults)for(const b of faults){
  const missing=size(shared&~(a|b));
  if(missing<left){left=missing;pairs.length=0;}
  if(missing===left)pairs.push([a,b]);
 }
 // Show a minimal, balanced witness first. If none covers, show maximal coverage.
 const cost=([a,b])=>4*(size(a)+size(b))+Math.abs(size(a)-size(b));
 pairs.sort((x,y)=>cost(x)-cost(y)||x[0]-y[0]||x[1]-y[1]);
 return {shared,size:size(shared),left,pairs,total:faults.length**2,count:left===0?pairs.length:0};
}
function bindCover(root=document.querySelector('.cvlab')){
 const get=id=>root.querySelector('#'+id);
 const presets={all:[127,127,127],five:[127,127,31],six:[125,125,31],split:[125,123,31]};
 const names=['First fast set','Second fast set','Recovery set'];
 const labels=['Q₁','Q₁′','Q₃'];
 const ids=[0,1,2,3,4,5,6];
 const members=n=>ids.filter(i=>n&(1<<i));
 const showSet=n=>n?'{'+members(n).join(', ')+'}':'∅';
 const badge=get('cvresult');
 let masks,summary,at;
 const toggles=names.map((name,row)=>{
  const tr=get('cvrows').insertRow();
  const header=document.createElement('th');
  header.scope='row';
  header.textContent=labels[row];
  header.setAttribute('aria-label',name);
  tr.append(header);
  return ids.map(i=>{
   const button=document.createElement('button');
   button.type='button';
   button.setAttribute('aria-label',name+', voter '+i);
   button.dataset.cvrow=row;
   button.dataset.cvid=i;
   button.onclick=()=>{masks[row]^=1<<i;draw();};
   tr.insertCell().append(button);
   return button;
  });
 });
 const sharedCells=ids.map(()=>get('cvshared').insertCell());
 function witness(){
  const {size:n,shared,count,pairs,left,total}=summary;
  const [a,b]=pairs[at],union=a|b,remain=shared&~union;
  Object.assign(badge.dataset,{shared,a,b,union,left:remain,count,total});
  const subject=n===1?'1 shared voter':n+' shared voters';
  get('cvverdict').textContent=n===0?'The intersection is empty.':
   left===0?'The union covers '+(n===1?'the only shared voter.':'all '+subject+'.'):
   'At least '+left+' of '+n+' shared voters '+(left===1?'remains.':'remain.');
  get('cvcount').textContent=count+' of '+total+' ordered pairs cover the intersection. '+
   (count?'This triple fails Property 2.':'This triple passes the intersection test.');
  get('cva').textContent=showSet(a);
  get('cvb').textContent=showSet(b);
  get('cvunion').textContent=showSet(union);
  get('cvleft').textContent=showSet(remain);
  get('cvposition').textContent=(count?'Cover ':'Closest pair ')+(at+1)+' of '+pairs.length;
 }
 function draw(){
  summary=coverAnalyze(...masks);
  at=0;
  for(const button of root.querySelectorAll('[data-cvcase]')){
   const target=presets[button.dataset.cvcase];
   button.setAttribute('aria-pressed',String(masks.every((m,i)=>m===target[i])));
  }
  toggles.forEach((row,r)=>row.forEach((btn,i)=>{
   const on=Boolean(masks[r]&(1<<i));
   btn.setAttribute('aria-pressed',String(on));
   btn.textContent=on?'✓':'–';
  }));
  sharedCells.forEach((cell,i)=>{
   const shared=Boolean(summary.shared&(1<<i));
   cell.textContent=shared?i:'–';
   cell.dataset.member=String(shared);
   cell.setAttribute('aria-label','Voter '+i+(shared?' is in all three sets':' is outside the intersection'));
  });
  witness();
 }
 const choose=k=>{masks=presets[k].slice();draw();};
 for(const button of root.querySelectorAll('[data-cvcase]'))button.onclick=()=>choose(button.dataset.cvcase);
 const move=step=>{const n=summary.pairs.length;at=(at+step+n)%n;witness();};
 get('cvnext').onclick=()=>move(1);
 get('cvprev').onclick=()=>move(-1);
 choose('six');
}
function coverLab(){return "<div class=\"eyebrow\">Interactive · Quorum intersection</div>\n<h1>Can two fault sets cover every shared voter?</h1>\n<p class=\"lede\">Compare two fast sets and a recovery set. Each possible history has at most two faulty voters. Could every voter in all three sets be faulty in at least one history?</p>\n<section class=\"bench cvlab\" aria-label=\"Test three quorums\">\n <div class=\"cvpresets\" role=\"group\" aria-label=\"Starting sets\">\n  <button type=\"button\" data-cvcase=\"all\">All seven</button>\n  <button type=\"button\" data-cvcase=\"five\">Seven, seven, five</button>\n  <button type=\"button\" data-cvcase=\"six\">Both omit 1</button>\n  <button type=\"button\" data-cvcase=\"split\">Omit 1 and 2</button>\n </div>\n <p class=\"sidenote\" id=\"cvhelp\">Select a cell to add or remove a voter. Q₁ and Q₁′ are fast sets. Q₃ is the recovery set.</p>\n <table class=\"cvgrid\" aria-label=\"Set membership by voter\" aria-describedby=\"cvhelp\">\n  <thead><tr><th scope=\"col\">Voter</th><th scope=\"col\">0</th><th scope=\"col\">1</th><th scope=\"col\">2</th><th scope=\"col\">3</th><th scope=\"col\">4</th><th scope=\"col\">5</th><th scope=\"col\">6</th></tr></thead>\n  <tbody id=\"cvrows\"></tbody>\n  <tfoot><tr id=\"cvshared\"><th scope=\"row\">Shared</th></tr></tfoot>\n </table>\n <div class=\"cvoutput\" id=\"cvresult\" role=\"status\" aria-atomic=\"true\">\n  <strong id=\"cvverdict\"></strong>\n  <p id=\"cvcount\"></p>\n  <dl class=\"cvsets\">\n   <div><dt>Faults in A</dt><dd id=\"cva\"></dd></div>\n   <div><dt>Faults in B</dt><dd id=\"cvb\"></dd></div>\n   <div><dt>Union</dt><dd id=\"cvunion\"></dd></div>\n   <div><dt>Uncovered</dt><dd id=\"cvleft\"></dd></div>\n  </dl>\n </div>\n <div class=\"cvnav\" role=\"group\" aria-label=\"Browse fault pairs\">\n  <button type=\"button\" id=\"cvprev\" aria-label=\"Previous pair of fault sets\">←</button>\n  <span id=\"cvposition\"></span>\n  <button type=\"button\" id=\"cvnext\" aria-label=\"Next pair of fault sets\">→</button>\n </div>\n <p class=\"sidenote\">This diagnostic checks voter identities alone. It cannot establish whether a protocol is safe.</p>\n</section>\n<h2>Why consider two histories?</h2>\n<p>A recovering voter may face two possible explanations for the same reports. Each explanation may assign faults to different voters. The union combines those possibilities. There are 29 fault sets of size zero, one or two, giving 841 ordered pairs. Both histories can have the same fault set.</p>\n<p>Property 2 in <a id=\"cvsource\" href=\"#p/refined-quorums\">Refined Quorum Systems</a> requires a shared voter outside every such union for every allowed triple. One covering pair refutes that condition for the selected triple. When no pair covers the intersection, the arrows show pairs that come closest. The remaining voters can change with the pair.</p>\n<h2>What changes for a short vote?</h2>\n<p>Start with both fast sets missing voter 1. Now add voter 1 to both rows. The count changes only if recovery includes that voter too. Before counting a short endorsement, ask what the recovery observer can actually learn about the value it names.</p>\n<p class=\"sidenote\">Theorem 5 assumes at least two proposers and three learners, with eventual synchrony for termination. You may choose any subsets here, including empty ones. Applying the result to ConsensusFast needs a separate argument about allowed quorums, roles and messages.</p>\n<div class=\"menu\">\n <a class=\"route\" href=\"#p/refined-quorums\"><span><strong>Read the assumptions behind Property 2</strong><span class=\"muted\">See Theorem 5 and the scope of the fastest consensus guarantee.</span></span></a>\n <a class=\"route\" href=\"#sets\"><span><strong>Compare recovery groups</strong><span class=\"muted\">See how the identity of the reporter changes which evidence survives.</span></span></a>\n</div>";}
function dictionaryLab(){
 return '<div class="eyebrow">Interactive · Exact references</div>'+
  '<h1>What fits in a one-byte vote?</h1>'+
  '<p class="lede">A sender announces a dictionary, then selects one candidate. How many bits must the dictionary contain for you to recover that choice?</p>'+
  '<section class="bench bounds" aria-label="Minimum dictionary information">'+
   '<div id="bresult" role="status" aria-atomic="true"></div>'+
   '<div class="boundgrid">'+
    '<label>Possible choices <output id="bcount" for="bentries">31</output><input id="bentries" type="range" min="1" max="31" value="31" step="1"></label>'+
    '<label>Final bytes <output id="bwidth" for="blast">1</output><input id="blast" type="range" min="0" max="64" step="1" value="1"></label>'+
    '<label>What to recover<select id="balpha"><option value="512">64-byte value</option><option value="256">32-byte digest</option></select></label>'+
    '<label>Final message length<select id="blength"><option value="0">Exactly this length</option><option value="1">Any length up to this</option></select></label>'+
   '</div>'+
   '<div class="boundpresets" role="group" aria-label="Examples"><button type="button" data-dict="31,1">Index</button><button type="button" data-dict="31,17">Prefix and suffix</button><button type="button" data-dict="2,0">Empty vote</button><button type="button" data-dict="1,0">One candidate</button></div>'+
   '<p class="sidenote" id="bexplain"></p>'+
  '</section>'+
  '<h2>Why the earlier hints matter</h2>'+
  '<p>Take all candidate sets of the size you chose. A single hint transcript can serve several sets. It can reveal at most one value per final code, so it can cover only sets drawn from that pool of values. Divide the number of possible sets by the most one transcript could cover. Round up to get a lower bound on the number of transcripts.</p>'+
  '<p id="bmath" class="sidenote"></p>'+
  '<h2>What the calculation leaves open</h2>'+
  '<p>The bound assumes exact recovery from a single sender and an earlier transcript of fixed bit length. A receiver with extra evidence poses a different problem. Recovering a digest still leaves the message to obtain and verify. The chart excludes headers, packet order, computation and the cost of waiting.</p>'+
  menu([route(wiki+'binding.md','Read the argument and limits','What changes when a possible choice arrives after the last hint?'),route('#decode','Try a short reference','Inspect three candidates with the same opening bytes.')])+
  '<p class="sidenote">The '+link(base+'binding.json','independent Python calculation')+' covers '+format(data.bounds.ordered_cases)+' settings. See also '+link(wiki+'papers.md#covering-bound','covering designs')+' and '+link(wiki+'papers.md#finite-lossless','coding with a visible length')+'.</p>';
}
function dictionaryCount(n,w,b,visible){
 const M=1n<<BigInt(w);
 const K=visible?((1n<<BigInt(8*(b+1)))-1n)/255n:1n<<BigInt(8*b);
 if(K<BigInt(n))return null;
 if(K>=M)return 0;
 let worlds=1n,cover=1n;
 for(let i=0n;i<BigInt(n);i++){worlds*=M-i;cover*=K-i;}
 // Factorials cancel. A ratio of one needs no earlier bits.
 const q=(worlds-1n)/cover;
 return q===0n?0:q.toString(2).length;
}
function bindDictionary(){
 const c=el('bentries'),b=el('blast'),a=el('balpha'),l=el('blength'),r=el('bresult');
 const plural=(k,s)=>format(k)+' '+s+(k===1?'':'s');
 function bar(label,n,p,warm=false){
  return '<div class="bbar"><div><span>'+label+'</span><b>'+plural(n,'byte')+'</b></div><div class="btrack" aria-hidden="true"><span class="'+(warm?'bcopper':'bteal')+'" style="width:'+p+'%"></span></div></div>';
 }
 function draw(){
  const n=+c.value,w=+a.value,bytes=+b.value,visible=l.value==='1',bits=dictionaryCount(n,w,bytes,visible);
  const unpacked=n*w/8,prior=Math.ceil(bits/8);
  el('bcount').value=n;el('bwidth').value=bytes;
  r.dataset.bits=bits===null?'impossible':String(bits);
  r.innerHTML=bits===null?
   '<h3>One code for '+format(n)+' choices</h3><p>An empty message can select just one candidate per dictionary. Every candidate here must remain selectable.</p>':
   '<span class="bintro">Lower bound on earlier information</span><h3>'+plural(bits,'bit')+'</h3>'+
   bar('Rounded up to whole bytes',prior,prior*100/unpacked)+bar('Send each entry in full',unpacked,100,true);
  const count=bytes===0?'1':bytes<=4?format(visible?(256**(bytes+1)-1)/255:256**bytes):visible?'1 + 256 + … + 256^'+bytes:'256^'+bytes;
  el('bexplain').textContent='Final codes available · '+count+'. '+(w===256?'A digest identifies a value only with a binding assumption and the data needed for verification.':(bits===0?'The final message can hold an entire value.':'The earlier information can span more than one hint. No specific packing method is assumed.'));
  el('bmath').textContent='The universe has 2^'+w+' elements. With K usable codes, a fixed transcript covers at most C(K, '+n+') sets out of C(2^'+w+', '+n+'). K is capped at the size of the universe. C counts unordered subsets.';
 }
 for(const q of [c,b,a,l]){q.addEventListener('input',draw);q.addEventListener('change',draw);}
 document.querySelectorAll('[data-dict]').forEach(btn=>btn.addEventListener('click',()=>{
  const pair=btn.dataset.dict.split(',');c.value=pair[0];b.value=pair[1];a.value='512';l.value='0';draw();
 }));
 draw();
}

function switchLab(){
 const rules=data.switches.methods;
 const buttons=[['one','One switch'],['free','Up to two'],['tagged','Tagged']].map(([k,label])=>
  '<button type="button" data-swrule="'+k+'" aria-pressed="'+(k==='free')+'">'+label+
  '<small>'+format(rules[k].conflicts.length)+' conflicts</small></button>').join('');
 const faults=[];
 for(let i=0;i<6;i++) for(let j=i+1;j<7;j++) faults.push(option([i+','+j,i+' and '+j]));
 return '<div class="eyebrow">Interactive · Backup votes</div><h1>Can two groups back different values?</h1>'+
  '<p class="lede">Each group needs five reports. The two faulty voters can change their story. Can the honest voters prevent a conflict?</p>'+
  '<section class="bench swlab" aria-label="Compare two groups of five">'+
   '<div class="swrules" role="group" aria-label="Switch rule">'+buttons+'</div>'+
   '<p id="swruletext"></p>'+
   '<div class="swchoices">'+
    '<label>Support for x<select id="swx"></select></label>'+
    '<label>Support for y<select id="swy"></select></label>'+
    '<label>Faulty voters<select id="swfaults">'+faults.join('')+'</select></label>'+
   '</div>'+
   '<div id="swgrid"></div>'+
   '<div class="swlegend"><span><b>F</b> Faulty</span><span><b>✓</b> Fits both</span><span><b>×</b> Blocks</span><span><b>–</b> Outside</span></div>'+
   '<div id="swverdict" role="status" aria-atomic="true"></div>'+
   '<div id="swnav"><button type="button" id="swprev" aria-label="Previous conflict">←</button><span id="swposition"></span><button type="button" id="swnext" aria-label="Next conflict">→</button></div>'+
   '<div id="swsamples"></div>'+
  '</section>'+
  '<p class="sidenote" id="swtotal"></p>'+
  '<h2>Reading the reports</h2>'+
  '<p>Each column follows one voter. <strong>P</strong> is a positive vote for the value on that row. <strong>L1</strong> and <strong>L2</strong> are fixed backup votes with different tags. A switch, shown as <strong>*1</strong> or <strong>*2</strong>, lets a voter acknowledge another value while keeping the original backup report and its tag.</p>'+
  '<p><strong>E</strong> is a flexible report. This test allows two E roles to match without checking which groups the report can cover. A dash in a support row means the voter is absent from that group.</p>'+
  '<h2>What does a conflict mean?</h2>'+
  '<p>In a conflict, the shared honest voters could each supply a single report that fits both groups. The test compares every unordered pair of distinct supports with all 21 faulty pairs. It checks which reports can coexist. Message order and later recovery checks may still prevent two decisions.</p>'+
  '<p class="sidenote">The numbers in the support menus are zero-based indices in the selected rule’s '+link(base+'switches.json','data and Python check')+'. Each conflict lists two support indices followed by the two faulty voters.</p>'+
  menu([route(wiki+'switches.md','Follow the same voters through recovery','See the three histories behind the first conflict and the conditions needed to exclude it.'),route('#lab','Compare the groups alone','Try the overlap test without backup votes.')]);
}
function bindSwitches(){
 const methods=data.switches.methods,root=document.querySelector('.swlab');
 const x=el('swx'),y=el('swy'),faults=el('swfaults'),verdict=el('swverdict');
 const names={backup:'Backup',one:'Single',two:'Double'};
 const roles={P:'positive vote',E:'flexible report',L1:'fixed backup with tag 1',L2:'fixed backup with tag 2','*1':'switch with tag 1','*2':'switch with tag 2','-':'outside the group'};
 const notes={
  one:'A single switch needs four positive votes. Both groups must omit voter 0.',
  free:'Two backup voters may switch together if three others vote for the new value. Both groups omit voter 0.',
  tagged:'A double switch needs two tag 2 reports in the group 2–6. A backup group using tag 2 must also be 2–6. A single switch omits voter 0 for tag 1 or voter 1 for tag 2.'
 };
 const marks={bad:['F','faulty'],fits:['✓','fits both'],block:['×','blocks different values'],out:['–','outside the overlap']};
 const ids=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:String(a[0]);
 const plural=(a,singular,plural)=>a.length===1?singular:plural;
 let current,previous,position;
 function fits(a,b){
  if(a==='P'||b==='P')return false;
  if(a==='E'||b==='E')return a===b;
  return a[1]===b[1]&&(a[0]==='*'||b[0]==='*');
 }
 function render(){
  const [i,j]=[+x.value,+y.value],bad=faults.value.split(',').map(Number);
  previous=[i,j];
  const [a,b]=[current.supports[i].roles,current.supports[j].roles];
  const blocked=[],ok=[];
  const checks=a.map((r,t)=>{
   const shared=r!=='-'&&b[t]!=='-';
   if(bad.includes(t))return 'bad';
   if(!shared)return 'out';
   if(fits(r,b[t])){ok.push(t);return 'fits';}
   blocked.push(t);return 'block';
  });
  const cells=(label,row)=>'<tr><th scope="row">'+label+'</th>'+row.map((r,t)=>
   '<td data-swrole="'+esc(r)+'" class="sw-'+checks[t]+'"><span title="'+roles[r]+'">'+(r==='-'?'–':esc(r))+
    '<span class="swspoken"> · '+roles[r]+'</span></span></td>').join('')+'</tr>';
  el('swgrid').innerHTML='<table aria-label="Reports for two distinct values by voter"><thead><tr><th scope="col">ID</th>'+
   a.map((_,t)=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+cells('x',a)+cells('y',b)+
   '<tr><th scope="row"><span aria-hidden="true">?</span><span class="swspoken">Check</span></th>'+
   checks.map(k=>'<td data-swcheck="'+k+'" class="sw-'+k+'"><strong aria-hidden="true">'+marks[k][0]+'</strong><span class="swspoken">'+marks[k][1]+'</span></td>').join('')+'</tr></tbody></table>';
  let heading,detail;
  if(blocked.length){
   heading=plural(blocked,'Voter ','Voters ')+ids(blocked)+plural(blocked,' blocks',' block')+' this pair.';
   const t=blocked[0],p=a[t],q=b[t];
   detail='Voter '+t+(p===q?' would have to send '+(p==='P'?'positive':'fixed backup')+' votes for two different values.':
     ' cannot use the same report as '+p+' for x and '+q+' for y.');
  }else{
   heading='Both supports fit different values.';
   detail='The shared honest '+plural(ok,'voter is ','voters are ')+ids(ok)+'. '+
    (ok.some(t=>a[t]==='E')?'The flexible reports can match under this test.':
    'Each can keep the same backup report while switching.');
  }
  verdict.dataset.blocked=blocked.join(',');
  verdict.dataset.case=[i,j,...bad].join(',');
  verdict.dataset.conflict=String(!blocked.length);
  verdict.innerHTML='<strong>'+esc(heading)+'</strong>'+esc(detail);
  const lo=Math.min(i,j),hi=Math.max(i,j);
  position=current.conflicts.findIndex(([s,t,f,g])=>s===lo&&t===hi&&f===bad[0]&&g===bad[1]);
  const total=current.conflicts.length;
  el('swposition').textContent=position<0?'Browse '+format(total)+' conflicts':'Conflict '+format(position+1)+' of '+format(total);
  el('swtotal').textContent=format(total)+' conflicts in '+format(current.cases)+' checks across '+format(current.supports.length)+' supports. These counts depend on the rule and say nothing about how often a conflict occurs in a run.';
 }
 function load([i,j,f,g]){
  x.value=i;y.value=j;faults.value=f+','+g;
  render();
 }
 function choose(k){
  current=methods[k];
  root.dataset.rule=k;
  for(const btn of root.querySelectorAll('[data-swrule]'))btn.setAttribute('aria-pressed',String(btn.dataset.swrule===k));
  el('swruletext').textContent=notes[k];
  const opts=current.supports.map((s,i)=>option([i,i+' · '+names[s.kind]])).join('');
  x.innerHTML=opts;y.innerHTML=opts;
  const examples=el('swsamples');
  examples.replaceChildren();
  el('swnav').hidden=current.conflicts.length===0;
  if(current.conflicts.length){
   for(const [kind,label] of [['backup','Backup vs double'],['two','Double vs double']]){
    const rows=current.conflicts.filter(([a,b])=>[a,b].some(i=>current.supports[i].kind==='backup')===(kind==='backup'));
    if(!rows.length)continue;
    const btn=document.createElement('button');
    btn.type='button';btn.dataset.swexample=kind;btn.textContent=label+' ('+format(rows.length)+')';
    btn.onclick=()=>load(rows[0]);examples.append(btn);
   }
   load(current.conflicts[0]);
  }else{
   const a=current.supports.findIndex(s=>s.roles.join(',')==='-,L1,L1,L1,L1,L1,-');
   const b=current.supports.findIndex(s=>k==='one'?s.roles[1]==='*1'&&s.roles[5]==='-':s.kind==='two'&&s.roles[2]==='*2'&&s.roles[5]==='*2');
   load([a,b,3,4]);
  }
 }
 x.onchange=()=>{if(x.value===y.value)y.value=previous[0];render();};
 y.onchange=()=>{if(x.value===y.value)x.value=previous[1];render();};
 faults.onchange=render;
 const move=step=>{const list=current.conflicts;if(list.length)load(list[((position<0&&step<0?0:position)+step+list.length)%list.length]);};
 el('swnext').onclick=()=>move(1);
 el('swprev').onclick=()=>move(-1);
 for(const btn of root.querySelectorAll('[data-swrule]'))btn.onclick=()=>choose(btn.dataset.swrule);
 choose('free');
}

const pairNames={
 multi:'Multi',parts:'Two prefixes',quad01:'Four prefixes',unrestricted:'Relaxed filter',quad02:'Quad',shifted:'Later batch',
 cross:'Mixed reports',pause55:'Backup pacing',pause55_6:'Both delays',cross55:'Mix + 55 µs',combined:'Combined',combined_late:'Later combined'
};
const designMeaning={
 multi:'The earlier promoted control with one flexible reporter.',
 parts:'Add a second reporter and let sender 3 pack two 32-byte prefixes together. The schedule and row filter change too.',
 quad01:'Three carriers hold four 48-byte prefixes. A partial vote supplies the missing suffix.',
 unrestricted:'Sender 5 may omit the short filter even in groups without the primary.',
 quad02:'Pack four prefixes, allow the relaxed filter at 5 and keep complete entries from the high end at sender 3.',
 shifted:'Start with Quad and move the last regular hint at 3 and 5 one validation later.',
 cross:'Start with Quad and let one signer combine eligible ordinary reports about different groups.',
 pause55:'Start with Quad and delay contested backup votes at 1 and 2 by 55 µs.',
 pause55_6:'Apply the 55 µs delay at senders 1 and 2 and delay certain votes at 3 by 6 µs.',
 cross55:'Combine mixed reports with the delay at senders 1 and 2.',
 combined:'Combine mixed reports with both timing changes. Keep the original last batch.',
 combined_late:'Use mixed reports, both delays and the later final batch.'
};
function pairedRuns(){
 const opt=m=>data.pairs.map((p,i)=>p.sample!==m?'':'<option value="'+i+'"'+(i===11?' selected':'')+'>'+esc(pairNames[p.control])+' → '+esc(pairNames[p.test])+'</option>').join('');
 return '<div class="eyebrow">Interactive experiment · Paired runs</div><h1>How often does it help?</h1>'+
  '<p class="lede">Give two designs the same workload. A lower mean can come from a few large wins or many small ones. Change the minimum difference you care about to see which gains survive.</p>'+
  '<section class="bench pairlab" aria-label="Compare two protocol designs">'+
  '<div class="choose"><label for="pchange">Control → Test<select id="pchange"><optgroup label="Hint schedules · 16,384 suites">'+opt('paired')+'</optgroup><optgroup label="Evidence and pacing · 8,000 suites">'+opt('mixed')+'</optgroup></select></label></div>'+
  '<div class="patterns">'+[[3,'Pack more hints'],[7,'Mix reports'],[11,'Add pacing'],[17,'Wait longer']].map(([i,v])=>'<button data-pair="'+i+'">'+v+'</button>').join('')+'</div>'+
  '<div class="phead"><label for="threshold">Ignore changes up to</label><output id="plimit" for="threshold"></output></div>'+
  '<input id="threshold" type="range" min="0" max="10000" value="0" step="10">'+
  '<div class="pbounds"><span>0 ns</span><button id="preset">Count every change</button><span>10 µs</span></div>'+
  '<div id="pout" aria-live="polite"></div></section>'+
  '<div id="pexplain"></div><h2>How to read the comparison</h2>'+
  '<p>Each synthetic suite covers 21 designated pairs in four modes. Take the slowest required decision in each mode. Honest-behaving has 40% weight and the other modes have 20% each. The weighted comparison uses both scores from the same suite.</p>'+
  '<p>The chart shows how often the test is faster or slower by more than the threshold. The mean uses <strong>all</strong> paired differences. Negative values favor the test. The ± interval estimates Monte Carlo variability for this generator only.</p>'+
  '<p>These are simulated experiments from an independent timing model. The published service scores and the local formal proofs answer separate questions.</p>'+
  menu([route(wiki+'paired.md','Try six hint schedules','Reproduce two synthetic samples and inspect the public development runs.'),route(wiki+'mixed.md','Compare mixed reports and pacing','Rebuild the eight designs and check when the timing rules apply.'),route(wiki+'cross-ack.md','Read the agreement argument','Trace two rosters through the certificate checks.'),route('#q/paired-tail','When is a lower mean worth the risk?','Use the same test on a second sample.')]);
}
function bindPairs(){
 const options=el('pchange'),bar=el('threshold'),panel=el('pout');
 const labels={score:'Weighted',h:'Honest',c:'Crash',w:'Withhold',s:'Split-brain'};
 const signed=n=>(n>0?'+':n<0?'−':'')+Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:1,minimumFractionDigits:1});
 function render(){
  const i=Number(options.value),p=data.pairs[i],n=p.suites,limit=Number(bar.value);
  el('plimit').textContent=duration(limit);
  bar.setAttribute('aria-valuetext',duration(limit));
  const rows=Object.entries(labels).map(([id,label])=>{
   const d=p.measures[id],count=[0,0,0];
   for(const [delta,ct] of d.counts) count[delta < -limit?0:delta > limit?2:1]+=ct;
   return {id,label,d,count};
  });
  const r=rows[0],legend=['Faster',limit===0?'Tied':'Within limit','Slower'],colors=['plus','neutral','minus'];
  panel.dataset.size=n;
  panel.dataset.comparison=i;
  const describe=parts=>parts.map((x,j)=>format(x)+' '+legend[j].toLowerCase()).join(', ');
  panel.innerHTML='<div class="phead pscore"><strong>'+format(n)+' paired suites</strong><span>Mean difference</span></div>'+
   rows.map(o=>'<div class="pairrow" data-stat="'+o.id+'" data-counts="'+o.count.join(',')+'"><span>'+o.label+'</span>'+
   '<div class="pbar" role="img" aria-label="'+o.label+', '+describe(o.count)+'" title="'+describe(o.count)+'">'+
   o.count.map((ct,j)=>'<i class="'+colors[j]+'" style="width:'+(100*ct/n)+'%"></i>').join('')+'</div>'+
   '<span class="pavg">'+signed(o.d.average)+' ns</span></div>').join('')+
   '<div class="plegend">'+r.count.map((ct,j)=>'<div><i class="'+colors[j]+'"></i>'+legend[j]+'<b>'+format(ct)+'</b><span>'+(100*ct/n).toFixed(1)+'%</span></div>').join('')+'</div>'+
   '<p class="sidenote">Weighted outcomes by count. Mean change '+signed(r.d.average)+' ± '+format(Math.round(10*r.d.halfwidth)/10)+' ns at an approximate 95% confidence level.</p>';
  el('pexplain').innerHTML='<h2>What changed?</h2>'+[p.control,p.test].map(k=>'<p><strong>'+esc(pairNames[k])+'</strong> · '+esc(designMeaning[k])+'</p>').join('')+
   '<p class="sidenote">Reference run '+format(p.seed)+' · '+link(base+'pair-counts.json','Paired counts')+' · '+link(base+p.sample+'.json','Source and results')+'</p>';
  for(const b of document.querySelectorAll('[data-pair]')) b.setAttribute('aria-pressed',String(i===Number(b.dataset.pair)));
 }
 bar.oninput=options.onchange=render;
 el('preset').onclick=()=>{bar.value='0';render();};
 for(const b of document.querySelectorAll('[data-pair]'))b.onclick=()=>{options.value=b.dataset.pair;render();};
 render();
}

function decode() {
 return '<div class="eyebrow">Interactive example · Side information</div><h1>What does the vote mean?</h1>'+
 '<p class="lede">The sender chose B. Three 64-byte values share the same first four bytes. Change what the receiver knows and compare a local lookup with two ways to recover the original vote.</p>'+
 '<section class="bench decode" aria-label="Vote and hint controls">'+
 '<div class="dform"><fieldset id="known"><legend>Locally validated</legend>'+
 ['A','B','C'].map(k=>'<label><input type="checkbox" id="has'+k+'" checked> '+k+'</label>').join('')+'</fieldset>'+
 '<label class="arrival">Table delivered<select id="delivered"><option value="0">No entries</option><option value="1">Slot 0</option><option value="2" selected>Slots 0 and 1</option><option value="3">All three slots</option></select></label></div>'+
 '<div class="patterns"><button data-sample="trap">One misleading match</button><button data-sample="half">An early vote</button><button data-sample="full">Everything available</button></div>'+
 '<div class="byteheading"><label for="nbytes">Prefix used for lookup</label><output for="nbytes" id="plen"></output></div>'+
 '<input id="nbytes" type="range" min="1" max="64" value="4" step="1" aria-label="Prefix length in bytes">'+
 '<div class="patterns" aria-label="Example lengths">'+[4,5,32,33,64].map(i=>'<button data-plen="'+i+'">'+i+' bytes</button>').join('')+'</div>'+
 '<div id="answers" aria-live="polite"></div></section>'+
 '<h2>How each comparison works</h2><p>The fifth byte separates A from B. The first 32 bytes of B and C agree. Byte 33 separates them. A prefix can help choose a proposal, even when it leaves the meaning of another person’s vote uncertain.</p>'+
 '<div id="parts" aria-label="Contents of the shared table"></div>'+
 '<p>The sender publishes one fixed sequence. The whole reference reads slot 2. The partial one takes the last 32 bytes of slot 1 and appends the last 32 bytes of B from the vote. Slots start at zero. The table deliberately contains both encodings for comparison.</p>'+
 '<p>This example assumes an honest sender and a fixed table. In an agreement protocol a faulty sender can equivocate. The evidence rule has to handle that separately. Recovering the bytes also leaves the requirement to validate the value before deciding.</p>'+
 menu([route(wiki+'side-information.md','Read the worked example','Follow the proof obligations and the exact synthetic data.'),route('#c/confusability','Which values can be confused?','Find papers and tests about recovering a full value.'),route('#q/hint-ambiguity','Try another delivery order','Change a hint table while keeping the short code fixed.')]);
}
function bindDecode() {
 const d=data.decoding;
 const val=d.values, key=d.vote, target=val[key], f=d.fragment;
 const labels=Object.keys(val);
 const row=(label,s,t,flag)=>'<div class="codec '+flag+'"><span>'+esc(label)+'</span><div><strong>'+esc(s)+'</strong><small>'+esc(t)+'</small></div></div>';
 function render() {
  const n=Number(el('nbytes').value),received=Number(el('delivered').value);
  const known=labels.filter(k=>el('has'+k).checked);
  const prefix=target.slice(0,2*n);
  const matches=known.filter(k=>val[k].startsWith(prefix));
  const full=d.entries.slice(0,received);
  const exact=full[d.index];
  const frag=full[f.slot]?.slice(2*f.offset,2*(f.offset+f.count));
  const joined=frag && frag+f.tail;
  el('plen').value=n+' byte'+(n===1?'':'s');
  const out=el('answers');
  out.dataset.matches=matches.join('');
  out.dataset.whole=exact===target?'B':'';
  out.dataset.partial=joined===target?'B':'';
  out.dataset.valid=String(known.includes(key));
  const single=matches.length===1;
  const local=single ? (matches[0]===key ? 'Correct here. A different local set can change the answer.' : 'The sender chose B. The only local match is misleading.') : (matches.length?'Several local candidates fit the same bytes.':'No validated value starts with these bytes.');
  function recover(name,raw,slot) {
   if(!raw)return row(name,'Waiting for slot '+slot,'The reference cannot yet be resolved.','later');
   if(raw!==target)throw Error('Inconsistent reference example');
   return row(name,'Recovered B',known.includes(key)?'The complete value is locally valid.':'B is still missing from the validation set.',known.includes(key)?'ok':'later');
  }
  out.innerHTML=row('Prefix lookup',matches.length?(single?'Only ':'Matches ')+matches.join(', '):'No match',local,single&&matches[0]===key?'ok':'caution')+
   recover('Whole reference',exact,d.index)+recover('Partial reference',joined,f.slot);
  const rows=[['A · first','A · last'],['A · first','B · first'],['B · first','B · last']];
  el('parts').innerHTML=rows.map((slot,i)=>'<div class="hintslot '+(i<received?'sent':'late')+'"><b>Slot '+i+'</b>'+slot.map(t=>'<span>'+esc(t)+'</span>').join('')+'<small>'+(i<received?'Received':'Pending')+'</small></div>').join('');
 }
 el('nbytes').oninput=render;
 el('delivered').onchange=render;
 for(const k of labels)el('has'+k).onchange=render;
 for(const b of document.querySelectorAll('[data-plen]'))b.onclick=()=>{el('nbytes').value=b.dataset.plen;render();};
 for(const b of document.querySelectorAll('[data-sample]'))b.onclick=()=>{
  const sample=b.dataset.sample;
  for(const k of labels)el('has'+k).checked=sample!=='trap'||k==='A';
  el('delivered').value=sample==='full'?'3':'2';
  el('nbytes').value=sample==='full'?'33':'4';
  render();
 };
 render();
}

function opening() {
 return '<div class="eyebrow">Interactive example · Input pacing</div><h1>Two nanoseconds can change a vote</h1>'+
 '<p class="lede">At receiver 1 a pair of advertisements can arrive before the primary. An ascending pair allows a vote for the backup. A descending pair makes this receiver wait.</p>'+
 '<section class="bench onset" aria-label="Change first-wave transmission times">'+
 '<label for="offset">Shift 4 later and the others earlier by <output for="offset" id="dval">499 ns</output></label>'+
 '<input id="offset" type="range" min="0" max="1000" step="1" value="499" aria-describedby="offguide">'+
 '<div class="patterns" id="offguide"><button data-offset="0">No shift</button><button data-offset="499">499 ns</button><button data-offset="500">Tie</button><button data-offset="501">501 ns</button><button data-offset="1000">1 μs</button></div>'+
 '<div class="axis"><span>Uplink finishes</span><span>Time at receiver 1</span></div><div id="marks"></div>'+
 '<div class="axis"><span>263 μs</span><span>269 μs</span></div>'+
 '<div class="pipeTitle">Order on the downlink · 10.88 μs per copy</div><div id="pipe"></div><div id="result" aria-live="polite"></div></section>'+
 '<p class="sidenote">Move the slider with the arrow keys for 1 ns steps. The displayed times subtract the common propagation time. They describe the first advertisements, before later votes and recovery.</p>'+
 '<h2>Where the one-microsecond gap comes from</h2><p>Here 3 and 4 both omit receiver 6. Two batches of five 135-byte packets cost each sender 108 μs. Sender 4 can start its advertisement at 242.5 μs, once its queue clears. Sender 3 must wait for local work until 243.5 μs. Each sends its second remote copy to 1. The primary sends its first copy to 1.</p>'+
 '<p>The order flips when twice the shift exceeds the 1,000 ns gap. A tie leaves both orders possible in this illustration. The full protocol checks votes and certificates before anyone decides. Different first votes can make it slower.</p>'+
 '<h2>How often did the opening split?</h2><p>In the model, the extreme offsets for every sender give 128 sign assignments for each of 1,282 schedules. The table counts all 164,096 combinations at each radius. The slider illustrates one assignment only.</p>'+
 '<div class="gridtable"><table><thead><tr><th>Offset</th><th>Misaligned</th><th>Vote split</th></tr></thead><tbody>'+data.opening.corners.map(q=>'<tr><td>±'+q.offset_ns+' ns</td><td>'+format(q.misaligned)+'</td><td>'+format(q.split_votes)+'</td></tr>').join('')+'</tbody></table></div>'+
 '<p>Misalignment includes missed roster predictions. A vote split counts only disagreements between initial positive votes. Both are distinct from conflicting returns.</p>'+
 menu([route(wiki+'opening.md','Check the experiment','See the public runs, model limitations and all arithmetic.'),route('#c/timing-margin','How much can timings vary?','Explore related papers, protocols and open questions.'),route('#q/first-offset','Can the gap be widened?','Experiment with different message sizes and callback schedules.')]);
}
function bindOpening() {
 const range=el('offset'), model=data.opening;
 const us=x=>(x/1000).toFixed(3)+' μs';
 function draw() {
   const d=Number(range.value);
   el('dval').textContent=d+' ns';
   range.setAttribute('aria-valuetext',d+' nanoseconds');
   const ads=model.ads.map(a=>({id:a.sender,t:a.start_ns+a.copy*model.transmit_ns+a.sign*d}));
   el('marks').innerHTML=ads.map(a=>{
     const x=(a.t-263000)/60;
     return '<div class="mark"><b>'+a.id+'</b><div><i style="left:'+x+'%"></i></div><span>'+us(a.t)+'</span></div>';
   }).join('');
   ads.sort((a,b)=>a.t-b.t||b.id-a.id);
   const gap=ads[1].t-ads[0].t, tie=!gap, backup=ads[0].id===3;
   let end=0;
   el('pipe').innerHTML=ads.map((a,i)=>{
    end=Math.max(end,a.t)+model.transmit_ns;
    return '<div class="slot'+(a.id===0?' primary':'')+'"><strong>'+(tie&&i<2?'3 or 4':a.id)+'</strong><span>'+us(end)+'</span></div>';
   }).join('');
   const prompt=tie?'The first two uploads finish together':gap+' ns apart · '+(backup?'Vote for 1':'Wait for 0');
   const detail=tie?'Either advertisement can lead. The two orders yield different first votes.':backup?'The order is 3, 4, 0. The first pair is ascending, so 1 votes for itself.':'The order is 4, 3, 0. The pair is descending, so 1 waits and votes for 0.';
   const result=el('result');
   result.className=tie||backup?'problem':'pass';
   result.dataset.order=tie?'tie':ads.map(a=>a.id).join('');
   result.dataset.gap=gap;
   result.innerHTML='<strong>'+prompt+'</strong><p>'+detail+'</p>';
 }
 range.oninput=draw;
 document.querySelectorAll('[data-offset]').forEach(b=>b.onclick=()=>{range.value=b.dataset.offset;draw();});
 draw();
}

function sets() {
 const s=data.sets;
 return '<div class="eyebrow">Interactive example · Recovery evidence</div><h1>Who is still a witness at recovery?</h1>'+
 '<p class="lede">Two receivers use one short report from participant 3. They agree to leave out 0 but can disagree about the fifth member. Remove the reporter, then see how many shared witnesses also appear in a later view.</p>'+
 '<section class="bench setbench" aria-label="Test the overlap of two interpretations with a later view">'+
 '<div class="choose"><label>A leaves out<select id="setA"></select></label><label>B leaves out<select id="setB"></select></label><label>Later view omits<select id="viewT"></select></label></div>'+
 '<div class="patterns"><button data-sets="lost">Lose a witness</button><button data-sets="kept">Keep all three</button><button data-sets="rival">Change B’s family</button></div>'+
 '<label class="rival"><input type="checkbox" id="rival"> Let B exclude 1 instead of 0</label>'+
 '<div id="overlap"></div><div id="result" role="status"></div></section>'+
 '<p class="sidenote">Up to two of the remaining witnesses could be faulty. The calculation asks who must be honest. A proof must also show which value their previous messages force.</p>'+
 '<h2>Why a later view matters</h2>'+
 '<p>With a single family there are five ways to pick A, five for B and 21 for the later view. Each pair of groups passes the first overlap test. In the '+format(s.recovery.by_overlap[1]+s.recovery.by_overlap[2])+' cases below with at most two witnesses left, all of them could be faulty.</p>'+
 '<div class="stats">'+[1,2,3,4].map(i=>'<div><span>'+i+' '+(i===1?'witness':'witnesses')+'</span><b>'+s.recovery.by_overlap[i]+'</b></div>').join('')+'</div>'+
 '<p>Changing the permitted meaning of B can break even the first comparison. Each family works internally, yet '+s.cross.by_overlap[2]+' of the 25 pairs across these families leave only two other witnesses.</p>'+
 actions([link(wiki+'quorums.md','Read the worked example ↗'),link(base+'quorum-counts.json','Enumeration data ↗'),link('#lab','Compare two rosters')])+
 section('Related records',['c/quorum-families','s/28602efb','q/family-tag','q/triple-view','p/fast-flexible','p/flexible-bft'].map(k=>index.get(k)));
}
function bindSets() {
 const {n,f,reporter,groups,family,rival}=data.sets;
 const a=el('setA'),b=el('setB'),t=el('viewT'),mode=el('rival');
 const ids=Array.from({length:n},(_,i)=>i);
 const key=g=>ids.filter(j=>!g.includes(j)).join('');
 function choices(input,records){
  input.innerHTML=records.sets.map(g=>option([key(g),key(g).split('').join(' and ')])).join('');
 }
 const roster=input=>ids.filter(i=>!input.value.includes(String(i)));
 function draw(){
  const A=roster(a),B=roster(b),T=roster(t);
  const pair=A.filter(i=>i!==reporter&&B.includes(i)),all=pair.filter(i=>T.includes(i));
  function row(name,G,removed=false) {
   return '<tr><th scope="row">'+name+'</th>'+ids.map(i=>{
    const inGroup=G.includes(i),excluded=removed&&i===reporter;
    const status=excluded?'R':inGroup?String(i):'–';
    const color=excluded||inGroup&&i===reporter?' reporter':!inGroup?' absent':all.includes(i)?' shared':pair.includes(i)?' pair':'';
    return '<td><span class="disc'+color+'" aria-label="'+(excluded?'Reporter excluded':(inGroup?'Member ':'Absent ')+i)+'">'+status+'</span></td>';
   }).join('')+'</tr>';
  }
  el('overlap').innerHTML='<table><caption>R marks the excluded reporter. Dark circles show witnesses in all three groups.</caption><tbody>'+
     row('A',A)+row('B',B)+row('Both',pair,true)+row('Later',T)+row('All three',all,true)+'</tbody></table>';
  const verdict=el('result');
  verdict.dataset.pair=pair.join('');verdict.dataset.all=all.join('');
  verdict.className=all.length>f?'pass':'problem';
  const reason=pair.length<=f?'The first comparison can already fail':all.length<=f?'The later view can hide every honest witness':'An honest witness remains in all three';
  const rest=all.length===0?'No one remains.':all.length===1?'One remains and could be faulty.':all.length===2?'Both of the two who remain could be faulty.':'At least '+(all.length-f)+' must be honest.';
  verdict.innerHTML='<strong>'+reason+'</strong><p>'+pair.length+' people besides the reporter belong to both A and B. The later view includes '+all.length+' of them. '+rest+'</p>';
 }
 function preset(id){
  mode.checked=id==='rival';
  choices(b,mode.checked?rival:family);
  a.value='06';b.value=mode.checked?'12':'05';t.value=id==='lost'?'12':'05';draw();
 }
 choices(a,family);choices(t,groups);
 mode.onchange=()=>{choices(b,mode.checked?rival:family);b.value=mode.checked?'12':'05';draw();};
 for(const input of [a,b,t])input.onchange=draw;
 for(const btn of document.querySelectorAll('[data-sets]'))btn.onclick=()=>preset(btn.dataset.sets);
 preset('lost');
}

function waves() {
 return '<div class="eyebrow">Interactive example · Two remote exchanges</div><h1>Could five people decide in two waves?</h1>'+
 '<p class="lede">Start with two successful executions, P and Q. The same five participants are active in both. Three of them send identical first messages. Follow the other two into a recovery attempt where neither can be trusted.</p>'+
 '<section class="bench waves" aria-label="Replay a conditional argument"><div class="choose"><label>Silent in P and Q<select id="silent"></select></label><label>Same first messages<select id="fixed"></select></label></div>'+
 '<div id="setupWave"></div><div class="scenes" role="group" aria-label="Choose a comparison execution"><button data-scene="M">M · Recover</button><button data-scene="X">X · Replay P</button><button data-scene="Y">Y · Replay Q</button></div>'+
 '<div id="story" aria-live="polite"></div></section>'+
 '<p class="sidenote">Each comparison uses its own fixed pair of faults. Nobody changes identity or fault status during an execution. Matching colors show which local histories are reproduced.</p>'+
 '<h2>Why the outputs coincide</h2><p id="bridge"></p>'+
 '<h2>When the argument applies</h2><p>A second-wave sender can use first-wave deliveries. If it needs a reply to one of those deliveries, follow the extra exchange before applying the argument. Local choices and oracle replies must be reproducible, and the recovery execution must admit a fair continuation. Transferable proofs or different validation constraints require a new check.</p>'+
 '<p>This is a conditional argument about which messages a participant can see. The role selector checks the set arithmetic. It does not execute the Lean protocol or establish a numerical latency bound.</p>'+
 actions([link(wiki+'two-waves.md','Read the full argument ↗'),link(wiki+'wave-assumptions.md','Check the assumptions ↗'),link(wiki+'three-waves.md','Add a third exchange ↗')])+
 section('Related records',['c/indistinguishability','p/dgv-best-case','p/fast-byzantine-consensus','p/network-agnostic-validity','s/5f1975e5','q/last-sender'].map(k=>index.get(k)));
}
function bindWaves() {
 const ids=[0,1,2,3,4,5,6], silent=el('silent'),fixed=el('fixed');
 const sets=(xs,n)=>n===0?[[]]:xs.flatMap((a,k)=>sets(xs.slice(k+1),n-1).map(t=>[a,...t]));
 const choices=xs=>xs.map(s=>option([s.join(''),s.join(', ')])).join('');
 const read=x=>Array.from(x.value,Number);
 let scene='M';
 silent.innerHTML=choices(sets(ids,2));silent.value='04';
 function selectFixed(){
   const list=ids.filter(i=>!read(silent).includes(i));
   fixed.innerHTML=choices(sets(list,3));render();
 }
 function render(){
   const [o,w]=read(silent),[a,b,c]=read(fixed),[i,j]=ids.filter(k=>![o,w,a,b,c].includes(k));
   const story = {
     M:[[i,j],[a,b],[c],[o,w],
      'A shared recovery outcome',
      'Faulty participants '+i+' and '+j+' imitate P to '+a+' and '+b+', and Q to '+c+'. Delay the new traffic from '+o+' and '+w+' until the other three have sent their second messages. Then allow the five honest participants to proceed fairly.',
      'Choose one supported continuation in which '+o+' returns v.'],
     X:[[c,w],[i,j],[],[o,a,b],
      'Reproduce the first decision',
      'Participant '+c+' now imitates P to '+i+' and '+j+'. The replies from '+a+' and '+b+' already fit P. To '+o+', '+a+' and '+b+', the faulty pair reproduces the recovery history. Delay extra traffic from '+i+' and '+j+' to those three.',
      'Participant '+i+' can return x as in P. Participant '+o+' still returns v. Agreement gives x = v.'],
     Y:[[a,b],[],[i,j],[o,c,w],
      'Reproduce the second decision',
      'This time '+c+' supplies the genuine reply from Q. Participants '+a+' and '+b+' fill in the other two replies to '+i+' and '+j+', while reproducing recovery for '+o+', '+c+' and '+w+'. Delay extra traffic as before.',
      'Participant '+i+' can return y as in Q. Participant '+o+' still returns v. Agreement gives y = v.']
   };
   const [faults,p,q,m,head,body,conclusion]=story[scene];
   const groups=[faults,p,q,m], marks=['F','P','Q','M'], labels=['Faulty','P history','Q history','Recovery'];
   el('setupWave').innerHTML='<p>In both reference executions, '+i+' and '+j+' are active. Suppose '+i+' returns <b>x</b> in P and <b>y</b> in Q. Compare the three executions below.</p>';
   el('story').innerHTML='<div class="roles">'+ids.map(k=>{
     const n=groups.findIndex(z=>z.includes(k));
     return '<div data-role="'+marks[n]+'" aria-label="Participant '+k+', '+labels[n]+'"><b>'+k+'</b><small>'+marks[n]+'</small></div>';
   }).join('')+'</div><div class="legend">'+labels.map((s,n)=>groups[n].length?'<span data-kindof="'+marks[n]+'"><b>'+marks[n]+'</b> '+s+'</span>':'').join('')+'</div>'+
     '<h3>'+head+'</h3><p>'+body+'</p><p class="inference">'+conclusion+'</p>';
   el('bridge').innerHTML='The agreement comparisons occur within X and Y. The connection between them is participant '+o+'’s identical local view through its recovery return. That gives <b>x = v = y</b>. Now try changing the fixed triple. If every such replay works, a fast result is fixed by each triple even though the other inputs may change.';
   for(const b of document.querySelectorAll('[data-scene]'))b.setAttribute('aria-pressed',String(scene===b.dataset.scene));
 }
 for(const b of document.querySelectorAll('[data-scene]'))b.onclick=()=>{scene=b.dataset.scene;render();};
 fixed.onchange=render;silent.onchange=selectFixed;selectFixed();
}

function home() {
 const nav = [['p',data.papers.length+' papers'],['review',data.studies.length+' studies'],['c',Object.keys(data.topics).length+' concepts'],['q',data.questions.length+' questions'],['s',latest.length+' submissions']];
 return '<div class="welcome"><div class="eyebrow">Field notes · Edition '+code+'</div><h1>How fast can seven nodes agree?</h1>'+
 '<p class="lede">Follow a Byzantine agreement protocol from a paper to a Lean proof and a measured score. Explore what changes when two of the seven participants can behave arbitrarily.</p></div>'+
 (code==='034'?'<p class="sidenote"><strong>Full track closed 25 December 2026 at 01:00 UTC.</strong> At 121,614,352 ns, '+link('#s/c000ed94','one run was promoted')+' and '+link('#s/0f39129d','the tie was rejected')+'. Compare '+link(wiki+'frontier-now.md#source-check','the two recovered sources and 14 commit pairs')+'.</p>':'')+
 '<div class="navlinks">'+nav.map(([key,label])=>'<button data-kind="'+key+'">'+label+'</button>').join('')+'</div>'+
 '<section class="plate" aria-label="Promotion chart"><div class="curveHeader"><div><div class="keynum">Best promoted time</div><div class="num">'+ms(best.official_ns)+' <small>ms</small></div></div>'+
 '<div class="tabs" role="group" aria-label="Number of chart points"><button id="latest">Latest 12</button><button id="all">All '+promotions.length+'</button></div></div>'+
 '<div class="chart" id="drawing"></div><div id="peek"></div></section>'+
 '<p class="sidenote">Official scores in milliseconds, ordered by submission. Lower is faster. Select a point for its record. Snapshot from '+esc(data.snapshot)+'.</p>'+
 '<h2>Where to start</h2>'+menu([
/*anchors-lab*/ ...(data.anchors?[route('#anchors','Which reply binds the value?','Change two roster labels and try to hide a conflicting certificate.')]:[]),
/*end-anchors-lab*//*upgrades-lab*/ ...(data.upgrades?[route('#upgrades','Can a sender take back its support?','Reorder two packets and check when recovery can rule out a prior return.')]:[]),
/*end-upgrades-lab*//*replay-lab*/ ...(data.replay?[route('#replay','Can one record fit two answers?','Compare symbolic votes across three possible histories.')]:[]),
/*end-replay-lab*//*crossover-lab*/ ...(data.crossover?[route('#crossover','Which reply should arrive first?','Change a delay and trace two receiver queues.')]:[]),
/*end-crossover-lab*//*deadline-lab*/ ...(data.deadline?[route('#deadline','Which hint arrives in time?','Move a deadline and compare three schedules.')]:[]),
/*end-deadline-lab*//*hidden-lab*/ ...(data.hidden?[route('#hidden','What can a hidden vote prove?','Keep one promise, then try to construct a rival.')]:[]),
/*end-hidden-lab*//*timing-lab*/ ...(data.timing?[route('#timing','Which schedule handles more delay?','Change the mix of width and release tests.')]:[]),
/*end-timing-lab*//*tolerance-lab*/ ...(data.tolerance?[route('#tolerance','Which vote saves more time?','Move one vote in the queue and count close finishes.')]:[]),
/*end-tolerance-lab*//*predecessors-lab*/ ...(data.predecessors?[route('#predecessors','Can you read the vote yet?','Delay the hint and see what the receiver can infer.')]:[]),
/*end-predecessors-lab*//*coordinates-lab*/ ...(data.coordinates?[route('#coordinates','Did anyone vote for x?','Edit two labels and test three claims about a vote.')]:[]),
/*end-coordinates-lab*//*relay-lab*/ ...(data.relay?[route('#relay','What can three relays prove?','Change who replied and what each sender had to check.')]:[]),
/*end-relay-lab*//*recover-lab*/ ...(data.recover?[route('#recover','Can five reports recover six votes?','Change a report and see which earlier votes it could hide.')]:[]),
/*end-recover-lab*//*priority-lab*/ ...(data.priority?[route('#priority','Can a hint replace a reply?','Swap two hidden assignments, then see how the chance of a shortcut changes over 21 runs.')]:[]),
/*end-priority-lab*//*voter-lab*/ ...(data.voter?[route('#voter','Who can use 3’s vote?','Try the same report at the signer and a remote recipient.')]:[]),
/*end-voter-lab*//*guard-lab*/ ...(data.guard?[route('#guard','Which check rules out a second value?','Compare the same two claims with one rule switched off and on.')]:[]),
/*end-guard-lab*//*tentative-lab*/ ...(data.tentative?[route('#tentative','Can the receiver check later?','Follow one observer through three executions and test a stricter acknowledgment rule.')]:[]),
/*end-tentative-lab*//*deferred-lab*/ ...(data.deferred?[route('#deferred','Can a symbol stand in for a vote?','Compare two groups of five and see why leaving out the primary matters.')]:[]),
/*end-deferred-lab*//*refusals-lab*/ ...(data.refusals?[route('#refusals','Can another receiver still get five votes?','Change a split vote and see which objections must survive at a second receiver.')]:[]),
/*end-refusals-lab*//*early-lab*/ ...(data.early?[route('#early','Can the leader skip one reply?','Change the packet size, count the handlers and test what a pledge can tell the leader.')]:[]),
/*end-early-lab*/ ...(data.rows?[route('#rows','When can one row count twice?','Combine two permissions that passed separately. Test four more counterexamples.')]:[]),
 ...(index.has('p/refined-quorums')?[route('#cover','Can two fault sets cover the overlap?','Change the two fast sets and the recovery set. Browse pairs of possible fault histories.')]:[]),
 ...(data.bounds?[route('#bounds','Can the final vote fit into one byte?','Choose a dictionary size and count the bits that have to arrive earlier.')]:[]),
 ...(data.switches?[route('#switches','Can two backup voters switch sides?','Pick two certificates and two faults. See which honest voter could rule out conflicting decisions.')]:[]),
 ...(data.pairs?[route('#pairs','How often does a change help?','Compare two designs on identical workloads and set the smallest difference that matters.')]:[]),
 ...(data.decoding?[route('#decode','What does a short vote mean?','Compare three encodings as hints arrive or local values change.'),route(wiki+'four-acks.md','Can one remote receiver skip a confirmation?','Test a four-acknowledgment shortcut against two ordinary decisions.')]:[]),
 ...(data.opening?[route('#opening','How two nanoseconds change a vote','Shift a sender’s timing and watch which participant speaks first.'),route(wiki+'acknowledgments.md','Can four reports justify an early reply?','Examine the Lean lemmas and a counterexample for a different sender.')]:[]),
 ...(data.topics.indistinguishability?[route('#waves','Replay a two-wave decision','Choose three witnesses and follow one recovery outcome across two possible decisions.')]:[]),
 ...(data.sets?[route('#sets','Would a witness survive recovery?','Compare two interpretations of a short report, then add the next view.')]:[]),
 ...(data.lab?[route('#lab','Compare two groups of five','Change who is absent and count the honest people both groups must share.')]:[]),
 route('#s/'+short(best.id),'Trace the best promoted score',bySub(best.id).title+' · '+short(best.id)),
 route('#p/das-setup-free','Start with the underlying protocol','How setup-free asynchronous agreement handles Byzantine faults.'),
 route('#c/recovery-evidence','What must survive a failed fast path?','Follow quorum intersections, conflicting reports and recovery rules.'),
 route('#q/callback-order','What can a local checkpoint tell a node?','Separate event ordering from a proof of progress.'),
 route(wiki+'proof-experiments.md','Read the proof experiments','Check the assumptions behind proposed shortcuts.'),
 route(wiki+'queues.md','Follow a vote through a queue','Compare wire costs with the last receiver’s actual delay.')]) +
 '<h2>Use the collection</h2><p>Search by a term, author or submission ID. Each study links to its context, evidence and limitations. Use a concept to move between the literature and protocol experiments. Press <kbd>/</kbd> to search.</p>';
}
function paper(r) {
 const cited = records.filter(q=>q.kind==='q'&&q.papers.includes(r.id));
 return '<p class="lede">'+esc(r.authors.join(', '))+'</p><p class="muted">'+esc(r.venue)+' · '+esc(r.year)+'</p>'+
 actions([link(r.url,'Read the paper ↗'),/*earlier-papers*/...(data.paperHistory?.[r.id]?[link(wiki+'papers.md#'+r.id,'Current annotation'),link(data.paperHistory[r.id].url,'Earlier note · '+data.paperHistory[r.id].tag),link(data.paperHistory[r.id].statement,'Signed description · '+data.paperHistory[r.id].tag)]:[data.inventory?link(wiki+'papers/'+r.id+'.md','Wiki entry ↗'):''])/*end-earlier-papers*/,r.doi ? link('https://doi.org/'+r.doi,'DOI '+r.doi+' ↗'):''])+pills(r.concepts)+
 para('Result',r.result)+para('How it applies',r.relevance)+para('Where the analogy ends',r.limitation)+para('Where to look',r.locator)+
 '<p class="sidenote">Source checked '+esc(r.checked)+'</p>'+section('Questions that cite this paper',cited);
}
function concept(r) {
 const subset = kind=>records.filter(item=>item.kind===kind && item.concepts.includes(r.id));
 return '<p class="lede">'+esc(r.meaning)+'</p>'+(data.inventory?actions([link(wiki+'concepts/'+r.id+'.md','Wiki entry ↗')]):'')+pills(r.neighbors)+section('Open questions',subset('q'))+section('Protocol studies',subset('s'))+section('Literature',subset('p'));
}
function question(r) {
 return '<p class="lede">'+esc(r.why)+'</p>'+(data.inventory?actions([link(wiki+'leads/'+r.id+'.md','Wiki entry ↗')]):'')+pills(r.concepts)+para('What to test',r.test)+para('What to prove',r.obligation)+
 para('When to stop','Stop if '+r.stop)+section('Related studies and submissions',r.subs.map(bySub))+section('Literature',r.papers.map(id=>index.get('p/'+id)));
}
function declLinks(r) {
 if (!data.declarations) return '';
 const d=data.declarations[r.id];
 const children=Object.entries(data.declarations).filter(([_,e])=>e.declared.includes(r.id)).map(([k])=>bySub(k));
/*attribution-coverage*/ const coverage='Attribution was checked for '+format(Object.keys(data.declarations).length)+' of '+format(data.submissions.length)+' submissions. Only those records contribute to the list of later declarations.';/*end-attribution-coverage*/
 const summary=!d?'This record was outside the attribution sample.':d.declaration==='not_provided'?'No declaration was supplied.':
  'Declared parents · '+d.declared.length+' · Pending proposals · '+(d.proposals.pending||0)+' · Recorded edges · '+d.recorded_edges;
 return '<h2>Attribution on Yukon</h2><p>'+summary+/*submission-context*/'</p><p class="muted">'+coverage+/*end-submission-context*/'</p><p class="muted">Authors list parents when they submit. A pending proposal does not establish credit. The study links and text matches below are separate.</p>'+
 disclosure('Parents declared by the author',(d?.declared||[]).map(bySub))+disclosure('Later declarations naming this entry',children);
}
function submission(r) {
 const s=short(r.id);
 const links=data.mentions.filter(([from,to])=>from===s||to===s);
 const linked=(which,match)=>links.filter(pair=>pair[which]===s && pair[2]===match).map(pair=>bySub(pair[1-which]));
 const cited=records.filter(item=>item.parents?.includes(r.id));
 const open=records.filter(item=>item.subs?.includes(r.id));
/*submission-review-031*/ const review=data.submissionReviews?.rows[r.id];
 const earlier=data.submissionReviews?.archives[r.id];
 const run=data.submissionReviews?.logs[r.id];
/*end-submission-review-031*/ const status = [r.status,r.promotion].filter(Boolean).join(' · ');
 const stat=(field,value)=>'<div><span>'+field+'</span><b>'+esc(value)+'</b></div>';
 const credit=Array.isArray(r.coauthors)?'<p><b>Submitted by</b> '+esc(r.submitted_by||'—')+' · <b>Coauthors</b> '+esc(r.coauthors.join(', ')||'—')+'</p>'+
 '<p class="muted">Yukon listing at capture. Credit is separate from dependencies and any diagnosis of this result.</p>':'';
 const archive=r.source_provenance;
 const availability=archive?'<p class="muted">Off-branch archive checked '+esc(archive.checked_at)+'. Availability may change. Submission digest <code>'+esc(archive.submission_sha256)+'</code>.</p>':'';
 return '<div class="ident">'+esc(r.id)+'</div>'+credit+availability+
 '<div class="stats">'+stat(/*submission-context*/r.official_ns==null?'Timing':r.status!=='accepted'?'Comparison only':/*end-submission-context*/'Official score',duration(r.official_ns))+stat('Submitted, UTC',r.date)+stat('At capture',status)+'</div>'+
 actions([link(challenge,'Competition ↗'),Array.isArray(r.coauthors)?link('https://api.yukon.org/api/submissions/'+encodeURIComponent(r.id),'Yukon record (JSON) ↗'):'',r.source_url?link(r.source_url,(r.source_field==='promotedSourceRef'?'Promoted source · ':'Public source · ')+short(r.source_commit)+' ↗'):'',link(wiki+(data.notes?.includes(s)?'submissions/'+s+'.md':(r.study?'submissions.md#s-':'index.md#s-')+s),'Markdown record ↗')/*submission-review-031*/,earlier?link(gh+'/blob/wiki-'+earlier+'/submissions/'+s+'.md','Earlier page · '+earlier):'',run?link(run.url,run.reviewed?'Reviewed run log ↗':'Run record ↗'):''/*end-submission-review-031*/])+
 (r.study ? pills(r.concepts)+para('Mechanism',r.mechanism)+para('Evidence',r.evidence)+para('Limitations',r.caveat)+para('Next test',r.lead) :
 /*submission-review-031*/data.submissionReviews ?
 '<p class="muted">No protocol study in this edition.</p>'+(review ?
 para(r.status==='cancelled'?'Cancelled evaluation':data.submissionReviews.dispositions[review.disposition],review.summary)+(review.comparison?
 actions([link('#s/'+short(review.comparison),'Compare '+short(review.comparison))]):''):'') :
 /*end-submission-review-031*/'<p class="muted">This record includes public metadata and any submission references identified in the snapshot. It has no individual review in this edition.</p>')+
 declLinks(r)+section('Earlier work in this study',(r.parents||[]).map(bySub))+section('Studies that build on this record',cited)+section('Research questions',open)+
 (links.length?'<h2>References in submission text</h2><p class="muted">These are text matches. An author may mention a result to dispute it, compare it or describe related work. A short ID is less certain than a full UUID. '+link(wiki+'cross-references.md','Read the method ↗')+'</p>'+
 disclosure('Names earlier work by full ID',linked(0,'uuid'))+disclosure('Names earlier work by short ID',linked(0,'short'))+
 disclosure('Named later by full ID',linked(1,'uuid'))+disclosure('Named later by short ID',linked(1,'short')):'');
}
function show() {
 const key=active(),r=index.get(key);
 browse(false);
 const trail=key==='home'?'':actions([link('#home','← Overview'),r?'<button id="browseType">Browse this category</button>':'']);
 const article=!r ? (key==='home'?home():/*anchors-lab*/key==='anchors'&&data.anchors?anchorsLab():/*end-anchors-lab*//*upgrades-lab*/key==='upgrades'&&data.upgrades?upgradesLab():/*end-upgrades-lab*//*replay-lab*/key==='replay'&&data.replay?replayLab():/*end-replay-lab*//*crossover-lab*/key==='crossover'&&data.crossover?crossoverLab():/*end-crossover-lab*//*deadline-lab*/key==='deadline'&&data.deadline?deadlineLab():/*end-deadline-lab*//*hidden-lab*/key==='hidden'&&data.hidden?hiddenLab():/*end-hidden-lab*//*timing-lab*/key==='timing'&&data.timing?timingLab():/*end-timing-lab*//*tolerance-lab*/key==='tolerance'&&data.tolerance?toleranceLab():/*end-tolerance-lab*//*predecessors-lab*/key==='predecessors'&&data.predecessors?predecessorsLab():/*end-predecessors-lab*//*coordinates-lab*/key==='coordinates'&&data.coordinates?coordinatesLab():/*end-coordinates-lab*//*relay-lab*/key==='relay'&&data.relay?relayLab():/*end-relay-lab*//*recover-lab*/key==='recover'&&data.recover?recoverLab():/*end-recover-lab*//*priority-lab*/key==='priority'&&data.priority?priorityLab():/*end-priority-lab*//*voter-lab*/key==='voter'&&data.voter?voterLab():/*end-voter-lab*//*guard-lab*/key==='guard'&&data.guard?guardLab():/*end-guard-lab*//*tentative-lab*/key==='tentative'&&data.tentative?tentativeLab():/*end-tentative-lab*//*deferred-lab*/key==='deferred'&&data.deferred?deferredLab():/*end-deferred-lab*//*refusals-lab*/key==='refusals'&&data.refusals?refusalsLab():/*end-refusals-lab*//*early-lab*/key==='early'&&data.early?earlyLab():/*end-early-lab*/key==='rows'&&data.rows?rowsLab():key==='cover'&&index.has('p/refined-quorums')?coverLab():key==='bounds'&&data.bounds?dictionaryLab():key==='switches'&&data.switches?switchLab():key==='pairs'&&data.pairs?pairedRuns():key==='decode'&&data.decoding?decode():key==='opening'&&data.opening?opening():key==='sets'&&data.sets?sets():key==='waves'&&data.topics.indistinguishability?waves():key==='lab'&&data.lab?lab():'<h1>Record unavailable</h1><p>Try a different identifier or check the edition of the link.</p>'):
 '<div class="eyebrow">'+rtype(r)+' · '+esc(r.state || (r.kind==='s'?short(r.id):'Edition '+code))+'</div><h1>'+esc(r.title)+'</h1>'+({s:submission,p:paper,q:question,c:concept}[r.kind](r));
 const extra=data.rows&&['shared-row-budget','switch-ack-binding','federated-quorums','quorum-subsumption','quorum-families'].includes(r?.id)?menu([route('#rows','Test a shared row','Try two permissions together and restore four different guards.')]):index.has('p/refined-quorums')&&['refined-quorums','finwhale','quorum-intersection'].includes(r?.id)?menu([route('#cover','Explore Property 2','Try two fast sets, one recovery set and two possible fault histories.')]):data.bounds&&['binding','covering-design'].some(t=>r?.id===t||r?.concepts?.includes(t))?menu([route('#bounds','Count the bits a short vote needs','Change the number of candidates and the length of the final code.')]):data.pairs&&(r?.id==='paired-comparison'||r?.concepts?.includes('paired-comparison'))?menu([route('#pairs','Test two designs on the same workload','Which gains survive a stricter threshold?')]):data.decoding&&['side-information','confusability'].some(t=>r?.id===t||r?.concepts?.includes(t))?menu([route('#decode','Decode a short vote','Check the bytes behind a partial reference or a prefix collision.')]):data.opening&&(r?.id==='timing-margin'||r?.concepts?.includes('timing-margin'))?menu([route('#opening','Change the first two arrivals','Find the instant when the receiver switches its choice.')]):data.sets&&(r?.id==='quorum-families'||r?.concepts?.includes('quorum-families'))?menu([route('#sets','Test a report against a recovery view','Which witnesses are left after the third group arrives?')]):data.topics.indistinguishability&&(r?.id==='indistinguishability'||r?.concepts?.includes('indistinguishability'))?menu([route('#waves','Replay a two-wave decision','Trace the local histories in three executions.')]):data.lab && r?.concepts?.includes('intersecting-families') ? menu([route('#lab','Compare two groups of five','Try the interactive overlap test.')]) : '';
 el('view').innerHTML=trail+article+extra+/*anchors-lab*/(data.anchors&&['p/mysticeti','p/atlas-fast','p/wan-change','p/adaptive-bqs','q/one-anchor','q/last-receiver','c/indirect-certificate','c/quorum-choice','s/1f095b44','s/3cefc635','s/e9199953'].includes(key)?menu([route('#anchors','Which reply binds the value?','Change two roster labels and try to hide a conflicting certificate.')]):'')+/*end-anchors-lab*//*upgrades-lab*/(data.upgrades&&['p/vantage','p/sailfish','p/basil','p/bchain','q/two-options','q/late-upgrade','c/conditional-denial','c/recipient-upgrade'].includes(key)?menu([route('#upgrades','Can a sender take back its support?','Reorder two packets and check when recovery can rule out a prior return.')]):'')+/*end-upgrades-lab*//*replay-lab*/(data.replay&&['p/sensor-ambiguity','p/byzantine-functions','p/probabilistic-views','p/adaptive-isolation','q/third-symbol','q/middle-branch','c/robust-decoding','c/branch-replay'].includes(key)?menu([route('#replay','Can one record fit two answers?','Compare symbolic votes across three possible histories.')]):'')+/*end-replay-lab*//*crossover-lab*/(data.crossover&&['p/timing-inversion','p/fastpass','p/homa','p/dynamic-por','q/callback-crossover','q/checkpoint-order','c/critical-path-switch','c/preemption-lag','c/event-independence'].includes(key)?menu([route('#crossover','Which reply should arrive first?','Change a delay and trace two receiver queues.')]):'')+/*end-crossover-lab*//*deadline-lab*/(data.deadline&&['p/shared-cache','p/instant-decode','p/feedback-prefetch','p/budgeted-coverage','q/restored-index','q/ninth-position','c/instant-decoding','c/prefetch-timeliness','c/coverage-by-deadline'].includes(key)?menu([route('#deadline','Which hint arrives in time?','Move a deadline and compare three schedules.')]):'')+/*end-deadline-lab*//*hidden-lab*/(data.hidden&&['p/joint-views','p/renaming-violations','p/auxiliary-views','p/paxos-commit','q/two-interpretations','q/one-more-backer','q/pooled-receipts','c/distributed-knowledge','c/value-renaming','c/auxiliary-vote'].includes(key)?menu([route('#hidden','What can a hidden vote prove?','Keep one promise, then try to construct a rival.')]):'')+/*end-hidden-lab*//*timing-lab*/(data.timing&&['p/interference-budget','p/bandwidth-headroom','p/incast-jitter','p/pacing-synchronization','p/delayed-replication','q/sensitivity-mixture','q/restoration-residual','c/sensitivity-analysis','c/delayed-replica','c/queue-headroom','c/incast'].includes(key)?menu([route('#timing','Which schedule handles more delay?','Change the mix of width and release tests.')]):'')+/*end-timing-lab*//*tolerance-lab*/(data.tolerance&&['p/list-schedules','p/common-random-numbers','p/performance-profiles','p/tail-at-scale','q/packet-order','q/rare-losses','c/performance-profile','c/scheduling-anomaly'].includes(key)?menu([route('#tolerance','Which vote saves more time?','Move one vote in the queue and count close finishes.')]):'')+/*end-tolerance-lab*//*predecessors-lab*/(data.predecessors&&['p/rohc-order','p/qpack','p/informed-marking','p/instantaneous-coding','p/burst-recovery','q/context-order','q/usable-vote','c/context-synchronization','c/blocked-decoding','c/hint-streaming','c/side-information','coordinates'].includes(key)?menu([route('#predecessors','Can you read the vote yet?','Delay the hint and see what the receiver can infer.')]):'')+/*end-predecessors-lab*//*coordinates-lab*/(data.coordinates&&['p/statistical-equality','p/matching-set','p/code-core','p/every-bit','p/crusader-extension','q/fragment-agreement','q/fragment-origin','c/joint-binding','c/singleton-preimage','c/origin-evidence','c/binding'].includes(key)?menu([route('#coordinates','Did anyone vote for x?','Edit the two senders’ labels and find a vote that can pass the same check.')]):'')+/*end-coordinates-lab*//*relay-lab*/(data.relay&&['recover','voter','p/sequence','p/knowledge-programs','p/bracha-dolev','p/limited-exchange','q/identify-relay','q/send-after-return','c/implicit-evidence','c/decision-dependent-communication','c/relay-threshold'].includes(key)?menu([route('#relay','What can three relays prove?','See which honest sender could have checked the evidence.')]):'')+/*end-relay-lab*//*recover-lab*/(data.recover&&['refusals','priority','p/fast-smr','p/orcaella','p/ckps','p/dumbo-mvba','q/recover-six-from-five','q/wait-for-validation','c/recovery-threshold','c/validation-spread'].includes(key)?menu([route('#recover','Can five reports recover six votes?','Compare the evidence when the receiver hears the primary and when it hears nothing.')]):'')+/*end-recover-lab*//*priority-lab*/(data.priority&&['early','p/mergeable-executions','voter'].includes(key)?menu([route('#priority','Can a hint replace a reply?','Compare one leader with seven and test the independence assumptions.')]):'')+/*end-priority-lab*//*voter-lab*/(data.voter&&['guard','rows','p/cheap-paxos','s/3cefc635','p/velisarios','p/fire','p/bythos','p/frugal','p/asphalion','c/designated-voter','q/ordered-local-voters','q/vote-before-receipt'].includes(key)?menu([route('#voter','Who can use 3’s vote?','Check a report locally at 3 and remotely at 6.')]):'')+/*end-voter-lab*//*guard-lab*/(data.guard&&['s/3cefc635','rows','deferred'].includes(key)?menu([route('#guard','Which check rules out a second value?','Turn a direct vote requirement or priority rule back on and count the faults.')]):'')+/*end-guard-lab*//*tentative-lab*/(data.tentative&&['p/byz-generals','p/easy-proofs','p/mergeable-executions','s/3cefc635','deferred'].includes(key)?menu([route('#tentative','Can the receiver check later?','Compare the messages at two receivers and follow an observer through three executions.')]):'')+/*end-tentative-lab*//*deferred-lab*/(data.deferred&&['p/threshold-decomposition','p/paxos-epr','s/505094bd','s/36d15460','rows'].includes(key)?menu([route('#deferred','Count a deferred vote','Test how omitting a faulty primary changes the overlap.')]):'')+/*end-deferred-lab*//*refusals-lab*/(data.refusals&&['uniform-adopt-commit','fast-tendermint-repairs','simple-it','signature-free-simplex','neutral-report'].includes(r?.id)?menu([route('#refusals','Compare two receivers','See whether a local split excludes five matching votes elsewhere.')]):'')+/*end-refusals-lab*//*early-lab*/(data.early&&['symbolic-vote','speculative-replies','communication-depth'].includes(r?.id)?menu([route('#early','Time six replies at the leader','Compare a smaller packet with one fewer reply.')]):'')+/*end-early-lab*/foot();
 if(key==='sets' && data.sets) bindSets();
 if(key==='opening' && data.opening) bindOpening();
/*anchors-lab*/ if(key==='anchors' && data.anchors) bindAnchors();
/*end-anchors-lab*//*upgrades-lab*/ if(key==='upgrades' && data.upgrades) bindUpgrades();
/*end-upgrades-lab*//*replay-lab*/ if(key==='replay' && data.replay) bindReplay();
/*end-replay-lab*//*crossover-lab*/ if(key==='crossover' && data.crossover) bindCrossover();
/*end-crossover-lab*//*deadline-lab*/ if(key==='deadline' && data.deadline) bindDeadline();
/*end-deadline-lab*//*hidden-lab*/ if(key==='hidden' && data.hidden) bindHidden();
/*end-hidden-lab*//*timing-lab*/ if(key==='timing' && data.timing) bindTiming();
/*end-timing-lab*//*tolerance-lab*/ if(key==='tolerance' && data.tolerance) bindTolerance();
/*end-tolerance-lab*//*predecessors-lab*/ if(key==='predecessors' && data.predecessors) bindPredecessors();
/*end-predecessors-lab*//*coordinates-lab*/ if(key==='coordinates' && data.coordinates) bindCoordinates();
/*end-coordinates-lab*//*relay-lab*/ if(key==='relay' && data.relay) bindRelay();
/*end-relay-lab*//*recover-lab*/ if(key==='recover' && data.recover) bindRecover();
/*end-recover-lab*//*priority-lab*/ if(key==='priority' && data.priority) bindPriority();
/*end-priority-lab*//*voter-lab*/ if(key==='voter' && data.voter) bindVoter();
/*end-voter-lab*//*guard-lab*/ if(key==='guard' && data.guard) bindGuard();
/*end-guard-lab*//*tentative-lab*/ if(key==='tentative' && data.tentative) bindTentative();
/*end-tentative-lab*//*deferred-lab*/ if(key==='deferred' && data.deferred) bindDeferred();
/*end-deferred-lab*//*refusals-lab*/ if(key==='refusals' && data.refusals) bindRefusals();
/*end-refusals-lab*//*early-lab*/ if(key==='early' && data.early) bindEarly();
/*end-early-lab*/ if(key==='rows' && data.rows) bindRows();
 if(key==='cover' && index.has('p/refined-quorums')) bindCover();
 if(key==='bounds' && data.bounds) bindDictionary();
 if(key==='switches' && data.switches) bindSwitches();
 if(key==='pairs' && data.pairs) bindPairs();
 if(key==='decode' && data.decoding) bindDecode();
 if(key==='waves' && data.topics.indistinguishability) bindWaves();
 if(key==='lab' && data.lab) bindLab();
 if(el('browseType')) el('browseType').onclick = ()=>reset(r?.study?'review':r?.kind||'');
 document.title=(r?r.title+' · ':/*anchors-lab*/key==='anchors'?'Roster labels · ':/*end-anchors-lab*//*upgrades-lab*/key==='upgrades'?'Counting replies · ':/*end-upgrades-lab*//*replay-lab*/key==='replay'?'Recovery replay · ':/*end-replay-lab*//*crossover-lab*/key==='crossover'?'Reply order · ':/*end-crossover-lab*//*deadline-lab*/key==='deadline'?'Hint deadlines · ':/*end-deadline-lab*//*hidden-lab*/key==='hidden'?'Hidden votes · ':/*end-hidden-lab*//*timing-lab*/key==='timing'?'Timing sensitivity · ':/*end-timing-lab*//*tolerance-lab*/key==='tolerance'?'Time allowance · ':/*end-tolerance-lab*//*predecessors-lab*/key==='predecessors'?'Reading a vote · ':/*end-predecessors-lab*//*coordinates-lab*/key==='coordinates'?'Vote fragments · ':/*end-coordinates-lab*//*relay-lab*/key==='relay'?'Three relays · ':/*end-relay-lab*//*recover-lab*/key==='recover'?'Recovering votes · ':/*end-recover-lab*//*priority-lab*/key==='priority'?'Early replies · ':/*end-priority-lab*//*voter-lab*/key==='voter'?'Designated voter · ':/*end-voter-lab*//*guard-lab*/key==='guard'?'Reports and votes · ':/*end-guard-lab*//*tentative-lab*/key==='tentative'?'Tentative acknowledgments · ':/*end-tentative-lab*//*deferred-lab*/key==='deferred'?'Deferred votes · ':/*end-deferred-lab*//*refusals-lab*/key==='refusals'?'Votes at two receivers · ':/*end-refusals-lab*//*early-lab*/key==='early'?'An early pledge · ':/*end-early-lab*/key==='rows'?'Reusing a row · ':key==='cover'?'Three quorums · ':key==='bounds'?'Dictionary size · ':key==='switches'?'Switching voters · ':key==='pairs'?'Paired runs · ':key==='decode'?'Decoding a vote · ':key==='opening'?'Sender timing · ':key==='sets'?'Witnesses at recovery · ':key==='waves'?'Two message delays · ':key==='lab'?'Overlapping groups · ':'')+'ConsensusFast research library · '+code;
 if(key==='home') {
  el('latest').onclick=()=>{all=false;plot();};
  el('all').onclick=()=>{all=true;plot();};
  el('view').querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>reset(b.dataset.kind));
  plot();
 }
 highlight(true);
 el('article').scrollTop=0;
 el('article').focus({preventScroll:true});
}
window.addEventListener('resize',plot);
window.addEventListener('hashchange',show);
filter();
show();
})();
