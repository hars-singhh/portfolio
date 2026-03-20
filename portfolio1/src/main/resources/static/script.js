// MATRIX RAIN EFFECT (dynamic)
function createMatrixRain() {
  const canvas = document.querySelector('.matrix-rain');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Use dynamic text from config; fallback to old string
  const baseText =
    window.heroMatrixText ||
    'HARS SINGH BACKEND DEVELOPER';
  const chars = (baseText + ' ').split(''); // array of characters

  const fontSize = 14;
  let columns = canvas.width / fontSize;
  let drops = Array(Math.floor(columns)).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00f5ff';
    ctx.font = `${fontSize}px monospace`;

    drops.forEach((y, i) => {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, y * fontSize);
      if (y * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      } else {
        drops[i] = y + 1;
      }
    });
  }

  setInterval(draw, 50);
}

// PREMIUM PARTICLES BACKGROUND
function initParticles() {
  const bgCanvas = document.getElementById('bg-particles');
  if (!bgCanvas || !bgCanvas.getContext) return;
  const bgCtx = bgCanvas.getContext('2d');

  function resize() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1
    });
  }

  function animateBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > bgCanvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > bgCanvas.height) p.vy *= -1;

      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(0,245,255,${p.radius * 0.3})`;
      bgCtx.fill();
    });
    requestAnimationFrame(animateBg);
  }
  animateBg();
}

// GLITCH LETTER DELAYS
function initGlitchText() {
  const chars = document.querySelectorAll('.char');
  chars.forEach((char, index) => {
    char.style.animation = 'letterGlitch 4s infinite';
    char.style.animationDelay = `${index * 0.08}s`;
  });
}

// STATS COUNTER
function animateStats() {
  const stats = document.querySelectorAll('.stat-number');
  stats.forEach(stat => {
    const target = parseInt(stat.dataset.target, 10);
    if (isNaN(target)) return;
    let count = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
      count += increment;
      stat.textContent = Math.floor(count);
      if (count >= target) {
        stat.textContent = target;
        clearInterval(timer);
      }
    }, 25);
  });
}

// CUSTOM CURSOR MOVEMENT
document.addEventListener('mousemove', e => {
  const cursor = document.querySelector('.cursor');
  const trail = document.querySelector('.cursor-trail');
  if (!cursor || !trail) return;
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  trail.style.left = e.clientX + 'px';
  trail.style.top = e.clientY + 'px';
});

// HAMBURGER NAV TOGGLE
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// THEME TOGGLE + LOCALSTORAGE
function initTheme() {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem('theme') || 'light';
  document.body.dataset.theme = saved;

  toggle.addEventListener('click', () => {
    const current = document.body.dataset.theme === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.body.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
}

// 🔥 FETCH CV DATA FROM DATABASE
async function fetchCVProfile() {
  try {
    const res = await fetch('/api/cv/profile');
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Could not fetch CV profile:', e);
  }
  return null;
}

async function fetchEducation() {
  try {
    const res = await fetch('/api/cv/education');
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Could not fetch education:', e);
  }
  return [];
}

async function fetchExperience() {
  try {
    const res = await fetch('/api/cv/experience');
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Could not fetch experience:', e);
  }
  return [];
}

async function fetchProjects() {
  try {
    const res = await fetch('/api/cv/projects');
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Could not fetch projects:', e);
  }
  return [];
}

async function fetchSkills() {
  try {
    const res = await fetch('/api/cv/skills');
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Could not fetch skills:', e);
  }
  return [];
}

async function fetchLanguages() {
  try {
    const res = await fetch('/api/cv/languages');
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Could not fetch languages:', e);
  }
  return [];
}

async function fetchCertificates() {
  try {
    const res = await fetch('/api/cv/certificates');
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Could not fetch certificates:', e);
  }
  return [];
}
async function getConfig() {
  try {
    // Try server first (admin saves to /api/config)
    const res = await fetch('/api/config');
    if (res.ok) {
      const text = await res.text();
      if (text && text !== 'null') {
        try { return JSON.parse(text); } catch (e) { console.warn('Could not parse server config JSON', e); }
      }
    }
  } catch (e) {
    console.warn('Could not fetch config from server, falling back to localStorage', e);
  }

  try {
    const configStr = localStorage.getItem('portfolioConfig');
    if (configStr) {
      return JSON.parse(configStr);
    }
  } catch (e) {
    console.warn('Could not parse portfolioConfig from localStorage:', e);
  }
  return null;
}

// Helper: detect URL-like strings
function isUrl(str) {
  if (!str) return false;
  return /^(https?:\/\/)/i.test(str) || /^www\./i.test(str);
}

function renderCompany(company) {
  if (!company) return '';
  if (isUrl(company)) {
    const url = company.startsWith('http') ? company : 'https://' + company;
    return ` <a href="${url}" target="_blank" class="experience-link">${company}</a>`;
  }
  return ` @ ${company}`;
}

// 🔥 GET CV DATA AND MERGE WITH CONFIG
async function getCVData() {
  try {
    // Fetch all data in parallel
    const [profile, config] = await Promise.all([
      fetchCVProfile(),
      getConfig()
    ]);

    // Merge database profile with config (DB `profile` authoritative for About & Contact)
    const merged = {
      name: profile?.name || config?.name || 'Hars Singh',
      field: profile?.field || config?.role || 'Backend Developer',
      role: profile?.field || config?.role || 'Backend Developer',
      aboutText: profile?.aboutMe || config?.aboutText || 'Passionate developer',
      phone: profile?.phone || config?.phone || '+91 0000000000',
      email: profile?.email || config?.contact?.email || 'hars@example.com',
      contact: {
        email: profile?.email || config?.contact?.email || 'hars@example.com',
        location: profile?.location || config?.contact?.location || 'Kolkata, West Bengal',
        linkedin: profile?.linkedinUrl,
        github: profile?.githubUrl,
        twitter: profile?.twitterUrl
      },
      config: config
    };
    
    return merged;
  } catch (e) {
    console.error('Error getting CV data:', e);
    const cfg = await getConfig();
    return cfg || {};
  }
}

// 🔥 PREMIUM CONTACT FORM FUNCTIONS
async function handleContactForm(e) {
  e.preventDefault();
  
  const name = document.getElementById('user-name').value.trim();
  const email = document.getElementById('user-email').value.trim();
  const message = document.getElementById('user-message').value.trim();
  
  if (!name || !email || !message) {
    showPremiumMessage('Please fill all fields!', 'error');
    return;
  }
  
  // Try to save to server (falls back to local)
  await saveContactMessage({ name, email, message, date: new Date().toISOString() });
  
  // ★★★ SHOW PREMIUM SUCCESS ★★★
  showPremiumMessage('Message sent successfully! 🚀<br>I will contact you within 24 hours.', 'success');
  
  // ★★★ RESET FORM ★★★
  document.getElementById('contact-form').reset();
}

function showPremiumMessage(text, type = 'success') {
  // Remove existing message
  const existing = document.getElementById('contact-message');
  if (existing) existing.remove();
  
  // Create premium toast
  const toast = document.createElement('div');
  toast.id = 'contact-message';
  toast.className = `contact-message ${type}`;
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <div>${text}</div>
    <button class="toast-close">&times;</button>
  `;
  
  document.querySelector('.contact-content').appendChild(toast);
  
  // Auto remove after 5s
  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 5000);
  
  // Close button
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.remove();
  });
  
  // Animate in
  requestAnimationFrame(() => toast.classList.add('show'));
}

async function saveContactMessage(msg) {
  try {
    // Try server first
    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msg)
    });
    if (res.ok) {
      console.log('💾 Message saved to server:', msg);
      return;
    }
    throw new Error('Server rejected message');
  } catch (e) {
    console.warn('Falling back to local save for message', e);
    try {
      let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      messages.unshift(msg);
      if (messages.length > 50) messages = messages.slice(0, 50);
      localStorage.setItem('contactMessages', JSON.stringify(messages));
      console.log('💾 Message saved locally:', msg);
    } catch (err) {
      console.error('Save failed:', err);
    }
  }
}

// 🔥 FIXED CONTENT POPULATION - Fetches from Database
async function initContent() {
  console.log('🔥 initContent START - Loading from Database');
  
  // Fetch all CV data from database
  const cvData = await getCVData();
  const profile = await fetchCVProfile();
  const education = await fetchEducation();
  const experience = await fetchExperience();
  const projects = await fetchProjects();
  const skills = await fetchSkills();
  const languages = await fetchLanguages();
  const certificates = await fetchCertificates();

  // 🔥 HERO SECTION - Name and Field from Database
  const name = profile?.name || cvData.name || 'Hars Singh';
  const role = profile?.field || cvData.field || 'Backend Developer';
  const locationText = cvData.contact?.location || 'Kolkata, West Bengal';
  const heroImage = cvData.config?.heroImage || 'image/Portfolio_image.jpeg';

  // HERO DOM elements
  const heroNameEl = document.getElementById('hero-name');
  const heroRoleEl = document.getElementById('hero-role');
  const heroLocEl  = document.getElementById('hero-location');
  const heroImgEl  = document.getElementById('hero-image');

  // Role badge
  if (heroRoleEl) heroRoleEl.textContent = role;

  // Location
  if (heroLocEl) heroLocEl.textContent = locationText;

  // Image
  if (heroImgEl) {
    heroImgEl.src = heroImage;
    heroImgEl.alt = name;
  }

  // Glitch name: rebuild chars from database name
  if (heroNameEl) {
    heroNameEl.setAttribute('data-text', name);
    heroNameEl.innerHTML = '';
    name.split('').forEach(ch => {
      if (ch === ' ') {
        heroNameEl.appendChild(document.createElement('br'));
      } else {
        const span = document.createElement('span');
        span.className = 'char';
        span.dataset.char = ch;
        span.textContent = ch;
        heroNameEl.appendChild(span);
      }
    });
  }

  // Save matrix text globally for matrix rain function
  window.heroMatrixText = `${name.toUpperCase()} ${role.toUpperCase()}`;

  // 🔥 ABOUT ME - From Database
  const aboutEl = document.getElementById('about-text');
  const aboutText = profile?.aboutMe || 'Passionate developer crafting scalable solutions.';
  if (aboutEl) {
    aboutEl.textContent = aboutText;
    console.log('✅ About loaded from database');
  }

  // 🔥 SKILLS - From Database
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    if (skills.length > 0) {
      skillsGrid.innerHTML = skills.map(s => `
        <div class="skill-item">
         <div class="skill-icon">💻</div>
         <div class="skill-name">${s.skillName}</div>
         <div class="skill-bar">
           <div class="skill-progress" data-width="${s.proficiency}%"></div>
         </div>
         <div class="skill-level">${s.category}</div>
        </div>
      `).join('');
      requestAnimationFrame(() => {
        document.querySelectorAll('.skill-progress').forEach(el => {
         el.style.width = el.dataset.width;
        });
      });
    } else {
      skillsGrid.innerHTML = '<p class="no-data">No skills added yet. <a href="admin.html">Add skills in Admin</a></p>';
    }
    console.log('✅ Skills loaded from database:', skills.length);
  }

  // 🔥 EDUCATION - From Database (FULLY SAFE VERSION)
const educationTimeline = document.getElementById('education-timeline');
if (educationTimeline) {
    if (education && education.length > 0) {
        educationTimeline.innerHTML = education.map(ed => {
            // Safe data extraction with fallbacks
            const startYear = String(ed.startYear || 'Year TBD');
            const degree = ed.degree || 'Degree';
            const institution = ed.institution || 'Institution';
            const field = ed.field || ' ';
            const description = ed.description || '';
            const certificateUrl = ed.certificateUrl || '';
            
            return `
                <div class="experience-item">
                    <div class="experience-content">
                        <div class="experience-date">${startYear}</div>
                        <div class="experience-title">${degree}</div>
                        <p><strong>${institution}</strong> • ${field}</p>
                        ${description ? `<p class="description">${description}</p>` : ''}
                        ${certificateUrl ? `<a href="${certificateUrl}" target="_blank" class="experience-link"><i class="fas fa-arrow-up-right-from-square"></i> View Certificate</a>` : ''}
                    </div>
                </div>
            `;
        }).join('');
        console.log('✅ Education loaded from database:', education.length);
    } else {
        educationTimeline.innerHTML = '<p class="no-data">No education added yet.</p>';
    }
}


  // 🔥 LANGUAGES - From Database
  const languagesGrid = document.getElementById('languages-grid');
  if (languagesGrid) {
    if (languages.length > 0) {
      languagesGrid.innerHTML = languages.map(l => `
        <div class="skill-item">
         <div class="skill-icon">🌐</div>
         <div class="skill-name">${l.languageName}</div>
         <div class="skill-bar">
           <div class="skill-progress" data-width="100%" style="background: linear-gradient(90deg, #00f5ff, #00b5ff);"></div>
         </div>
         <div class="skill-level">${l.proficiency}</div>
        </div>
      `).join('');
    } else {
      languagesGrid.innerHTML = '<p class="no-data">No languages added yet.</p>';
    }
    console.log('✅ Languages loaded from database:', languages.length);
  }

  // 🔥 EXPERIENCE - From Database
const renderCompany = (company) => {
    if (!company || company === null || company === 'null' || company.trim() === '') {
        return '';
    }
    let companyName = company;
    try {
        if (company.includes('http')) {
            companyName = company.split('/')[2]?.replace('www.', '') || company;
        }
    } catch {
        companyName = company;
    }
    // ✅ FIXED: Proper HTML structure (was missing closing </a>)
 return `<span style="margin-left: 10px; font-size: 0.95em;">
                <a href="${company}" target="_blank" rel="noopener" 
                   style="color: #00f5ff; text-decoration: none;">
                    ${companyName}
                </a>
            </span>`;
};


// Experience rendering (same logic, just updated renderCompany call)
const expWrap = document.getElementById('experience-timeline');
if (expWrap) {
    if (experience && experience.length > 0) {
        expWrap.innerHTML = experience.map(e => {
            const startDate = e.startDate || 'Date TBD';
            const jobTitle = e.jobTitle || 'Position';
            const location = e.location || '';
            const description = e.description || '';
            const responsibilities = e.responsibilities || '';
            const companyLink = renderCompany(e.company);
            
            return `
                <div class="experience-item">
                    <div class="experience-content">
                        <div class="experience-date">${startDate}</div>
                        <div class="experience-title">
                            ${jobTitle}${companyLink}
                        </div>
                        ${location ? `<p><strong>${location}</strong></p>` : ''}
                        ${description ? `<p>${description}</p>` : ''}
                        ${responsibilities ? `<p class="sub-text">📌 ${responsibilities}</p>` : ''}
                    </div>
                </div>
            `;
        }).join('');
        console.log('✅ Experience loaded:', experience.length);
    } else {
        expWrap.innerHTML = '<p class="no-data">No experience added yet.</p>';
    }
}

  // 🔥 PROJECTS - From Database
  const projectsWrap = document.getElementById('projects-timeline');
  if (projectsWrap) {
      if (projects.length > 0) {
      projectsWrap.innerHTML = projects.map(p => `
        <div class="experience-item">
         <div class="experience-content">
           <div class="experience-date">${p.startDate}</div>
           <div class="experience-title">
             ${p.name}
             ${p.projectUrl ? `<a href="${p.projectUrl}" target="_blank" class="experience-link"><i class="fas fa-arrow-up-right-from-square"></i></a>` : ''}
           </div>
           <p>${p.description}</p>
           ${p.technologies ? `<p class="sub-text">🛠️ ${p.technologies}</p>` : ''}
           ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" class="experience-link"><i class="fab fa-github"></i> GitHub</a>` : ''}
         </div>
        </div>
      `).join('');
    } else {
      projectsWrap.innerHTML = '<p class="no-data">No projects added yet. <a href="admin.html">Add projects in Admin</a></p>';
    }
    console.log('✅ Projects loaded from database:', projects.length);
  }

  // 🔥 CERTIFICATES - From Database
  const certificatesWrap = document.getElementById('certificates-grid');
  if (certificatesWrap) {
    if (certificates.length > 0) {
      certificatesWrap.innerHTML = certificates.map((cert, idx) => `
        <div class="certificate-item" style="animation-delay: ${idx * 0.1}s;">
          <div class="certificate-image">
            <img src="/api/cv/certificates/${cert.id}/image" alt="${cert.certificateName}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22140%22%3E%3Crect fill=%2223213a%22 width=%22200%22 height=%22140%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2214%22 fill=%2200f5ff%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E${cert.certificateName}%3C/text%3E%3C/svg%3E'">
          </div>
          <div class="certificate-name">
            <i class="fas fa-award certificate-badge"></i>
            ${cert.certificateName}
          </div>
          <div class="certificate-org">${cert.issuingOrganization}</div>
          ${cert.certificateUrl ? `<a href="${cert.certificateUrl}" target="_blank" class="cert-link"><i class="fas fa-eye"></i> View</a>` : ''}
          ${cert.credentialUrl ? `<a href="${cert.credentialUrl}" target="_blank" class="cert-link"><i class="fas fa-link"></i> Credential</a>` : ''}
        </div>
      `).join('');
    } else {
      certificatesWrap.innerHTML = '<p class="no-data">No certificates added yet. <a href="admin.html">Add certificates in Admin</a></p>';
    }
    console.log('✅ Certificates loaded from database:', certificates.length);
  }

  // 🔥 CONTACT SECTION - From Database
const contactCfg = cvData.contact || {
  email: 'hars@example.com',
  location: 'Kolkata, West Bengal'
};

const phone = profile?.phone || '+91 0000000000';
const contact = document.querySelector('.contact-content');

if (contact) {
  contact.innerHTML = `
    <div class="contact-info">
      <p>
        <strong>Email:</strong>
        <a 
          href="mailto:${contactCfg.email}"
          style="color: inherit; text-decoration: none; font-weight: 500;"
        >
          ${contactCfg.email}
        </a>
      </p>

      <p>
        <strong>Location:</strong> ${contactCfg.location}
      </p>

      <p>
        <strong>Phone:</strong>
        <a 
          href="tel:${phone}"
          style="color: inherit; text-decoration: none; font-weight: 500;"
        >
          ${phone}
        </a>
      </p>

      <p><strong>Freelance:</strong> Available</p>
    </div>

    <!-- PREMIUM MESSAGE DISPLAY -->
    <div 
      id="contact-message" 
      class="contact-message"
      style="margin-top: 12px;"
    ></div>

    <form class="contact-form" id="contact-form">
      <input type="text" id="user-name" placeholder="Your Name" required />
      <input type="email" id="user-email" placeholder="Your Email" required />
      <textarea id="user-message" placeholder="Your Message" required></textarea>

      <button type="submit" class="btn-primary premium-btn">
        <i class="fas fa-paper-plane"></i> Send Message
      </button>
    </form>
  `;

  // 🔥 ATTACH PREMIUM HANDLER
  document
    .getElementById('contact-form')
    .addEventListener('submit', handleContactForm);
}

  // 🔥 STATS SECTION - Based on Database Counts
  const yearsEl = document.getElementById('years-stat');
  const projectsEl = document.getElementById('projects-stat');
  const clientsEl = document.getElementById('clients-stat');
  
  if (yearsEl) yearsEl.dataset.target = skills.length;
  if (projectsEl) projectsEl.dataset.target = projects.length;
  if (clientsEl) clientsEl.dataset.target = experience.length;

  console.log('✅ initContent COMPLETE - All data loaded from database');

 // Footer dynamic content
const footerAboutEl  = document.getElementById('footer-about-text');
const footerCopyEl   = document.getElementById('footer-copy');
const footerSocialEl = document.getElementById('footer-social-links');

if (footerAboutEl) {
  footerAboutEl.textContent =
    profile?.aboutMe || 'Passionate developer building scalable systems.';
}

if (footerCopyEl) {
  const year = new Date().getFullYear();
  const copyName = profile?.name || 'Hars Singh';
  footerCopyEl.textContent = `© ${year} ${copyName}. All rights reserved.`;
}

if (footerSocialEl) {
  const socials = [];
  
  // Pull from config.socials (stored in /api/config)
  const configSocials = cvData.config?.socials || {};

  // LinkedIn
  if (configSocials.linkedin)
    socials.push({
      icon: 'fab fa-linkedin-in',
      label: 'LinkedIn',
      url: configSocials.linkedin
    });

  // GitHub (from config socials)
  if (configSocials.github)
    socials.push({
      icon: 'fab fa-github',
      label: 'GitHub',
      url: configSocials.github
    });

  // Twitter
  if (configSocials.twitter)
    socials.push({
      icon: 'fab fa-x-twitter',
      label: 'Twitter',
      url: configSocials.twitter
    });

  // Instagram
  if (configSocials.instagram)
    socials.push({
      icon: 'fab fa-instagram',
      label: 'Instagram',
      url: configSocials.instagram
    });

  // Facebook
  if (configSocials.facebook)
    socials.push({
      icon: 'fab fa-facebook-f',
      label: 'Facebook',
      url: configSocials.facebook
    });

  footerSocialEl.innerHTML = socials.map(s => `
    <a href="${s.url}"
       target="_blank"
       rel="noopener noreferrer"
       title="${s.label}"
       style="
         color: #00f5ff;
         font-size: 20px;
         margin-right: 14px;
         text-decoration: none;
         display: inline-flex;
         align-items: center;
         gap: 6px;
         transition: transform 0.3s ease, color 0.3s ease;
       "
       onmouseover="this.style.transform='scale(1.2)'"
       onmouseout="this.style.transform='scale(1)'"
    >
      <i class="${s.icon}"></i>
    </a>
  `).join('');
}
}

// 🔥 SUPER CV PDF - FULLY DYNAMIC FROM DATABASE ✅
const cvBtn = document.getElementById('download-cv');
if (cvBtn) {
  cvBtn.addEventListener('click', async () => {
    // Fetch all CV data from database
    const profile = await fetchCVProfile();
    const education = await fetchEducation();
    const experience = await fetchExperience();
    const projects = await fetchProjects();
    const skills = await fetchSkills();
    const languages = await fetchLanguages();
    const certificates = await fetchCertificates();

    if (!profile) {
      alert('Please use Admin panel first to add profile data');
      return;
    }

    cvBtn.disabled = true;
    cvBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating CV...';

    // 🔥 COMBINE EXPERIENCE + PROJECTS FOR CV
    const allExperience = [
      ...experience.map(e => {
        const isCompanyUrl = isUrl(e.company);
        return {
          title: e.jobTitle,
          company: isCompanyUrl ? '' : e.company,
          date: `${e.startDate}`,
          desc: e.description || e.responsibilities,
          location: e.location,
          link: isCompanyUrl ? e.company : null
        };
      }),
      ...projects.map(p => ({
        title: `[PROJECT] ${p.name}`,
        company: '',
        date: `${p.startDate}`,
        desc: p.description,
        link: p.projectUrl
      }))
    ];

    // 🔥 DYNAMIC NAME + ROLE FOR CV
    const cvName = (profile.name || 'Hars Singh').toUpperCase();
    const cvRole = (profile.field || 'Backend Developer').toUpperCase();
    const portfolioUrl = window.location.origin;

    // PERFECT 1-PAGE LAYOUT WITH DATABASE DATA ✅
    const cvHTML = `
      <div style="font-family: Arial, sans-serif; width: 190mm; padding: 15mm 10mm 10mm 10mm; font-size: 12px; line-height: 1.8; color: #000; background: white; margin: 0;">
        <div style="display: flex; gap: 12mm; min-height: 260mm;">
         <!-- LEFT COLUMN -->
         <div style="flex: 1; background: #2a2a2a; color: white; padding: 12px; border-radius: 4px;">
           <h1 style="font-size: 24px; margin: 0 0 8px 0; color: #00d4ff; font-weight: 900;">${cvName}</h1>
           <p style="font-size: 13px; margin: 0 0 20px 0; opacity: 0.9; font-weight: 500;">${cvRole}</p>
           
           <h3 style="font-size: 13px; margin: 12px 0 8px 0; border-bottom: 1px solid #00d4ff; padding-bottom: 4px;">CONTACT</h3>
           <p style="margin: 3px 0; font-size: 11px;">${profile.phone || '+91 0000000000'}</p>
           <p style="margin: 3px 0; font-size: 11px;">${profile.email || 'hars@example.com'}</p>
           <p style="margin: 3px 0; font-size: 11px;">Kolkata, West Bengal</p>
           <p style="margin: 3px 0; font-size: 11px;"><a href="${portfolioUrl}" style="color: #00d4ff; text-decoration: none;">${portfolioUrl}</a></p>
           
           <h3 style="font-size: 13px; margin: 12px 0 8px 0; border-bottom: 1px solid #00d4ff; padding-bottom: 4px;">SKILLS</h3>
           ${skills.slice(0, 10).map(s => `<div style="margin: 2px 0; font-size: 11px;">${s.skillName} (${s.proficiency}%)</div>`).join('') || '<div style="font-size: 11px; opacity: 0.7;">Add skills in Admin</div>'}
           
           <h3 style="font-size: 13px; margin: 12px 0 8px 0; border-bottom: 1px solid #00d4ff; padding-bottom: 4px;">CERTIFICATES</h3>
           ${certificates.map(c => `<div style="margin: 2px 0; font-size: 11px;">• ${c.certificateName}</div>`).join('') || '<div style="margin: 2px 0; font-size: 11px; opacity: 0.7;">No certificates</div>'}
           
           <h3 style="font-size: 13px; margin: 12px 0 8px 0; border-bottom: 1px solid #00d4ff; padding-bottom: 4px;">LANGUAGES</h3>
           ${languages.map(l => `<div style="margin: 2px 0; font-size: 11px;">${l.languageName} - ${l.proficiency}</div>`).join('') || '<div style="font-size: 11px; opacity: 0.7;">English</div>'}
           
           <h3 style="font-size: 13px; margin: 12px 0 8px 0; border-bottom: 1px solid #00d4ff; padding-bottom: 4px;">LINKS</h3>
           ${profile.linkedinUrl ? `<div style="margin: 2px 0; font-size: 11px;"><a href="${profile.linkedinUrl}" style="color: #5B9BFF;">LinkedIn</a></div>` : ''}
           ${profile.githubUrl ? `<div style="margin: 2px 0; font-size: 11px;"><a href="${profile.githubUrl}" style="color: #5B9BFF;">GitHub</a></div>` : ''}
         </div>
         
         <!-- RIGHT COLUMN -->
         <div style="flex: 2; padding: 12px;">
           <h3 style="font-size: 13px; margin: 0 0 8px 0; border-bottom: 1px solid #333; padding-bottom: 4px;">PROFILE</h3>
           <p style="margin: 0 0 12px 0; text-align: justify; font-size: 11.5px; line-height: 1.6;">${profile.aboutMe || 'Backend Developer'}</p>
           
           <h3 style="font-size: 13px; margin: 12px 0 8px 0; border-bottom: 1px solid #333; padding-bottom: 4px;">EXPERIENCE & PROJECTS</h3>
           ${allExperience.map(e => `
             <div style="margin-bottom: 11px;">
               <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                 <span style="font-weight: 600; font-size: 12px;">${e.title}${e.company ? ' @ ' + e.company : ''}</span>
                 <span style="font-size: 11px; opacity: 0.8;">${e.date}</span>
               </div>
               ${e.location ? `<p style="margin: 2px 0; font-size: 10.5px; opacity: 0.8;">${e.location}</p>` : ''}
               <p style="margin: 0 0 3px 0; font-size: 11px; line-height: 1.5;">${e.desc || ''}</p>
               ${e.link ? `<p style="margin: 0; font-size: 10px;"><a href="${e.link}" style="color: #5B9BFF; word-break: break-all;">${e.link}</a></p>` : ''}
             </div>
           `).join('') || '<p style="font-size: 11px; opacity: 0.7;">No experience/projects added</p>'}
           
           <h3 style="font-size: 13px; margin: 12px 0 8px 0; border-bottom: 1px solid #333; padding-bottom: 4px;">EDUCATION</h3>
           ${education.map(ed => `
             <div style="margin-bottom: 11px;">
               <div style="display: flex; justify-content: space-between; margin-bottom: 3px;">
                 <span style="font-weight: 600; font-size: 12px;">${ed.degree} in ${ed.field}</span>
                 <span style="font-size: 11px;">${ed.startYear}</span>
               </div>
               <p style="margin: 0; font-size: 11px;">${ed.institution}</p>
               ${ed.description ? `<p style="margin: 3px 0; font-size: 10.5px; opacity: 0.8;">${ed.description}</p>` : ''}
             </div>
           `).join('') || '<p style="font-size: 11px; opacity: 0.7;">No education added</p>'}
         </div>
        </div>
      </div>
    `;

    const cvDiv = document.createElement('div');
    cvDiv.innerHTML = cvHTML;
    cvDiv.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      background: white; z-index: 99999; padding: 0; margin: 0;
      display: flex; align-items: center; justify-content: center;
    `;
    document.body.appendChild(cvDiv);

    const options = {
      margin: [8, 8, 8, 8],
      filename: '${cvName}_CV.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 1.2, 
        useCORS: true, 
        allowTaint: true,
        letterRendering: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    setTimeout(async () => {
      try {
        await html2pdf().set(options).from(cvDiv.firstElementChild).save();
        console.log('✅ Perfect CV with Database Data downloaded!');
      } catch (err) {
        console.error('PDF Error:', err);
        alert('PDF failed - check console');
      } finally {
        cvBtn.disabled = false;
        cvBtn.innerHTML = '<i class="fas fa-file-arrow-down"></i> Download CV<div class="btn-glow"></div>';
        cvDiv.remove();
      }
    }, 100);
  });
}
// ---- SMALL SITE-BANNER FOR UPDATES ----
function showSiteUpdateBanner(message = 'Content updated by Admin', timeout = 4000) {
  // avoid duplicates
  if (document.getElementById('site-update-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'site-update-banner';
  banner.style.cssText = 'position: fixed; right: 16px; top: 16px; background: rgba(0,245,255,0.06); border: 1px solid rgba(0,245,255,0.18); color: #00f5ff; padding: 10px 14px; border-radius: 8px; z-index: 99999; backdrop-filter: blur(6px); display:flex; gap:8px; align-items:center; box-shadow: 0 6px 18px rgba(0,0,0,0.25);';
  banner.innerHTML = `
    <span style="font-weight:600;">${message}</span>
    <button id="site-update-refresh" style="background:transparent;border:0;color:inherit;cursor:pointer;padding:6px 8px;border-radius:6px;font-weight:600;">Refresh</button>
    <button id="site-update-close" style="background:transparent;border:0;color:inherit;cursor:pointer;padding:6px 8px;border-radius:6px;">✕</button>
  `;

  document.body.appendChild(banner);

  const refreshBtn = document.getElementById('site-update-refresh');
  const closeBtn = document.getElementById('site-update-close');

  refreshBtn?.addEventListener('click', () => location.reload());
  closeBtn?.addEventListener('click', () => banner.remove());

  setTimeout(() => {
    banner.remove();
  }, timeout);
}

// ---- WATCH FOR CONFIG CHANGES FROM ADMIN ----
window.addEventListener('storage', (e) => {
  // when config changes, re-init content and show a small banner
  if (e.key === 'portfolioConfig') {
    try {
      console.log('Detected portfolioConfig change — updating content');
      initContent();
      setTimeout(animateStats, 200);
      // show update banner (non-blocking)
      showSiteUpdateBanner('Content updated by Admin — live preview applied', 4000);
    } catch (err) {
      console.error('Error updating content after config change', err);
    }
  }

  // admin sets a timestamp; show a banner as well so user knows admin saved
  if (e.key === 'portfolioConfigUpdatedAt') {
    try {
      showSiteUpdateBanner('Admin saved changes — preview refreshed', 3500);
    } catch (err) {
      console.error(err);
    }
  }
});
// ========== ✅ FIXED LENIS SMOOTH SCROLLING ==========
function initLenis() {
  if (window.lenis) return; // Prevent double init

  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/+esm';
  script.type = 'module';
  script.async = true;
  document.head.appendChild(script);

  script.onload = () => {
    (async () => {
      const { default: Lenis } = await import('https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/+esm');
      
      window.lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });

      function raf(time) {
        window.lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      window.lenis.on('scroll', (e) => {
        const progressEl = document.getElementById('scroll-progress');
        if (progressEl) {
          const scrollTop = e.scroll;
          const docHeight = document.body.scrollHeight - window.innerHeight;
          const progress = (scrollTop / docHeight) * 100;
          progressEl.style.width = progress + '%';
        }
      });
    })();
  };
}

// ========== SMOOTH NAVIGATION ==========
function initSmoothScroll() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          if (window.lenis) {
            window.lenis.scrollTo(targetSection, {
              duration: 1.5,
              easing: (t) => 1 - Math.pow(1 - t, 3),
              offset: -80
            });
          } else {
            targetSection.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
          
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
          
          document.querySelector('.nav-menu')?.classList.remove('active');
          document.querySelector('.hamburger')?.classList.remove('active');
        }
      }
    });
  });
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // smooth reveal on section
        entry.target.classList.add('animate-in', 'scroll-animate');
        
        const sectionId = entry.target.id;
        if (sectionId) {
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '-10% 0px -15% 0px'
  });

  // Observe each section
  document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
  });

  // Observe each card – NO inline styles now (CSS handles initial state)
  document.querySelectorAll('.skill-item, .experience-item').forEach(item => {
    observer.observe(item);
  });
}

// ========== NAVBAR SCROLL EFFECTS ==========
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  let ticking = false;

  function updateNavbar() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });
}

// ✅ PERFECT INITIALIZATION - Content FIRST, then animations
window.addEventListener('load', () => {
  console.log('🌟 Portfolio LOADED');
  
  // 1. CONTENT FIRST (skills/education/projects WILL load now + HERO DYNAMIC)
  initContent();
  initTheme();
  
  // 2. THEN ANIMATIONS (matrix now uses dynamic text from config)
  createMatrixRain();
  initParticles();
  initGlitchText();
  setTimeout(animateStats, 800);
  
  // 3. SMOOTH SCROLL (with proper timing)
  setTimeout(() => {
    initLenis();
    initSmoothScroll();
    initScrollAnimations();
    initNavbarScroll();
  }, 500); // Wait for content to render
  
  console.log('✅ All systems ready!');
});
