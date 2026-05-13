import { menuSections, pageHighlights, restaurantInfo } from './menu-data.js';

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
        .map(
          (item) => `
            <article class="menu-item">
              <div>
                <h3>${escapeHtml(item.name)}</h3>
                ${item.note ? `<p>${escapeHtml(item.note)}</p>` : ''}
              </div>
              <div class="price">₹ ${escapeHtml(item.price)}</div>
            </article>
          `,
        )
        .join('');

      return `
        <section class="menu-section" id="${section.slug}">
          <div class="section-heading">
            <div>
              <p class="section-label">Menu section</p>
              <h2>${escapeHtml(section.title)}</h2>
            </div>
            <a href="#top">Back to top</a>
          </div>
          ${section.description ? `<p class="section-description">${escapeHtml(section.description)}</p>` : ''}
          <div class="menu-list">${items}</div>
        </section>
      `;
    })
    .join('');
}

const pageUrl = window.location.href;
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(pageUrl)}`;
const totalItems = menuSections.reduce((count, section) => count + section.items.length, 0);

document.title = restaurantInfo.name;

document.getElementById('root').innerHTML = `
  <div class="page-shell" id="top">
    <div class="ambient ambient-a"></div>
    <div class="ambient ambient-b"></div>

    <header class="hero">
      <div class="hero-copy">
        <p class="eyebrow">${escapeHtml(restaurantInfo.accent)}</p>
        <h1>${escapeHtml(restaurantInfo.name)}</h1>
        <p class="hero-text">${escapeHtml(restaurantInfo.tagline)}</p>

        <div class="hero-stats" aria-label="Menu summary">
          <div><strong>${menuSections.length}</strong><span>Sections</span></div>
          <div><strong>${totalItems}</strong><span>Dishes</span></div>
          <div><strong>Mobile</strong><span>First layout</span></div>
        </div>

        <div class="hero-actions">
          <a class="button primary" href="#menu">View menu</a>
          <a class="button secondary" href="${escapeHtml(restaurantInfo.whatsappHref)}" target="_blank" rel="noreferrer">WhatsApp</a>
          <a class="button secondary" href="${escapeHtml(restaurantInfo.phoneHref)}">Call</a>
        </div>
      </div>

      <aside class="qr-card">
        <div class="qr-header">
          <span class="dot"></span>
          <span>QR landing page</span>
        </div>
        <img alt="QR code to open the menu" src="${qrCodeUrl}" />
        <p>Scan to open this exact menu URL on a phone.</p>
        <a href="${escapeHtml(restaurantInfo.mapHref)}" target="_blank" rel="noreferrer">Open location</a>
      </aside>
    </header>

    <nav class="section-nav" aria-label="Menu sections">
      ${menuSections.map((section) => `<a href="#${section.slug}">${escapeHtml(section.title)}</a>`).join('')}
    </nav>

    <main id="menu" class="content">
      <section class="feature-panel">
        <h2>Implementation direction</h2>
        <div class="feature-grid">
          ${pageHighlights
            .map(
              (item) => `
                <article>
                  <span class="feature-mark"></span>
                  <p>${escapeHtml(item)}</p>
                </article>
              `,
            )
            .join('')}
        </div>
      </section>

      <section class="legend-panel">
        <div>
          <h2>Dietary and allergen labels</h2>
          <p>
            The current PDF is vegetarian-focused and does not include allergen flags, so the layout includes a clean
            legend area for future labels like vegan, dairy, gluten, or spice level.
          </p>
        </div>
        <div class="legend-chips">
          <span>Vegetarian</span>
          <span>Vegan-ready</span>
          <span>Contains dairy</span>
          <span>Ask for allergens</span>
        </div>
      </section>

      ${renderMenuSections()}

      <section class="contact-panel" id="contact">
        <div>
          <p class="section-label">Location and contact</p>
          <h2>Finish the restaurant details</h2>
          <p>
            Replace the placeholder contact fields in the data file with the restaurant phone number, WhatsApp line,
            and address before launch.
          </p>
        </div>
        <div class="contact-links">
          <a href="${escapeHtml(restaurantInfo.phoneHref)}">Call</a>
          <a href="${escapeHtml(restaurantInfo.whatsappHref)}" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="${escapeHtml(restaurantInfo.mapHref)}" target="_blank" rel="noreferrer">Map</a>
        </div>
        <p class="address">${escapeHtml(restaurantInfo.address)}</p>
      </section>
    </main>
  </div>
`;