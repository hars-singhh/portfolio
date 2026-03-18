// ---- CONFIG KEY ----
const CONFIG_KEY = 'portfolioConfig';


// ---- DEFAULT CONFIG ----
const defaultConfig = {
   name: 'Hars Singh',
  role: 'Backend Developer',      // or 'Full Stack Developer'
  heroImage: 'image/Portfolio_image.jpeg',
  aboutText: '...',
  contact: { email: '...', location: '...' },
  phone: '+91 ...',
  socials: {
    instagram: 'https://instagram.com/...',
    facebook: 'https://facebook.com/...',
    twitter: 'https://twitter.com/...',
    linkedin: 'https://linkedin.com/in/...'
  },
  aboutText: 'Passionate Backend Developer from Kolkata, West Bengal, specializing in Java Spring Boot, MySQL, and scalable REST APIs.',
  skills: [
    { name: 'Java / Spring Boot', progress: 95, icon: '⚙️' },
    { name: 'MySQL', progress: 90, icon: '🗄️' },
    { name: 'Hibernate / JPA', progress: 88, icon: '🔗' },
    { name: 'Maven', progress: 85, icon: '📦' },
    { name: 'DSA', progress: 92, icon: '🧠' }
  ],
  experience: [
    {
      date: '2024 – Present',
      title: 'Freelance Backend Developer',
      desc: 'Building RESTful services and microservices using Spring Boot, Hibernate and MySQL with a focus on performance and clean architecture.',
      link: ''
    }
  ],
  projects: [
    {
      title: 'Sample Backend API',
      time: '2024',
      desc: 'REST API with Spring Boot, JWT security and MySQL.',
      link: 'https://github.com/example'
    }
  ],
  stats: {
    clients: 5,
    projectsOverride: null,
    years: 3
  },
  contact: {
    email: 'hars@example.com',
    location: 'Kolkata, West Bengal'
  },
  education: [
    { degree: 'B.Tech Computer Science', institution: 'XYZ University', year: '2020–2024' }
  ],
  languages: [
    { name: 'English', level: 'Advanced' },
    { name: 'Hindi', level: 'Native' },
    { name: 'Bengali', level: 'Native' }
  ],
  phone: '+91 9876543210',
  termsHTML: '<h1>Terms & Conditions</h1><p>Put your terms here...</p>',
  privacyHTML: '<h1>Privacy Policy</h1><p>Put your privacy policy here...</p>'
};


// ---- HELPERS ----
function loadConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return structuredClone(defaultConfig);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(defaultConfig), ...parsed };
  } catch (e) {
    console.error('Error loading config', e);
    return structuredClone(defaultConfig);
  }
}

function saveConfig(config) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

// 🔥 CONTACT MESSAGES HELPERS
function loadMessages() {
  try {
    return JSON.parse(localStorage.getItem('contactMessages') || '[]');
  } catch (e) {
    return [];
  }
}

function saveMessages(messages) {
  localStorage.setItem('contactMessages', JSON.stringify(messages));
}


// ---- TOASTS ----
function showToast(message, type = 'success') {
  const container = document.getElementById('admin-toasts');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `admin-toast admin-toast-${type}`;
  toast.innerHTML = `
    <div class="admin-toast-icon">
      <i class="fas ${type === 'error' ? 'fa-circle-xmark' : 'fa-circle-check'}"></i>
    </div>
    <div class="admin-toast-body">
      <div class="admin-toast-title">${type === 'error' ? 'Action Failed' : 'Action Successful'}</div>
      <div class="admin-toast-text">${message}</div>
    </div>
    <button class="admin-toast-close"><i class="fas fa-xmark"></i></button>
  `;
  container.appendChild(toast);

  const remove = () => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 220);
  };

  toast.querySelector('.admin-toast-close').addEventListener('click', remove);
  setTimeout(remove, 3500);
}


// ---- GLOBAL STATE ----
let config = loadConfig();


// ---- DOM REFS ----
const aboutTextarea = document.getElementById('about-text');
const skillsListEl = document.getElementById('skills-list');
const newSkillName = document.getElementById('new-skill-name');
const newSkillProgress = document.getElementById('new-skill-progress');
const newSkillIcon = document.getElementById('new-skill-icon');

const experienceListEl = document.getElementById('experience-list');
const newExpDate = document.getElementById('new-exp-date');
const newExpTitle = document.getElementById('new-exp-title');
const newExpDesc = document.getElementById('new-exp-desc');
const newExpLink = document.getElementById('new-exp-link');

const projectsListEl = document.getElementById('projects-list');
const newProjectTitle = document.getElementById('new-project-title');
const newProjectTime = document.getElementById('new-project-time');
const newProjectDesc = document.getElementById('new-project-desc');
const newProjectLink = document.getElementById('new-project-link');

const clientsCountInput = document.getElementById('clients-count');
const projectsCountInput = document.getElementById('projects-count');
const yearsExpInput = document.getElementById('years-exp');

const educationListEl = document.getElementById('education-list');
const newEduDegree = document.getElementById('new-edu-degree');
const newEduInstitution = document.getElementById('new-edu-institution');
const newEduYear = document.getElementById('new-edu-year');

const languagesListEl = document.getElementById('languages-list');
const newLangName = document.getElementById('new-lang-name');
const newLangLevel = document.getElementById('new-lang-level');

const contactEmail = document.getElementById('contact-email');
const contactLocation = document.getElementById('contact-location');
const contactPhone = document.getElementById('contact-phone');

// 🔥 MESSAGES DOM REF
const messagesListEl = document.getElementById('messages-list');

const sectionTitleEl = document.getElementById('current-section-title');

// ---- HERO & SOCIALS DOM REFS ----
const heroNameInput = document.getElementById('hero-name');
const heroRoleInput = document.getElementById('hero-role');
const heroImageInput = document.getElementById('hero-image');
const matrixTextInput = document.getElementById('matrix-text');

const socialInstagram = document.getElementById('social-instagram');
const socialFacebook = document.getElementById('social-facebook');
const socialTwitter = document.getElementById('social-twitter');
const socialLinkedIn = document.getElementById('social-linkedin');

// ---- LEGAL / TERMS DOM REFS ----
const termsTextarea = document.getElementById('terms-html');
const privacyTextarea = document.getElementById('privacy-html');
const previewTermsBtn = document.getElementById('preview-terms-btn');
const previewPrivacyBtn = document.getElementById('preview-privacy-btn');


// ---- RENDER FUNCTIONS ----
function renderAbout() {
  if (aboutTextarea) {
    aboutTextarea.value = config.aboutText || '';
  }
}

function renderSkills() {
  if (!skillsListEl) return;
  skillsListEl.innerHTML = '';
  config.skills.forEach((skill, index) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.innerHTML = `
      <div class="skill-card-header">
        <div class="skill-card-title">
          <span class="icon">${skill.icon || '⚙️'}</span>
          <input type="text" value="${skill.name}" data-index="${index}" class="skill-name-input"/>
        </div>
        <button class="skill-remove" data-index="${index}"><i class="fas fa-trash"></i></button>
      </div>
      <div class="skill-progress-row">
        <input type="number" min="0" max="100" value="${skill.progress}" data-index="${index}" class="skill-progress-input"/>
        <span>%</span>
        <select data-index="${index}" class="skill-icon-select">
          <option ${skill.icon === '⚙️' ? 'selected' : ''}>⚙️</option>
          <option ${skill.icon === '🗄️' ? 'selected' : ''}>🗄️</option>
          <option ${skill.icon === '📦' ? 'selected' : ''}>📦</option>
          <option ${skill.icon === '🔗' ? 'selected' : ''}>🔗</option>
          <option ${skill.icon === '🧠' ? 'selected' : ''}>🧠</option>
        </select>
      </div>
    `;
    skillsListEl.appendChild(card);
  });
}

function renderExperience() {
  if (!experienceListEl) return;
  experienceListEl.innerHTML = '';
  config.experience.forEach((exp, index) => {
    const div = document.createElement('div');
    div.className = 'experience-item-admin';
    div.innerHTML = `
      <div>
        <input type="text" value="${exp.date}" data-index="${index}" class="exp-date-input" placeholder="Date">
        <input type="text" value="${exp.title}" data-index="${index}" class="exp-title-input" placeholder="Title" style="margin-top:0.6rem;">
        <input type="text" value="${exp.link || ''}" data-index="${index}" class="exp-link-input" placeholder="Website / Company link (optional)" style="margin-top:0.6rem;">
      </div>
      <div>
        <textarea data-index="${index}" class="exp-desc-input" placeholder="Description">${exp.desc}</textarea>
      </div>
      <button class="experience-remove" data-index="${index}">
        <i class="fas fa-trash"></i> Remove
      </button>
    `;
    experienceListEl.appendChild(div);
  });
}

function renderProjects() {
  if (!projectsListEl) return;
  projectsListEl.innerHTML = '';
  config.projects.forEach((p, index) => {
    const div = document.createElement('div');
    div.className = 'experience-item-admin';
    div.innerHTML = `
      <div>
        <input type="text" value="${p.time}" data-index="${index}" class="project-time-input" placeholder="Time / Year">
        <input type="text" value="${p.title}" data-index="${index}" class="project-title-input" placeholder="Title" style="margin-top:0.6rem;">
        <input type="text" value="${p.link || ''}" data-index="${index}" class="project-link-input" placeholder="Project link" style="margin-top:0.6rem;">
      </div>
      <div>
        <textarea data-index="${index}" class="project-desc-input" placeholder="Description">${p.desc}</textarea>
      </div>
      <button class="experience-remove" data-index="${index}">
        <i class="fas fa-trash"></i> Remove
      </button>
    `;
    projectsListEl.appendChild(div);
  });
}

function renderStats() {
  if (clientsCountInput) {
    clientsCountInput.value = config.stats?.clients ?? '';
  }
  if (projectsCountInput) {
    projectsCountInput.value = config.stats?.projectsOverride ?? '';
  }
  if (yearsExpInput) {
    yearsExpInput.value = config.stats?.years ?? '';
  }
}

function renderEducation() {
  if (!educationListEl) return;
  educationListEl.innerHTML = '';
  config.education.forEach((ed, index) => {
    const div = document.createElement('div');
    div.className = 'experience-item-admin';
    div.innerHTML = `
      <input type="text" class="edu-degree-input" data-index="${index}" value="${ed.degree}" placeholder="Degree">
      <input type="text" class="edu-inst-input" data-index="${index}" value="${ed.institution}" placeholder="Institution" style="margin-top:0.5rem;">
      <input type="text" class="edu-year-input" data-index="${index}" value="${ed.year}" placeholder="Year" style="margin-top:0.5rem;">
      <button class="experience-remove" data-index="${index}">
        <i class="fas fa-trash"></i> Remove
      </button>
    `;
    educationListEl.appendChild(div);
  });
}

function renderLanguages() {
  if (!languagesListEl) return;
  languagesListEl.innerHTML = '';
  config.languages.forEach((l, index) => {
    const div = document.createElement('div');
    div.className = 'experience-item-admin';
    div.innerHTML = `
      <input type="text" class="lang-name-input" data-index="${index}" value="${l.name}" placeholder="Language">
      <select class="lang-level-input" data-index="${index}" style="margin-top:0.5rem;">
        <option value="Basic" ${l.level === 'Basic' ? 'selected' : ''}>Basic</option>
        <option value="Intermediate" ${l.level === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
        <option value="Advanced" ${l.level === 'Advanced' ? 'selected' : ''}>Advanced</option>
        <option value="Native" ${l.level === 'Native' ? 'selected' : ''}>Native</option>
      </select>
      <button class="experience-remove" data-index="${index}">
        <i class="fas fa-trash"></i> Remove
      </button>
    `;
    languagesListEl.appendChild(div);
  });
}

function renderContact() {
  if (contactEmail) contactEmail.value = config.contact.email || '';
  if (contactLocation) contactLocation.value = config.contact.location || '';
  if (contactPhone) contactPhone.value = config.phone || '';
}

// ---- HERO RENDER ----
function renderHero() {
  if (heroNameInput) heroNameInput.value = config.name || '';
  if (heroRoleInput) heroRoleInput.value = config.role || '';
  if (heroImageInput) heroImageInput.value = config.heroImage || '';
  if (matrixTextInput) matrixTextInput.value = config.matrixText || '';

  const socials = config.socials || {};
  if (socialInstagram) socialInstagram.value = socials.instagram || '';
  if (socialFacebook) socialFacebook.value = socials.facebook || '';
  if (socialTwitter) socialTwitter.value = socials.twitter || '';
  if (socialLinkedIn) socialLinkedIn.value = socials.linkedin || '';
}

// ---- LEGAL RENDER ----
function renderLegal() {
  if (termsTextarea) termsTextarea.value = config.termsHTML || '';
  if (privacyTextarea) privacyTextarea.value = config.privacyHTML || '';
}

// 🔥 RENDER CONTACT MESSAGES
function renderMessages() {
  if (!messagesListEl) return;
  const messages = loadMessages();
  messagesListEl.innerHTML = messages.length
    ? messages.map((msg, index) => `
      <div class="message-item glassmorphism" style="padding: 15px; margin-bottom: 10px; border-left: 4px solid #00f5ff; border-radius: 8px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
          <div>
            <strong style="color: #00f5ff;">${msg.name}</strong> 
            <span style="color: #666; font-size: 13px;">&lt;${msg.email}&gt;</span>
          </div>
          <div style="font-size: 12px; opacity: 0.8; text-align: right;">
            ${new Date(msg.date).toLocaleString()}
          </div>
        </div>
        <p style="margin: 10px 0 12px 0; white-space: pre-wrap; line-height: 1.5; background: rgba(0,245,255,0.1); padding: 10px; border-radius: 6px; border-left: 3px solid #00f5ff;">
          ${msg.message}
        </p>
        <button class="btn-danger" style="padding: 6px 12px; font-size: 12px; float: right;" onclick="deleteMessage(${index})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
    `).join('')
    : '<div style="text-align: center; padding: 40px; color: #666;"><i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 15px; opacity: 0.5;"></i><p>No messages yet.</p></div>';
}


// ---- INIT RENDER ----
renderAbout();
renderSkills();
renderExperience();
renderProjects();
renderStats();
renderEducation();
renderLanguages();
renderHero();
renderLegal();
renderContact();
renderMessages();


// ---- LIVE BINDING ----
if (aboutTextarea) {
  aboutTextarea.addEventListener('input', () => {
    config.aboutText = aboutTextarea.value;
  });
}

// ---- HERO & SOCIALS LIVE BINDINGS ----
if (heroNameInput) {
  heroNameInput.addEventListener('input', () => {
    config.name = heroNameInput.value;
  });
}
if (heroRoleInput) {
  heroRoleInput.addEventListener('input', () => {
    config.role = heroRoleInput.value;
  });
}
if (heroImageInput) {
  heroImageInput.addEventListener('input', () => {
    config.heroImage = heroImageInput.value;
  });
}
if (matrixTextInput) {
  matrixTextInput.addEventListener('input', () => {
    config.matrixText = matrixTextInput.value;
  });
}

if (socialInstagram) {
  socialInstagram.addEventListener('input', () => {
    config.socials = config.socials || {};
    config.socials.instagram = socialInstagram.value;
  });
}
if (socialFacebook) {
  socialFacebook.addEventListener('input', () => {
    config.socials = config.socials || {};
    config.socials.facebook = socialFacebook.value;
  });
}
if (socialTwitter) {
  socialTwitter.addEventListener('input', () => {
    config.socials = config.socials || {};
    config.socials.twitter = socialTwitter.value;
  });
}
if (socialLinkedIn) {
  socialLinkedIn.addEventListener('input', () => {
    config.socials = config.socials || {};
    config.socials.linkedin = socialLinkedIn.value;
  });
}

// ---- LEGAL BINDINGS ----
if (termsTextarea) {
  termsTextarea.addEventListener('input', () => {
    config.termsHTML = termsTextarea.value;
  });
}
if (privacyTextarea) {
  privacyTextarea.addEventListener('input', () => {
    config.privacyHTML = privacyTextarea.value;
  });
}

previewTermsBtn?.addEventListener('click', () => {
  window.open('terms.html', '_blank');
});
previewPrivacyBtn?.addEventListener('click', () => {
  window.open('privacy.html', '_blank');
});


// skills events
if (skillsListEl) {
  skillsListEl.addEventListener('input', e => {
    const target = e.target;
    const index = parseInt(target.dataset.index, 10);
    if (Number.isNaN(index)) return;

    if (target.classList.contains('skill-name-input')) {
      config.skills[index].name = target.value;
    } else if (target.classList.contains('skill-progress-input')) {
      let val = parseInt(target.value, 10);
      if (isNaN(val)) val = 0;
      if (val < 0) val = 0;
      if (val > 100) val = 100;
      target.value = val;
      config.skills[index].progress = val;
    } else if (target.classList.contains('skill-icon-select')) {
      config.skills[index].icon = target.value;
    }
  });

  skillsListEl.addEventListener('click', e => {
    const btn = e.target.closest('.skill-remove');
    if (!btn) return;
    const index = parseInt(btn.dataset.index, 10);
    config.skills.splice(index, 1);
    renderSkills();
    showToast('Skill removed from configuration.');
  });
}

window.addSkill = function addSkill() {
  try {
    // Defensive lookups in case elements or config are missing
    if (!newSkillName) {
      showToast('Skill input not found.', 'error');
      console.error('addSkill: newSkillName element missing');
      return;
    }

    const name = (newSkillName.value || '').trim();
    const rawProgress = newSkillProgress ? newSkillProgress.value : '';
    const parsed = parseInt(rawProgress, 10);
    const progress = Number.isNaN(parsed) ? 0 : parsed;
    const icon = (newSkillIcon && newSkillIcon.value) ? newSkillIcon.value : '⚙️';

    if (!name) {
      showToast('Please enter a skill name.', 'error');
      return;
    }

    if (!Array.isArray(config.skills)) config.skills = [];

    config.skills.push({
      name,
      progress: Math.max(0, Math.min(100, progress)),
      icon
    });

    // Clear inputs and re-render
    newSkillName.value = '';
    if (newSkillProgress) newSkillProgress.value = '';
    renderSkills();
    showToast('New skill added.');
  } catch (e) {
    console.error('Failed to add skill', e);
    showToast('Failed to add skill. See console for details.', 'error');
  }
};


// experience events
window.addExperience = function addExperience() {
  const date = (newExpDate.value || '').trim();
  const title = (newExpTitle.value || '').trim();
  const desc = (newExpDesc.value || '').trim();
  const link = (newExpLink.value || '').trim();

  if (!date || !title || !desc) {
    showToast('Please fill date, title and description for experience.', 'error');
    return;
  }
  config.experience.push({ date, title, desc, link });
  newExpDate.value = '';
  newExpTitle.value = '';
  newExpDesc.value = '';
  newExpLink.value = '';
  renderExperience();
  showToast('Experience added successfully.');
};

if (experienceListEl) {
  experienceListEl.addEventListener('input', e => {
    const target = e.target;
    const index = parseInt(target.dataset.index, 10);
    if (Number.isNaN(index)) return;

    if (target.classList.contains('exp-date-input')) {
      config.experience[index].date = target.value;
    } else if (target.classList.contains('exp-title-input')) {
      config.experience[index].title = target.value;
    } else if (target.classList.contains('exp-desc-input')) {
      config.experience[index].desc = target.value;
    } else if (target.classList.contains('exp-link-input')) {
      config.experience[index].link = target.value;
    }
  });

  experienceListEl.addEventListener('click', e => {
    const btn = e.target.closest('.experience-remove');
    if (!btn) return;
    const index = parseInt(btn.dataset.index, 10);
    config.experience.splice(index, 1);
    renderExperience();
    showToast('Experience removed.');
  });
}


// projects events
window.addProject = function addProject() {
  const title = (newProjectTitle.value || '').trim();
  const time = (newProjectTime.value || '').trim();
  const desc = (newProjectDesc.value || '').trim();
  const link = (newProjectLink.value || '').trim();

  if (!title || !time || !desc) {
    showToast('Please fill time, title and description for project.', 'error');
    return;
  }

  config.projects.push({ title, time, desc, link });
  newProjectTitle.value = '';
  newProjectTime.value = '';
  newProjectDesc.value = '';
  newProjectLink.value = '';
  renderProjects();
  showToast('Project added successfully.');
};

if (projectsListEl) {
  projectsListEl.addEventListener('input', e => {
    const target = e.target;
    const index = parseInt(target.dataset.index, 10);
    if (Number.isNaN(index)) return;

    if (target.classList.contains('project-time-input')) {
      config.projects[index].time = target.value;
    } else if (target.classList.contains('project-title-input')) {
      config.projects[index].title = target.value;
    } else if (target.classList.contains('project-desc-input')) {
      config.projects[index].desc = target.value;
    } else if (target.classList.contains('project-link-input')) {
      config.projects[index].link = target.value;
    }
  });

  projectsListEl.addEventListener('click', e => {
    const btn = e.target.closest('.experience-remove');
    if (!btn) return;
    const index = parseInt(btn.dataset.index, 10);
    config.projects.splice(index, 1);
    renderProjects();
    showToast('Project removed.');
  });
}


// stats
if (clientsCountInput) {
  clientsCountInput.addEventListener('input', () => {
    const v = parseInt(clientsCountInput.value, 10);
    config.stats.clients = isNaN(v) ? 0 : Math.max(0, v);
  });
}
if (projectsCountInput) {
  projectsCountInput.addEventListener('input', () => {
    const v = parseInt(projectsCountInput.value, 10);
    config.stats.projectsOverride = isNaN(v) ? null : Math.max(0, v);
  });
}
if (yearsExpInput) {
  yearsExpInput.addEventListener('input', () => {
    const v = parseInt(yearsExpInput.value, 10);
    config.stats.years = isNaN(v) ? 0 : Math.max(0, v);
  });
}


// education
window.addEducation = function addEducation() {
  const degree = (newEduDegree.value || '').trim();
  const inst = (newEduInstitution.value || '').trim();
  const year = (newEduYear.value || '').trim();
  if (!degree || !inst || !year) {
    showToast('Fill degree, institution and year.', 'error');
    return;
  }
  config.education.push({ degree, institution: inst, year });
  newEduDegree.value = '';
  newEduInstitution.value = '';
  newEduYear.value = '';
  renderEducation();
  showToast('Education item added.');
};

educationListEl?.addEventListener('input', e => {
  const index = parseInt(e.target.dataset.index, 10);
  if (Number.isNaN(index)) return;
  if (e.target.classList.contains('edu-degree-input')) {
    config.education[index].degree = e.target.value;
  } else if (e.target.classList.contains('edu-inst-input')) {
    config.education[index].institution = e.target.value;
  } else if (e.target.classList.contains('edu-year-input')) {
    config.education[index].year = e.target.value;
  }
});

educationListEl?.addEventListener('click', e => {
  const btn = e.target.closest('.experience-remove');
  if (!btn) return;
  const index = parseInt(btn.dataset.index, 10);
  config.education.splice(index, 1);
  renderEducation();
  showToast('Education removed.');
});


// languages
window.addLanguage = function addLanguage() {
  const name = (newLangName.value || '').trim();
  const level = newLangLevel.value || 'Basic';
  if (!name) {
    showToast('Enter a language name.', 'error');
    return;
  }
  config.languages.push({ name, level });
  newLangName.value = '';
  newLangLevel.value = 'Basic';
  renderLanguages();
  showToast('Language added.');
};

languagesListEl?.addEventListener('input', e => {
  const index = parseInt(e.target.dataset.index, 10);
  if (Number.isNaN(index)) return;
  if (e.target.classList.contains('lang-name-input')) {
    config.languages[index].name = e.target.value;
  } else if (e.target.classList.contains('lang-level-input')) {
    config.languages[index].level = e.target.value;
  }
});

languagesListEl?.addEventListener('click', e => {
  const btn = e.target.closest('.experience-remove');
  if (!btn) return;
  const index = parseInt(btn.dataset.index, 10);
  config.languages.splice(index, 1);
  renderLanguages();
  showToast('Language removed.');
});


// contact
window.saveContact = function saveContact() {
  config.contact.email = contactEmail.value.trim();
  config.contact.location = contactLocation.value.trim();
  config.phone = contactPhone.value.trim();
  showToast('Contact info updated. Remember to Save All.');
};


// 🔥 CONTACT MESSAGES ACTIONS
window.deleteMessage = function(index) {
  try {
    const messages = loadMessages();
    messages.splice(index, 1);
    saveMessages(messages);
    renderMessages();
    showToast('Message deleted.');
  } catch (e) {
    showToast('Delete failed.', 'error');
  }
};

window.clearMessages = function() {
  if (confirm('Clear ALL contact messages? This cannot be undone.')) {
    saveMessages([]);
    renderMessages();
    showToast('All messages cleared.');
  }
};


// ---- SAVE / EXPORT / RESET ----
document.querySelector('.save-all-btn')?.addEventListener('click', () => {
  try {
    // persist config
    saveConfig(config);

    // signal to other tabs that admin saved (use timestamp)
    try {
      localStorage.setItem('portfolioConfigUpdatedAt', Date.now().toString());
    } catch (err) {
      console.warn('Could not set update timestamp', err);
    }

    showToast('All changes saved. Preview updated.');
  } catch (e) {
    console.error(e);
    showToast('Could not save configuration.', 'error');
  }
});

document.querySelector('.export-btn')?.addEventListener('click', () => {
  try {
    const dataStr = 'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(config, null, 2));
    const link = document.createElement('a');
    link.href = dataStr;
    link.download = 'portfolio-config.json';
    link.click();
    showToast('Configuration exported as JSON.');
  } catch (e) {
    console.error(e);
    showToast('Export failed.', 'error');
  }
});

window.exportConfig = function exportConfig() {
  try {
    const dataStr = 'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(config, null, 2));
    const link = document.createElement('a');
    link.href = dataStr;
    link.download = 'portfolio-config.json';
    link.click();
    showToast('Configuration exported as JSON.');
  } catch (e) {
    console.error(e);
    showToast('Export failed.', 'error');
  }
};

window.resetConfig = function resetConfig() {
  if (!confirm('Reset to default configuration?')) return;
  config = structuredClone(defaultConfig);
  saveConfig(config);
  renderAbout();
  renderSkills();
  renderExperience();
  renderProjects();
  renderStats();
  renderEducation();
  renderLanguages();
  renderHero();
  renderLegal();
  renderContact();
  renderMessages();
  showToast('Configuration reset to defaults.');
};


// ---- SECTION SWITCHING ----
const sidebarLinks = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');

sidebarLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.dataset.section;
    sidebarLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    contentSections.forEach(sec => sec.classList.remove('active'));
    const sectionEl = document.getElementById(`${target}-section`);
    if (sectionEl) sectionEl.classList.add('active');

    if (sectionTitleEl) {
      const titleText = target.charAt(0).toUpperCase() + target.slice(1) + ' Section';
      sectionTitleEl.textContent = titleText;
    }
  });
});


// ---- MOBILE SIDEBAR TOGGLE ----
const mobileToggle = document.querySelector('.mobile-menu-toggle');
const sidebar = document.querySelector('.admin-sidebar');

mobileToggle?.addEventListener('click', () => {
  sidebar?.classList.toggle('open');
});

// ---- LENIS SMOOTH SCROLLING FOR ADMIN PANEL ----
function initAdminLenis() {
  if (window.adminLenis) return; // already initialized
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/+esm';
  script.type = 'module';
  script.async = true;
  document.head.appendChild(script);
  script.onload = async () => {
    try {
      const { default: Lenis } = await import('https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/+esm');
      window.adminLenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
      });
      function raf(t) {
        window.adminLenis.raf(t);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    } catch (e) {
      console.warn('Failed to init Lenis on admin', e);
    }
  };
}

// init on load
window.addEventListener('load', () => { try { initAdminLenis(); } catch (e) { console.warn(e); } });
