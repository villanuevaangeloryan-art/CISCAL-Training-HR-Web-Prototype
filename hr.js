const icons = {
  home: 'M3 10 12 3l9 7 M5 9v12h5v-7h4v7h5V9',
  people: 'M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M5 21v-3a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v3z M17 5a3 3 0 0 1 0 6 M19 13a4 4 0 0 1 3 4v2',
  calendar: 'M4 5h16a1 1 0 0 1 1 1v14H3V6a1 1 0 0 1 1-1z M7 3v4 M17 3v4 M3 10h18',
  chart: 'M5 20v-5 M10 20V11 M15 20V7 M20 20V3',
  training: 'M2 9 12 4l10 5-10 5z M6 11v6c3 3 9 3 12 0v-6 M22 9v7',
  pay: 'M3 5h18v14H3z M3 10h18 M6 15h4',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z M15 15l6 6',
  heart: 'M12 21 4 13C-2 7 6 1 12 7c6-6 14 0 8 6z',
  report: 'M5 3h9l5 5v13H5z M14 3v6h5 M8 13h8 M8 17h8',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M9 3h6l1 3 3 1 2 4-2 2v3l-3 2-1 3H9l-1-3-3-2v-3l-2-2 2-4 3-1z',
  refresh: 'M20 9a8 8 0 0 0-13-4L4 8m0-5v5h5 M4 15a8 8 0 0 0 13 4l3-3m0 5v-5h-5',
  check: 'M3 3h18v18H3z M7 12l3 3 7-7',
  star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
  cake: 'M3 21h18 M5 21V11h14v10 M5 15c2-2 4 2 7 0s5 2 7 0 M8 11V6 M12 11V4 M16 11V6',
  left: 'm15 6-6 6 6 6',
  right: 'm9 6 6 6-6 6'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const tile = (name, tone = '') => `<span class="tile-icon ${tone}">${icon(name)}</span>`;
const $ = selector => document.querySelector(selector);
const nav = $('#hr-nav');
const content = $('#hr-content');
const company = $('#company');
const site = $('#site');
const view = $('#view');
const trainingSite = 'index.html#/demo/hr-training';
const snapshot = new Date(2026, 11, 14);
let calendarMonth = new Date(2026, 11, 1);
let selectedLeaveDay = '';
let reportDepartment = '';
let reportYear = 2026;

const modules = [
  ['overview','Overview','home',['hr','manager','employee']],
  ['people','People','people',['hr','manager']],
  ['leave','Time & Leave','calendar',['hr','manager','employee']],
  ['performance','Performance','chart',['hr','manager','employee']],
  ['training','Training','training',['hr','manager','employee']],
  ['pay','Pay & Benefits','pay',['hr','employee']],
  ['recruitment','Recruitment','search',['hr']],
  ['engagement','Engagement','heart',['hr','manager','employee']],
  ['skills','Skills & certifications','training',['hr','manager','employee']],
  ['lifecycle','Onboarding & Offboarding','check',['hr','manager']],
  ['reports','Reports','report',['hr']],
  ['policies','Policies','report',['hr','manager','employee']],
  ['settings','Settings','settings',['hr']]
];
const navGroups = [
  ['Workspace',['overview','people','leave','performance']],
  ['People operations',['pay','recruitment','engagement','lifecycle','skills']],
  ['Governance',['reports','policies','settings']],
  ['Connected module',['training']]
];

const companies = [
  {id:'ciscal', name:'CISCAL'},
  {id:'harbour', name:'Harbour Services'}
];
// Yearly headcount averages and exits are separate from the December headcount snapshots.
const years = [2024, 2025, 2026];
const sites = [
  {id:'sydney', company:'ciscal', name:'Sydney', headcount:[108,118,128], average:[108,119,129], exits:[13,17,15],
    hires:[16,27,25],operations:{headcount:[70,76,83],average:[69,77,84],exits:[9,11,10],hires:[11,17,17]}},
  {id:'newcastle', company:'ciscal', name:'Newcastle', headcount:[58,62,68], average:[58,61,69], exits:[8,10,9],
    hires:[10,14,15],operations:{headcount:[39,41,46],average:[38,41,46],exits:[5,7,6],hires:[7,9,11]}},
  {id:'brisbane', company:'harbour', name:'Brisbane', headcount:[44,48,52], average:[44,45,52], exits:[8,7,7],
    hires:[12,11,11],operations:{headcount:[25,28,31],average:[25,27,31],exits:[5,4,4],hires:[7,7,7]}}
];
const staff = {
  AR:{name:'Alex Rivera',site:'sydney',job:'Calibration Technician',department:'Operations'},
  LM:{name:'Lena Moore',site:'sydney',job:'Quality Coordinator',department:'Quality'},
  JS:{name:'Jordan Singh',site:'newcastle',job:'Service Technician',department:'Operations'},
  KP:{name:'Kai Parker',site:'sydney',job:'Team Lead',department:'Operations'},
  MW:{name:'Morgan West',site:'brisbane',job:'Field Technician',department:'Field Services'},
  CH:{name:'Casey Hall',site:'newcastle',job:'Site Coordinator',department:'Operations'},
  DL:{name:'Drew Lewis',site:'brisbane',job:'Quality Analyst',department:'Quality'},
  TR:{name:'Taylor Reeves',site:'sydney',job:'Operations Coordinator',department:'Operations'},
  MB:{name:'Morgan Blake',site:'newcastle',job:'Service Manager',department:'Operations'},
  JC:{name:'Jamie Carter',site:'brisbane',job:'Training Coordinator',department:'People'}
};
const siteName = id => sites.find(location => location.id === id).name;
const companyName = id => companies.find(organisation => organisation.id === id).name;
const siteCompany = id => companyName(sites.find(location => location.id === id).company);
const allowedSites = () => view.value === 'hr' ? sites : sites.filter(location => location.id === 'sydney');
const scopedSites = () => allowedSites().filter(location =>
  (!company.value || location.company === company.value) && (!site.value || location.id === site.value));
const inScope = id => scopedSites().some(location => location.id === id);

const leave = [
  ['AR','2026-12-02','2026-12-02'], ['LM','2026-12-04','2026-12-04'],
  ['JS','2026-12-07','2026-12-07'], ['KP','2026-12-16','2026-12-16'],
  ['MW','2026-12-18','2026-12-18'], ['CH','2026-12-22','2026-12-22'],
  ['DL','2026-12-23','2026-12-23'], ['TR','2026-12-14','2026-12-14'],
  ['MB','2026-12-14','2026-12-14'], ['JC','2026-12-14','2026-12-14'],
  ['AR','2026-12-14','2026-12-14'], ['LM','2026-12-14','2026-12-14'],
  ['JS','2026-12-14','2026-12-14'], ['MW','2026-12-14','2026-12-14'],
  ['DL','2026-12-14','2026-12-14'], ['AR','2027-01-04','2027-01-05']
];
const requests = [
  ['AR', '2026-12-29', 'Pending'],
  ['LM', '2026-12-21', 'Pending'],
  ['KP', '2027-01-08', 'Pending'],
  ['JS', '2026-12-24', 'Pending'],
  ['CH', '2027-01-06', 'Pending'],
  ['JC', '2027-01-06', 'Pending']
].map(([person,start,status],index)=>({id:`sample-${index}`,person,start,end:start,status,type:'Annual leave'}));
const demoKey = 'ciscal-hr-pilot-v1';
const demo = {leave:requests, reviews:[], birthdayOptIn:false, acknowledgements:[]};
try {
  const saved = JSON.parse(localStorage.getItem(demoKey));
  if (Array.isArray(saved?.leave)) demo.leave = saved.leave;
  if (Array.isArray(saved?.reviews)) demo.reviews = saved.reviews;
  if (Array.isArray(saved?.acknowledgements)) demo.acknowledgements = saved.acknowledgements;
  demo.birthdayOptIn = saved?.birthdayOptIn === true;
} catch { /* Use the seed data when browser storage is unavailable. */ }
let workflowNotice = '';
function saveDemo(message) {
  try {
    localStorage.setItem(demoKey,JSON.stringify(demo));
    workflowNotice = message;
  } catch {
    workflowNotice = message + ' Browser storage is unavailable, so the change lasts until refresh.';
  }
  render();
  $('#workflow-notice').focus();
}
const approvedLeave = () => leave.concat(demo.leave.filter(item=>item.status==='Approved')
  .map(({person,start,end})=>[person,start,end]));
const personalBalance = () => 12 - demo.leave.filter(item=>item.person==='AR'&&item.status==='Approved'&&item.type==='Annual leave')
  .reduce((days,item)=>days+(item.days||1),0);
const approvers = {sydney:'Taylor Reeves',newcastle:'Morgan Blake',brisbane:'Jamie Carter'};
const holidays = Object.fromEntries(sites.map(location=>[location.id,['2026-12-25','2026-12-28','2027-01-01']]));
function businessDays(start,end,location) {
  const scheduledHolidays = holidays[location];
  const day = new Date(`${start}T12:00:00`);
  let days = 0;
  for (; dateKey(day)<=end; day.setDate(day.getDate()+1)) {
    if (day.getDay()!==0&&day.getDay()!==6&&!scheduledHolidays.includes(dateKey(day))) days++;
  }
  return days;
}
const milestones = [
  {person:'TR',date:'2026-12-15',label:'Work anniversary · 5 years',icon:'star'},
  {person:'MB',date:'2026-12-20',label:'Work anniversary · 10 years',icon:'star'},
  {person:'JC',date:'2026-12-28',label:'Birthday',icon:'cake'},
  {person:'AR',date:'2026-12-30',label:'Birthday',icon:'cake'}
];
const due = [
  {course:'Workplace Health and Safety',date:'2026-12-18',site:'sydney'},
  {course:'Privacy and Data Protection',date:'2026-12-22',site:'newcastle'},
  {course:'Code of Conduct',date:'2026-12-31',site:'brisbane'}
];
const jobVacancies = [
  ['sydney','REQ-024','Calibration Technician','Taylor Reeves','Interview','Complete interview scorecards'],
  ['newcastle','REQ-025','Service Technician','Morgan Blake','Offer approval','Confirm offer approval'],
  ['brisbane','REQ-026','Quality Analyst','Jamie Carter','Vacancy approval','Confirm headcount and budget'],
  ['sydney','REQ-019','Service Coordinator','Taylor Reeves','Offer accepted','Assign new starter checklist']
];

const option = (value, label) => `<option value="${value}">${label}</option>`;
function updateFilters(reset = false) {
  const previousCompany = reset ? '' : company.value;
  const previousSite = reset ? '' : site.value;
  const available = allowedSites();
  const organisations = companies.filter(organisation => available.some(location => location.company === organisation.id));
  company.innerHTML = option('', 'All companies') + organisations.map(organisation => option(organisation.id, organisation.name)).join('');
  if (organisations.some(organisation => organisation.id === previousCompany)) company.value = previousCompany;
  const locations = available.filter(location => !company.value || location.company === company.value);
  site.innerHTML = option('', 'All sites') + locations.map(location => option(location.id, location.name)).join('');
  if (locations.some(location => location.id === previousSite)) site.value = previousSite;
}

function dateKey(date) {
  const pad = value => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
const shortDate = (key, year = false) => new Date(`${key}T12:00:00`).toLocaleDateString('en-GB', {
  day:'numeric', month:'short', ...(year ? {year:'numeric'} : {})
});
const monthLabel = date => date.toLocaleDateString('en-GB', {month:'long',year:'numeric'});
function signedInTraining() {
  return view.value === 'hr' ? trainingSite : 'index.html';
}
function panel(title, body, intro = '') {
  return `<section class="panel"><h2>${title}</h2>${intro ? `<p class="module-intro">${intro}</p>` : ''}${body}</section>`;
}
function table(headers, rows, searchLabel = '', statusColumn = -1) {
  if (!rows.length) return '<p class="empty-state">No sample records match this view.</p>';
  const statuses = [...new Set(rows.map(row => row[statusColumn]))].filter(Boolean).sort();
  const controls = searchLabel ? `<div class="record-filters">
    <label>${searchLabel}<input type="search" data-record-search placeholder="${searchLabel}"></label>
    ${statuses.length ? `<label>${headers[statusColumn]}<select data-record-status>
      <option value="">All</option>${statuses.map(status => option(status,status)).join('')}
    </select></label>` : ''}
    <span class="record-count" role="status">${rows.length} ${rows.length===1 ? 'record' : 'records'}</span>
    </div>` : '';
  return `<div data-record-list>${controls}<div class="table-wrap" role="region" aria-label="${searchLabel || 'HR records'}" tabindex="0"><table><thead><tr>${headers.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr data-status="${row[statusColumn] || ''}">${row.map((value,index) => `<td>${index===statusColumn ? `<span class="record-badge">${value}</span>` : value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    ${searchLabel ? '<p class="empty-state" data-record-empty hidden>No records match your search or filter.</p>' : ''}</div>`;
}
function metric(title, value, glyph, trend = '', neutral = false) {
  return `<section class="panel metric">${tile(glyph)}<div><h2>${title}</h2><strong>${value}</strong></div>
    ${trend ? `<span class="trend ${neutral ? 'trend-neutral' : ''}">${trend}</span>` : ''}</section>`;
}
const percent = value => value === null ? 'Unavailable' : `${value.toFixed(1)}%`;
function workforce(year = 2026, department = '') {
  const sum = (key,index) => scopedSites().reduce((total, location) => {
    const all = location[key][index];
    const operations = location.operations[key][index];
    return total + (department === 'operations' ? operations : department === 'other' ? all - operations : all);
  }, 0);
  const period = years.indexOf(year);
  const turnover = years.map((year, index) => {
    const exits = sum('exits',index);
    const average = sum('average',index);
    return {year,hires:sum('hires',index),exits,average,rate:average ? 100 * exits / average : null};
  }).slice(0,period + 1);
  const active = sum('headcount',period);
  const prior = period > 0 ? sum('headcount',period - 1) : null;
  return {active,prior,turnover,growth:prior ? 100 * (active - prior) / prior : null};
}
function movement(value, unit = '%') {
  if (value === null) return 'Prior-year data unavailable';
  if (value === 0) return 'Unchanged vs last year';
  const amount = Math.abs(value).toFixed(1);
  return unit === '%' ? `${value > 0 ? '↑ +' : '↓ −'}${amount}% vs last year`
    : `${value > 0 ? 'Up' : 'Down'} ${amount} percentage points`;
}
function leaveCalendar() {
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const entries = approvedLeave().filter(([id]) => inScope(staff[id].site));
  const cells = Array.from({length:days}, (_, index) => {
    const date = dateKey(new Date(year, month, index + 1));
    const absent = entries.filter(([, start, end]) => start <= date && end >= date);
    const label = absent.length > 1 ? `${absent.length} away` : absent[0]?.[0];
    const summary = absent.length
      ? `<button type="button" class="absence" data-leave-day="${date}" aria-pressed="${selectedLeaveDay===date}"
          aria-label="${shortDate(date)}: ${absent.length} away">${label}</button>` : '';
    const today = date === dateKey(snapshot);
    return `<div class="day${today ? ' day-current' : ''}" aria-label="${shortDate(date)}"><span${today ? ' aria-current="date"' : ''}>${index + 1}</span>${summary}</div>`;
  }).join('');
  const empty = '<div class="day empty" aria-hidden="true"></div>';
  const selected = selectedLeaveDay
    ? entries.filter(([,start,end]) => start <= selectedLeaveDay && end >= selectedLeaveDay) : [];
  const details = selected.length
    ? `<p class="calendar-caption"><strong>${shortDate(selectedLeaveDay,true)}:</strong> ${selected.map(([id])=>staff[id].name).join(', ')}</p>`
    : '<p class="calendar-caption">Approved absences in the selected sites. Select an entry to see who is away.</p>';
  return `<section class="panel">
    <div class="panel-heading"><h2>Leave calendar</h2>
      <div class="calendar-control">
        <button type="button" data-month="-1" aria-label="Previous month">${icon('left')}</button>
        <time datetime="${dateKey(calendarMonth).slice(0,7)}">${monthLabel(calendarMonth)}</time>
        <button type="button" data-month="1" aria-label="Next month">${icon('right')}</button>
      </div>
    </div>
    <div class="calendar">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => `<span class="weekday">${day}</span>`).join('')}
      ${empty.repeat(offset)}${cells}${empty.repeat((7 - (offset + days) % 7) % 7)}
    </div>
    <div aria-live="polite">${details}</div>
  </section>`;
}
function milestonePanel() {
  const items = milestones.filter(item => inScope(staff[item.person].site) && item.date >= dateKey(snapshot)
    && (item.person!=='AR'||demo.birthdayOptIn));
  return panel('Upcoming milestones', items.length ? `<ul class="item-list">${items.map(item =>
    `<li><div class="item">${tile(item.icon, item.icon === 'cake' ? 'purple' : '')}<div>
      <strong>${staff[item.person].name}</strong><p>${item.label}</p></div><time class="item-tag" datetime="${item.date}">${shortDate(item.date)}</time></div></li>`).join('')}</ul>`
    : '<p class="empty-state">No upcoming milestones in the selected sites.</p>');
}
function trainingPanel() {
  const items = due.filter(item => inScope(item.site));
  return panel('Training due', items.length ? `<ul class="item-list">${items.map(item =>
    `<li><a class="item" href="${signedInTraining()}">${tile('training')}<div><strong>${item.course}</strong>
    <p>Due by ${shortDate(item.date,true)}</p></div>${icon('right')}</a></li>`).join('')}</ul>`
    : '<p class="empty-state">No training is due in the selected sites.</p>');
}
function turnoverChart(data) {
  const max = Math.max(20, Math.ceil(Math.max(...data.map(item => item.rate || 0)) / 5) * 5);
  const description = data.map(({year,rate}) => `${year} ${percent(rate)}`).join(', ');
  return panel('Annual turnover', `<div class="chart" role="img" aria-label="Annual turnover. ${description}">
    <div class="chart-graph" aria-hidden="true"><div class="chart-axis">${[1,.75,.5,.25,0].map(mark => `<span>${percent(mark * max)}</span>`).join('')}</div>
    <div class="chart-plot">${data.map(({year,rate}) =>
      `<div class="chart-bar ${rate < max / 4 ? 'low' : ''}" style="--rate:${(rate || 0) * 20 / max}"><span class="chart-rate">${percent(rate)}</span><span class="chart-year">${year}</span></div>`).join('')}</div></div>
    <div class="chart-space"></div></div><p class="calendar-caption">Comparable year-to-date periods through 14 December.</p>`);
}

function overview() {
  if (view.value === 'employee') {
    return `<div class="dashboard"><div class="kpis">
      ${metric('Leave balance',`${personalBalance()} days`,'calendar')}${metric('Pending leave',demo.leave.filter(item=>item.person==='AR'&&item.status==='Pending').length,'check')}
      ${metric('Review requests',1+demo.reviews.length,'chart')}${metric('Training due',due.filter(item=>inScope(item.site)).length,'training')}
      </div><div class="overview-main">${personalTasks()}${trainingPanel()}</div>
      <div class="overview-bottom">${leaveCalendar()}${announcements()}</div></div>`;
  }
  const data = workforce();
  const pending = demo.leave.filter(item=>inScope(staff[item.person].site)&&item.status==='Pending').length;
  const date = dateKey(snapshot);
  const away = approvedLeave().filter(([id,start,end]) => inScope(staff[id].site) && start <= date && end >= date).length;
  const [, last, current] = data.turnover;
  const change = last.rate === null || current.rate === null ? null : current.rate - last.rate;
  const hr = view.value === 'hr';
  return `<div class="dashboard"><div class="kpis">
    ${metric(hr ? 'Active employees' : 'Team members', hr ? data.active : Object.values(staff).filter(person => inScope(person.site)).length,
      'people', hr ? movement(data.growth) : '', data.growth === null || data.growth < 0)}
    ${hr ? metric('Annual turnover',percent(current.rate),'refresh',movement(change,'points'),change === null || change > 0)
      : metric('Training deadlines',due.filter(item => inScope(item.site)).length,'training')}
    ${metric('On leave today',away,'calendar')}
    ${metric('Pending approvals',pending,'check')}
    </div><div class="overview-main">${leaveCalendar()}${milestonePanel()}</div>
    <div class="overview-bottom">${hr ? turnoverChart(data.turnover) : requestPanel()}${trainingPanel()}</div></div>`;
}

function requestPanel() {
  const personal = view.value==='employee';
  const rows = demo.leave.filter(item=>inScope(staff[item.person].site)&&(!personal||item.person==='AR'));
  return panel(personal ? 'My leave requests' : 'Leave requests', table(
    ['Employee','From','Through','Approver','Status',personal?'Type':'Decision'],
    rows.map(item=>[staff[item.person].name,shortDate(item.start,true),shortDate(item.end,true),approvers[staff[item.person].site],item.status,
      personal?item.type:item.status==='Pending' ? `<div class="record-actions">
        <button type="button" data-leave-request="${item.id}" data-decision="Approved">Approve</button>
        <button type="button" data-leave-request="${item.id}" data-decision="Declined">Decline</button></div>` : 'Recorded'
    ]),'Search leave requests',4));
}
function personalTasks() {
  return panel('My tasks', `<ul class="item-list">
    <li><a class="item" href="#/leave">${tile('calendar')}<div><strong>Request leave</strong><p>View balance and request status</p></div>${icon('right')}</a></li>
    <li><a class="item" href="#/performance">${tile('chart')}<div><strong>Request a review</strong><p>View review requests and released results</p></div>${icon('right')}</a></li>
    <li><a class="item" href="${signedInTraining()}">${tile('training')}<div><strong>Start training</strong><p>Open Staff Training</p></div>${icon('right')}</a></li>
    </ul>`);
}
function people(id) {
  if (id) {
    const person = Object.hasOwn(staff,id) ? staff[id] : null;
    if (!person || !inScope(person.site)) return panel('Employee record unavailable','<a class="text-link" href="#/people">Return to directory</a>');
    const hireSite = id==='JS' ? 'sydney' : person.site;
    const history = [['Hire','12 Jun 2025',siteCompany(hireSite),siteName(hireSite),approvers[hireSite]]];
    if (id==='JS') history.unshift(['Site transfer','1 Jul 2026','CISCAL','Sydney → Newcastle','Morgan Blake']);
    return `<div class="module-stack"><a class="text-link" href="#/people">← Employee directory</a>
      ${panel(person.name,table(['Employee ID','Company','Site','Department','Job title','Reporting manager'],
        [[`HR-${id}`,siteCompany(person.site),siteName(person.site),person.department,person.job,approvers[person.site]]]))}
      ${panel('Employment history',table(['Event','Effective date','Company','Site','Reports to'],history))}
      ${view.value==='hr'?panel('Restricted HR documents',table(['Document','Effective date','Access'],
        [['Employment agreement','12 Jun 2025','HR only'],['Position description','12 Jun 2025','HR only']]),
        'Sample document register.'):''}</div>`;
  }
  const rows = Object.entries(staff).filter(([,person])=>inScope(person.site));
  return panel('Employee directory', table(['Name','Employee ID','Company','Site','Department','Job title'],rows.map(([id,person])=>
    [`<a class="text-link" href="#/people/${id}">${person.name}</a>`,`HR-${id}`,siteCompany(person.site),siteName(person.site),person.department,person.job]),
    'Search employees'), 'Fictional employee records for the selected companies and sites.');
}
function timeAndLeave() {
  const personal = view.value === 'employee';
  return `<div class="module-stack">${personal ? metric('My annual leave balance',`${personalBalance()} days`,'calendar','Includes approved demo requests',true) : ''}
    ${personal ? panel('Request leave',`<form id="leave-request" class="preview-fields">
      <label>Start date<input name="start" type="date" min="${dateKey(snapshot)}" max="2027-01-31" required></label>
      <label>End date<input name="end" type="date" min="${dateKey(snapshot)}" max="2027-01-31" required></label>
      <label>Leave type<select name="type"><option>Annual leave</option><option>Personal leave</option></select></label>
      <button type="submit" class="action-link">Submit request</button><p class="form-feedback" role="alert"></p></form>`,
      'The demo accepts requests through 31 January 2027. The shared calendar shows names and approved dates only.') : ''}
    ${leaveCalendar()}${requestPanel()}
    ${panel('Site holidays',table(['Site','Date'],scopedSites().flatMap(location=>holidays[location.id].map(date=>[location.name,shortDate(date,true)]))))}
    ${personal ? panel('Leave accruals',table(['Period','Credit','Balance before new requests'],[['December 2026','1.67 days','12 days']]))
      : panel('Attendance & payroll handoff',table(['Site','Timesheet source','Attendance review','Correction owner','Payroll export'],
        scopedSites().map(location=>[location.name,'Job-system import','1–14 December available','Site manager','Ready for review']),'Search attendance imports'))}</div>`;
}
function performance() {
  const reviews = [
    ['AR','2026 annual review','Requested','Manager review pending'],
    ['LM','2026 annual review','In review','Self-assessment submitted'],
    ['JS','2026 development review','Released','Development plan available'],
    ['JC','2026 annual review','Scheduled','Scheduled for 18 Dec 2026'],
    ...demo.reviews.map(item=>['AR',item.type,'Requested',shortDate(item.date,true)])
  ];
  const personal = view.value === 'employee';
  const rows = reviews.filter(([id]) => inScope(staff[id].site) && (!personal || id === 'AR'))
    .map(([id,...review]) => [staff[id].name,...review]);
  const releasedReview = panel('Released evaluation', '<p class="module-intro">2025 annual review for Alex Rivera.</p><p class="module-intro"><a class="text-link" download="alex-rivera-sample-evaluation.txt" href="data:text/plain;charset=utf-8,Sample%20evaluation%0AEmployee%3A%20Alex%20Rivera%0ACycle%3A%202025%20annual%20review%0AResult%3A%20Meets%20expectations%0AGoal%3A%20Complete%20refresher%20training.">Download sample result</a></p>');
  return `<div class="module-stack">${personal ? panel('Request a review',`<form id="review-request" class="preview-fields">
    <label>Review type<select name="type"><option>Development review</option><option>Annual review</option></select></label>
    <label>Preferred date<input type="date" name="date" min="${dateKey(snapshot)}" required></label>
    <button type="submit" class="action-link">Submit request</button><p class="form-feedback" role="alert"></p></form>`) : ''}
    ${panel(personal ? 'My reviews' : 'Review cycle',table(['Employee','Review','Stage','Next step'],rows,'Search reviews',2))}
  ${personal ? releasedReview : panel('Review templates',table(['Role template','Includes'],[['Operations','Self-assessment, manager evaluation, safety goals'],['Team lead','Team development goals and manager evaluation']]))}
  ${panel(personal?'My goals and development plan':'Review milestones',table(['Milestone','Evidence','Next step'],personal?
    [['Complete safety refresher','Course completion','Discuss results at next review']]:
    [['Self-assessment','Employee reflection','Submit before manager review'],['Manager evaluation','Role scorecard','Release after sign-off'],['Development plan','Agreed goals','Check progress next quarter']]))}</div>`;
}
function pay() {
  if (view.value === 'employee') {
    return `<div class="module-stack">
      <div class="module-columns">${metric('Next pay date','23 Dec','calendar')}${metric('Active benefits','2','heart')}</div>
      ${panel('My payslips',table(['Pay period','Pay date','Availability'],[
        ['1–15 Dec 2026','16 Dec 2026','Available in payroll'],['16–30 Nov 2026','2 Dec 2026','Available in payroll']
      ],'Search payslips',2),'Payslips are issued by the payroll system.')}
      ${panel('My benefits',table(['Benefit','Coverage','Status'],[
        ['Health plan','Employee only','Enrolled'],['Employee assistance','Employee and household','Active'],['Wellbeing allowance','Annual allowance','Eligible']
      ],'Search benefits',2))}
    </div>`;
  }
  const changes = [
    ['PAY-1042','AR','Annual salary review','1 Jan 2027','Taylor Reeves','Pending HR approval'],
    ['PAY-1039','LM','Certification allowance','23 Dec 2026','Taylor Reeves','Ready for payroll'],
    ['PAY-1031','JS','Site allowance','23 Dec 2026','Morgan Blake','Ready for payroll'],
    ['PAY-1022','MW','Annual salary review','9 Dec 2026','Jamie Carter','Processed']
  ].filter(([,person]) => inScope(staff[person].site));
  const enrolledSites = scopedSites().map(location => [location.name,'Health plan & employee assistance','Active','People team']);
  return `<div class="module-stack">
    <div class="module-columns">
      ${metric('Pending HR approval',changes.filter(row=>row[5]==='Pending HR approval').length,'check')}
      ${metric('Ready for payroll',changes.filter(row=>row[5]==='Ready for payroll').length,'pay')}
    </div>
    ${panel('Pay change approvals',table(['Reference','Employee','Site','Change','Effective date','Owner','Status'],
      changes.map(([ref,person,...details])=>[ref,staff[person].name,siteName(staff[person].site),...details]),'Search pay changes',6),
      'Fictional pay records. Payroll calculates and issues payments.')}
    ${panel('Salary & allowance history',table(['Employee','Site','Component','Effective date','Fictional amount'],
      [['AR','Base salary','1 Jan 2026','AUD 72,000 / year'],['LM','Certification allowance','1 Jul 2026','AUD 85 / fortnight'],
        ['JS','Site allowance','1 Jul 2026','AUD 120 / fortnight'],['MW','Base salary','9 Dec 2026','AUD 76,000 / year']]
        .filter(([id])=>inScope(staff[id].site)).map(([id,...details])=>[staff[id].name,siteName(staff[id].site),...details]),'Search pay history'),
      'Restricted to the HR demo view.')}
    <div class="module-columns">
      ${panel('Benefits by site',table(['Site','Plans','Status','Owner'],enrolledSites,'Search benefits',2))}
      ${panel('Payroll handoff',table(['Site','Next pay date','Export status'],
        scopedSites().map(location=>[location.name,'23 Dec 2026',changes.some(row=>staff[row[1]].site===location.id&&row[5]==='Ready for payroll')?'Ready for export':'No queued changes']),'Search payroll handoffs',2))}
    </div>
  </div>`;
}
function recruitment() {
  const vacancies = jobVacancies.filter(([location])=>inScope(location));
  const candidates = [
    ['REQ-024','Riley Quinn','Interview','16 Dec 2026','Scorecard pending'],
    ['REQ-024','Robin Ellis','Interview','17 Dec 2026','Scorecard pending'],
    ['REQ-025','Sam Patel','Offer approval','18 Dec 2026','Hiring manager review'],
    ['REQ-019','Avery Chen','Offer accepted','21 Dec 2026','Ready for onboarding']
  ].filter(([reference])=>vacancies.some(([,id])=>id===reference));
  const interviews = candidates.filter(row=>row[2]==='Interview');
  return `<div class="module-stack">
    <div class="kpis">
      ${metric('Open vacancies',vacancies.filter(row=>row[4]!=='Offer accepted').length,'search')}
      ${metric('Interviews scheduled',interviews.length,'calendar')}
      ${metric('Offers awaiting approval',candidates.filter(row=>row[2]==='Offer approval').length,'check')}
      ${metric('Ready for onboarding',candidates.filter(row=>row[2]==='Offer accepted').length,'people')}
    </div>
    ${panel('Vacancies',table(['Reference','Vacancy','Site','Hiring manager','Stage','Next step'],
      vacancies.map(([location,id,title,...details])=>[id,title,siteName(location),...details]),'Search vacancies',4))}
    ${panel('Job listings',table(['Vacancy','Site','Publication status'],vacancies.map(([location,,title,,stage])=>[
      title,siteName(location),stage==='Vacancy approval'?'Draft · awaiting approval':stage==='Offer accepted'?'Closed':'Published'
    ]),'Search job listings',2))}
    ${panel('Candidate pipeline',table(['Candidate','Vacancy','Stage','Next date','Next step'],
      candidates.map(([reference,name,...details])=>[name,vacancies.find(([,id])=>id===reference)[2],...details]),'Search candidates',2),
      'Fictional candidates for the selected companies and sites.')}
    <div class="module-columns">
      ${panel('Upcoming interviews',table(['Candidate','Interview date','Scorecard'],interviews.map(([,name,,date,action])=>[name,date,action]),'Search interviews'))}
      ${panel('Onboarding handoff',table(['Candidate','Start date','Status'],
        candidates.filter(row=>row[2]==='Offer accepted').map(([,name,,date,action])=>[name,date,action])),
        '<a class="text-link" href="#/lifecycle">View onboarding checklists</a>')}
    </div>
  </div>`;
}
function announcements() {
  return panel('Announcements',table(['Title','Audience'],[['December safety update','All staff'],['2026 engagement survey','All staff']]));
}
function engagement() {
  const zone = location => location==='brisbane'?'Australia/Brisbane':'Australia/Sydney';
  const scheduled = milestones.filter(item=>inScope(staff[item.person].site)).map(item=>{
    const location = staff[item.person].site;
    const kind = item.icon==='cake'?'Birthday':'Work anniversary';
    return [staff[item.person].name,kind,`${shortDate(item.date,true)} · 09:00`,zone(location),`${item.person}-${kind}-${item.date.slice(0,4)}`,'Queued'];
  });
  return `<div class="module-stack">${milestonePanel()}${announcements()}
    ${panel('Surveys & feedback',table(['Item','Audience','Status'],[['2026 engagement survey','All staff','Open'],['Site improvement feedback','All staff','Ongoing']]))}
    ${view.value==='employee'?panel('Public birthday recognition',`<form id="birthday-preference" class="preview-fields">
      <label><span><input type="checkbox" name="opt-in"${demo.birthdayOptIn?' checked':''}> Include my birthday in the shared milestones list</span></label>
      <button class="action-link" type="submit">Save preference</button></form>`):''}
    ${view.value==='hr' ? panel('Company greeting templates',table(['Company / Site','Time zone','Birthday template','Anniversary template','Public birthdays'],
      scopedSites().map(location=>[`${siteCompany(location.id)} / ${location.name}`,zone(location.id),
        'Happy birthday, {firstName}!','Happy work anniversary, {firstName}!','Opt-in only']),'Search milestone settings')) : ''}
    ${view.value==='hr'?panel('Scheduled greetings',table(['Employee','Milestone','Local send time','Site time zone','Delivery key','Status'],scheduled,'Search greetings',5),
      'Annual delivery preview. Each employee, milestone and year has one delivery key. No emails are sent by this prototype.'):''}</div>`;
}
function skills() {
  const records = [
    ['AR','Calibration fundamentals','Competent','15 Jun 2027'],['AR','Workplace Health and Safety','Refresher due','18 Dec 2026'],
    ['JS','Privacy and Data Protection','Refresher due','22 Dec 2026'],['JC','Code of Conduct','Assigned','31 Dec 2026']
  ].filter(([id])=>inScope(staff[id].site)&&(view.value!=='employee'||id==='AR'));
  return `<div class="module-stack">${trainingPanel()}
    ${panel('Skills and certification matrix',table(['Employee ID','Employee','Skill','Status','Review / expiry'],records.map(([id,...details])=>[`HR-${id}`,staff[id].name,...details]),'Search skills and certificates',3),
      'Fictional records. Staff Training owns live catalogue, quizzes, completions and certificates.')}
    ${panel('Training assignments',table(['Course','Audience','Assigned site','Due date'],due.filter(item=>inScope(item.site)).map(item=>[item.course,'New starters and refresher learners',siteName(item.site),shortDate(item.date,true)]),'Search training assignments'),
      `<a class="text-link" href="${signedInTraining()}">Open Staff Training</a>`)}</div>`;
}
function lifecycle() {
  const tasks = [
    ['sydney','Service Coordinator','New starter','Safety induction','Learning team','Due 18 Dec'],
    ['newcastle','Service Technician','New starter','Equipment and account setup','IT and site lead','In progress'],
    ['brisbane','Field Technician','Leaver','Asset return and access removal','IT and manager','Pending'],
    ['sydney','Calibration Technician','Leaver','Handover and exit interview','Manager and HR','Scheduled']
  ];
  return panel('Onboarding & offboarding checklists',table(['Company','Site','Role','Workflow','Task','Owner','Status'],
    tasks.filter(([id])=>inScope(id)).map(([id,...task])=>[siteCompany(id),siteName(id),...task]),'Search onboarding and offboarding tasks',6));
}
function reports() {
  const data = workforce(reportYear,reportDepartment);
  const current = data.turnover.at(-1);
  const prior = data.turnover.at(-2);
  const change = prior?.rate!=null&&current.rate!=null ? movement(current.rate-prior.rate,'points') : 'Prior-year turnover unavailable';
  const activity = reportYear===2026&&!reportDepartment
    ? panel('Operational indicators',table(['Site','Approved absences in December','Training due','Open vacancies'],scopedSites().map(location=>[
       location.name,approvedLeave().filter(([id,start])=>staff[id].site===location.id&&start.startsWith('2026-12')).length,
       due.filter(item=>item.site===location.id).length,
       jobVacancies.filter(([id,,,,stage])=>id===location.id&&stage!=='Offer accepted').length
      ]),'Search operational indicators'),'December 2026 demo snapshot. Absences count approved bookings, and training due counts assignments.') : '';
  return `<div class="module-stack"><div class="report-filters">
    <label>Department<select id="report-department">
      <option value="">All departments</option>
      <option value="operations"${reportDepartment==='operations'?' selected':''}>Operations</option>
      <option value="other"${reportDepartment==='other'?' selected':''}>Other departments</option>
    </select></label>
    <label>Through year<select id="report-year">${years.map(year=>`<option${year===reportYear?' selected':''}>${year}</option>`).join('')}</select></label>
    </div><div class="module-columns">
    ${metric('Active headcount',data.active,'people',movement(data.growth),data.growth === null || data.growth < 0)}
    ${metric('Prior-year headcount',data.prior ?? 'Unavailable','people',`14 December ${reportYear - 1}`,true)}
    ${metric('Annual turnover',percent(current.rate),'refresh',change,true)}
    ${metric('Group exits',current.exits,'people',`Through 14 December ${reportYear}`,true)}</div>
    ${turnoverChart(data.turnover)}
    ${panel('Reporting periods',table(['Year','Hires','Group exits','Average active headcount','Turnover'],
      data.turnover.map(row=>[row.year,row.hires,row.exits,row.average,percent(row.rate)]),'Search reporting periods'),
    'Turnover counts group exits divided by average active headcount. Internal transfers stay separate from exits. Headcount compares 14 December snapshots. Sample records begin in 2024.')}
    ${activity}
    ${panel('Data coverage',table(['Dataset','Available history'],[
      ['Headcount snapshots and turnover inputs','14 December 2024–2026'],['Leave, training and recruitment indicators','December 2026 sample'],
      ['Monthly headcount and dated hire / exit history','Not yet captured in the demo'],['Training completion and skills reporting','Requires a verified Staff Training employee-ID mapping']
    ]))}</div>`;
}
function policies() {
  const policies = [['conduct-3','Code of conduct','All companies','3.0'],
    ...scopedSites().map(location=>[`site-${location.id}-2.1`,'Site safety procedures',location.name,'2.1'])];
  return `<div class="module-stack">${panel('Policy library', table(['Policy','Applies to','Version','Acknowledgement'],
    policies.map(([id,...row])=>[...row,view.value==='employee'?
      (demo.acknowledgements.includes(id)?'Acknowledged':`<button type="button" class="action-link" data-policy="${id}">Acknowledge</button>`):
      (demo.acknowledgements.includes(id)?'1 recorded':'Required')]),'Search policies'))}
    ${panel('Licence and certification reminders',table(['Site','Reminder','Owner'],
      scopedSites().map(location=>[location.name,'Review certification expiry dates','Training coordinator'])))}</div>`;
}
function settings() {
  return `<div class="module-stack">${panel('Companies, sites & approvals',table(['Company','Site','Leave approval','Access scope'],
    scopedSites().map(location=>[siteCompany(location.id),location.name,'Reporting manager → HR for corrections','Company / site']),'Search companies and sites'))}
    ${panel('Group defaults & site overrides',table(['Area','Group default','Site override'],[
      ['Leave','Manager approval before calendar publication','Site holiday calendar'],['Reviews','Annual review cycle','Templates by role'],
      ['Access roles','HR, Manager, Employee','Company / site assignment']
    ]))}
    ${panel('Leave decision history',table(['Employee','Site','Dates','Decision','Recorded by'],demo.leave.filter(item=>
      item.status!=='Pending'&&inScope(staff[item.person].site)).map(item=>[staff[item.person].name,siteName(staff[item.person].site),
      `${shortDate(item.start,true)} – ${shortDate(item.end,true)}`,item.status,item.decidedBy||'Demo reviewer']),'Search decisions',3))}
    ${panel('Integrations',table(['System','Prototype status'],[
      ['Staff Training',`<a class="text-link" href="${trainingSite}">Open Administrator demo</a>`],
      ['Sign-in','Demo view switcher'],['Attendance / job management','Sample import'],['Payroll','Sample export'],['Email','Template preview']
    ]))}</div>`;
}

const screens = {overview,people,leave:timeAndLeave,performance,pay,recruitment,engagement,skills,lifecycle,reports,policies,settings};
const visibleModules = () => modules.filter(([, , , roles]) => roles.includes(view.value));
function render() {
  const [requested,detail] = location.hash.slice(2).split('/');
  const available = visibleModules();
  const page = available.find(([key]) => key === requested && key !== 'training') || available[0];
  const [key,label] = page;
  const homeTitle = {hr:'HR overview',manager:'Team overview',employee:'My HR'};
  $('#page-title').textContent = key === 'overview' ? homeTitle[view.value] : label;
  nav.innerHTML = navGroups.map(([heading,ids]) => {
    const links = ids.flatMap(id => available.filter(([module]) => module === id));
    if (!links.length) return '';
    return `<div class="nav-group"><p>${heading}</p>${links.map(([id,name,glyph]) =>
      `<a class="nav-link${id === 'training' ? ' nav-connected' : ''}" href="${id === 'training' ? signedInTraining() : `#/${id}`}"${key === id ? ' aria-current="page"' : ''}>
        ${icon(glyph)}<span>${id === 'training' ? 'Open Staff Training' : id === 'overview' && view.value === 'employee' ? 'My HR' : name}</span>${id === 'training' ? '<span class="external-arrow" aria-hidden="true">↗</span>' : ''}</a>`).join('')}</div>`;
  }).join('');
  content.innerHTML = `<p id="workflow-notice" class="workflow-notice" tabindex="-1" role="status"${workflowNotice?'':' hidden'}>${workflowNotice}</p>${screens[key](detail)}`;
}

document.querySelectorAll('[data-icon]').forEach(element => { element.innerHTML = icon(element.dataset.icon); });
company.addEventListener('change', () => { selectedLeaveDay = ''; updateFilters(); render(); });
site.addEventListener('change', () => { selectedLeaveDay = ''; render(); });
view.addEventListener('change', () => {
  workflowNotice = '';
  updateFilters(true);
  calendarMonth = new Date(snapshot.getFullYear(), snapshot.getMonth(), 1);
  selectedLeaveDay = '';
  history.replaceState(null, '', '#/overview');
  render();
});
content.addEventListener('click', event => {
  const policy = event.target.closest('[data-policy]');
  if (policy) {
    const id = policy.dataset.policy;
    if (view.value!=='employee'||demo.acknowledgements.includes(id)||
        (id!=='conduct-3'&&!scopedSites().some(location=>id===`site-${location.id}-2.1`))) return;
    demo.acknowledgements.push(id);
    saveDemo('Policy acknowledgement recorded.');
    return;
  }
  const decision = event.target.closest('[data-leave-request]');
  if (decision) {
    const request = demo.leave.find(item=>item.id===decision.dataset.leaveRequest);
    const status = decision.dataset.decision;
    if (view.value==='employee'||!request||!inScope(staff[request.person].site)||request.status!=='Pending'||!['Approved','Declined'].includes(status)) return;
    if (status==='Approved'&&request.person==='AR'&&request.type==='Annual leave'&&(request.days||1)>personalBalance()) {
      workflowNotice = 'This request exceeds the available annual leave balance.';
      render();
      $('#workflow-notice').focus();
      return;
    }
    request.status = status;
    request.decidedBy = view.value==='hr'?'HR demo':approvers[staff[request.person].site];
    saveDemo(status==='Approved'?'Leave approved. The dates are now on the shared calendar.':'Leave request declined.');
    return;
  }
  const absence = event.target.closest('[data-leave-day]');
  if (absence) {
    const day = absence.dataset.leaveDay;
    selectedLeaveDay = selectedLeaveDay === day ? '' : day;
    render();
    content.querySelector(`[data-leave-day="${day}"]`).focus();
    return;
  }
  const button = event.target.closest('[data-month]');
  if (!button) return;
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + Number(button.dataset.month), 1);
  selectedLeaveDay = '';
  render();
  content.querySelector(`[data-month="${button.dataset.month}"]`).focus();
});
content.addEventListener('submit', event => {
  const form = event.target;
  if (!['leave-request','review-request','birthday-preference'].includes(form.id)) return;
  event.preventDefault();
  if (view.value!=='employee') return;
  const data = new FormData(form);
  if (form.id==='birthday-preference') {
    demo.birthdayOptIn = data.has('opt-in');
    saveDemo('Birthday recognition preference saved.');
    return;
  }
  const type = data.get('type');
  if (form.id==='review-request') {
    const date = data.get('date');
    if (!['Development review','Annual review'].includes(type)||!date||date<dateKey(snapshot)) return;
    if (demo.reviews.some(item=>item.type===type&&item.date===date)) {
      form.querySelector('.form-feedback').textContent = 'You already requested this review on that date.';
      return;
    }
    demo.reviews.push({type,date});
    saveDemo('Review request submitted.');
    return;
  }
  const start = data.get('start');
  const end = data.get('end');
  const feedback = form.querySelector('.form-feedback');
  if (!['Annual leave','Personal leave'].includes(type)||!start||!end||start<dateKey(snapshot)||end>'2027-01-31'||end<start) {
    feedback.textContent = 'Choose a valid start and end date within the demo period.';
    return;
  }
  const days = businessDays(start,end,staff.AR.site);
  if (!days||(type==='Annual leave'&&days>personalBalance())) {
    feedback.textContent = days?'This request exceeds your annual leave balance.':'The request must contain at least one working day.';
    return;
  }
  const overlaps = (from,through)=>from<=end&&through>=start;
  if (approvedLeave().some(([person,from,through])=>person==='AR'&&overlaps(from,through))||
      demo.leave.some(item=>item.person==='AR'&&item.status==='Pending'&&overlaps(item.start,item.end))) {
    feedback.textContent = 'You already have approved leave or a pending request for part of this period.';
    return;
  }
  demo.leave.push({id:`leave-${Date.now()}-${demo.leave.length}`,person:'AR',start,end,type,days,status:'Pending'});
  saveDemo('Leave request submitted for manager approval.');
});
function filterRecords(event) {
  if (!event.target.matches('[data-record-search], [data-record-status]')) return;
  const list = event.target.closest('[data-record-list]');
  const terms = list.querySelector('[data-record-search]').value.trim().toLowerCase().split(/\s+/);
  const status = list.querySelector('[data-record-status]')?.value;
  let count = 0;
  for (const row of list.querySelectorAll('tbody tr')) {
    const text = [...row.cells].map(cell => cell.textContent).join(' ').toLowerCase();
    row.hidden = (status && row.dataset.status !== status) || !terms.every(term => text.includes(term));
    if (!row.hidden) count++;
  }
  list.querySelector('[data-record-empty]').hidden = count > 0;
  list.querySelector('.record-count').textContent = `${count} ${count===1 ? 'record' : 'records'}`;
}
content.addEventListener('input', filterRecords);
content.addEventListener('change', event => {
  filterRecords(event);
  if (event.target.id === 'report-department') reportDepartment = event.target.value;
  else if (event.target.id === 'report-year') reportYear = Number(event.target.value);
  else return;
  render();
  document.getElementById(event.target.id).focus();
});
const workspaceToggle = $('.workspace-toggle');
workspaceToggle.addEventListener('click', () => {
  workspaceToggle.setAttribute('aria-expanded', String(workspaceToggle.getAttribute('aria-expanded') === 'false'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && workspaceToggle.getAttribute('aria-expanded') === 'true' && matchMedia('(max-width: 760px)').matches) {
    workspaceToggle.setAttribute('aria-expanded','false');
    workspaceToggle.focus({preventScroll:true});
  }
});
nav.addEventListener('click', event => {
  if (event.target.closest('a') && matchMedia('(max-width: 760px)').matches) {
    workspaceToggle.setAttribute('aria-expanded','false');
    $('#page-title').focus({preventScroll:true});
  }
});
addEventListener('hashchange', () => { workflowNotice = ''; render(); });
updateFilters();
render();
