
const ALL_JOBS = [
  {
    id: 1, featured: true,
    title: "Frontend Developer Intern",
    company: "Stripe",
    initials: "ST", logoColor: "#635BFF", textColor: "#fff",
    location: "Remote", type: "internship", field: "tech",
    salary: "£20/hr", salaryNum: 20,
    tags: ["React", "TypeScript", "CSS"],
    posted: "2 days ago", experience: "no-exp",
    description: "Join our payments team and build the future of online commerce."
  },
  {
    id: 2, featured: true,
    title: "UX Design Intern",
    company: "Figma",
    initials: "FG", logoColor: "#F24E1E", textColor: "#fff",
    location: "London", type: "internship", field: "design",
    salary: "£18/hr", salaryNum: 18,
    tags: ["Figma", "User Research", "Prototyping"],
    posted: "3 days ago", experience: "no-exp",
    description: "Work directly with our product design team on real user flows."
  },
  {
    id: 3, featured: false,
    title: "Marketing Assistant",
    company: "Oatly",
    initials: "OT", logoColor: "#F5A623", textColor: "#fff",
    location: "Manchester", type: "part-time", field: "marketing",
    salary: "£12/hr", salaryNum: 12,
    tags: ["Social Media", "Copywriting", "Analytics"],
    posted: "1 week ago", experience: "no-exp",
    description: "Help us grow our brand across digital channels."
  },
  {
    id: 4, featured: false,
    title: "Junior Data Analyst",
    company: "Monzo",
    initials: "MZ", logoColor: "#FF4F57", textColor: "#fff",
    location: "London", type: "full-time", field: "finance",
    salary: "£28/hr", salaryNum: 28,
    tags: ["SQL", "Python", "Excel"],
    posted: "5 days ago", experience: "some-exp",
    description: "Analyse customer data to help shape product decisions at Monzo."
  },
  {
    id: 5, featured: false,
    title: "Content Writer",
    company: "Notion",
    initials: "NT", logoColor: "#1A1A1A", textColor: "#fff",
    location: "Remote", type: "part-time", field: "writing",
    salary: "£15/hr", salaryNum: 15,
    tags: ["SEO", "Blog Writing", "Research"],
    posted: "4 days ago", experience: "no-exp",
    description: "Create helpful content for Notion's growing user base worldwide."
  },
  {
    id: 6, featured: false,
    title: "Software Engineering Intern",
    company: "Revolut",
    initials: "RV", logoColor: "#0075EB", textColor: "#fff",
    location: "London", type: "internship", field: "tech",
    salary: "£22/hr", salaryNum: 22,
    tags: ["Python", "APIs", "Microservices"],
    posted: "1 day ago", experience: "some-exp",
    description: "Build scalable backend services used by millions of customers."
  },
  {
    id: 7, featured: false,
    title: "Graphic Design Intern",
    company: "Innocent",
    initials: "IN", logoColor: "#56AB2F", textColor: "#fff",
    location: "London", type: "internship", field: "design",
    salary: "£13/hr", salaryNum: 13,
    tags: ["Illustrator", "Photoshop", "Brand"],
    posted: "6 days ago", experience: "no-exp",
    description: "Bring our quirky brand to life across campaigns and packaging."
  },
  {
    id: 8, featured: false,
    title: "Finance Analyst Intern",
    company: "KPMG",
    initials: "KP", logoColor: "#00338D", textColor: "#fff",
    location: "Bangalore", type: "internship", field: "finance",
    salary: "₹25k/mo", salaryNum: 15,
    tags: ["Excel", "Financial Modelling", "PowerPoint"],
    posted: "2 weeks ago", experience: "no-exp",
    description: "Join our advisory division and work on real client projects."
  },
  {
    id: 9, featured: false,
    title: "Social Media Manager",
    company: "Ooni",
    initials: "ON", logoColor: "#E84030", textColor: "#fff",
    location: "Remote", type: "part-time", field: "marketing",
    salary: "£14/hr", salaryNum: 14,
    tags: ["Instagram", "TikTok", "Content"],
    posted: "3 days ago", experience: "no-exp",
    description: "Manage and grow Ooni's community across social platforms."
  },
  {
    id: 10, featured: false,
    title: "iOS Developer Intern",
    company: "Duolingo",
    initials: "DL", logoColor: "#58CC02", textColor: "#fff",
    location: "New York", type: "internship", field: "tech",
    salary: "$25/hr", salaryNum: 25,
    tags: ["Swift", "Xcode", "UIKit"],
    posted: "1 day ago", experience: "some-exp",
    description: "Work on features used by hundreds of millions of learners."
  },
  {
    id: 11, featured: false,
    title: "Technical Writer",
    company: "HashiCorp",
    initials: "HC", logoColor: "#7B42BC", textColor: "#fff",
    location: "Remote", type: "part-time", field: "writing",
    salary: "£16/hr", salaryNum: 16,
    tags: ["Markdown", "Docs", "API"],
    posted: "1 week ago", experience: "some-exp",
    description: "Help developers understand and use our developer tools."
  },
  {
    id: 12, featured: false,
    title: "Brand Marketing Intern",
    company: "Aldi",
    initials: "AL", logoColor: "#00529B", textColor: "#fff",
    location: "Manchester", type: "internship", field: "marketing",
    salary: "£12/hr", salaryNum: 12,
    tags: ["Brand", "Events", "Strategy"],
    posted: "4 days ago", experience: "no-exp",
    description: "Support campaigns across in-store, digital, and print."
  }
];
 
let activeTypeFilter = 'all';
let savedJobs = new Set();
let currentJobId = null;
 
function renderJobs(jobs) {
  const grid = document.getElementById('jobsGrid');
  const empty = document.getElementById('emptyState');
  document.getElementById('jobCountNum').textContent = jobs.length;
 
  if (jobs.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
 
  const typeBadge = (type) => {
    if (type === 'internship') return '<span class="type-badge badge-internship">Internship</span>';
    if (type === 'part-time') return '<span class="type-badge badge-parttime">Part-time</span>';
    if (type === 'full-time') return '<span class="type-badge badge-fulltime">Full-time</span>';
    return '';
  };
 
  const locationIcon = (loc) => loc.toLowerCase() === 'remote'
    ? '<span class="meta-item">🌐 Remote</span>'
    : `<span class="meta-item">📍 ${loc}</span>`;
 
  grid.innerHTML = jobs.map(j => `
    <div class="job-card${j.featured ? ' featured' : ''}" onclick="openApply(${j.id})">
      <div class="card-top">
        <div class="company-info">
          <div class="company-logo" style="background:${j.logoColor};color:${j.textColor}">${j.initials}</div>
          <div>
            <div class="job-title">${j.title}</div>
            <div class="company-name">${j.company}</div>
          </div>
        </div>
        <button class="bookmark-btn${savedJobs.has(j.id) ? ' saved' : ''}" onclick="toggleSave(event, ${j.id})" aria-label="Save job">
          ${savedJobs.has(j.id) ? '⭐' : '☆'}
        </button>
      </div>
      <div class="job-meta">
        ${locationIcon(j.location)}
        ${typeBadge(j.type)}
        ${j.experience === 'no-exp' ? '<span class="meta-item" style="color:#166534">✅ No exp needed</span>' : ''}
      </div>
      <div class="tags">
        ${j.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="card-bottom">
        <span class="salary">${j.salary}</span>
        <span class="posted-time">Posted ${j.posted}</span>
      </div>
    </div>
  `).join('');
}
 
function filterJobs() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const location = document.getElementById('locationFilter').value.toLowerCase();
  const maxSalary = parseInt(document.getElementById('salaryRange').value);
 
  const checkedTypes = [...document.querySelectorAll('.type-check:checked')].map(c => c.value);
  const checkedFields = [...document.querySelectorAll('.field-check:checked')].map(c => c.value);
  const checkedExp = [...document.querySelectorAll('.exp-check:checked')].map(c => c.value);
 
  let filtered = ALL_JOBS.filter(j => {
    const matchQuery = !query || j.title.toLowerCase().includes(query) || j.company.toLowerCase().includes(query) || j.tags.some(t => t.toLowerCase().includes(query));
    const matchLoc = !location || j.location.toLowerCase().includes(location);
    const matchType = activeTypeFilter === 'all' ? true : (activeTypeFilter === 'remote' ? j.location.toLowerCase() === 'remote' : j.type === activeTypeFilter);
    const matchCheckedTypes = checkedTypes.length === 0 || checkedTypes.includes(j.type);
    const matchField = checkedFields.length === 0 || checkedFields.includes(j.field);
    const matchSalary = maxSalary === 50 || j.salaryNum <= maxSalary;
    const matchExp = checkedExp.length === 0 || checkedExp.includes(j.experience);
    return matchQuery && matchLoc && matchType && matchCheckedTypes && matchField && matchSalary && matchExp;
  });
 
  renderJobs(filtered);
}
 
function filterByType(type, el) {
  activeTypeFilter = type;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  filterJobs();
}
 
function sortJobs(by) {
  const query = document.getElementById('searchInput').value.toLowerCase();
  let jobs = [...ALL_JOBS].filter(j =>
    !query || j.title.toLowerCase().includes(query) || j.company.toLowerCase().includes(query)
  );
  if (by === 'salary') jobs.sort((a,b) => b.salaryNum - a.salaryNum);
  else if (by === 'featured') jobs.sort((a,b) => b.featured - a.featured);
  renderJobs(jobs);
}
 
function updateSalary(el) {
  document.getElementById('salaryVal').textContent = parseInt(el.value) === 50 ? 'Any' : '£' + el.value + '/hr';
}
 
function toggleSave(e, id) {
  e.stopPropagation();
  if (savedJobs.has(id)) { savedJobs.delete(id); showToast('Removed from saved jobs'); }
  else { savedJobs.add(id); showToast('⭐ Job saved!'); }
  filterJobs();
}
 
function showTab(tab) {
  if (tab === 'saved') {
    if (savedJobs.size === 0) { showToast('No saved jobs yet. Click ☆ to save one!'); return; }
    renderJobs(ALL_JOBS.filter(j => savedJobs.has(j.id)));
    document.getElementById('jobCountLabel').textContent = 'saved jobs';
  }
}
 
function openApply(id) {
  currentJobId = id;
  const j = ALL_JOBS.find(j => j.id === id);
  document.getElementById('modalTitle').textContent = `Apply — ${j.title}`;
  document.getElementById('modalSubtitle').textContent = `${j.company} · ${j.location} · ${j.salary}`;
  document.getElementById('applyModal').classList.add('open');
}
 
function closeModal() {
  document.getElementById('applyModal').classList.remove('open');
}
 
function submitApplication() {
  const name = document.querySelector('.modal input[type="text"]').value.trim();
  const email = document.querySelector('.modal input[type="email"]').value.trim();
  if (!name || !email) { showToast('Please fill in your name and email.'); return; }
  closeModal();
  showToast('🎉 Application sent! Good luck!');
}
 
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}
 
document.getElementById('applyModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
 
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
 
renderJobs(ALL_JOBS);