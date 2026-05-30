/* =============================================
   NEXEVENT — MAIN ENGINE JAVASCRIPT
   ============================================= */

// ---- DYNAMIC DATABASES WITH IMAGES ----
const eventsData = [
  { id: 1, title: 'Serenade of Crimson: Imperial Wedding', category: 'Wedding', location: 'Como, Italy', price: '$15,000', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', date: 'June 18, 2026', featured: true },
  { id: 2, title: 'Global Tech C-Suite Summit 2026', category: 'Corporate', location: 'New York, USA', price: '$8,500', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', date: 'July 22, 2026', featured: true },
  { id: 3, title: 'Solstice Electro Acoustic Festival', category: 'Festival', location: 'Berlin, Germany', price: '$22,000', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80', date: 'August 05, 2026', featured: true },
  { id: 4, title: 'Aura Next-Gen EV Product Launch', category: 'Corporate', location: 'Tokyo, Japan', price: '$19,000', image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80', date: 'September 12, 2026', featured: false },
  { id: 5, title: 'Annual Charity Crystal Masquerade Gala', category: 'Gala', location: 'Paris, France', price: '$12,500', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80', date: 'October 30, 2026', featured: false },
  { id: 6, title: 'Decentralized Web Strategy Conference', category: 'Conference', location: 'London, UK', price: '$6,200', image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80', date: 'November 15, 2026', featured: false }
];

const servicesData = [
  { title: 'Weddings & Ceremonies', image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80', desc: 'Complete high-end bespoke planning, destination curation, floral architecture, and elite day-of staging.', tier: 'Premium Luxury' },
  { title: 'Corporate Conventions', image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=600&q=80', desc: 'Immersive keynote environments, premium stakeholder retreats, high-velocity logistics, and executive catering layout management.', tier: 'Enterprise Grade' },
  { title: 'Large Scale Festivals', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80', desc: 'Precision stage rigging design, structural sound architecture engineering, audience entry management, and full site control loops.', tier: 'Global Operations' },
  { title: 'Product Launches', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80', desc: 'High-concept spatial experiences curated to anchor maximum visual capital, live press coordination, and strategic impact scaling.', tier: 'Bespoke Brand Asset' },
  { title: 'Charity & Gala Banquets', image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=600&q=80', desc: 'Bespoke table layouts, dynamic charity silent-auction pipelines, high-profile individual security screening, and lighting layouts.', tier: 'Curated Sophistication' },
  { title: 'Private Soirées', image: 'https://images.unsplash.com/photo-1481653125770-b78c206c59d4?auto=format&fit=crop&w=600&q=80', desc: 'Impeccable personal residency configurations, custom molecular mixology menus, high-end live string configurations, and personal focus windows.', tier: 'Strictly Confidential' }
];

const testimonialsData = [
  { name: 'Alessandra Vance', role: 'Vanguard Global Corp', text: 'The C-Suite Summit was completely flawless. NexEvent handled our international logistics vector with total poise and absolute distinction.', avatar: 'AV' },
  { name: 'Julian & Evelyn', role: 'Lake Como Wedding', text: 'They architecturalized our wedding beyond anything we could have ever imagined. It was an ethereal dream world brought to life.', avatar: 'JE' },
  { name: 'Devon Takahashi', role: 'Resonance Music Festival', text: 'Operating multi-stage crowd movements is notoriously difficult, but their control tower execution kept the energy safe and completely kinetic.', avatar: 'DT' }
];

const galleryData = [
  { label: 'Ethereal Forest Wedding Canopy', category: 'Wedding', image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=600&q=80' },
  { label: 'Cyberpunk Corporate Keynote Stage', category: 'Corporate', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80' },
  { label: 'Echo Arena Main-Stage Setup', category: 'Festival', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=600&q=80' },
  { label: 'Midnight Obsidian Masquerade Floor', category: 'Gala', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80' },
  { label: 'Minimalist Platinum Gallery Launch', category: 'Corporate', image: 'https://images.unsplash.com/photo-1531058020387-3be344559be6?auto=format&fit=crop&w=600&q=80' },
  { label: 'Alabaster Rose Reception Ballroom', category: 'Wedding', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80' }
];

let currentCategoryFilter = 'All';

// ---- INIT SYSTEM SEED ----
document.addEventListener('DOMContentLoaded', () => {
  setupCustomCursor();
  initializeDynamicContent();
  runScrollAnimations();
});

function initializeDynamicContent() {
  renderHomeFeaturedEvents();
  renderTestimonials();
  renderAllEventsGrid();
  renderAllServicesGrid();
  renderGalleryGrid();
  renderTeamGrid();
}

// ---- SPA PAGE ROUTER ----
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const activePage = document.getElementById('page-' + pageId);
  if (activePage) {
    activePage.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === pageId);
  });
  if (pageId === 'home') setTimeout(animateHeroNumbers, 300);
  closeMenu();
}

// ---- CUSTOM RADIAL GLOW CURSOR SYSTEM ----
function setupCustomCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    }, 40);
  });

  document.querySelectorAll('button, a, input, select, textarea, .service-tile, .event-card, .service-full-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursor.style.background = 'rgba(0, 242, 254, 0.4)';
      follower.style.transform = 'translate(-50%, -50%) scale(1.4)';
      follower.style.borderColor = 'var(--cyan)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.background = 'var(--indigo)';
      follower.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.borderColor = 'var(--cyan)';
    });
  });
}

function toggleMenu() { document.getElementById('navLinks').classList.toggle('open'); }
function closeMenu() { document.getElementById('navLinks').classList.remove('open'); }

function animateHeroNumbers() {
  const counters = document.querySelectorAll('.hero-counter strong');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    let current = 0;
    const increment = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, 25);
  });
}

function renderHomeFeaturedEvents() {
  const grid = document.getElementById('homeEventsGrid');
  if (!grid) return;
  const featured = eventsData.filter(e => e.featured);
  grid.innerHTML = generateEventsHTML(featured);
}

function renderAllEventsGrid() {
  const grid = document.getElementById('eventsMainGrid');
  if (!grid) return;
  const searchKey = (document.getElementById('eventsSearch')?.value || '').toLowerCase();
  
  const filtered = eventsData.filter(e => {
    const matchCat = currentCategoryFilter === 'All' || e.category === currentCategoryFilter;
    const matchSearch = e.title.toLowerCase().includes(searchKey) || e.location.toLowerCase().includes(searchKey);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--text-muted); font-family: var(--font-serif); font-size: 24px; font-style: italic;">No matching event configurations found.</div>`;
    return;
  }
  grid.innerHTML = generateEventsHTML(filtered);
}

function generateEventsHTML(arr) {
  return arr.map(e => `
    <div class="event-card" onclick="openModal('register-event', ${e.id})">
      <div class="event-card-visual" style="background-image: url('${e.image}');">
        <span class="event-type-badge">${e.category}</span>
      </div>
      <div class="event-card-body">
        <h3>${e.title}</h3>
        <div class="event-meta">
          <span>📍 ${e.location}</span>
          <span>📅 ${e.date}</span>
        </div>
        <div class="event-card-footer">
          <div class="event-price">${e.price} <small>/ pass</small></div>
          <button class="btn-event-register">Request Access</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterEvents() { renderAllEventsGrid(); }

function setFilter(category, btnElement) {
  currentCategoryFilter = category;
  document.querySelectorAll('#filterTabs .filter-tab').forEach(b => b.classList.remove('active'));
  btnElement.classList.add('active');
  renderAllEventsGrid();
}

function renderAllServicesGrid() {
  const grid = document.getElementById('servicesFullGrid');
  if (!grid) return;
  grid.innerHTML = servicesData.map(s => `
    <div class="service-full-card" onclick="openModal('booking', null, '${s.title}')">
      <div class="sfc-image-wrapper" style="background-image: url('${s.image}');"></div>
      <div class="sfc-content-wrapper">
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <ul class="sfc-features">
          <li>Architecture Level: ${s.tier}</li>
          <li>Technical Design Specification Mapping Included</li>
          <li>Dedicated Concept Director Assigned</li>
        </ul>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;
  grid.innerHTML = testimonialsData.map(t => `
    <div class="testi-card">
      <p style="font-size:15px; margin-bottom:20px;">"${t.text}"</p>
      <div class="testi-author">
        <div class="testi-avatar" style="background: var(--surface2); border: 1px solid var(--cyan); color: var(--cyan);">${t.avatar}</div>
        <div>
          <strong>${t.name}</strong>
          <span>${t.role}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderGalleryGrid(filterType = 'All') {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  const filtered = galleryData.filter(g => filterType === 'All' || g.category === filterType);
  
  grid.innerHTML = filtered.map(g => `
    <div class="gallery-item" onclick="showToast('Viewing portfolio asset detail window')">
      <div class="gallery-visual" style="height: 280px; background-image: url('${g.image}');">
        <div class="gallery-overlay">
          <span>${g.label}</span>
          <small>${g.category}</small>
        </div>
      </div>
    </div>
  `).join('');
}

function setGalleryFilter(cat, btn) {
  document.querySelectorAll('#page-gallery .filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGalleryGrid(cat);
}

function renderTeamGrid() {
  const grid = document.getElementById('teamGrid');
  if (!grid) return;
  const team = [
    { name: 'Isabella Marchetti', role: 'Founder & Principal Architect', init: 'IM' },
    { name: 'Marcus Sterling', role: 'Head of Structural Logistics', init: 'MS' },
    { name: 'Elena Rostova', role: 'Creative Experience Director', init: 'ER' },
    { name: 'Zack Chen', role: 'Senior Audio-Visual Engineer', init: 'ZC' }
  ];
  grid.innerHTML = team.map(t => `
    <div class="team-card">
      <div class="team-avatar" style="background: linear-gradient(135deg, var(--indigo), var(--cyan)); color: var(--white);">${t.init}</div>
      <h3>${t.name}</h3>
      <span class="team-role">${t.role}</span>
      <p>Curating absolute aesthetic perfection across high-profile moments worldwide.</p>
    </div>
  `).join('');
}

// ---- INTERACTION MODALS ----
function openModal(type, targetId = null, presetService = '') {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  overlay.classList.add('open');

  if (type === 'booking') {
    content.innerHTML = `
      <div class="modal-form">
        <h2>Consultation Request</h2>
        <p>Architect code access sequence config.</p>
        <form id="modalBookingForm" onsubmit="validateModalBooking(event)">
          <div class="cf-group"><label>Full Name *</label><input type="text" id="mName" placeholder="Jane Smith" /></div>
          <div class="cf-group"><label>Electronic Mail *</label><input type="text" id="mEmail" placeholder="jane@example.com" /></div>
          <div class="cf-group">
            <label>Selected System Service Portfolio</label>
            <select id="mService">
              <option ${presetService.includes('Wedding') ? 'selected' : ''}>Weddings & Ceremonies</option>
              <option ${presetService.includes('Corporate') ? 'selected' : ''}>Corporate Events</option>
              <option ${presetService.includes('Music') ? 'selected' : ''}>Music & Festivals</option>
              <option ${presetService.includes('Launch') ? 'selected' : ''}>Product Launches</option>
              <option>Other Custom Requirements</option>
            </select>
          </div>
          <div class="cf-group"><label>Vision Synthesis Statement *</label><textarea rows="3" id="mVision" placeholder="Outline layout timeline goals..."></textarea></div>
          <button type="submit" class="btn-gold btn-full btn-lg">Deploy Request Pipeline</button>
        </form>
      </div>
    `;
  } else if (type === 'register-event') {
    const ev = eventsData.find(x => x.id === targetId) || eventsData[0];
    content.innerHTML = `
      <div class="modal-form">
        <h2>Secure Event Access Passes</h2>
        <p style="color: var(--cyan);">${ev.title} — ${ev.location}</p>
        <form id="modalTicketForm" onsubmit="validateModalTicket(event, '${ev.title}')">
          <div class="cf-group"><label>Candidate Name *</label><input type="text" id="eName" placeholder="Jane Smith" /></div>
          <div class="cf-group"><label>Email Endpoint *</label><input type="text" id="eEmail" placeholder="jane@example.com" /></div>
          <div class="cf-group"><label>Requested Pass Quantum *</label><input type="number" id="eCount" value="1" /></div>
          <button type="submit" class="btn-gold btn-full btn-lg">Allocate Secure Seats</button>
        </form>
      </div>
    `;
  }
}

function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

// ---- ADVANCED FORM VALIDATIONS ----
function validateModalBooking(e) {
  e.preventDefault();
  const name = document.getElementById('mName').value.trim();
  const email = document.getElementById('mEmail').value.trim();
  const vision = document.getElementById('mVision').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || name.length < 3) { showToast('⚠️ Validation Alert: Full name must be at least 3 characters.'); return; }
  if (!email || !emailPattern.test(email)) { showToast('⚠️ Validation Alert: Please enter a correct, valid email address.'); return; }
  if (!vision || vision.length < 15) { showToast('⚠️ Validation Alert: Vision Synthesis Statement must be at least 15 characters.'); return; }

  showToast('✅ Blueprint consultation requests queued securely!');
  closeModal();
}

function validateModalTicket(e, eventTitle) {
  e.preventDefault();
  const name = document.getElementById('eName').value.trim();
  const email = document.getElementById('eEmail').value.trim();
  const count = parseInt(document.getElementById('eCount').value);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || name.length < 3) { showToast('⚠️ Validation Alert: Complete candidate identity name sequence.'); return; }
  if (!email || !emailPattern.test(email)) { showToast('⚠️ Validation Alert: Provide a structurally correct email link.'); return; }
  if (isNaN(count) || count < 1 || count > 10) { showToast('⚠️ Validation Alert: Pass allocation parameters must fall between 1 and 10.'); return; }

  showToast(`✅ Access token registered for "${eventTitle}"!`);
  closeModal();
}

function submitContact(e) {
  e.preventDefault();
  const firstName = e.target.querySelector('input[placeholder="Isabella"]').value.trim();
  const lastName = e.target.querySelector('input[placeholder="Marchetti"]').value.trim();
  const email = e.target.querySelector('input[type="email"]').value.trim();
  const phone = e.target.querySelector('input[placeholder="+92 300 1234567"]').value.trim();
  const vision = e.target.querySelector('textarea').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!firstName || !lastName) { showToast('⚠️ Validation Alert: Both Identity elements (First & Last name) are mandatory.'); return; }
  if (!email || !emailPattern.test(email)) { showToast('⚠️ Validation Alert: Electronic mail endpoint structure is invalid.'); return; }
  if (!phone || phone.length < 8) { showToast('⚠️ Validation Alert: Active contact telephone verification sequence is required.'); return; }
  if (vision.length < 15) { showToast('⚠️ Validation Alert: Vision description dataset is insufficient (Min 15 chars).'); return; }

  showToast('🚀 Transmission Vector Stabilized. Vision payload synchronized successfully!');
  e.target.reset();
}

// ---- TOAST ENGINE ----
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ---- SCROLL ANIMATION MONITOR ----
function runScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        if (entry.target.classList.contains('hero-home')) {
          setTimeout(animateHeroNumbers, 200);
        }
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.service-tile, .event-card, .testi-card, .team-card, .package-card, .hero-home, .service-full-card').forEach(card => {
    if(!card.classList.contains('hero-home')) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(32px)';
      card.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    }
    observer.observe(card);
  });

  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ---- SPA PAGE ROUTER WITH FULL STATE ISOLATION ----
function showPage(pageId) {
  // 1. Target all layout containers and drop visibility tokens instantly
  const allPages = document.querySelectorAll('.page');
  allPages.forEach(p => {
    p.classList.remove('active');
  });

  // 2. Locate the specific target page layout block element
  const activePage = document.getElementById('page-' + pageId);
  if (activePage) {
    // Force browser hardware rendering alignment before sliding in
    activePage.classList.add('active');
    
    // Smooth scroll straight back to the crown point of the banner view
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // 3. Coordinate navigation menu link highlighter rings
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === pageId);
  });

  // 4. Dynamic Page Data Init Isolation Hooks
  if (pageId === 'home') {
    renderHomeFeaturedEvents();
    setTimeout(animateHeroNumbers, 250);
  }
  if (pageId === 'events') {
    // Clear passive parameters to avoid residual state bleed when jumping pages
    const searchField = document.getElementById('eventsSearch');
    if (searchField) searchField.value = ''; 
    currentCategoryFilter = 'All';
    
    // Synchronize filter button UI states
    document.querySelectorAll('#filterTabs .filter-tab').forEach((tab, index) => {
      tab.classList.toggle('active', index === 0);
    });
    
    renderAllEventsGrid();
  }
  if (pageId === 'services') {
    renderAllServicesGrid();
  }
  if (pageId === 'gallery') {
    renderGalleryGrid('All');
  }

  // 5. Always secure the mobile overlay curtain
  closeMenu();
}
