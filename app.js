// BC Healthcare Community — Shared App Logic

// ── ISSUE WALL MOCK DATA ─────────────────────────────────────
const ISSUES = [
  { id:1, type:'ED Closure', community:'Dawson Creek', time:'2h ago', text:'ED was closed again last night from 11pm–6am. Had to drive my father 88km to Fort St. John. He is 78 with a heart condition.', role:'Resident', upvotes:47, status:'active', urgent:true },
  { id:2, type:'No Family Doctor', community:'Chetwynd', time:'5h ago', text:'Our family has been without a GP for 14 months. My daughter has a chronic condition requiring regular monitoring. We drive to DC every time.', role:'Parent', upvotes:38, status:'active', urgent:false },
  { id:3, type:'Staffing Shortage', community:'Fort St. John', time:'8h ago', text:'I am a locum physician. I covered 3 shifts this week because there are no permanent docs. The hospital is running on fumes. The housing situation is impossible.', role:'Healthcare Worker', upvotes:62, status:'active', urgent:true },
  { id:4, type:'Wait Times', community:'Prince George', time:'1d ago', text:'Waited 9 hours in emergency with chest pain. Left without being seen. Drove home. This is not acceptable for anyone but especially terrifying for rural patients.', role:'Patient', upvotes:91, status:'active', urgent:true },
  { id:5, type:'Mental Health', community:'Tumbler Ridge', time:'1d ago', text:'There is no psychiatrist within 200km. Youth mental health services in our community are essentially zero. I watch young people fall through cracks with nowhere to turn.', role:'Social Worker', upvotes:55, status:'active', urgent:false },
  { id:6, type:'Housing Barrier', community:'Smithers', time:'2d ago', text:'I am a nurse who accepted a position here. Arrived to find nothing available to rent. I am living out of a hotel at $180/night while Northern Health reimburses $80. I will likely leave.', role:'Healthcare Worker', upvotes:44, status:'active', urgent:true },
  { id:7, type:'Infrastructure', community:'Williams Lake', time:'2d ago', text:'Our MRI machine has been down for 6 weeks. Patients requiring imaging are being sent to Kamloops or Vancouver. Some are simply not going.', role:'Physician', upvotes:73, status:'active', urgent:false },
  { id:8, type:'Access & Distance', community:'Hudson\'s Hope', time:'3d ago', text:'Winter road conditions make it genuinely life-threatening to drive to Dawson Creek in an emergency. We have no local options. Zero.', role:'Resident', upvotes:29, status:'active', urgent:false },
];

const STATS = {
  issues: 847,
  communities: 63,
  professionals: 124,
  volunteers: 312,
  letters: 891,
};

const ROLE_COLOURS = {
  'Resident':         '#2c5f3a',
  'Parent':           '#1d3d6e',
  'Healthcare Worker':'#c8a046',
  'Patient':          '#7a3a2a',
  'Physician':        '#c8a046',
  'Nurse':            '#c8a046',
  'Social Worker':    '#3a6e6e',
};

function roleBadge(role) {
  const colour = ROLE_COLOURS[role] || '#6b7268';
  const isHCP = ['Healthcare Worker','Physician','Nurse','Social Worker'].includes(role);
  return `<span style="background:${colour}22;border:1px solid ${colour}44;color:${colour};font-size:0.68rem;font-weight:700;letter-spacing:0.06em;padding:0.15rem 0.55rem;border-radius:100px;">${isHCP ? '🏥 ' : ''}${role}</span>`;
}

function renderIssues(issues, containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = issues.map(issue => `
    <div class="issue-item ${issue.urgent ? 'urgent' : ''}" data-id="${issue.id}">
      <div class="ii-left">
        <div class="ii-upvotes" onclick="upvote(${issue.id}, this)">
          <span class="ii-count">${issue.upvotes}</span>
          <span class="ii-label">▲</span>
        </div>
      </div>
      <div class="ii-body">
        <div class="ii-meta">
          <span class="ii-type">${issue.urgent ? '🔴 ' : ''}${issue.type}</span>
          <span class="ii-location">📍 ${issue.community}</span>
          <span class="ii-time">${issue.time}</span>
          ${roleBadge(issue.role)}
        </div>
        <p class="ii-text">"${issue.text}"</p>
        <div class="ii-actions">
          <button class="ii-btn" onclick="solidarity(this)">❤️ I've experienced this too</button>
          <button class="ii-btn">💬 Add your story</button>
          <button class="ii-btn">📤 Share</button>
        </div>
      </div>
    </div>
  `).join('');
}

function upvote(id, el) {
  const countEl = el.querySelector('.ii-count');
  countEl.textContent = parseInt(countEl.textContent) + 1;
  el.style.color = 'var(--gold)';
}

function solidarity(btn) {
  btn.textContent = '❤️ You and others';
  btn.style.color = 'var(--red)';
}

// ── COUNTER ANIMATION ────────────────────────────────────────
function animateCount(el, target, duration=1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString() + (el.dataset.suffix || '');
    if (start >= target) clearInterval(timer);
  }, 16);
}

function initCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCount(el, target);
        obs.disconnect();
      }
    });
    obs.observe(el);
  });
}

// ── FILTER TABS ──────────────────────────────────────────────
function initFilterTabs(containerId, issueContainerId) {
  const tabs = document.querySelectorAll(`#${containerId} .filter-tab`);
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      const filtered = filter === 'all' ? ISSUES : ISSUES.filter(i =>
        filter === 'urgent' ? i.urgent :
        filter === 'hcp' ? ['Healthcare Worker','Physician','Nurse','Social Worker'].includes(i.role) :
        i.type.toLowerCase().includes(filter)
      );
      renderIssues(filtered, issueContainerId);
    });
  });
}

// ── FORM SUBMISSION (mock) ────────────────────────────────────
function handleSubmit(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    btn.textContent = '✓ Submitted — Thank you';
    btn.style.background = 'var(--green, #1e8449)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Submit Another';
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
  if (document.getElementById('issue-wall')) {
    renderIssues(ISSUES, 'issue-wall');
    initFilterTabs('filter-bar', 'issue-wall');
  }
  handleSubmit('community-form');
  handleSubmit('professional-form');
  handleSubmit('volunteer-form');
});
