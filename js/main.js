/* =============================================
   ADV. SHITAL S. DESHMUKH — MAIN JAVASCRIPT
   ============================================= */

// ── DATA ────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "About Me", href: "about.html" },
  { label: "Education", href: "education.html" },
  { label: "Internships", href: "internships.html" },
  { label: "Volunteering", href: "volunteering.html" },
  { label: "Contact Me", href: "contact.html" },
];

const EDUCATION_DATA = [
  {
    degree: "Master of Social Work (MSW)",
    college: "Mahatma Jyotiba Fule College of Social Science",
    location: "Buldhana",
    year: "2026",
  },
  {
    degree: "Bachelor of Laws (LL.B.)",
    college: "D.E.S. Navalmal Firodia Law College (DES Law College)",
    location: "Pune",
    score: "60%",
    year: "2025",
  },
  {
    degree: "Bachelor of Arts (B.A.)",
    college: "Late B.S. Arts, Prof. N.G. Science & A.G. Commerce College",
    location: "Sakharkherda, District Buldhana",
    score: "78.7%",
    year: "2022",
  },
];

const INTERNSHIP_DATA = [
  {
    period: "June – July 2024",
    mentor: "Adv. V. A. Wankhede",
    location: "District & Sessions Court, Buldhana",
  },
  {
    period: "May – June 2023",
    mentor: "Adv. Rajesh N. Deshmukh",
    location: "District & Sessions Court, Buldhana",
  },
];

// ── SVG ICONS ────────────────────────────────────
const icons = {
  scale: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 4-1 7-1s5 1 7 1h2"/></svg>`,
  menu: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  chevronRight: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  gavel: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 12.5-8 8a2.119 2.119 0 0 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/></svg>`,
  shieldCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  scaleSm: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 4-1 7-1s5 1 7 1h2"/></svg>`,
  award: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>`,
  bookOpen: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>`,
  graduationCap: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>`,
  graduationCapSm: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>`,
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
  mapPin: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  awardSm: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>`,
  briefcase: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2Z"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M12 12v4"/><path d="M8 12h8"/></svg>`,
  userCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  heartSm: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  compass: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  globe: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  mail: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.54 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mapPinLg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  send: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  checkCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>`,
};

// ── NAVBAR ────────────────────────────────────────
function renderNavbar() {
  const navEl = document.getElementById("navbar");
  if (!navEl) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const linksHtml = NAV_LINKS.map((link) => {
    const isActive =
      link.href === currentPage ||
      (currentPage === "" && link.href === "index.html");
    return `<a href="${link.href}" class="${isActive ? "active" : ""}">${link.label}</a>`;
  }).join("");

  navEl.innerHTML = `
    <nav class="navbar">
      <div class="navbar-inner">
        <a href="index.html" class="navbar-logo">
          ${icons.scale}
          <div class="navbar-logo-text">
            <span class="title">Advocate</span>
            <span class="sub">Adv. Shital S. Deshmukh</span>
          </div>
        </a>
        <div class="navbar-links" id="navLinks">${linksHtml}</div>
        <button class="navbar-mobile-btn" id="mobileMenuBtn" aria-label="Toggle menu">
          ${icons.menu}
        </button>
      </div>
      <div class="navbar-mobile-menu" id="mobileMenu">
        ${NAV_LINKS.map((link) => `<a href="${link.href}">${link.label}</a>`).join("")}
      </div>
    </nav>
  `;

  // Mobile toggle
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.innerHTML = open ? icons.x : icons.menu;
  });
}

// ── FOOTER ────────────────────────────────────────
function renderFooter() {
  const footerEl = document.getElementById("footer");
  if (!footerEl) return;

  footerEl.innerHTML = `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div>
            <div class="footer-logo">
              ${icons.scale}
              <div class="footer-logo-text">
                <div class="title">Advocate</div>
                <div class="sub">Shital S. Deshmukh</div>
              </div>
            </div>
            <p class="footer-tagline">"Committed to justice, ethics, and client-focused legal practice at the District and Sessions Court, Buldhana."</p>
          </div>

          <div>
            <h4 class="footer-section-title">Quick Links</h4>
            <ul class="footer-links">
              ${NAV_LINKS.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
            </ul>
          </div>

          <div>
            <h4 class="footer-section-title">Court Residence</h4>
            <ul class="footer-contact-list">
              <li>${icons.mapPinLg}<span>District and Sessions Court,<br>Buldhana, Maharashtra</span></li>
              <li>${icons.mail}<span>shitaldeshmukh2905@gmail.com</span></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} <b> Adv. Shital S. Deshmukh. </b> Developed and Maintained by
              Heramb Kondhare. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  `;
}

// ── HOME PAGE ────────────────────────────────────
function initHomePage() {
  const homeEl = document.getElementById("home-page");
  if (!homeEl) return;

  homeEl.innerHTML = `
    <div class="flex flex-col">
      <!-- Hero -->
      <section class="hero">
        <div class="hero-bg">
          <img src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=2000" alt="Law library">
        </div>
        <div class="hero-content">
          <div class="hero-text animate-fade-in-up">
            <h1 class="serif-font">Legal Integrity &amp; <br><span>Ethical Representation</span></h1>
            <p>Advocate Shital S. Deshmukh is a practicing advocate at the District and Sessions Court, Buldhana, committed to justice, ethics, and client-focused legal practice.</p>
            <div class="hero-btns">
              <a href="about.html" class="btn-primary">Know More ${icons.chevronRight}</a>
              <a href="contact.html" class="btn-outline">Contact Advocate</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Pillars -->
      <section class="pillars-section">
        <div class="container">
          <div class="section-header">
            <h2 class="serif-font">Our Core Pillars</h2>
            <div class="section-divider"></div>
          </div>
          <div class="pillar-grid">
            <div class="pillar-card">
              <div class="pillar-icon">${icons.scaleSm}</div>
              <h3 class="serif-font">Unwavering Justice</h3>
              <p>A firm commitment to the rule of law and ensuring every client receives fair representation.</p>
            </div>
            <div class="pillar-card">
              <div class="pillar-icon">${icons.shieldCheck}</div>
              <h3 class="serif-font">Professional Integrity</h3>
              <p>Maintaining the highest standards of ethics and confidentiality in every legal matter handled.</p>
            </div>
            <div class="pillar-card">
              <div class="pillar-icon">${icons.gavel}</div>
              <h3 class="serif-font">Courtroom Diligence</h3>
              <p>Thorough preparation and precise advocacy within the District and Sessions Court, Buldhana.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ── ABOUT PAGE ────────────────────────────────────
function initAboutPage() {
  const el = document.getElementById("about-page");
  if (!el) return;

  el.innerHTML = `
    <div class="about-section">
      <div class="about-grid">
        <div class="about-img-wrapper">
          <div class="about-img-frame">
            <img src="img/img2.jpeg" alt="Advocate Shital S. Deshmukh">
          </div>
          <div class="about-img-deco"></div>
        </div>
        <div>
          <p class="about-label">Legal Professional</p>
          <h2 class="about-name serif-font">Adv. Shital Sanjabrao Deshmukh</h2>
          <div class="about-text">
            <p>Advocate Shital Sanjabrao Deshmukh is a law graduate from Pune, originally hailing from Buldhana, Maharashtra. She completed her LL.B. in 2025 and is a qualified AIBE Advocate.</p>
            <p>She is currently practicing at the District and Sessions Court, Buldhana, handling matters with diligence, integrity, and a strong commitment to justice. Her legal journey reflects a balance of academic excellence, courtroom exposure, and grassroots engagement.</p>
          </div>
          <div class="about-badges">
            <div class="badge-card">
              ${icons.award}
              <div>
                <h5>AIBE Qualified</h5>
                <p>Certified Legal Advocate</p>
              </div>
            </div>
            <div class="badge-card">
              ${icons.bookOpen}
              <div>
                <h5>Pune Graduate</h5>
                <p>Academic Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── EDUCATION PAGE ────────────────────────────────
function initEducationPage() {
  const el = document.getElementById("education-page");
  if (!el) return;

  const cardsHtml = EDUCATION_DATA.map(
    (edu) => `
    <div class="edu-card">
      <div class="edu-card-inner">
        <h3 class="edu-degree serif-font">${edu.degree}</h3>
        <p class="edu-college">${edu.college}</p>
        <div class="edu-meta">
          <span>${icons.mapPin} ${edu.location}</span>
          <span>${icons.calendar} ${edu.year}</span>
          ${edu.score ? `<span class="score">${icons.awardSm} ${edu.score}</span>` : ""}
        </div>
      </div>
      <div class="edu-icon">${icons.graduationCapSm}</div>
    </div>
  `,
  ).join("");

  el.innerHTML = `
    <div class="education-section">
      <div class="education-inner">
        <div class="edu-header">
          ${icons.graduationCap}
          <h2 class="serif-font">Academic Credentials</h2>
          <div class="section-divider"></div>
        </div>
        <div class="edu-list">${cardsHtml}</div>
      </div>
    </div>
  `;
}

// ── INTERNSHIPS PAGE ─────────────────────────────
function initInternshipsPage() {
  const el = document.getElementById("internships-page");
  if (!el) return;

  const itemsHtml = INTERNSHIP_DATA.map((item, i) => {
    const side = i % 2 === 0 ? "left" : "right";
    return `
      <div class="timeline-item ${side}">
        <div class="timeline-card">
          <div class="timeline-period">${icons.calendar} ${item.period}</div>
          <h3 class="serif-font">${item.mentor}</h3>
          <p class="location">${icons.mapPin} ${item.location}</p>
          <p class="role">${icons.userCheck} Internship Trainee</p>
        </div>
        <div class="timeline-node"></div>
        <div class="timeline-spacer"></div>
      </div>
    `;
  }).join("");

  el.innerHTML = `
    <div class="internships-section">
      <div class="internships-inner">
        <div class="int-header">
          ${icons.briefcase}
          <h2 class="serif-font">Professional Internships</h2>
          <p class="sub">Timeline of courtroom exposure and mentorship</p>
          <div class="section-divider"></div>
        </div>
        <div class="timeline">${itemsHtml}</div>
      </div>
    </div>
  `;
}

// ── VOLUNTEERING PAGE ─────────────────────────────
function initVolunteeringPage() {
  const el = document.getElementById("volunteering-page");
  if (!el) return;

  el.innerHTML = `
    <div class="volunteering-section">
      <div class="volunteering-inner">
        <div class="vol-header">
          ${icons.heart}
          <h2 class="serif-font">Volunteering &amp; Social Impact</h2>
          <p>Bridging the gap in rural guidance and career counseling through dedicated grassroots engagement.</p>
          <div class="section-divider"></div>
        </div>

        <div class="vol-grid">
          <div>
            <span class="vol-badge">Jijau Foundation</span>
            <h3 class="vol-title serif-font">Founder &amp; Lead Volunteer</h3>
            <div class="vol-text">
              <p>Advocate Shital S. Deshmukh actively leads <strong>Jijau Foundation</strong>, an initiative dedicated to career counselling and educational guidance for students from rural and remote areas of Buldhana, Chandrapur, and Akola districts.</p>
              <p>The foundation primarily supports students from 8th, 9th, 10th, and 12th standards, helping them gain clarity about career paths, academic planning, and future opportunities.</p>
              <p class="vol-quote">"This initiative is deeply inspired by personal life experiences and aims to bridge the guidance gap faced by rural students."</p>
            </div>
          </div>

          <div class="vol-stats">
            <div class="vol-stat">
              ${icons.users}
              <h4>Target Groups</h4>
              <p>8th to 12th Standard Students</p>
            </div>
            <div class="vol-stat">
              ${icons.compass}
              <h4>Focus Areas</h4>
              <p>Career Paths &amp; Academic Clarity</p>
            </div>
            <div class="vol-stat">
              ${icons.globe}
              <h4>Regions Covered</h4>
              <p>Buldhana, Chandrapur &amp; Akola</p>
            </div>
            <div class="vol-stat">
              <span class="heart-icon">${icons.heartSm}</span>
              <h4>Personal Mission</h4>
              <p>Inspired by Life Experiences</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── CONTACT PAGE ──────────────────────────────────
function initContactPage() {
  const el = document.getElementById("contact-page");
  if (!el) return;

  el.innerHTML = `
    <div class="contact-section">
      <div class="contact-grid">
        <!-- Details -->
        <div class="contact-details animate-fade-in">
          <h2 class="serif-font">Get In Touch</h2>
          <p>To schedule a consultation or inquire about legal representation at the District and Sessions Court, Buldhana, please use the form or reach out directly.</p>

          <div class="contact-info-list">
            <div class="contact-info-item">
              <div class="contact-icon">${icons.mapPinLg}</div>
              <div>
                <h4>Office Location</h4>
                <p>District &amp; Sessions Court Premises, Buldhana, Maharashtra - 443001</p>
              </div>
            </div>
            <div class="contact-info-item">
              <div class="contact-icon">${icons.phone}</div>
              <div>
                <h4>Phone Number</h4>
                <p>+91 87664 45854</p>
              </div>
            </div>
            <div class="contact-info-item">
              <div class="contact-icon">${icons.mail}</div>
              <div>
                <h4>Email Address</h4>
                <p>shitaldeshmukh2905@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Form -->
        <div class="contact-form-card">
          <div id="formSuccess" class="form-success hidden">
            ${icons.checkCircle}
            <h3>Message Sent!</h3>
            <p>Thank you for reaching out. Adv. Shital Deshmukh's office will contact you shortly.</p>
          </div>
          <form target="_blank" action="https://formsubmit.co/shitaldeshmukh2905@gmail.com" method="POST" id="contactform">
    <div class="form-group">
      <div class="form-row">
        <div class="col">
          <input type="text" name="name" class="form-control" placeholder="Full Name" required>
        </div>
        <div class="col">
          <input type="email" name="email" class="form-control" placeholder="Email Address" required>
        </div>
      </div>
      <div class="form-row">
        <div class="col">
          <input type="text" name="phone" class="form-control" placeholder="Phone Number" required>
        </div>
    </div>
    <div class="form-group">
      <textarea placeholder="Your Message" class="form-control" name="message" rows="10" required></textarea>
    </div>
    <button type="submit" id="submitBtn" class="btn btn-lg btn-dark btn-block">Submit</button>
  </form>
        </div>
      </div>
    </div>
  `;

  // Form submission
  // const form = document.getElementById("contactForm");
  // const success = document.getElementById("formSuccess");
  // form.addEventListener("submit", (e) => {
  //   e.preventDefault();
  //   form.style.display = "none";
  //   success.classList.remove("hidden");
  //   setTimeout(() => {
  //     success.classList.add("hidden");
  //     form.style.display = "flex";
  //     form.reset();
  //   }, 5000);
  // });
}

// ── INIT ──────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderFooter();
  initHomePage();
  initAboutPage();
  initEducationPage();
  initInternshipsPage();
  initVolunteeringPage();
  initContactPage();
});
