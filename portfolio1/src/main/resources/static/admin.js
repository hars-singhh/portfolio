// ========== ENHANCED ADMIN.JS WITH DATABASE SYNC ==========
// This version fetches Skills, Education, Experience, Projects, Languages, Certificates from database
// Supports real-time updates and CRUD operations

// ---- JWT AUTHENTICATION ----
/**
 * Authenticated fetch wrapper for protected API routes
 * Automatically includes JWT token from sessionStorage with Bearer scheme
 * Redirects to login if token is missing
 */
async function authFetch(url, options = {}) {
  const token = sessionStorage.getItem('adminToken');

  if (!token) {
    console.warn("No token found");
    window.location.replace('login.html');
    return;
  }

  const headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(url, {
    ...options,
    headers
  });

  if (response.status === 401 || response.status === 403) {
    console.warn("Unauthorized. Redirecting to login...");
    sessionStorage.clear();
    window.location.replace('login.html');
    return;
  }

  return response;
}
// Check for token on page load - redirect if missing
document.addEventListener('DOMContentLoaded', () => {
  const token = sessionStorage.getItem('adminToken');
  if (!token) {
    console.warn('Admin session expired. Redirecting to login...');
    window.location.href = 'login.html';
  }
});

// ---- CONFIG KEY ----
const CONFIG_KEY = 'portfolioConfig';
const SYNC_INTERVAL = 10000; // Poll every 10 seconds for database changes

// ---- LOGOUT FUNCTION ----
function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    sessionStorage.removeItem('adminUsername');
    sessionStorage.removeItem('adminToken');
    window.location.href = 'login.html';
  }
}

// ---- DISPLAY ADMIN USERNAME ----
document.addEventListener('DOMContentLoaded', () => {
  const adminUsername = sessionStorage.getItem('adminUsername');
  const usernameEl = document.getElementById('admin-username');
  if (usernameEl && adminUsername) {
    usernameEl.textContent = adminUsername;
  }
});


// ---- DEFAULT CONFIG ----
const defaultConfig = {
  name: 'Hars Singh',
  role: 'Backend Developer',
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
  stats: {
    clients: 5,
    projectsOverride: null,
    years: 3
  },
  contact: {
    email: 'hars@example.com',
    location: 'Kolkata, West Bengal'
  },
  phone: '+91 9876543210',
  termsHTML: '<h1>Terms & Conditions</h1><p>Put your terms here...</p>',
  privacyHTML: '<h1>Privacy Policy</h1><p>Put your privacy policy here...</p>'
};

// ---- DATABASE API FUNCTIONS ----
async function loadSkillsFromDB() {
  try {
    const res = await authFetch('/api/cv/skills');
    if (!res.ok) throw new Error('Failed to fetch skills');
    return await res.json();
  } catch (e) {
    console.warn('Failed to load skills from DB', e);
    return [];
  }
}

async function loadEducationFromDB() {
  try {
    const res = await authFetch('/api/cv/education');
    if (!res.ok) throw new Error('Failed to fetch education');
    return await res.json();
  } catch (e) {
    console.warn('Failed to load education from DB', e);
    return [];
  }
}

async function loadExperienceFromDB() {
  try {
    const res = await authFetch('/api/cv/experience');
    if (!res.ok) throw new Error('Failed to fetch experience');
    return await res.json();
  } catch (e) {
    console.warn('Failed to load experience from DB', e);
    return [];
  }
}

async function loadProjectsFromDB() {
  try {
    const res = await authFetch('/api/cv/projects');
    if (!res.ok) throw new Error('Failed to fetch projects');
    return await res.json();
  } catch (e) {
    console.warn('Failed to load projects from DB', e);
    return [];
  }
}

async function loadLanguagesFromDB() {
  try {
    const res = await authFetch('/api/cv/languages');
    if (!res.ok) throw new Error('Failed to fetch languages');
    return await res.json();
  } catch (e) {
    console.warn('Failed to load languages from DB', e);
    return [];
  }
}

async function loadCertificatesFromDB() {
  try {
    const res = await authFetch('/api/cv/certificates');
    if (!res.ok) throw new Error('Failed to fetch certificates');
    return await res.json();
  } catch (e) {
    console.warn('Failed to load certificates from DB', e);
    return [];
  }
}

async function createSkill(skill) {
  try {
    const res = await authFetch('/api/cv/skills', {
      method: 'POST',
      body: JSON.stringify(skill)
    });
    if (!res.ok) throw new Error('Failed to create skill');
    showToast('Skill created successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to create skill', 'error');
    return null;
  }
}

async function updateSkill(id, skill) {
  try {
    const res = await authFetch(`/api/cv/skills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(skill)
    });
    if (!res.ok) throw new Error('Failed to update skill');
    showToast('Skill updated successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to update skill', 'error');
    return null;
  }
}

async function deleteSkill(id) {
  try {
    const res = await authFetch(`/api/cv/skills/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete skill');
    showToast('Skill deleted successfully');
    return true;
  } catch (e) {
    console.error(e);
    showToast('Failed to delete skill', 'error');
    return false;
  }
}

async function createEducation(education) {
  try {
    console.log('Sending:', education); // 🔥 DEBUG
    
    const res = await authFetch('/api/cv/education', {
      method: 'POST',
      body: JSON.stringify(education)
    });
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error('Backend error:', errorText);
      throw new Error(`HTTP ${res.status}`);
    }
    
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to add education', 'error');
    return null;
  }
}


async function updateEducation(id, education) {
  try {
    const res = await authFetch(`/api/cv/education/${id}`, {
      method: 'PUT',
      body: JSON.stringify(education)
    });
    if (!res.ok) throw new Error('Failed to update education');
    showToast('Education updated successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to update education', 'error');
    return null;
  }
}

async function deleteEducation(id) {
  try {
    const res = await authFetch(`/api/cv/education/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete education');
    showToast('Education deleted successfully');
    return true;
  } catch (e) {
    console.error(e);
    showToast('Failed to delete education', 'error');
    return false;
  }
}

async function createExperience(experience) {
  try {
    const res = await authFetch('/api/cv/experience', {
      method: 'POST',
      body: JSON.stringify(experience)
    });
    if (!res.ok) throw new Error('Failed to create experience');
    showToast('Experience added successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to add experience', 'error');
    return null;
  }
}

async function updateExperience(id, experience) {
  try {
    const res = await authFetch(`/api/cv/experience/${id}`, {
      method: 'PUT',
      body: JSON.stringify(experience)
    });
    if (!res.ok) throw new Error('Failed to update experience');
    showToast('Experience updated successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to update experience', 'error');
    return null;
  }
}

async function deleteExperience(id) {
  try {
    const res = await authFetch(`/api/cv/experience/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete experience');
    showToast('Experience deleted successfully');
    return true;
  } catch (e) {
    console.error(e);
    showToast('Failed to delete experience', 'error');
    return false;
  }
}

async function createProject(project) {
  try {
    const res = await authFetch('/api/cv/projects', {
      method: 'POST',
      body: JSON.stringify(project)
    });
    if (!res.ok) throw new Error('Failed to create project');
    showToast('Project added successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to add project', 'error');
    return null;
  }
}

async function updateProject(id, project) {
  try {
    const res = await authFetch(`/api/cv/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(project)
    });
    if (!res.ok) throw new Error('Failed to update project');
    showToast('Project updated successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to update project', 'error');
    return null;
  }
}

async function deleteProject(id) {
  try {
    const res = await authFetch(`/api/cv/projects/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete project');
    showToast('Project deleted successfully');
    return true;
  } catch (e) {
    console.error(e);
    showToast('Failed to delete project', 'error');
    return false;
  }
}

async function createLanguage(language) {
  try {
    const res = await authFetch('/api/cv/languages', {
      method: 'POST',
      body: JSON.stringify(language)
    });
    if (!res.ok) throw new Error('Failed to create language');
    showToast('Language added successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to add language', 'error');
    return null;
  }
}

async function updateLanguage(id, language) {
  try {
    const res = await authFetch(`/api/cv/languages/${id}`, {
      method: 'PUT',
      body: JSON.stringify(language)
    });
    if (!res.ok) throw new Error('Failed to update language');
    showToast('Language updated successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to update language', 'error');
    return null;
  }
}

async function deleteLanguage(id) {
  try {
    const res = await authFetch(`/api/cv/languages/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete language');
    showToast('Language deleted successfully');
    return true;
  } catch (e) {
    console.error(e);
    showToast('Failed to delete language', 'error');
    return false;
  }
}

async function createCertificate(certificate) {
  try {
    const res = await authFetch('/api/cv/certificates', {
      method: 'POST',
      body: JSON.stringify(certificate)
    });
    if (!res.ok) throw new Error('Failed to create certificate');
    showToast('Certificate added successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to add certificate', 'error');
    return null;
  }
}

async function updateCertificate(id, certificate) {
  try {
    const res = await authFetch(`/api/cv/certificates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(certificate)
    });
    if (!res.ok) throw new Error('Failed to update certificate');
    showToast('Certificate updated successfully');
    return await res.json();
  } catch (e) {
    console.error(e);
    showToast('Failed to update certificate', 'error');
    return null;
  }
}

async function deleteCertificate(id) {
  try {
    const res = await authFetch(`/api/cv/certificates/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete certificate');
    showToast('Certificate deleted successfully');
    return true;
  } catch (e) {
    console.error(e);
    showToast('Failed to delete certificate', 'error');
    return false;
  }
}

// ---- CONFIG HELPERS (for Hero, About, Legal, Contact sections) ----
async function loadConfig() {
  try {
    const res = await authFetch('/api/config');
    if (!res.ok) throw new Error('API fetch failed');
    const text = await res.text();
    if (!text || text === 'null') {
      return structuredClone(defaultConfig);
    }
    const parsed = JSON.parse(text);
    return { ...structuredClone(defaultConfig), ...parsed };
  } catch (e) {
    console.warn('Failed to load config from server, falling back to localStorage', e);
    try {
      const raw = localStorage.getItem(CONFIG_KEY);
      if (!raw) return structuredClone(defaultConfig);
      const parsed = JSON.parse(raw);
      return { ...structuredClone(defaultConfig), ...parsed };
    } catch (err) {
      console.error('Error loading config from localStorage', err);
      return structuredClone(defaultConfig);
    }
  }
}

async function saveConfig(config) {
  try {
    await authFetch('/api/config', {
      method: 'PUT',
      body: JSON.stringify(config)
    });
    try { localStorage.setItem(CONFIG_KEY, JSON.stringify(config)); } catch (e) { }
  } catch (e) {
    console.warn('Failed to save config to server, saving locally', e);
    try { localStorage.setItem(CONFIG_KEY, JSON.stringify(config)); } catch (err) { console.error(err); }
    throw e;
  }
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
let config = structuredClone(defaultConfig);
let dbData = {
  skills: [],
  education: [],
  experience: [],
  projects: [],
  languages: [],
  certificates: []
};

// ---- DOM REFS ----
const aboutTextarea = document.getElementById('about-text');
const skillsListEl = document.getElementById('skills-list');
const newSkillName = document.getElementById('new-skill-name');
const newSkillProgress = document.getElementById('new-skill-progress');
const newSkillIcon = document.getElementById('new-skill-icon');

const certificatesListEl = document.getElementById('certificates-list');
const newCertName = document.getElementById('new-cert-name');
const newCertOrg = document.getElementById('new-cert-org');
const newCertDate = document.getElementById('new-cert-date');
const newCertUrl = document.getElementById('new-cert-url');
const newCertImage = document.getElementById('new-cert-image');

const experienceListEl = document.getElementById('experience-list');
const newExpDate = document.getElementById('new-exp-date');
const newExpTitle = document.getElementById('new-exp-title');
const newExpDesc = document.getElementById('new-exp-desc');
const newExpLink = document.getElementById('new-exp-link');

const projectsListEl = document.getElementById('projects-list');
const newProjectTitle = document.getElementById('new-project-title');
const newProjectTime = document.getElementById('new-project-time');
const newProjectDesc = document.getElementById('new-project-desc');
const newProjectWebsite = document.getElementById('new-project-website');
const newProjectGithub = document.getElementById('new-project-github');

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
const socialGithub = document.getElementById('social-github');

// ---- LEGAL / TERMS DOM REFS ----
const termsTextarea = document.getElementById('terms-html');
const privacyTextarea = document.getElementById('privacy-html');
const previewTermsBtn = document.getElementById('preview-terms-btn');
const previewPrivacyBtn = document.getElementById('preview-privacy-btn');

// ---- RENDER FUNCTIONS (DB-BACKED) ----
function renderAbout() {
  if (aboutTextarea) {
    aboutTextarea.value = config.aboutText || '';
  }
}

function renderSkills() {
  if (!skillsListEl) return;
  skillsListEl.innerHTML = '';
  dbData.skills.forEach((skill) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.innerHTML = `
      <div class="skill-card-header">
        <div class="skill-card-title">
          <input type="text" value="${skill.skillName || ''}" class="skill-name-input" data-skill-id="${skill.id}" placeholder="Skill name"/>
        </div>
        <button class="skill-remove" data-skill-id="${skill.id}"><i class="fas fa-trash"></i></button>
      </div>
      <div class="skill-progress-row">
        <input type="number" min="0" max="100" value="${skill.proficiency || 0}" class="skill-progress-input" data-skill-id="${skill.id}"/>
        <span>%</span>
        <input type="text" value="${skill.category || ''}" class="skill-category-input" data-skill-id="${skill.id}" placeholder="Category (e.g. Backend)"/>
      </div>
    `;
    skillsListEl.appendChild(card);
  });
}

function renderCertificates() {
  if (!certificatesListEl) return;
  certificatesListEl.innerHTML = '';
  dbData.certificates.forEach((cert) => {
    const card = document.createElement('div');
    card.className = 'certificate-card';
    card.innerHTML = `
      <div class="certificate-card-header">
        <div class="certificate-card-title">
          <i class="fas fa-award certificate-icon"></i>
          <input type="text" value="${cert.certificateName || ''}" class="cert-name-input" data-cert-id="${cert.id}" placeholder="Certificate name"/>
        </div>
        <button class="certificate-remove" data-cert-id="${cert.id}"><i class="fas fa-trash"></i></button>
      </div>
      <div class="certificate-image-row">
        <input type="text" value="${cert.issuingOrganization || ''}" class="cert-org-input" data-cert-id="${cert.id}" placeholder="Issuing organization" style="margin-top: 0.5rem;"/>
        <input type="text" value="${cert.issueDate || ''}" class="cert-date-input" data-cert-id="${cert.id}" placeholder="Issue date" style="margin-top: 0.5rem;"/>
        <input type="text" value="${cert.certificateUrl || ''}" class="cert-url-input" data-cert-id="${cert.id}" placeholder="Certificate URL" style="margin-top: 0.5rem;"/>
        ${cert.id ? `<button class="cert-upload-btn" data-cert-id="${cert.id}" onclick="triggerCertImageUpload(${cert.id})" style="margin-top: 0.5rem; padding: 0.6rem; background: rgba(168,218,220,0.1); border: 1px dashed #a8dadc; border-radius: 4px; color: #a8dadc; cursor: pointer; width: 100%;"><i class="fas fa-cloud-upload-alt"></i> Upload Image</button>` : ''}
      </div>
    `;
    certificatesListEl.appendChild(card);
  });
}

function renderExperience() {
  if (!experienceListEl) return;
  experienceListEl.innerHTML = '';
  dbData.experience.forEach((exp) => {
    const div = document.createElement('div');
    div.className = 'experience-item-admin';
    div.innerHTML = `
      <div>
        <input type="text" value="${exp.jobTitle || ''}" class="exp-title-input" data-exp-id="${exp.id}" placeholder="Job Title" style="margin-top:0.6rem;">
        <input type="text" value="${exp.company || ''}" class="exp-company-input" data-exp-id="${exp.id}" placeholder="Company" style="margin-top:0.6rem;">
        <input type="text" value="${exp.startDate || ''}" class="exp-start-input" data-exp-id="${exp.id}" placeholder="Start Date" style="margin-top:0.6rem;">
      </div>
      <div>
        <textarea class="exp-desc-input" data-exp-id="${exp.id}" placeholder="Description">${exp.description || ''}</textarea>
      </div>
      <button class="experience-remove" data-exp-id="${exp.id}">
        <i class="fas fa-trash"></i> Remove
      </button>
    `;
    experienceListEl.appendChild(div);
  });
}

function renderProjects() {
  if (!projectsListEl) return;
  projectsListEl.innerHTML = '';
  dbData.projects.forEach((p) => {
    const div = document.createElement('div');
    div.className = 'experience-item-admin';
    div.innerHTML = `
      <div>
        <input type="text" value="${p.name || ''}" class="project-title-input" data-project-id="${p.id}" placeholder="Project name">
        <input type="text" value="${p.startDate || ''}" class="project-start-input" data-project-id="${p.id}" placeholder="Start Date" style="margin-top:0.6rem;">
        <input type="text" value="${p.projectUrl || ''}" class="project-url-input" data-project-id="${p.id}" placeholder="Website URL" style="margin-top:0.6rem;">
        <input type="text" value="${p.githubUrl || ''}" class="project-github-input" data-project-id="${p.id}" placeholder="GitHub URL" style="margin-top:0.6rem;">
      </div>
      <div>
        <textarea class="project-desc-input" data-project-id="${p.id}" placeholder="Description">${p.description || ''}</textarea>
      </div>
      <button class="experience-remove" data-project-id="${p.id}">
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
  dbData.education.forEach((ed) => {
    const div = document.createElement('div');
    div.className = 'experience-item-admin';
    div.innerHTML = `
      <input type="text" class="edu-degree-input" value="${ed.degree || ''}" data-edu-id="${ed.id}" placeholder="Degree">
      <input type="text" class="edu-inst-input" value="${ed.institution || ''}" data-edu-id="${ed.id}" placeholder="Institution" style="margin-top:0.5rem;">
      <input type="text" class="edu-start-input" value="${ed.startYear || ''}" data-edu-id="${ed.id}" placeholder="Start Year" style="margin-top:0.5rem;">
      <button class="experience-remove" data-edu-id="${ed.id}">
        <i class="fas fa-trash"></i> Remove
      </button>
    `;
    educationListEl.appendChild(div);
  });
}

function renderLanguages() {
  if (!languagesListEl) return;
  languagesListEl.innerHTML = '';
  dbData.languages.forEach((l) => {
    const div = document.createElement('div');
    div.className = 'experience-item-admin';
    div.innerHTML = `
      <input type="text" class="lang-name-input" value="${l.languageName || ''}" data-lang-id="${l.id}" placeholder="Language">
      <select class="lang-level-input" data-lang-id="${l.id}" style="margin-top:0.5rem;">
        <option value="Beginner" ${l.proficiency === 'Beginner' ? 'selected' : ''}>Beginner</option>
        <option value="Intermediate" ${l.proficiency === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
        <option value="Advanced" ${l.proficiency === 'Advanced' ? 'selected' : ''}>Advanced</option>
        <option value="Fluent" ${l.proficiency === 'Fluent' ? 'selected' : ''}>Fluent</option>
      </select>
      <button class="experience-remove" data-lang-id="${l.id}">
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
  if (socialGithub) socialGithub.value = socials.github || '';
}

function renderLegal() {
  if (termsTextarea) termsTextarea.value = config.termsHTML || '';
  if (privacyTextarea) privacyTextarea.value = config.privacyHTML || '';
}

// ---- MESSAGES ----
async function loadMessages() {
  try {
    const res = await authFetch('/api/messages');
    if (!res.ok) throw new Error('Failed to fetch messages');
    return await res.json();
  } catch (e) {
    console.warn('Falling back to local messages', e);
    try { return JSON.parse(localStorage.getItem('contactMessages') || '[]'); } catch (err) { return []; }
  }
}

// ---- PROFILE SAVE HELPERS (ensure admin edits persist to DB) ----
async function saveProfileToDB(partial) {
  try {
    // fetch existing profile (server returns singleton or empty)
    let current = {};
    try {
      const r = await authFetch('/api/cv/profile');
      if (r.ok) current = await r.json();
    } catch (e) {
      console.warn('Could not fetch current profile', e);
    }

    const toSave = Object.assign({}, current || {}, partial || {});
    // POST to server (server will create/update singleton)
    const res = await authFetch('/api/cv/profile', {
      method: 'POST',
      body: JSON.stringify(toSave)
    });
    if (!res.ok) throw new Error('Profile save failed');
    const saved = await res.json();

    // Update local admin config so admin UI stays in sync
    try {
      config.aboutText = saved.aboutMe || config.aboutText;
      config.phone = saved.phone || config.phone;
      config.contact = config.contact || {};
      if (saved.email) config.contact.email = saved.email;
      if (saved.location) config.contact.location = saved.location;
      try { localStorage.setItem(CONFIG_KEY, JSON.stringify(config)); } catch (e) { }
      try { localStorage.setItem('portfolioConfigUpdatedAt', Date.now().toString()); } catch (e) { }
    } catch (e) { console.warn('Could not sync local config after profile save', e); }

    showToast('Profile saved to database');
    await loadAllData();
    return saved;
  } catch (e) {
    console.error('Error saving profile to DB', e);
    showToast('Failed to save profile to DB', 'error');
    return null;
  }
}

async function deleteMessageById(id) {
  try {
    const res = await authFetch(`/api/messages/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Delete failed');
    showToast('Message deleted.');
    await renderMessages();
  } catch (e) {
    console.error(e);
    showToast('Delete failed.', 'error');
  }
}

async function clearServerMessages() {
  if (!confirm('Clear ALL contact messages? This cannot be undone.')) return;
  try {
    const res = await authFetch('/api/messages', { method: 'DELETE' });
    if (!res.ok) throw new Error('Clear failed');
    await renderMessages();
    showToast('All messages cleared.');
  } catch (e) {
    console.error(e);
    showToast('Clear failed.', 'error');
  }
}

async function renderMessages() {
  if (!messagesListEl) return;
  const messages = await loadMessages();
  messagesListEl.innerHTML = messages.length
    ? messages.map((msg) => `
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
        <button class="btn-danger" style="padding: 6px 12px; font-size: 12px; float: right;" onclick="deleteMessageById(${msg.id})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
    `).join('')
    : '<div style="text-align: center; padding: 40px; color: #666;"><i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 15px; opacity: 0.5;"></i><p>No messages yet.</p></div>';
}

// ---- INIT RENDER ----
async function refreshAll() {
  renderAbout();
  renderSkills();
  renderCertificates();
  renderExperience();
  renderProjects();
  renderStats();
  renderEducation();
  renderLanguages();
  renderHero();
  renderLegal();
  renderContact();
  await renderMessages();
}

async function loadAllData() {
  const [skills, education, experience, projects, languages, certificates] = await Promise.all([
    loadSkillsFromDB(),
    loadEducationFromDB(),
    loadExperienceFromDB(),
    loadProjectsFromDB(),
    loadLanguagesFromDB(),
    loadCertificatesFromDB()
  ]);
  
  dbData = { skills, education, experience, projects, languages, certificates };
  await refreshAll();
}

// ---- LIVE BINDINGS (CONFIG-BACKED SECTIONS) ----
if (aboutTextarea) {
  aboutTextarea.addEventListener('input', () => {
    config.aboutText = aboutTextarea.value;
  });
}

// Persist About -> DB on blur (so admin edits immediately update DB)
if (aboutTextarea) {
  aboutTextarea.addEventListener('blur', async () => {
    await saveProfileToDB({ aboutMe: aboutTextarea.value });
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
if (socialGithub) {
  socialGithub.addEventListener('input', () => {
    config.socials = config.socials || {};
    config.socials.github = socialGithub.value;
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

// ---- SKILLS EVENTS (DB-BACKED) ----
if (skillsListEl) {
  skillsListEl.addEventListener('input', e => {
    const target = e.target;
    const skillId = parseInt(target.dataset.skillId, 10);
    if (Number.isNaN(skillId)) return;

    const skill = dbData.skills.find(s => s.id === skillId);
    if (!skill) return;

    if (target.classList.contains('skill-name-input')) {
      skill.skillName = target.value;
    } else if (target.classList.contains('skill-progress-input')) {
      let val = parseInt(target.value, 10);
      if (isNaN(val)) val = 0;
      if (val < 0) val = 0;
      if (val > 100) val = 100;
      target.value = val;
      skill.proficiency = val;
    } else if (target.classList.contains('skill-category-input')) {
      skill.category = target.value;
    }
  });

  skillsListEl.addEventListener('click', async e => {
    const btn = e.target.closest('.skill-remove');
    if (!btn) return;
    const skillId = parseInt(btn.dataset.skillId, 10);
    if (await deleteSkill(skillId)) {
      await loadAllData();
    }
  });

  // Auto-save skills after 1 second of inactivity
  skillsListEl.addEventListener('input', e => {
    if (e.target.closest('.skill-name-input, .skill-progress-input, .skill-category-input')) {
      clearTimeout(skillsListEl._saveTimeout);
      skillsListEl._saveTimeout = setTimeout(async () => {
        const skillId = parseInt(e.target.dataset.skillId, 10);
        const skill = dbData.skills.find(s => s.id === skillId);
        if (skill) {
          await updateSkill(skillId, skill);
        }
      }, 10000);
    }
  });
}

// ---- CERTIFICATES EVENTS (DB-BACKED) ----
if (certificatesListEl) {
  certificatesListEl.addEventListener('input', e => {
    const target = e.target;
    const certId = parseInt(target.dataset.certId, 10);
    if (Number.isNaN(certId)) return;

    const cert = dbData.certificates.find(c => c.id === certId);
    if (!cert) return;

    if (target.classList.contains('cert-name-input')) {
      cert.certificateName = target.value;
    } else if (target.classList.contains('cert-org-input')) {
      cert.issuingOrganization = target.value;
    } else if (target.classList.contains('cert-date-input')) {
      cert.issueDate = target.value;
    } else if (target.classList.contains('cert-url-input')) {
      cert.certificateUrl = target.value;
    }
  });

  certificatesListEl.addEventListener('click', async e => {
    const btn = e.target.closest('.certificate-remove');
    if (!btn) return;
    const certId = parseInt(btn.dataset.certId, 10);
    if (await deleteCertificate(certId)) {
      await loadAllData();
    }
  });

  // Auto-save certificates after 1 second of inactivity
  certificatesListEl.addEventListener('input', e => {
    if (e.target.closest('.cert-name-input, .cert-org-input, .cert-date-input, .cert-url-input')) {
      clearTimeout(certificatesListEl._saveTimeout);
      certificatesListEl._saveTimeout = setTimeout(async () => {
        const certId = parseInt(e.target.dataset.certId, 10);
        const cert = dbData.certificates.find(c => c.id === certId);
        if (cert) {
          await updateCertificate(certId, cert);
        }
      }, 10000);
    }
  });
}

// ---- EXPERIENCE EVENTS (DB-BACKED) ----
if (experienceListEl) {
  experienceListEl.addEventListener('input', e => {
    const target = e.target;
    const expId = parseInt(target.dataset.expId, 10);
    if (Number.isNaN(expId)) return;

    const exp = dbData.experience.find(ex => ex.id === expId);
    if (!exp) return;

    if (target.classList.contains('exp-title-input')) {
      exp.jobTitle = target.value;
    } else if (target.classList.contains('exp-company-input')) {
      exp.company = target.value;
    } else if (target.classList.contains('exp-start-input')) {
      exp.startDate = target.value;
    } else if (target.classList.contains('exp-desc-input')) {
      exp.description = target.value;
    }
  });

  experienceListEl.addEventListener('click', async e => {
    const btn = e.target.closest('.experience-remove');
    if (!btn) return;
    const expId = parseInt(btn.dataset.expId, 10);
    if (await deleteExperience(expId)) {
      await loadAllData();
    }
  });

  // Auto-save experience after short inactivity (10s)
  experienceListEl.addEventListener('input', e => {
    if (e.target.closest('.exp-title-input, .exp-company-input, .exp-start-input, .exp-desc-input')) {
      clearTimeout(experienceListEl._saveTimeout);
      experienceListEl._saveTimeout = setTimeout(async () => {
        const expId = parseInt(e.target.dataset.expId, 10);
        const exp = dbData.experience.find(ex => ex.id === expId);
        if (exp) {
          await updateExperience(expId, exp);
        }
      }, 10000);
    }
  });
}

// ---- PROJECTS EVENTS (DB-BACKED) ----
if (projectsListEl) {
  projectsListEl.addEventListener('input', e => {
    const target = e.target;
    const projectId = parseInt(target.dataset.projectId, 10);
    if (Number.isNaN(projectId)) return;

    const proj = dbData.projects.find(p => p.id === projectId);
    if (!proj) return;

    if (target.classList.contains('project-title-input')) {
      proj.name = target.value;
    } else if (target.classList.contains('project-start-input')) {
      proj.startDate = target.value;
    } else if (target.classList.contains('project-url-input')) {
      proj.projectUrl = target.value;
    } else if (target.classList.contains('project-github-input')) {
      proj.githubUrl = target.value;
    } else if (target.classList.contains('project-desc-input')) {
      proj.description = target.value;
    }
  });

  projectsListEl.addEventListener('click', async e => {
    const btn = e.target.closest('.experience-remove');
    if (!btn) return;
    const projectId = parseInt(btn.dataset.projectId, 10);
    if (await deleteProject(projectId)) {
      await loadAllData();
    }
  });

  // Auto-save projects after short inactivity (10s)
  projectsListEl.addEventListener('input', e => {
    if (e.target.closest('.project-title-input, .project-start-input, .project-url-input, .project-github-input, .project-desc-input')) {
      clearTimeout(projectsListEl._saveTimeout);
      projectsListEl._saveTimeout = setTimeout(async () => {
        const projectId = parseInt(e.target.dataset.projectId, 10);
        const proj = dbData.projects.find(p => p.id === projectId);
        if (proj) {
          await updateProject(projectId, proj);
        }
      }, 10000);
    }
  });
}

// ---- EDUCATION EVENTS (DB-BACKED) ----
educationListEl?.addEventListener('input', e => {
  const eduId = parseInt(e.target.dataset.eduId, 10);
  if (Number.isNaN(eduId)) return;
  
  const edu = dbData.education.find(ed => ed.id === eduId);
  if (!edu) return;

  if (e.target.classList.contains('edu-degree-input')) {
    edu.degree = e.target.value;
  } else if (e.target.classList.contains('edu-inst-input')) {
    edu.institution = e.target.value;
  } else if (e.target.classList.contains('edu-start-input')) {
    edu.startYear = e.target.value;
  }
});

educationListEl?.addEventListener('click', async e => {
  const btn = e.target.closest('.experience-remove');
  if (!btn) return;
  const eduId = parseInt(btn.dataset.eduId, 10);
  if (await deleteEducation(eduId)) {
    await loadAllData();
  }
});

// Auto-save education after short inactivity (10s)
educationListEl?.addEventListener('input', e => {
  if (e.target.closest('.edu-degree-input, .edu-inst-input, .edu-start-input')) {
    clearTimeout(educationListEl._saveTimeout);
    educationListEl._saveTimeout = setTimeout(async () => {
      const eduId = parseInt(e.target.dataset.eduId, 10);
      const edu = dbData.education.find(ed => ed.id === eduId);
      if (edu) {
        await updateEducation(eduId, edu);
      }
    }, 10000);
  }
});

// ---- LANGUAGES EVENTS (DB-BACKED) ----
languagesListEl?.addEventListener('input', e => {
  const langId = parseInt(e.target.dataset.langId, 10);
  if (Number.isNaN(langId)) return;
  
  const lang = dbData.languages.find(l => l.id === langId);
  if (!lang) return;

  if (e.target.classList.contains('lang-name-input')) {
    lang.languageName = e.target.value;
  } else if (e.target.classList.contains('lang-level-input')) {
    lang.proficiency = e.target.value;
  }
});

languagesListEl?.addEventListener('click', async e => {
  const btn = e.target.closest('.experience-remove');
  if (!btn) return;
  const langId = parseInt(btn.dataset.langId, 10);
  if (await deleteLanguage(langId)) {
    await loadAllData();
  }
});

// Auto-save languages after 1 second of inactivity
languagesListEl?.addEventListener('input', e => {
  if (e.target.closest('.lang-name-input, .lang-level-input')) {
    clearTimeout(languagesListEl._saveTimeout);
    languagesListEl._saveTimeout = setTimeout(async () => {
      const langId = parseInt(e.target.dataset.langId, 10);
      const lang = dbData.languages.find(l => l.id === langId);
      if (lang) {
        await updateLanguage(langId, lang);
      }
    }, 10000);
  }
});

// ---- STATS ----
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

// ---- CONTACT ----
window.saveContact = async function saveContact() {
  config.contact.email = contactEmail.value.trim();
  config.contact.location = contactLocation.value.trim();
  config.phone = contactPhone.value.trim();
  // Persist to DB as well
  try {
    await saveProfileToDB({ email: config.contact.email, location: config.contact.location, phone: config.phone });
    showToast('Contact info saved to database and config.');
  } catch (e) {
    showToast('Contact info updated in config; DB save failed.', 'error');
  }
};

// Also persist individual fields on blur for quicker updates
if (contactEmail) {
  contactEmail.addEventListener('blur', async () => {
    await saveProfileToDB({ email: contactEmail.value.trim() });
  });
}
if (contactLocation) {
  contactLocation.addEventListener('blur', async () => {
    await saveProfileToDB({ location: contactLocation.value.trim() });
  });
}
if (contactPhone) {
  contactPhone.addEventListener('blur', async () => {
    await saveProfileToDB({ phone: contactPhone.value.trim() });
  });
}

// ---- CERTIFICATE IMAGE UPLOAD ----
window.uploadCertificateImage = async function uploadCertificateImage(certId, file) {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const token = sessionStorage.getItem('adminToken');
    if (!token) {
      window.location.href = 'login.html';
      return null;
    }

    const res = await fetch(`/api/cv/certificates/${certId}/upload-image`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });

    if (!res.ok) throw new Error('Failed to upload image');
    showToast('Certificate image uploaded successfully');
    return await res.json();
  } catch (e) {
    console.error('Failed to upload certificate image', e);
    showToast('Failed to upload certificate image: ' + e.message, 'error');
    return null;
  }
};

window.triggerCertImageUpload = function triggerCertImageUpload(certId) {
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  
  fileInput.onchange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      showToast('Uploading certificate image...', 'info');
      await uploadCertificateImage(certId, file);
      await loadAllData();
    }
  };
  
  fileInput.click();
};

// ---- FILE INPUT CHANGE LISTENER ----
document.addEventListener('DOMContentLoaded', () => {
  const certImageFile = document.getElementById('new-cert-image-file');
  if (certImageFile) {
    certImageFile.addEventListener('change', (e) => {
      const fileName = e.target.files.length > 0 ? e.target.files[0].name : 'No file selected';
      const previewText = document.getElementById('cert-image-preview-text');
      if (previewText) {
        previewText.textContent = fileName;
      }
    });
  }
});

// ---- ADD NEW ITEMS ----
window.addSkill = async function addSkill() {
  try {
    if (!newSkillName) {
      showToast('Skill input not found.', 'error');
      return;
    }

    const skillName = (newSkillName.value || '').trim();
    const rawProgress = newSkillProgress ? newSkillProgress.value : '';
    const parsed = parseInt(rawProgress, 10);
    const proficiency = Number.isNaN(parsed) ? 0 : parsed;
    const category = (newSkillIcon && newSkillIcon.value) ? newSkillIcon.value : '⚙️';

    if (!skillName) {
      showToast('Please enter a skill name.', 'error');
      return;
    }

    const result = await createSkill({
      skillName,
      proficiency: Math.max(0, Math.min(100, proficiency)),
      category
    });

    if (result) {
      newSkillName.value = '';
      if (newSkillProgress) newSkillProgress.value = '';
      await loadAllData();
    }
  } catch (e) {
    console.error('Failed to add skill', e);
    showToast('Failed to add skill. See console for details.', 'error');
  }
};

window.addCertificate = async function addCertificate() {
  try {
    if (!newCertName) {
      showToast('Certificate input not found.', 'error');
      return;
    }

    const certificateName = (newCertName.value || '').trim();
    const issuingOrganization = (newCertOrg.value || '').trim();
    const issueDate = (newCertDate.value || '').trim();
    const certificateUrl = (newCertUrl.value || '').trim();
    const certImageFile = document.getElementById('new-cert-image-file');
    const file = certImageFile && certImageFile.files.length > 0 ? certImageFile.files[0] : null;

    if (!certificateName) {
      showToast('Please enter a certificate name.', 'error');
      return;
    }

    // Create new certificate without image first
    const result = await createCertificate({
      certificateName,
      issuingOrganization: issuingOrganization || 'Unknown',
      issueDate: issueDate || new Date().toISOString().split('T')[0],
      certificateUrl: certificateUrl || null
    });

    if (result && file) {
      // Upload image if provided
      await uploadCertificateImage(result.id, file);
    }

    if (result) {
      newCertName.value = '';
      newCertOrg.value = '';
      newCertDate.value = '';
      newCertUrl.value = '';
      if (certImageFile) certImageFile.value = '';
      const previewText = document.getElementById('cert-image-preview-text');
      if (previewText) previewText.textContent = 'No file selected';
      await loadAllData();
    }
  } catch (e) {
    console.error('Failed to add certificate', e);
    showToast('Failed to add certificate. See console for details.', 'error');
  }
};

window.addExperience = async function addExperience() {
  const startDate = (newExpDate.value || '').trim();
  const jobTitle = (newExpTitle.value || '').trim();
  const description = (newExpDesc.value || '').trim();
  const company = (newExpLink.value || '').trim();

  if (!startDate || !jobTitle || !description) {
    showToast('Please fill date, title and description for experience.', 'error');
    return;
  }

  const result = await createExperience({ startDate, jobTitle, description, company });
  if (result) {
    newExpDate.value = '';
    newExpTitle.value = '';
    newExpDesc.value = '';
    newExpLink.value = '';
    await loadAllData();
  }
};

window.addProject = async function addProject() {
  const name = (newProjectTitle.value || '').trim();
  const startDate = (newProjectTime.value || '').trim();
  const description = (newProjectDesc.value || '').trim();
  const projectUrl = (newProjectWebsite.value || '').trim();
  const githubUrl = (newProjectGithub.value || '').trim();

  if (!name || !startDate || !description) {
    showToast('Please fill time, title and description for project.', 'error');
    return;
  }

  const result = await createProject({ name, startDate, description, projectUrl, githubUrl });
  if (result) {
    newProjectTitle.value = '';
    newProjectTime.value = '';
    newProjectDesc.value = '';
    newProjectWebsite.value = '';
    newProjectGithub.value = '';
    await loadAllData();
  }
};

window.addEducation = async function addEducation() {
  const degree = (newEduDegree.value || '').trim();
  const institution = (newEduInstitution.value || '').trim();
  const startYear = newEduYear.value.trim();  // ✅ NO parseInt - keep as STRING
  
  if (!degree || !institution || !startYear) {  // ✅ No isNaN check needed
    showToast('Fill degree, institution and year.', 'error');
    return;
  }

  const result = await createEducation({ 
    degree, 
    institution, 
    startYear,        // ✅ Sends "2023-2024" as-is
    field: '',
    description: '',
    certificateUrl: ''
  });
  
  if (result) {
    newEduDegree.value = '';
    newEduInstitution.value = '';
    newEduYear.value = '';
    await loadAllData();
    showToast('✅ Education added successfully');
  }
};




window.addLanguage = async function addLanguage() {
  const languageName = (newLangName.value || '').trim();
  const proficiency = newLangLevel.value || 'Beginner';
  if (!languageName) {
    showToast('Enter a language name.', 'error');
    return;
  }

  const result = await createLanguage({ languageName, proficiency });
  if (result) {
    newLangName.value = '';
    newLangLevel.value = 'Basic';
    await loadAllData();
  }
};

// ---- SAVE / EXPORT / RESET ----
document.querySelector('.save-all-btn')?.addEventListener('click', async () => {
  try {
    await saveConfig(config);
    try { localStorage.setItem('portfolioConfigUpdatedAt', Date.now().toString()); } catch (err) { }
    showToast('All configuration changes saved. Frontend updated.');
  } catch (e) {
    showToast('Could not save configuration to server; saved locally instead.', 'error');
  }
});

document.querySelector('.export-btn')?.addEventListener('click', () => {
  try {
    const dataStr = 'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify({ config, dbData }, null, 2));
    const link = document.createElement('a');
    link.href = dataStr;
    link.download = 'portfolio-data.json';
    link.click();
    showToast('All data exported as JSON.');
  } catch (e) {
    console.error(e);
    showToast('Export failed.', 'error');
  }
});

window.resetConfig = async function resetConfig() {
  if (!confirm('Reset to default configuration?')) return;
  try {
    config = structuredClone(defaultConfig);
    await saveConfig(config);
    await loadAllData();
    showToast('Configuration reset to defaults.');
  } catch (e) {
    console.error(e);
    showToast('Reset failed.', 'error');
  }
};

// ---- REAL-TIME SYNC (poll database every 3 seconds) ----
let lastSyncTime = 0;
async function syncDatabaseChanges() {
  try {
    const now = Date.now();
    if (now - lastSyncTime < SYNC_INTERVAL) return;
    lastSyncTime = now;

    const [skills, education, experience, projects, languages, certificates] = await Promise.all([
      loadSkillsFromDB(),
      loadEducationFromDB(),
      loadExperienceFromDB(),
      loadProjectsFromDB(),
      loadLanguagesFromDB(),
      loadCertificatesFromDB()
    ]);

    // Check if data has changed
    const hasChanges = 
      JSON.stringify(dbData.skills) !== JSON.stringify(skills) ||
      JSON.stringify(dbData.education) !== JSON.stringify(education) ||
      JSON.stringify(dbData.experience) !== JSON.stringify(experience) ||
      JSON.stringify(dbData.projects) !== JSON.stringify(projects) ||
      JSON.stringify(dbData.languages) !== JSON.stringify(languages) ||
      JSON.stringify(dbData.certificates) !== JSON.stringify(certificates);

    if (hasChanges) {
      dbData = { skills, education, experience, projects, languages, certificates };
      await refreshAll();
      showToast('Database synced. Frontend updated with latest data.', 'info');
    }
  } catch (e) {
    console.warn('Sync failed', e);
  }
}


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

// ---- INIT ----
(async function init() {
  try {
    config = await loadConfig();
    await loadAllData();
    await refreshAll();

    // Start syncing ONLY ONCE
    setInterval(syncDatabaseChanges, SYNC_INTERVAL);

  } catch (e) {
    console.error("Admin init failed:", e);
  }
})();