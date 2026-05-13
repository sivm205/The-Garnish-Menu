import { menuSections, restaurantInfo } from './menu-data.js';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderMenuSections() {
  return menuSections
    .map((section) => {
      const items = section.items
        .map((item) => {
          if (item.note) {
            return `
              <div class="menu-item has-note">
                <div class="item-row">
                  <span class="item-name">${escapeHtml(item.name)}</span>
                  <span class="item-dots" aria-hidden="true"></span>
                  <span class="item-price">&#8377;&nbsp;${escapeHtml(item.price)}</span>
                </div>
                <span class="item-note">${escapeHtml(item.note)}</span>
              </div>`;
          }
          return `
            <div class="menu-item">
              <span class="item-name">${escapeHtml(item.name)}</span>
              <span class="item-dots" aria-hidden="true"></span>
              <span class="item-price">&#8377;&nbsp;${escapeHtml(item.price)}</span>
            </div>`;
        })
        .join('');

      return `
        <section class="menu-section" id="${escapeHtml(section.slug)}">
          <div class="section-header">
            <div class="section-header-left">
              <div class="section-accent" aria-hidden="true"></div>
              <div>
                <p class="section-label">Menu</p>
                <h2>${escapeHtml(section.title)}</h2>
              </div>
            </div>
            <a href="#top" class="back-top" aria-label="Back to top">&#8593; Top</a>
          </div>
          ${section.description ? `<p class="item-note" style="padding:12px 20px 0">${escapeHtml(section.description)}</p>` : ''}
          <div class="menu-list" role="list">${items}</div>
        </section>`;
    })
    .join('');
}

const pageUrl = window.location.href;
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(pageUrl)}`;
const totalItems = menuSections.reduce((sum, s) => sum + s.items.length, 0);

document.title = restaurantInfo.name;

document.getElementById('root').innerHTML = `
  <div class="page" id="top">

    <!-- ── Top bar ── -->
    <header class="topbar">
      <div class="topbar-inner">
        <a href="#top" class="logo" aria-label="The Garnish Menu home">
          <span class="logo-dot" aria-hidden="true"></span>
          The Garnish Menu
        </a>
        <nav class="topbar-actions" aria-label="Quick contact">
          <a href="${escapeHtml(restaurantInfo.phoneHref)}" class="tb-btn tb-btn-call">&#128222; Call</a>
          <a href="${escapeHtml(restaurantInfo.whatsappHref)}" target="_blank" rel="noreferrer" class="tb-btn tb-btn-wa">&#128172; WhatsApp</a>
        </nav>
      </div>
    </header>

    <!-- ── Hero ── -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-wrap">
        <div class="hero-content">
          <p class="hero-badge">&#127807; Pure Vegetarian</p>
          <h1 class="hero-title" id="hero-title">The&nbsp;Garnish<br>Menu</h1>
          <p class="hero-sub">
            Freshly prepared vegetarian cuisine crafted with care.
            Browse our full menu below or order directly on WhatsApp.
          </p>
          <div class="hero-cta">
            <a href="#menu" class="btn btn-white">Browse Menu</a>
            <a href="${escapeHtml(restaurantInfo.whatsappHref)}" target="_blank" rel="noreferrer" class="btn btn-ghost">WhatsApp Order</a>
          </div>
          <div class="hero-stats" aria-label="Menu highlights">
            <div class="hero-stat"><strong>${menuSections.length}</strong><span>Categories</span></div>
            <div class="hero-stat"><strong>${totalItems}+</strong><span>Dishes</span></div>
            <div class="hero-stat"><strong>100%</strong><span>Vegetarian</span></div>
          </div>
        </div>

        <aside class="hero-qr" aria-label="QR code">
          <img src="${qrCodeUrl}" alt="QR code — scan to open the menu on your phone" width="168" height="168" />
          <p>Scan to open this menu on your phone</p>
          <a href="${escapeHtml(restaurantInfo.mapHref)}" target="_blank" rel="noreferrer">&#128205; Get Directions</a>
        </aside>
      </div>
    </section>

    <!-- ── Section navigation ── -->
    <nav class="section-nav" aria-label="Jump to menu section">
      <div class="section-nav-inner">
        ${menuSections.map((s) => `<a href="#${escapeHtml(s.slug)}">${escapeHtml(s.title)}</a>`).join('')}
      </div>
    </nav>

    <!-- ── Menu ── -->
    <main id="menu" class="menu-content" aria-label="Full menu">

      <div class="dietary-panel" role="note" aria-label="Dietary information">
        <p class="dietary-label">Dietary info</p>
        <div class="dietary-chips">
          <span>&#127807; Vegetarian</span>
          <span>&#127807; Vegan-ready options</span>
          <span>&#129371; Contains dairy</span>
          <span>&#10067; Ask for allergens</span>
        </div>
      </div>

      ${renderMenuSections()}

    </main>

    <!-- ── Contact / Footer ── -->
    <footer class="contact-section" id="contact">
      <div class="contact-inner">
        <p class="contact-eyebrow">Visit us</p>
        <h2 class="contact-name">${escapeHtml(restaurantInfo.name)}</h2>
        <p class="contact-address">${escapeHtml(restaurantInfo.address)}</p>
        <div class="contact-actions">
          <a href="${escapeHtml(restaurantInfo.phoneHref)}" class="c-btn c-btn-call">&#128222; Call Us</a>
          <a href="${escapeHtml(restaurantInfo.whatsappHref)}" target="_blank" rel="noreferrer" class="c-btn c-btn-wa">&#128172; WhatsApp</a>
          <a href="${escapeHtml(restaurantInfo.mapHref)}" target="_blank" rel="noreferrer" class="c-btn c-btn-map">&#128205; Directions</a>
        </div>
        <div class="contact-foot">
          <span class="contact-copy">&copy; The Garnish Menu. All rights reserved.</span>
          <a href="#top" class="back-top-btn">&#8593; Back to top</a>
        </div>
      </div>
    </footer>

  </div>
`;