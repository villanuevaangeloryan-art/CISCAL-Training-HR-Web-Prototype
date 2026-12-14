// CISCAL Staff Training: front-end prototype (sample data only)
const $=s=>document.querySelector(s), app=$('#app');
const demoAccounts=new Map([
 ['employee',{password:'Employee123!',role:'Employee'}],
 ['manager',{password:'Manager123!',role:'Manager'}],
 ['admin',{password:'Admin123!',role:'Administrator'}]
]);
const sessionKey='ciscal-training-demo-user';
function getDemoRole(){
 try{return demoAccounts.get(sessionStorage.getItem(sessionKey))?.role||''}
 catch{return ''}
}
function startDemoSession(username){
 const account=demoAccounts.get(username);
 try{sessionStorage.setItem(sessionKey,username)}catch{/* The demo can still run in memory. */}
 role=account.role;
}
let role=getDemoRole(), pg=4, P={s:'setup',i:0,a:[]}, sel=new Set(['Alex Morgan','Jordan Lee']);
const st={Completed:'ok',Published:'ok',Active:'ok','In progress':'warn',Draft:'warn','Due soon':'warn',Overdue:'bad'};
const B=s=>`<span class="b ${st[s]||'gr'}">${s}</span>`;
const T=(h,r)=>`<div class="card tw" role="region" aria-label="Training table" tabindex="0"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(c=>`<tr>${c.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const ring=p=>`<div class="ring ${p==100?'full':''}" style="--p:${p}"><span>${p}%</span></div>`;
const tabs=(base,list,cur)=>`<div class="tabs">${list.map(([k,l])=>`<a href="#/${base}/${k}"${k===cur?' class="on" aria-current="true"':''}>${l}</a>`).join('')}</div>`;
const head=(t,s)=>`<h1>${t}</h1><p class="lead">${s||''}</p>`;
const btnA=(l,h)=>`<a class="btn o s" href="${h||'#'}">${l}</a>`;

// Hardcoded sample data

const mods={company:[['Welcome to CISCAL',20,'12 Jun 2025','Completed'],['Our People & Organisation',15,'13 Jun 2025','Completed'],['Workplace, Conduct & Ethics',30,'14 Jun 2025','Completed'],['Conduct and Workplace Policies',25,'17 Jun 2025','Completed'],['Privacy & Confidentiality',30,'20 Jun 2025','Completed'],['Information Security',15,'24 Jun 2025','Completed']],
safety:[['NSW Safety Induction',20,'12 Jun 2025','Completed'],['Work Health and Safety Management',15,'13 Jun 2025','Completed'],['Risk Analysis',30,'','In progress'],['Solution Formulation',25,'','Not started'],['Primary Response to Disasters',30,'','Not started'],['Information Security',15,'','Not started']]};
const toc=['Introduction','Our values','Professional conduct','Respect in the workplace','Conflicts of interest','Assessment'];
const Q=[['A customer is frustrated about a delay. What should you do first?',['Explain that delays are outside your control','Listen, acknowledge their concern and clarify the issue','Ask another colleague to deal with the customer','Offer a solution before hearing the full concern'],1],
['A colleague asks for a client’s calibration results by chat. What do you do?',['Send them straight away','Confirm they need access, then share via the approved channel','Forward to your manager without a note'],1],
['You notice a mislabelled instrument. What is the best next step?',['Ignore it','Fix the label quietly','Quarantine it and report it using the nonconformance process'],2]];
const trainees=[
 {id:'0142',name:'Alex Morgan',progress:'75% · 18 / 24',status:'In progress'},
 {id:'0128',name:'Jordan Lee',progress:'100% · 24 / 24',status:'Completed'},
 {id:'0046',name:'Sarah Chen',progress:'58% · 14 / 24',status:'Overdue'},
 {id:'0136',name:'Priya Patel',progress:'92% · 22 / 24',status:'Due soon'},
 {id:'0039',name:'Taylor Wilson',progress:'67% · 16 / 24',status:'Overdue'}
];
// Store job title and location with each finished activity.
const trainingRecords={
 '0142':[
   ['Information security','24 Jun 2025','Passed · 90%','Operations Coordinator','Sydney office','TR-00184'],
   ['Manual handling','23 Jun 2025','Passed · 85%','Operations Coordinator','Sydney office','TR-00177'],
   ['Customer communication','21 Jun 2025','Completed','Operations Coordinator','Sydney office','TR-00168'],
   ['Safety induction','15 Jun 2025','Passed · 100%','Operations Coordinator','Sydney office','TR-00142'],
   ['Welcome to CISCAL','12 Jun 2025','Completed','Operations Coordinator','Sydney office','–']
 ],
 '0128':[['Work health and safety','24 Jun 2025','Passed · 95%','Team Leader','Sydney office','TR-00190']],
 '0046':[['Risk analysis','25 Jun 2025','Failed · 60%','Operations Manager','Sydney office','TR-00193']],
 '0136':[['Safety induction','26 Jun 2025','Passed · 85%','Operations Officer','Sydney office','TR-00197']],
 '0039':[['Information security','27 Jun 2025','Passed · 90%','Training Coordinator','Sydney office','TR-00201']]
};
function trainingHistory(id){
 const records=trainingRecords[id]||[];
 return records.length
   ? T(['Training activity','Completed','Result','Job title at the time','Location at the time','Record'],records)
   : '<p class="mut">No training results recorded yet.</p>';
}
const lib={'Company policies':[['Code of conduct','POL-HR-003','v2.1','01 Jun 2025'],['Privacy & confidentiality policy','POL-IT-005','v3.0','15 May 2025'],['Workplace behaviour policy','POL-HR-007','v1.4','02 Jun 2025'],['Information security guide','GDE-IT-012','v2.0','20 Jun 2025']],'Safety & wellbeing':[['Emergency procedures','POL-SF-001','v1.2','10 Apr 2025']],'Operations & procedures':[['Calibration workflow','PRO-OP-010','v4.0','03 Mar 2025']],'Forms & templates':[['Nonconformance report','FRM-QA-002','v1.1','21 Jan 2025']]};

const jr=[['Daily operations checklist','Knowledge check','20 Jun 2025','Completed'],['Quality & service standards','Observation','21 Jun 2025','Completed'],['Systems & data accuracy','Knowledge check','24 Jun 2025','Completed'],['Workflow coordination','Practical task','05 Jul 2025','Not started'],['Escalations & handover','Scenario','05 Jul 2025','Not started']];
const NAV=[['dashboard','Dashboard'],['profile','My Profile'],['training','Learnings'],['practice','Practice'],['library','Library'],['records','Records'],['team','My Team','Manager'],['admin','Admin','Administrator']];
const trainingTabs=[['company','Company'],['safety','Safety'],['myjob','My Job']];
const iconPaths={
 training:'M2 9l10-5 10 5-10 5z M6 11v6c3 3 9 3 12 0v-6 M22 9v7',
 dashboard:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 profile:'M16 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0z M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2',
 company:'M4 21h16 M6 21V3h10v18 M16 9h3v12 M9 7h4 M9 11h4 M9 15h4',
 safety:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M8 12l3 3 5-6',
 myjob:'M3 7h18v13H3z M8 7V4h8v3 M3 12h18',
 practice:'M3 4h18v13H9l-6 4z M7 8h10 M7 12h7',
 library:'M3 4h4v16H3z M9 4h4v16H9z M16 5l3-1 3 15-3 1z',
 records:'M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8 M8 16h8',
 team:'M16 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0z M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2 M3 14a4 4 0 0 0-2 4 M21 14a4 4 0 0 1 2 4',
 admin:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12h6 M12 9v6'
};
const icon=key=>`<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[key]}"/></svg>`;
const adminLinks=[['employees','Trainees'],['training','Training']];
function nav([section, adminPage='employees']){
 const activeAdminPage=adminPage==='training'?'training':'employees';
 const links=NAV.filter(([, , requiredRole])=>!requiredRole||role===requiredRole||role==='Administrator');
 $('#nav').innerHTML='<h6>WORKSPACE</h6>'+links.map(([key,label])=>{
   const active=section===key;
   const link=`<a href="#/${key}" class="nav-link ${active?'on':''}">${icon(key)}${label}</a>`;
   if(key==='admin'&&active){
     return link+`<div class="admin-links" role="group" aria-label="Admin management">${adminLinks.map(([page,name])=>
       `<a href="#/admin/${page}"${page===activeAdminPage?' class="on" aria-current="true"':''}>${name}</a>`
     ).join('')}</div>`;
   }
   return link;
 }).join('')+(section==='team'?'<a class="sub on" href="#/team/pathway">Job Pathway Setup</a>':'')+
 '<div class="help">Need a hand?<br>Contact your training coordinator.<br><a href="#/profile">Get support</a></div>'+
 `<a class="nav-link module-switch" href="hr.html">${icon('team')}<span>Open HR Hub</span><span class="module-arrow" aria-hidden="true">↗</span></a>`;
}
function signIn(event){
 event.preventDefault();
 const username=$('#username').value.trim().toLowerCase();
 const account=demoAccounts.get(username);
 const error=$('#sign-in-error');
 if(!account||account.password!==$('#password').value){
   error.hidden=false;
   error.textContent='Incorrect username or password.';
   $('#password').focus();
   return;
 }
 startDemoSession(username);
 error.hidden=true;
 event.currentTarget.reset();
 location.hash='#/dashboard';
 route();
 $('#app').focus();
}
function signOut(){
 try{sessionStorage.removeItem(sessionKey)}catch{/* The demo may be running in memory. */}
 role='';
 P={s:'setup',i:0,a:[]};
 pg=4;
 pm=[2026,11];
 sel=new Set(['Alex Morgan','Jordan Lee']);
 $('.account-menu').open=false;
 $('.bell').setAttribute('aria-expanded','false');
 $('#notes').hidden=true;
 $('#modal').hidden=true;
 $('#modal').innerHTML='';
 location.hash='#/dashboard';
 route();
 $('#username').focus();
}
function toggleNotes(){
 const notes=$('#notes'),bell=$('.bell');
 const opening=bell.getAttribute('aria-expanded')==='false';
 bell.setAttribute('aria-expanded',String(opening));
 if(!RM)notes.getAnimations().forEach(animation=>animation.cancel());
 notes.hidden=!opening;
 if(opening&&!RM)notes.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-out'});
}
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rise=(el,o={})=>RM?null:el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards',...o});
function show(h){const m=$('#modal');m.innerHTML=`<div class="dlg" role="dialog" aria-modal="true">${h}</div>`;m.hidden=false;if(RM)return;m.animate([{opacity:0},{opacity:1}],{duration:180});m.firstChild.animate([{opacity:0,transform:'scale(.94) translateY(8px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.3,1.2)'})}
function hide(){const m=$('#modal');if(m.hidden)return;if(RM){m.hidden=true;return}m.animate([{opacity:1},{opacity:0}],{duration:150}).onfinish=()=>m.hidden=true}
function animate(){if(RM)return;const pg=app.querySelector('.page');pg&&pg.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
 app.querySelectorAll('.hero,.grid>.card,.reader>*,.panel,.tabs').forEach((c,i)=>rise(c,{delay:40+Math.min(i,10)*50}));
 app.querySelectorAll('tbody tr').forEach((r,i)=>r.animate([{opacity:0,transform:'translateX(-8px)'},{opacity:1,transform:'none'}],{duration:300,delay:120+Math.min(i,12)*35,fill:'backwards',easing:'ease-out'}));
 app.querySelectorAll('.ring').forEach(r=>{const p=+r.style.getPropertyValue('--p'),t=r.querySelector('span'),s=performance.now();(function f(n){const k=Math.min(1,(n-s)/900),e=1-Math.pow(1-k,3);r.style.setProperty('--p',p*e);t.textContent=Math.round(p*e)+'%';if(k<1)requestAnimationFrame(f)})(s)})}

const pages={
dashboard(){const a=[['Company',100,'6 of 6 modules','#/training/company'],['Safety',50,'3 of 6 modules','#/training/safety'],['My Job',75,'6 of 8 modules','#/training/myjob'],['Practice',75,'3 of 4 scenarios','#/practice']];
 return head('Dashboard')+`<div class="hero">
 <div class="hero-copy"><small>Welcome back</small><h3>Good morning, Alex</h3><small>Keep building your skills. You’re making great progress.</small></div>
 <img class="hero-photo" src="building_img.png" alt="CISCAL building exterior" width="1754" height="896">
 </div>
 <h2 class="dashboard-heading">Progress Summary</h2><div class="grid dashboard-progress">${a.map(([label,percent,count,href])=>`<div class="card">
 <h3 class="icon-label">${icon(href.split('/').at(-1))}${label}</h3>
 <div class="row">${ring(percent)}<div><span class="mut small">${count}</span><br><a class="small ${percent===100?'progress-complete':''}" href="${href}">${percent===100?'Completed':'View modules →'}</a></div></div>
 </div>`).join('')}</div>
 <h2 class="dashboard-heading">In Progress</h2><div class="grid g3 dashboard-resume">${[['Company','Company Introduction','2/5 lessons done','#/training/company'],['Safety','NSW Policies','1/5 lessons done','#/training/safety'],['Practice','Roleplay Scenarios','0/5 scenarios done','#/practice']].map(([label,title,count,href])=>`<div class="card"><small class="icon-label mut">${icon(href.split('/').at(-1))}${label}</small><h3>${title}</h3><p class="mut small">${count}</p><a class="btn s" href="${href}">Resume training</a></div>`).join('')}</div>`},
profile(){return head('My Profile','Your training details and certificates.')+`<div class="profile-banner">
 <span class="profile-avatar">${icon('profile')}</span>
 <div><h3>Alex Morgan</h3><span class="mut">Employee ID CIS-0142</span></div>
 <img src="ciscal_logo.jpg" width="188" height="64" alt="" class="profile-logo">
 </div>
 <div class="grid g2" style="margin-top:14px"><div class="card"><h3>Training details</h3>${[['Job pathway','Operations Coordinator'],['Training coordinator','Taylor Wilson']].map(k=>`<div class="kv"><span>${k[0]}</span><span>${k[1]}</span></div>`).join('')}</div><div class="card"><h3>Training summary</h3>${[['Modules completed','18 of 24'],['Certificates earned','2'],['Next due','Safety Module 3 · 17 Dec 2026']].map(k=>`<div class="kv"><span>${k[0]}</span><span>${k[1]}</span></div>`).join('')}</div></div>
 <h2>My certificates</h2>`+T(['Certificate','Reference','Awarded','Status','Action'],[['Company onboarding','CERT-2025-0142','24 Jun 2025',B('Active').replace('Active','Available'),btnA('Download PDF')],['Safety induction','CERT-2025-0098','15 Jun 2025',B('Active').replace('Active','Available'),btnA('Download PDF')]])},
training([,section,moduleIndex]){
 const active=trainingTabs.some(([key])=>key===section)?section:'company';
 const body=active==='myjob'?pages.myjob():pages.module(active,moduleIndex);
 return head('Learnings','Browse your company, safety and job training.')+
   tabs('training',trainingTabs,active)+body;
},
module(k,moduleIndex){const m=mods[k];
 const i=Number(moduleIndex);
 if(/^\d+$/.test(moduleIndex)&&m[i]){return `<a class="btn s" href="#/training/${k}">Back to ${k==='company'?'Company':'Safety'} modules</a><div class="card row between" style="margin:14px 0"><span><b>Module ${i+1} · ${m[i][0]}</b><br><span class="mut small">POL-HR-003 · Version 2.1 · Updated 01 Jun 2025</span></span><span><button class="btn o s" onclick="alert('Prototype: PDF download')">Download PDF</button></span></div>
 <div class="reader"><div class="doc"><h2>1.0 Quality Policy</h2><h3>1.1 Purpose</h3><p>The executive management of CISCAL Pty Ltd has issued this policy to serve as the foundation for achieving our mission, objectives and quality commitment to employees and customers.</p><p>Sample content for page ${pg}. Replace with your PDF viewer or module content.</p></div>
 <div class="card toc"><b>Table of contents</b><p class="mut small">12 pages · About 20 minutes</p>${toc.map((t,j)=>`<a href="#" class="${j==3?'on':''}">0${j+1} ${t}</a>`).join('')}</div></div>
 <div class="row between" style="margin-top:12px"><button class="btn o s" onclick="pg=Math.max(1,pg-1);route()">Previous</button><span class="mut small">Page ${pg} of 12 · Progress saved automatically</span><button class="btn s" onclick="pg=Math.min(12,pg+1);route()">Next page</button></div>`}
 const done=m.filter(x=>x[3]=='Completed').length;
 return `<div class="row between"><h3>${k=='company'?'Company':'Safety'} training modules</h3><span class="mut small">${done}/6 modules completed</span></div>`+T(['Module','Duration','Completed','Status','Action'],m.map((x,i)=>[`Module ${i+1}: ${x[0]}`,x[1]+' min',x[2]||'–',B(x[3]),`<a class="btn o s" href="#/training/${k}/${i}">Open</a>`]))},
myjob(){
 return `<div class="card row between"><div><small class="mut">Your job pathway</small><h3 style="font-size:20px;margin:0">Operations Coordinator</h3><span class="mut small">Operations department · Pathway assigned 12 Jun 2025</span></div><span class="mut small">6 of 8 modules complete</span></div><h2>Assessed modules</h2>
 <div class="tools"><input id="q" placeholder="Search module" oninput="filt(this.value)"></div><div id="jt">${jt(jr)}</div>`},
practice(){const q=Q[P.i];
 if(P.s=='setup')return head('Practice','Build confidence before it counts.')+`<div class="card"><h3>Workplace practice</h3><p class="mut">Select a scenario and a practice mode. Practice attempts stay separate from your formal assessment results, and you can exit at any time.</p><div class="tools"><label>Scenario<select><option>Handling a customer concern</option></select></label><label>Practice mode<select><option>Knowledge check</option></select></label><button class="btn" onclick="P={s:'q',i:0,a:[]};route()">Start practice</button></div></div>`;
 if(P.s=='q')return head('Practice','Build confidence before it counts.')+`<div class="card"><small class="mut">Scenario: Handling a customer concern · Practice attempts do not affect your formal assessment results.</small></div><div class="card" style="margin-top:12px">${B('In progress')} <small class="mut">Question ${P.i+1} of ${Q.length} · No time limit</small><h3 style="margin-top:10px">${q[0]}</h3>${q[1].map((o,j)=>`<label class="opt ${P.a[P.i]===j?'sel':''}"><input type="radio" name="o" ${P.a[P.i]===j?'checked':''} onchange="P.a[P.i]=${j};route()"> ${o}</label>`).join('')}
 <div class="row between"><button class="btn o s" ${P.i?'':'disabled'} onclick="P.i--;route()">Previous</button><button class="btn s" ${P.a[P.i]===undefined?'disabled':''} onclick="P.i<Q.length-1?P.i++:P.s='r';route()">${P.i<Q.length-1?'Check answer':'See results'}</button></div></div>`;
 const sc=Q.filter((x,i)=>P.a[i]===x[2]).length;
 return head('Practice result')+`<div class="card row between"><div><span class="mut small">Your score</span><div style="font-size:30px;font-weight:600">${sc} / ${Q.length}</div></div><span><button class="btn o s" onclick="P={s:'q',i:0,a:[]};route()">Retry scenario</button> <button class="btn s" onclick="P={s:'setup',i:0,a:[]};route()">Choose another scenario</button></span></div><h2>Review your answers</h2>`+Q.map((x,i)=>`<div class="card" style="margin-bottom:10px"><b>Question ${i+1}</b> ${B(P.a[i]===x[2]?'Completed':'Overdue').replace('Completed','Correct').replace('Overdue','Incorrect')}<p>${x[0]}</p>${P.a[i]!==x[2]?`<div class="opt no">${x[1][P.a[i]]}</div>`:''}<div class="opt good">${x[1][x[2]]}</div></div>`).join('')},
library(){return head('Library','Policies, procedures and resources in one place.')+`<div class="tools"><label>Search the library<input id="ls" placeholder="Search by title or document reference…" oninput="libf(this.value)" class="library-search"></label></div><div id="lib">${libh('')}</div>`},
records(){return head('Records','Your training history and certificates.')+`<div class="grid g2"><div class="card stat"><span class="mut small">Overall completion</span><b>75%</b><span class="mut small">18 of 24 modules completed</span></div><div class="card stat"><span class="mut small">Certificates earned</span><b>2</b><span class="mut small">Available to download</span></div></div><h2>Your certificates</h2><div class="grid g2">${[['Company onboarding','24 Jun 2025','CERT-2025-0142'],['Safety induction','15 Jun 2025','CERT-2025-0098']].map(c=>`<div class="card"><div class="row between"><b>${c[0]}</b>${B('Active').replace('Active','Available')}</div><p class="mut small">Awarded to Alex Morgan · ${c[1]}</p><div class="row between"><span class="mut small">${c[2]}</span><button class="btn o s">Download PDF</button></div></div>`).join('')}</div><h2>Training history</h2>`+trainingHistory('0142')},
team(p){if(p[1]=='pathway')return pathway();
 if(p[1]==='trainee')return traineeRecord(trainees,p[2],'#/team','My Team');
 return head('My Team','Monitor training for your direct reports.')+`<div class="grid g2"><div class="card stat"><span class="mut small">Team members</span><b>${trainees.length}</b></div><div class="card stat"><span class="mut small">Needs attention</span><b>${trainees.filter(({status})=>status==='Overdue'||status==='Due soon').length}</b>Overdue or due soon</div></div><div class="tools" style="margin-top:14px"><label>Find a team member<input id="ts" placeholder="Search by name or employee ID…" oninput="teamf()"></label><label>Training status<select id="tf" onchange="teamf()"><option>All statuses</option><option>In progress</option><option>Completed</option><option>Overdue</option><option>Due soon</option></select></label><button class="btn o s" onclick="alert('Prototype: exports a CSV')">Export team report</button></div><div id="tt">${teamh('','All statuses')}</div>`},
admin(p){const page=p[1]||'employees';
 return Object.hasOwn(admins,page)?admins[page](p):admins.employees()}};

function jt(r){return T(['Module','Assessment','Due date','Status','Action'],r.map(x=>[x[0],x[1],x[2],B(x[3]),`<button class="btn o s">${x[3]=='Completed'?'Review':'Start'}</button>`]))}
function filt(v){$('#jt').innerHTML=jt(jr.filter(x=>x[0].toLowerCase().includes(v.toLowerCase())))}
function libh(v){v=v.toLowerCase();return Object.entries(lib).map(([c,d])=>{const f=d.filter(x=>(x[0]+x[1]).toLowerCase().includes(v));return f.length?`<details class="card" ${v||c=='Company policies'?'open':''}><summary>${c}<span class="mut small">${f.length} documents</span></summary>${f.map(x=>`<div class="doc-row"><span>${x[0]}<br><span class="mut small">${x[1]} · ${x[2]} · Updated ${x[3]}</span></span><span>${btnA('Open')} ${btnA('Download')}</span></div>`).join('')}</details>`:''}).join('')||'<p class="mut">No documents match. Try a different title or reference.</p>'}
function libf(v){$('#lib').innerHTML=libh(v)}
function teamh(q,s){return traineeTable(trainees,q,s,'#/team/trainee','View training')}
function teamf(){$('#tt').innerHTML=teamh($('#ts').value,$('#tf').value)}
function pathway(){return `<a href="#/team">← Back to My Team</a>`+head('Job Pathway Setup','Assign pathways and maintain accurate training records.')+`<div class="card"><p class="small"><b>1. Choose a pathway → 2. Select employees → 3. Review & assign</b></p><label class="field">Job pathway *<select><option>Operations Coordinator</option><option>Service Technician</option></select></label><h3>Select employees</h3>`+T(['Select','Trainee','Current pathway'],trainees.slice(0,4).map(({name})=>[`<input type="checkbox" ${sel.has(name)?'checked':''} onchange="this.checked?sel.add('${name}'):sel.delete('${name}');$('#sc').textContent=sel.size+' employees selected'">`,name,'Operations onboarding']))+`<div class="row between" style="margin-top:12px"><span id="sc">${sel.size} employees selected</span><button class="btn" onclick="reviewP()">Review assignment</button></div></div>`}
function reviewP(){show(`<h3>Review assignment</h3><p class="mut small">Check each employee’s current and proposed pathway.</p>${[...sel].map(n=>`<div class="kv"><span>${n}</span><span>Operations onboarding → <b>Operations Coordinator</b></span></div>`).join('')||'<p>Select at least one employee.</p>'}<div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn o" onclick="hide()">Cancel</button><button class="btn" onclick="hide();alert('Pathway assigned (prototype)')">Confirm</button></div>`)}

const PLAN=[[2026,11,17,'Safety Module 3 due','Alex Morgan'],[2026,11,22,'Welcome to CISCAL due','Riley Carter'],[2026,11,31,'Workplace Conduct & Ethics due','Alex Morgan'],[2027,0,5,'Risk Analysis due','Chris Evans'],[2027,0,22,'Welcome to CISCAL due','Riley Carter'],[2027,0,29,'NSW Safety Induction due','Service Technician role'],[2027,1,5,'Our People & Organisation (optional)','Jordan Wallace'],[2027,1,12,'Welcome to CISCAL due','Morgan Lee']];
let pm=[2026,11];const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function planNav(d){let [y,m]=pm;m+=d;if(m<0){m=11;y--}if(m>11){m=0;y++}pm=[y,m];route()}
function planner(){const [y,m]=pm,f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),ev=PLAN.filter(e=>e[0]==y&&e[1]==m);
 let c=['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<div class="hd">${d}</div>`).join('')+'<div class="hd"></div>'.repeat(f);
 for(let d=1;d<=n;d++)c+=`<div><b>${d}</b>${ev.filter(e=>e[2]==d).map(e=>`<span class="ev" title="${e[4]}">${e[3]}</span>`).join('')}</div>`;
 return `<div class="row between"><h3 style="margin:0">Training plan · ${MN[m]} ${y}</h3><span><button class="btn o s" onclick="planNav(-1)">Previous</button> <button class="btn o s" onclick="planNav(1)">Next</button></span></div><p class="mut small">Shows when training is due and who needs it.</p><div class="pl">${c}</div><h2>Due this month</h2>`+(ev.length?T(['Due','Training','Who needs it'],ev.map(e=>[e[2]+' '+MN[m].slice(0,3),e[3],e[4]])):'<p class="mut">No training is due this month. Use Assignments to plan some.</p>')}
function traineeTable(roster,query,status,recordPath,action){
 const term=query.trim().toLowerCase();
 const matching=roster.filter(({name,id,status:trainingStatus})=>
   (status==='All statuses'||status===trainingStatus)
   && (name.toLowerCase().includes(term)||id.includes(term)));
 if(!matching.length)return '<p class="mut">No trainees match your search.</p>';
 return T(['Trainee / ID','Progress','Status','Action'],matching.map(({name,id,progress,status})=>[
   `<b>${name}</b> · ${id}`,progress,B(status),btnA(action,`${recordPath}/${id}`)
 ]));
}
function filterTrainees(){
 $('#trainee-list').innerHTML=traineeTable(trainees,$('#trainee-search').value,$('#trainee-status').value,'#/admin/employee','View record');
}
function traineeRecord(roster,id,back,label){
 const trainee=roster.find(person=>person.id===id);
 const backLink=`<a href="${back}">← Back to ${label}</a>`;
 if(!trainee)return backLink+head('Training record unavailable','Select a trainee to view their training record.');
 return backLink+head(trainee.name,`Employee ID ${trainee.id} · ${trainee.progress}`)
   +`<h2>Training history</h2>${trainingHistory(trainee.id)}`;
}
const admins={
employees(){return head('Trainees','Find a trainee and open their training record.')+`<div class="tools">
 <label>Search trainees<input id="trainee-search" placeholder="Name or employee ID…" oninput="filterTrainees()"></label>
 <label>Training status<select id="trainee-status" onchange="filterTrainees()"><option>All statuses</option><option>In progress</option><option>Completed</option><option>Overdue</option><option>Due soon</option></select></label>
 </div><div id="trainee-list">${traineeTable(trainees,'','All statuses','#/admin/employee','View record')}</div>`},
employee(p){return traineeRecord(trainees,p[2],'#/admin/employees','Trainees')},
training(p){const t=p[2]||'modules',a=p[3]||'company';
 if(t=='plan')return head('Training')+tabs('admin/training',[['modules','Modules'],['assign','Assignments'],['plan','Planner']],'plan')+planner();
 if(t=='assign')return head('Training')+tabs('admin/training',[['modules','Modules'],['assign','Assignments'],['plan','Planner']],'assign')+`<div class="assignment-layout"><div class="assignment-table">${T(['Module','Assigned to','Due date','Requirement'],[['Welcome to CISCAL','Riley Carter','22 Jan 2027','Mandatory'],['NSW Safety Induction','Service Technician','29 Jan 2027','Mandatory'],['Our People & Organisation','Jordan Wallace','5 Feb 2027','Optional']])}</div><div class="card panel"><h3>New assignment</h3><label class="field">Module<select><option>Welcome to CISCAL</option></select></label><div class="tabs"><a class="on">Employee</a><a>Job role</a></div><label class="field">Employee<select><option>Morgan Lee</option></select></label><label class="field">Due date<input type="date" value="2027-02-12"></label><label><input type="checkbox" checked> Mandatory</label><div class="row" style="margin-top:12px"><button class="btn o s">Cancel</button><button class="btn s" onclick="alert('Assignment created (prototype)')">Create assignment</button></div></div></div>`;
 const d={company:[['Welcome to CISCAL','Published'],['Our People & Organisation','Published'],['Workplace Conduct & Ethics','Draft'],['Employment & Workplace Policies','Published']],safety:[['NSW Safety Induction','Published'],['Work Health and Safety Management','Published']],myjob:[['Calibration fundamentals','Published'],['Instrument setup and operation','Published'],['On-site service procedures','Draft']]}[a];
 return head('Training')+tabs('admin/training',[['modules','Modules'],['assign','Assignments'],['plan','Planner']],'modules')+`<div class="tabs">${[['company','Company'],['safety','Safety'],['myjob','My Job']].map(x=>`<a href="#/admin/training/modules/${x[0]}" class="${a==x[0]?'on':''}">${x[1]}</a>`).join('')}</div><div class="tools"><input placeholder="Search modules"><button class="btn s">+ Add module</button></div>`+T(['Module','Status','Action'],d.map(x=>[x[0],B(x[1]),'<a href="#">Edit</a>']))}
};
let lastHash=null;
function route(){
 if(location.hash==='#/demo/hr-training'){
   startDemoSession('admin');
   history.replaceState(null,'','#/dashboard');
 }
 const p=(location.hash.slice(2)||'dashboard').split('/');
 if(trainingTabs.some(([key])=>key===p[0])){
   p.unshift('training');
   history.replaceState(null,'','#/'+p.join('/'));
 }
 const [k]=p;
 const signedIn=Boolean(role);
 $('#sign-in').hidden=signedIn;
 $('.top').hidden=!signedIn;
 $('.shell').hidden=!signedIn;
 if(!signedIn){
   $('#nav').innerHTML='';
   app.innerHTML='';
   lastHash=null;
   return;
 }
 $('#role-display').textContent=role;
 const need={team:'Manager',admin:'Administrator'}[k];
 nav(p);
 if(need&&role!=need&&!(k=='team'&&role=='Administrator')){app.innerHTML='<div class="page"><h1>Access restricted</h1><p class="lead">Sign out and use a demo account with access to this area.</p></div>';return}
 let out;
 if(k!=='module'&&Object.hasOwn(pages,k))out=pages[k](p);else out=pages.dashboard(p);
 app.innerHTML=`<div class="page">${out}</div>`;
 window.scrollTo(0,0);if(location.hash!==lastHash){lastHash=location.hash;animate()}}
const today=new Date();
const dateLabel=today.toLocaleDateString('en-US',{month:'long',day:'2-digit',year:'numeric'});
const weekday=today.toLocaleDateString('en-US',{weekday:'long'});
$('#date').textContent=`${dateLabel}, ${weekday}`;
$('#sign-in-form').addEventListener('submit',signIn);
$('#sign-out').addEventListener('click',signOut);
$('#modal').addEventListener('click',e=>{if(e.target.id=='modal')hide()});
document.addEventListener('keydown',e=>{if(e.key=='Escape')hide()});
document.addEventListener('toggle',e=>{if(e.target.open)e.target.querySelectorAll('.doc-row').forEach((r,i)=>rise(r,{delay:i*50,duration:260}))},true);
const workspaceToggle=$('.workspace-toggle');
workspaceToggle.addEventListener('click',()=>workspaceToggle.setAttribute('aria-expanded',String(workspaceToggle.getAttribute('aria-expanded')==='false')));
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&workspaceToggle.getAttribute('aria-expanded')==='true'&&matchMedia('(max-width: 800px)').matches){
   workspaceToggle.setAttribute('aria-expanded','false');
   workspaceToggle.focus({preventScroll:true});
 }
});
$('#nav').addEventListener('click',event=>{
 if(event.target.closest('a')&&matchMedia('(max-width: 800px)').matches){
   workspaceToggle.setAttribute('aria-expanded','false');
   app.focus({preventScroll:true});
 }
});
addEventListener('hashchange',route);route();
