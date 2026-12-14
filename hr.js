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
  ['lifecycle','Onboarding & Offboarding','check',['hr','manager']],
  ['reports','Reports','report',['hr']],
  ['policies','Policies','report',['hr','manager','employee']],
  ['settings','Settings','settings',['hr']]
];
const navGroups = [
  ['Workspace',['overview','people','leave','performance']],
  ['People operations',['pay','recruitment','engagement','lifecycle']],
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
    operations:{headcount:[70,76,83],average:[69,77,84],exits:[9,11,10]}},
  {id:'newcastle', company:'ciscal', name:'Newcastle', headcount:[58,62,68], average:[58,61,69], exits:[8,10,9],
    operations:{headcount:[39,41,46],average:[38,41,46],exits:[5,7,6]}},
  {id:'brisbane', company:'harbour', name:'Brisbane', headcount:[44,48,52], average:[44,45,52], exits:[8,7,7],
    operations:{headcount:[25,28,31],average:[25,27,31],exits:[5,4,4]}}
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
];
const milestones = [
  {person:'TR',date:'2026-12-15',label:'Work anniversary · 5 years',icon:'star'},
  {person:'MB',date:'2026-12-20',label:'Work anniversary · 10 years',icon:'star'},
  {person:'JC',date:'2026-12-28',label:'Birthday',icon:'cake'}
];
const due = [
  {course:'Workplace Health and Safety',date:'2026-12-18',site:'sydney'},
  {course:'Privacy and Data Protection',date:'2026-12-22',site:'newcastle'},
  {course:'Code of Conduct',date:'2026-12-31',site:'brisbane'}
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
function table(headers, rows) {
  if (!rows.length) return '<p class="empty-state">No sample records match this view.</p>';
  return `<div class="table-wrap" role="region" aria-label="HR table" tabindex="0"><table><thead><tr>${headers.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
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
    return {year,exits,average,rate:average ? 100 * exits / average : null};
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
  const entries = leave.filter(([id]) => inScope(staff[id].site));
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
  const items = milestones.filter(item => inScope(staff[item.person].site) && item.date >= dateKey(snapshot));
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
      ${metric('Leave balance','12 days','calendar')}${metric('Leave requests','1','check')}
      ${metric('Review requests','1','chart')}${metric('Training due','1','training')}
      </div><div class="overview-main">${personalTasks()}${trainingPanel()}</div>
      <div class="overview-bottom">${leaveCalendar()}${milestonePanel()}</div></div>`;
  }
  const data = workforce();
  const pending = requests.filter(([id,,status]) => inScope(staff[id].site) && status === 'Pending').length;
  const date = dateKey(snapshot);
  const away = leave.filter(([id,start,end]) => inScope(staff[id].site) && start <= date && end >= date).length;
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
  const rows = requests.filter(([id]) => inScope(staff[id].site) && (view.value !== 'employee' || id === 'AR'));
  return panel(view.value === 'employee' ? 'My leave requests' : 'Leave requests', table(
    ['Employee','Requested date','Status'], rows.map(([id,date,status]) => [staff[id].name,shortDate(date,true),status])));
}
function personalTasks() {
  return panel('My tasks', `<ul class="item-list">
    <li><a class="item" href="#/leave">${tile('calendar')}<div><strong>Request leave</strong><p>View balance and request status</p></div>${icon('right')}</a></li>
    <li><a class="item" href="#/performance">${tile('chart')}<div><strong>Request a review</strong><p>View review requests and released results</p></div>${icon('right')}</a></li>
    <li><a class="item" href="${signedInTraining()}">${tile('training')}<div><strong>Start training</strong><p>Open Staff Training</p></div>${icon('right')}</a></li>
    </ul>`);
}
function people() {
  const rows = Object.values(staff).filter(person => inScope(person.site));
  return panel('Employee directory', table(['Name','Company','Site','Department','Job title'], rows.map(person =>
    [person.name,siteCompany(person.site),siteName(person.site),person.department,person.job])), 'Fictional employee records for the selected companies and sites.');
}
function timeAndLeave() {
  const personal = view.value === 'employee';
  return `<div class="module-stack">${personal ? metric('My leave balance','12 days','calendar','As of 14 Dec 2026',true) : ''}
    ${personal ? panel('Request leave',`<div class="preview-fields"><label>Start date<input type="date"></label><label>End date<input type="date"></label>
      <label>Leave type<select><option>Annual leave</option><option>Personal leave</option></select></label></div>`,
      'Preview only. Requests are not submitted.') : ''}
    ${leaveCalendar()}${requestPanel()}
    ${personal ? '' : panel('Attendance & payroll handoff',table(['Site','Timesheet source','Approval status','Holiday calendar'],
      scopedSites().map(location => [location.name,'Job-system import','Sample period ready for review',`${location.name} site holidays`])))}</div>`;
}
function performance() {
  const reviews = [
    ['AR','2026 annual review','Requested','Manager review pending'],
    ['LM','2026 annual review','In review','Self-assessment submitted'],
    ['JS','2026 development review','Released','Development plan available'],
    ['JC','2026 annual review','Scheduled','Scheduled for 18 Dec 2026']
  ];
  const personal = view.value === 'employee';
  const rows = reviews.filter(([id]) => inScope(staff[id].site) && (!personal || id === 'AR'))
    .map(([id,...review]) => [staff[id].name,...review]);
  const releasedReview = panel('Released evaluation', '<p class="module-intro">2025 annual review for Alex Rivera.</p><p class="module-intro"><a class="text-link" download="alex-rivera-sample-evaluation.txt" href="data:text/plain;charset=utf-8,Sample%20evaluation%0AEmployee%3A%20Alex%20Rivera%0ACycle%3A%202025%20annual%20review%0AResult%3A%20Meets%20expectations%0AGoal%3A%20Complete%20refresher%20training.">Download sample result</a></p>');
  return `<div class="module-stack">${personal ? panel('Request a review',`<div class="preview-fields">
    <label>Review type<select><option>Development review</option><option>Annual review</option></select></label>
    <label>Preferred date<input type="date"></label></div>`,'Preview only. Requests are not submitted.') : ''}
    ${panel(personal ? 'My reviews' : 'Review cycle',table(['Employee','Review','Stage','Next step'],rows))}
  ${personal ? releasedReview : panel('Review templates',table(['Role template','Includes'],[['Operations','Self-assessment, manager evaluation, safety goals'],['Team lead','Team development goals and manager evaluation']]))}</div>`;
}
function pay() {
  const personal = view.value === 'employee';
  return `<div class="module-stack">${panel(personal ? 'My pay & benefits' : 'Pay review approvals',
    personal ? table(['Item','Sample status'],[['December payslip','Available in the payroll system'],['Health benefits','Enrolled'],['Employee assistance','Eligible']])
      : table(['Site','Pay change','Approval'],scopedSites().map(location => [location.name,'Annual salary and allowance review','Awaiting payroll sign-off'])),
    'Payroll calculates and issues pay. This preview uses fictional statuses.')}</div>`;
}
function recruitment() {
  const vacancies = [
    ['sydney','Calibration Technician','Interview','2 interviews scheduled'],
    ['newcastle','Service Technician','Offer approval','Hiring manager review'],
    ['brisbane','Quality Analyst','Vacancy approval','Headcount approval pending']
  ];
  return panel('Candidate pipeline', table(['Site','Vacancy','Stage','Next step'],vacancies.filter(([id])=>inScope(id)).map(([id,...row])=>[siteName(id),...row])));
}
function engagement() {
  return `<div class="module-stack">${milestonePanel()}
    ${panel('Announcements',table(['Title','Audience'],[['December safety update','All staff'],['2026 engagement survey','All staff']]))}
    ${view.value === 'hr' ? panel('Milestone email settings', table(['Company / Site','Time zone','Greeting templates','Public birthdays'],
      scopedSites().map(location=>[`${siteCompany(location.id)} / ${location.name}`,location.id==='brisbane'?'Australia/Brisbane':'Australia/Sydney',
        'Annual birthday and work anniversary','Opt-in only'])), 'Sample configuration. This prototype sends no email.') : ''}</div>`;
}
function lifecycle() {
  const tasks = [
    ['sydney','New starter','Safety induction','Learning team','Due 18 Dec'],
    ['newcastle','New starter','Equipment and account setup','IT and site lead','In progress'],
    ['brisbane','Leaver','Asset return and access removal','IT and manager','Pending'],
    ['sydney','Leaver','Handover and exit interview','Manager and HR','Scheduled']
  ];
  return panel('Onboarding & offboarding checklists',table(['Site','Workflow','Task','Owner','Status'],
    tasks.filter(([id])=>inScope(id)).map(([id,...task])=>[siteName(id),...task])));
}
function reports() {
  const data = workforce(reportYear,reportDepartment);
  return `<div class="module-stack"><div class="report-filters">
    <label>Department<select id="report-department">
      <option value="">All departments</option>
      <option value="operations"${reportDepartment==='operations'?' selected':''}>Operations</option>
      <option value="other"${reportDepartment==='other'?' selected':''}>Other departments</option>
    </select></label>
    <label>Through year<select id="report-year">${years.map(year=>`<option${year===reportYear?' selected':''}>${year}</option>`).join('')}</select></label>
    </div><div class="module-columns">
    ${metric('Active headcount',data.active,'people',movement(data.growth),data.growth === null || data.growth < 0)}
    ${metric('Prior-year headcount',data.prior ?? 'Unavailable','people',`14 December ${reportYear - 1}`,true)}</div>
    ${turnoverChart(data.turnover)}
    ${panel('Reporting periods',table(['Year','Exits','Average active headcount','Turnover'],
      data.turnover.map(row=>[row.year,row.exits,row.average,percent(row.rate)])),
    'Turnover counts group exits divided by average active headcount. Site transfers stay separate from exits. Headcount compares 14 December snapshots. Sample records begin in 2024.')}</div>`;
}
function policies() {
  return `<div class="module-stack">${panel('Policy library', table(['Policy','Applies to','Version','Acknowledgement'],
    [['Code of conduct','All companies','3.0','Required'],...scopedSites().map(location=>['Site safety procedures',location.name,'2.1','Required'])]))}
    ${panel('Licence and certification reminders',table(['Site','Reminder','Owner'],
      scopedSites().map(location=>[location.name,'Review certification expiry dates','Training coordinator'])))}</div>`;
}
function settings() {
  return `<div class="module-stack">${panel('Companies, sites & approvals',table(['Company','Site','Leave approval','Access scope'],
    scopedSites().map(location=>[siteCompany(location.id),location.name,'Reporting manager → HR for corrections','Company / site'])))}
    ${panel('Integrations',table(['System','Prototype status'],[
      ['Staff Training',`<a class="text-link" href="${trainingSite}">Open Administrator demo</a>`],
      ['Sign-in','Demo view switcher'],['Attendance / job management','Sample import'],['Payroll','Sample export'],['Email','Template preview']
    ]))}</div>`;
}

const screens = {overview,people,leave:timeAndLeave,performance,pay,recruitment,engagement,lifecycle,reports,policies,settings};
const visibleModules = () => modules.filter(([, , , roles]) => roles.includes(view.value));
function render() {
  const requested = location.hash.slice(2);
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
        ${icon(glyph)}<span>${id === 'overview' && view.value === 'employee' ? 'My HR' : name}</span>${id === 'training' ? '<span class="external-arrow" aria-hidden="true">↗</span>' : ''}</a>`).join('')}</div>`;
  }).join('');
  content.innerHTML = screens[key]();
}

document.querySelectorAll('[data-icon]').forEach(element => { element.innerHTML = icon(element.dataset.icon); });
company.addEventListener('change', () => { selectedLeaveDay = ''; updateFilters(); render(); });
site.addEventListener('change', () => { selectedLeaveDay = ''; render(); });
view.addEventListener('change', () => {
  updateFilters(true);
  calendarMonth = new Date(snapshot.getFullYear(), snapshot.getMonth(), 1);
  selectedLeaveDay = '';
  history.replaceState(null, '', '#/overview');
  render();
});
content.addEventListener('click', event => {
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
content.addEventListener('change', event => {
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
nav.addEventListener('click', event => {
  if (event.target.closest('a') && matchMedia('(max-width: 760px)').matches) {
    workspaceToggle.setAttribute('aria-expanded','false');
    $('#page-title').focus({preventScroll:true});
  }
});
addEventListener('hashchange', render);
updateFilters();
render();
