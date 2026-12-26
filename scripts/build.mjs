import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const dataPath = path.join(rootDir, "data", "apps.json");
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const { developer, apps } = data;
const publishedApps = apps.filter((a) => a.published !== false);

const DEFAULT_IR_PERMISSIONS = [
  {
    name: "Transmit infrared",
    purpose:
      "Required to emit infrared (IR) signals from your Android device's built-in IR blaster to control compatible air conditioner units."
  },
  {
    name: "Control vibration",
    purpose: "Provides optional haptic feedback when pressing buttons in the remote interface."
  },
  {
    name: "Prevent device from sleeping",
    purpose: "Keeps the screen awake and responsive while you are actively operating your air conditioner."
  },
  {
    name: "View network connections & Full network access",
    purpose:
      "Used exclusively to fetch and display advertisements via Google AdMob and perform Google Play license checks. Infrared remote commands are transmitted locally without sending AC control data to external servers."
  },
  {
    name: "Google Play license check",
    purpose: "Verifies application authenticity and installation status through Google Play Services."
  }
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function playStoreUrl(packageId) {
  return `https://play.google.com/store/apps/details?id=${encodeURIComponent(packageId)}`;
}

function dataSafetyUrl(packageId) {
  return `https://play.google.com/store/apps/datasafety?id=${encodeURIComponent(packageId)}`;
}

function renderHead({ title, description, canonicalPath, jsonLd }) {
  const canonicalUrl = `${developer.siteUrl}${canonicalPath}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <script>
    try {
      var savedScheme = localStorage.getItem("color-scheme");
      if (savedScheme === "light" || savedScheme === "dark") {
        document.querySelector('meta[name="color-scheme"]').content = savedScheme;
      }
    } catch (e) {}
  </script>
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(developer.name)} Privacy Center">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/styles.css">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <script defer src="/assets/app.js"></script>
</head>`;
}

function renderHeader(activeKey) {
  const navItems = [
    { key: "home", href: "/", label: "All Apps" },
    { key: "overview", href: "/privacy/", label: "General Policy" },
    { key: "tv-remote", href: "/privacy/smart-tv-remote-control.html", label: "Smart TV Remote Control" }
  ];

  const linksHtml = navItems
    .map((item) => {
      const currentAttr = item.key === activeKey ? ' aria-current="page"' : "";
      return `<li><a class="nav-link" href="${item.href}"${currentAttr}>${escapeHtml(item.label)}</a></li>`;
    })
    .join("\n            ");

  return `<a href="#main-content" class="skip-link">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-link" href="/">
        <span class="brand-badge" aria-hidden="true">HN</span>
        <span>${escapeHtml(developer.name)}</span>
      </a>

      <div class="header-actions">
        <nav class="site-nav" aria-label="Primary">
          <button
            class="menu-button"
            type="button"
            popovertarget="site-menu"
            popovertargetaction="toggle"
            aria-controls="site-menu"
            aria-expanded="false"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="4" y1="6" x2="20" y2="6"></line>
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="18" x2="20" y2="18"></line>
            </svg>
            <span>Menu</span>
          </button>

          <ul id="site-menu" class="site-menu" popover="auto">
            ${linksHtml}
          </ul>
        </nav>

        <button id="theme-toggle-btn" class="theme-toggle" type="button" aria-label="Switch theme">
          <span class="visually-hidden theme-label">Switch theme</span>
          <svg class="theme-icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
          </svg>
          <svg class="theme-icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
          </svg>
        </button>
      </div>
    </div>
  </header>`;
}

function renderContactCard(appName) {
  const scopeText = appName
    ? `this Privacy Policy or <strong>${escapeHtml(appName)}</strong>`
    : "this Privacy Policy or any of our Android applications";

  return `<section id="contact" class="contact-card" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact Information</h2>
        <p>
          If you have any questions, privacy requests, or concerns regarding ${scopeText}, please contact <strong>${escapeHtml(developer.legalName)}</strong>:
        </p>
        <div class="contact-pills">
          <a class="contact-pill" href="mailto:${escapeHtml(developer.email)}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
            <span>${escapeHtml(developer.email)}</span>
          </a>
          <a class="contact-pill" href="tel:${escapeHtml(developer.phone.replaceAll(" ", ""))}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>${escapeHtml(developer.phone)}</span>
          </a>
        </div>
        <address class="contact-address">
          <strong>Developer Address:</strong> ${escapeHtml(developer.address)}
        </address>
      </section>`;
}

function renderFooter() {
  return `<footer class="site-footer">
    <div class="container footer-inner">
      <p>&copy; 2026 ${escapeHtml(developer.name)} &bull; ${escapeHtml(developer.tagline)}</p>
      <ul class="footer-links">
        <li><a href="/">All Apps (${publishedApps.length})</a></li>
        <li><a href="/privacy/">General Policy</a></li>
        <li><a href="${escapeHtml(developer.playStoreDeveloperUrl)}" target="_blank" rel="noopener noreferrer">Google Play</a></li>
        <li><a href="${escapeHtml(developer.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="mailto:${escapeHtml(developer.email)}">Contact</a></li>
      </ul>
    </div>
  </footer>`;
}

function renderHomePage() {
  const irCount = publishedApps.filter((a) => a.type === "ir-ac-remote").length;
  const tvCount = publishedApps.filter((a) => a.type === "tv-remote").length;

  const cardsHtml = publishedApps
    .map((app) => {
      const isTv = app.type === "tv-remote";
      const typeLabel = isTv ? "Wi-Fi TV Remote" : "IR AC Remote";
      const typePillClass = isTv ? "pill pill-sky" : "pill pill-emerald";
      const extraPill = app.hasIap
        ? '<span class="pill pill-amber">Ads &amp; Pro IAP</span>'
        : '<span class="pill">Contains Ads</span>';
      const searchStr = `${app.name} ${app.brand} ${app.packageId} ${typeLabel}`.toLowerCase();

      return `<article class="app-card" data-type="${escapeHtml(app.type)}" data-search="${escapeHtml(searchStr)}">
          <div class="app-card-top">
            <span class="${typePillClass}">${escapeHtml(typeLabel)}</span>
            ${extraPill}
          </div>
          <div>
            <h2 class="app-card-title">
              <a class="card-link" href="/privacy/${escapeHtml(app.slug)}.html">${escapeHtml(app.name)}</a>
            </h2>
            <p class="app-package">${escapeHtml(app.packageId)}</p>
          </div>
          <p class="app-card-desc">${escapeHtml(app.shortDescription)}</p>
          <footer class="app-card-footer">
            <span class="policy-cta">Read Privacy Policy &rarr;</span>
            <a
              class="play-ext-link"
              href="${escapeHtml(playStoreUrl(app.packageId))}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View ${escapeHtml(app.name)} on Google Play"
            >Google Play &nearr;</a>
          </footer>
        </article>`;
    })
    .join("\n        ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${developer.name} Privacy Policies`,
    description: `Dedicated privacy policies for all ${publishedApps.length} Android applications published by ${developer.name} on Google Play.`,
    url: `${developer.siteUrl}/`,
    publisher: {
      "@type": "Organization",
      name: developer.name,
      email: developer.email,
      url: developer.playStoreDeveloperUrl
    }
  };

  const head = renderHead({
    title: `${developer.name} Privacy Policies — All ${publishedApps.length} Android Apps`,
    description: `Official Privacy Policy directory for all ${publishedApps.length} Android applications published by ${developer.name} on Google Play, including Smart TV Remote Control and IR AC Remote apps.`,
    canonicalPath: "/",
    jsonLd
  });

  return `${head}
<body>
  ${renderHeader("home")}

  <main id="main-content" class="site-main">
    <div class="container">
      <section class="page-hero">
        <div class="badge-row">
          <span class="pill pill-emerald">Google Play Developer: ${escapeHtml(developer.name)}</span>
          <span class="pill">Android 7.0+</span>
          <span class="pill">Rated for 3+</span>
        </div>
        <h1 class="page-title">App Privacy Policies</h1>
        <p class="page-lead">
          Transparent, app-specific privacy disclosures for every Android application published by <strong>${escapeHtml(developer.name)}</strong> on Google Play. Select an app below to view its permissions, local data handling, and third-party SDK practices.
        </p>
        <p class="meta-line">
          <span>Last Updated: ${escapeHtml(developer.lastUpdated)}</span>
          <span>&bull;</span>
          <span>${publishedApps.length} Published Applications</span>
          <span>&bull;</span>
          <span><a class="policy-link" href="${escapeHtml(developer.playStoreDeveloperUrl)}" target="_blank" rel="noopener noreferrer">Google Play Developer Profile &nearr;</a></span>
        </p>
      </section>

      <section class="stats-grid" aria-label="Privacy Summary">
        <div class="stat-card">
          <span class="stat-label">Published Apps</span>
          <span class="stat-value">${publishedApps.length} Android Apps</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Direct Data Collection</span>
          <span class="stat-value">None (Local Operation)</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Advertising SDK</span>
          <span class="stat-value">Google AdMob</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Transport Security</span>
          <span class="stat-value">Encrypted in Transit</span>
        </div>
      </section>

      <search aria-label="Filter applications">
        <div class="toolbar">
          <div class="search-wrap">
            <label for="app-search" class="visually-hidden">Search apps by name, brand, or package ID</label>
            <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <input
              id="app-search"
              class="search-input"
              type="search"
              placeholder="Search by app name, brand, or package ID..."
              autocomplete="off"
            >
          </div>

          <div class="filter-group" role="group" aria-label="Filter by app category">
            <button class="filter-btn" type="button" data-filter="all" aria-pressed="true">All (${publishedApps.length})</button>
            <button class="filter-btn" type="button" data-filter="tv-remote" aria-pressed="false">TV Remote (${tvCount})</button>
            <button class="filter-btn" type="button" data-filter="ir-ac-remote" aria-pressed="false">IR AC Remotes (${irCount})</button>
          </div>
        </div>
      </search>

      <p id="results-status" class="results-status" aria-live="polite">
        Showing all ${publishedApps.length} published Android applications
      </p>

      <section class="apps-grid" aria-label="Published applications">
        ${cardsHtml}
      </section>

      <div id="empty-state" class="empty-state" hidden>
        <p>No applications matched your search. Try another brand name or clear the filter.</p>
      </div>

      ${renderContactCard(null)}
    </div>
  </main>

  ${renderFooter()}
</body>
</html>
`;
}

function renderGeneralPolicyPage() {
  const appLinksHtml = publishedApps
    .map(
      (app) =>
        `<li><a class="policy-link" href="/privacy/${escapeHtml(app.slug)}.html">${escapeHtml(app.name)}</a> <span class="pkg-inline">(${escapeHtml(app.packageId)})</span></li>`
    )
    .join("\n            ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `General Privacy Policy — ${developer.name}`,
    description: `Overview privacy policy and directory for all Android applications published by ${developer.name}.`,
    url: `${developer.siteUrl}/privacy/`,
    dateModified: developer.lastUpdatedIso
  };

  const head = renderHead({
    title: `General Privacy Policy — ${developer.name}`,
    description: `General Privacy Policy overview for all ${publishedApps.length} Android applications developed by ${developer.name}, with direct links to each app's dedicated policy.`,
    canonicalPath: "/privacy/",
    jsonLd
  });

  return `${head}
<body>
  ${renderHeader("overview")}

  <main id="main-content" class="site-main">
    <div class="container">
      <div class="container-narrow">
        <section class="page-hero">
          <a class="back-link" href="/">&larr; Back to All Apps</a>
          <div class="badge-row">
            <span class="pill pill-emerald">${escapeHtml(developer.name)} Legal Overview</span>
            <span class="pill">${publishedApps.length} Apps Covered</span>
          </div>
          <h1 class="page-title">General Privacy Policy</h1>
          <p class="page-lead">
            Applies across all Android applications published by <strong>${escapeHtml(developer.legalName)}</strong> on Google Play. For Google Play Console compliance and permission-level details, select an app's dedicated policy URL below.
          </p>
          <p class="meta-line">
            <span>Last Updated: ${escapeHtml(developer.lastUpdated)}</span>
            <span>&bull;</span>
            <span>Developer: ${escapeHtml(developer.name)}</span>
          </p>
        </section>

        <div class="policy-stack">
          <section class="policy-card" id="introduction">
            <h2>1. Introduction</h2>
            <p>
              <strong>${escapeHtml(developer.legalName)}</strong> ("we", "our", or "us") builds practical Android utility applications, including Wi-Fi Android TV / Google TV remote controls and Infrared (IR) Air Conditioner remote controls. We respect your privacy and design our apps to operate locally without requiring user accounts or collecting personal information directly.
            </p>
          </section>

          <section class="policy-card" id="data-collection">
            <h2>2. Direct Data Collection &amp; Google Play Data Safety</h2>
            <p>
              Homnest does not directly collect, store, sell, rent, or share personally identifiable information (such as your name, physical address, payment card details, or personal media) on Homnest servers. In accordance with our Google Play Data Safety declarations, our apps do not directly collect or share user data, and network traffic handled by integrated platform and advertising SDKs is encrypted in transit.
            </p>
            <p>
              While Homnest collects no personal data directly, our apps integrate <strong>Google AdMob</strong> to display advertisements (and <strong>Google Play Services / Google Play Billing</strong> for licensing and optional Pro upgrades in Smart TV Remote Control). Those third-party SDKs may automatically collect technical device or advertising identifiers subject to their own privacy policies.
            </p>
          </section>

          <section class="policy-card" id="third-party-sdks">
            <h2>3. Third-Party SDKs Used</h2>
            <ul class="policy-list">
              <li>
                <strong>Google AdMob:</strong> Displays advertisements in our free ad-supported applications. Google AdMob may process your device's Advertising ID, IP address, app interaction events, and technical diagnostics to serve and measure ads. See <a class="policy-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> and <a class="policy-link" href="https://support.google.com/admob/answer/6128543" target="_blank" rel="noopener noreferrer">How Google uses AdMob data</a>.
              </li>
              <li>
                <strong>Google Play Services &amp; Google Play Billing:</strong> Used for Google Play license verification across all apps and for processing the optional one-time Pro in-app purchase in <strong>Smart TV Remote Control</strong>. Homnest never sees or stores your payment details.
              </li>
            </ul>
          </section>

          <section class="policy-card" id="children">
            <h2>4. Children's Privacy</h2>
            <p>
              All Homnest applications on Google Play are rated for ages 3+ as general utility tools. We do not knowingly collect personal information from children under 13 (or the applicable age of digital consent in your jurisdiction). If you believe a child has provided personal data through a support inquiry or third-party service, contact us and we will promptly address it.
            </p>
          </section>

          <section class="policy-card" id="app-directory">
            <h2>5. Individual App Privacy Policy URLs</h2>
            <p>
              Each published Homnest application has its own dedicated Privacy Policy page tailored to its specific functionality and Android permissions:
            </p>
            <ul class="policy-list">
              ${appLinksHtml}
            </ul>
          </section>

          ${renderContactCard(null)}
        </div>
      </div>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>
`;
}

function renderAppPolicyPage(app) {
  const isTv = app.type === "tv-remote";
  const permissions = app.permissions || DEFAULT_IR_PERMISSIONS;
  const canonicalPath = `/privacy/${app.slug}.html`;
  const fullUrl = `${developer.siteUrl}${canonicalPath}`;

  const functionalityText = isTv
    ? app.functionalitySummary
    : `<strong>${escapeHtml(app.name)}</strong> is an independent infrared (IR) remote control utility designed for <strong>${escapeHtml(app.brand)}</strong> air conditioners. It uses your Android device's built-in IR blaster hardware to send standard climate-control commands directly to compatible ${escapeHtml(app.brand)} AC units. No user account, login, or cloud pairing is required, and IR commands are transmitted locally from your device. This app operates independently and is not affiliated with, endorsed by, or sponsored by ${escapeHtml(app.brand)}.`;

  const localDataText = isTv
    ? `Your paired TV connection profiles, custom remote builder layouts, app shortcut configurations, and smart automation sequences are stored strictly locally on your Android device. Voice search or voice input triggered via the Microphone permission is streamed directly to your paired Android TV over your local Wi-Fi network and is never recorded, stored, or uploaded to Homnest servers.`
    : `All remote button layouts, vibration preferences, and IR control actions operate locally on your Android device. <strong>${escapeHtml(app.name)}</strong> does not require account registration and does not transmit your air conditioner usage or remote commands to Homnest servers.`;

  const permissionsListHtml = permissions
    .map(
      (perm) =>
        `<li><strong>${escapeHtml(perm.name)}:</strong> ${escapeHtml(perm.purpose)}</li>`
    )
    .join("\n              ");

  const thirdPartyExtra = app.hasIap
    ? `<li><strong>Google Play Services &amp; Google Play Billing:</strong> Used for app license verification and processing the optional one-time Pro in-app purchase (unlocking Custom Remote Builder, Smart Automations, unlimited devices, and Full-Screen Mode). All billing transactions are handled directly by Google Play; Homnest never accesses or stores your credit card or payment information.</li>`
    : `<li><strong>Google Play Services:</strong> Used solely for Google Play license verification and standard app distribution integrity.</li>`;

  const pageLastUpdated = app.lastUpdated || developer.lastUpdated;
  const pageLastUpdatedIso = app.lastUpdatedIso || developer.lastUpdatedIso;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Privacy Policy — ${app.name}`,
    description: `Official Privacy Policy for ${app.name} (${app.packageId}) developed by ${developer.name}.`,
    url: fullUrl,
    dateModified: pageLastUpdatedIso,
    about: {
      "@type": "SoftwareApplication",
      name: app.name,
      operatingSystem: `Android (${app.minAndroid})`,
      applicationCategory: "UtilitiesApplication",
      identifier: app.packageId,
      url: playStoreUrl(app.packageId),
      author: {
        "@type": "Organization",
        name: developer.name,
        email: developer.email
      }
    }
  };

  const head = renderHead({
    title: `Privacy Policy — ${app.name} | ${developer.name}`,
    description: `App-specific Privacy Policy for ${app.name} (${app.packageId}) by ${developer.name}. Details app functionality, permissions, Google AdMob ads, and Google Play Data Safety practices.`,
    canonicalPath,
    jsonLd
  });

  const typeBadge = isTv
    ? '<span class="pill pill-sky">Wi-Fi Android TV Remote</span>'
    : '<span class="pill pill-emerald">IR Air Conditioner Remote</span>';
  const monetizationBadge = app.hasIap
    ? '<span class="pill pill-amber">Contains Ads &bull; One-Time Pro IAP</span>'
    : '<span class="pill">Contains Ads &bull; No IAP</span>';

  return `${head}
<body>
  ${renderHeader(isTv ? "tv-remote" : "")}

  <main id="main-content" class="site-main">
    <div class="container">
      <div class="container-narrow">
        <section class="page-hero">
          <a class="back-link" href="/">&larr; Back to All Apps</a>
          <div class="badge-row">
            ${typeBadge}
            <span class="pill">Tools</span>
            <span class="pill">Android ${escapeHtml(app.minAndroid)}</span>
            ${monetizationBadge}
          </div>
          <h1 class="page-title">Privacy Policy &mdash; ${escapeHtml(app.name)}</h1>
          <p class="page-lead">
            Official privacy policy for <strong>${escapeHtml(app.name)}</strong> (<code class="mono">${escapeHtml(app.packageId)}</code>), developed and published by <strong>${escapeHtml(developer.name)}</strong> on Google Play.
          </p>
          <p class="meta-line">
            <span>Last Updated: ${escapeHtml(pageLastUpdated)}</span>
            <span>&bull;</span>
            <span>Version: ${escapeHtml(app.version)}</span>
            <span>&bull;</span>
            <span>Content Rating: ${escapeHtml(app.contentRating)}</span>
          </p>
          <div class="hero-actions">
            <a
              class="btn btn-primary"
              href="${escapeHtml(playStoreUrl(app.packageId))}"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Play &nearr;
            </a>
            <a
              class="btn"
              href="${escapeHtml(dataSafetyUrl(app.packageId))}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Play Data Safety &nearr;
            </a>
            <button
              id="copy-policy-url"
              class="btn"
              type="button"
              data-url="${escapeHtml(fullUrl)}"
            >
              Copy Policy URL
            </button>
            <span id="copy-feedback" class="copy-feedback" role="status" aria-live="polite"></span>
          </div>
        </section>

        <nav class="toc-nav" aria-label="Policy sections">
          <ul class="toc-list">
            <li><a class="toc-link" href="#introduction">Introduction</a></li>
            <li><a class="toc-link" href="#functionality">App Functionality</a></li>
            <li><a class="toc-link" href="#permissions">Permissions</a></li>
            <li><a class="toc-link" href="#data-safety">Data Collection &amp; Safety</a></li>
            <li><a class="toc-link" href="#third-party">Third-Party SDKs</a></li>
            <li><a class="toc-link" href="#retention">Security &amp; Controls</a></li>
            <li><a class="toc-link" href="#children">Children's Privacy</a></li>
            <li><a class="toc-link" href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div class="policy-stack">
          <section class="policy-card" id="introduction">
            <h2>1. Introduction</h2>
            <p>
              <strong>${escapeHtml(developer.legalName)}</strong> ("Homnest", "we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how information is handled when you install or use <strong>${escapeHtml(app.name)}</strong> (Google Play package: <code class="mono">${escapeHtml(app.packageId)}</code>).
            </p>
            <p>
              By installing or using <strong>${escapeHtml(app.name)}</strong>, you agree to the practices described in this Privacy Policy. If you do not agree, please discontinue use and uninstall the application.
            </p>
          </section>

          <section class="policy-card" id="functionality">
            <h2>2. App Functionality &amp; Local Operation</h2>
            <p>${functionalityText}</p>
            <p>${localDataText}</p>
          </section>

          <section class="policy-card" id="permissions">
            <h2>3. Android Permissions Used &amp; Why</h2>
            <p>
              Based on our published Google Play configuration, <strong>${escapeHtml(app.name)}</strong> requests only the permissions required for its core functionality, licensing, and ad delivery:
            </p>
            <ul class="policy-list">
              ${permissionsListHtml}
            </ul>
          </section>

          <section class="policy-card" id="data-safety">
            <h2>4. Data Collection &amp; Google Play Data Safety</h2>
            <p>
              <strong>Direct Collection by Homnest:</strong> Homnest does not directly collect, store, sell, rent, or transfer personally identifiable information (such as your name, email address, phone number, home address, or financial details) from inside <strong>${escapeHtml(app.name)}</strong>. Consistent with our <a class="policy-link" href="${escapeHtml(dataSafetyUrl(app.packageId))}" target="_blank" rel="noopener noreferrer">Google Play Data Safety declaration</a>, the developer does not directly collect or share user data.
            </p>
            <p>
              <strong>Automated Technical Processing by Integrated SDKs:</strong> While Homnest collects no personal data directly, integrated third-party advertising and platform SDKs (specifically <strong>Google AdMob</strong>) may automatically collect limited device or advertising identifiers (such as your Android Advertising ID, IP address, device model, OS version, and ad interaction metrics) in accordance with their own privacy policies to serve and measure advertisements.
            </p>
          </section>

          <section class="policy-card" id="third-party">
            <h2>5. Third-Party Services &amp; Advertising SDK</h2>
            <p>
              <strong>${escapeHtml(app.name)}</strong> declares <em>Contains ads</em> on Google Play and integrates the following third-party services:
            </p>
            <ul class="policy-list">
              <li>
                <strong>Google AdMob:</strong> Used to display advertisements within the application. Google AdMob may collect or process device identifiers, Android Advertising ID, approximate IP-based location, and ad performance data. Review <a class="policy-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's Privacy Policy</a> and <a class="policy-link" href="https://support.google.com/admob/answer/6128543" target="_blank" rel="noopener noreferrer">Google AdMob Privacy Disclosures</a> for full details.
              </li>
              ${thirdPartyExtra}
            </ul>
          </section>

          <section class="policy-card" id="retention">
            <h2>6. Data Security, Retention &amp; Your Controls</h2>
            <p>
              Any data transferred over the network by integrated platform or advertising SDKs is <strong>encrypted in transit</strong> (HTTPS/TLS). Because Homnest does not maintain user accounts or external user databases for <strong>${escapeHtml(app.name)}</strong>, all local app settings can be removed at any time by clearing the app's storage in Android Settings or uninstalling the app.
            </p>
            <p>
              You can limit or opt out of personalized advertising at any time on your Android device via <strong>Settings &rarr; Google &rarr; Ads</strong> (or <strong>Privacy &rarr; Ads</strong>, depending on your Android version) by resetting or deleting your Advertising ID.
            </p>
          </section>

          <section class="policy-card" id="children">
            <h2>7. Children's Privacy</h2>
            <p>
              <strong>${escapeHtml(app.name)}</strong> is rated <strong>${escapeHtml(app.contentRating)}</strong> on Google Play as a general hardware remote utility. Homnest does not knowingly collect personal information from children under 13 years of age (or the applicable age of digital consent in your region). If you believe a child has shared personal data with us, please contact us immediately so we can remove it.
            </p>
          </section>

          <section class="policy-card" id="changes">
            <h2>8. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in app functionality, permissions, third-party SDKs, or applicable legal requirements. Updates will be posted on this page with an updated "Last Updated" date. Continued use of <strong>${escapeHtml(app.name)}</strong> after updates are published indicates acceptance of the revised policy.
            </p>
          </section>

          ${renderContactCard(app.name)}
        </div>
      </div>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>
`;
}

function renderSitemap() {
  const urls = [
    { loc: `${developer.siteUrl}/`, lastmod: developer.lastUpdatedIso, priority: "1.0" },
    { loc: `${developer.siteUrl}/privacy/`, lastmod: developer.lastUpdatedIso, priority: "0.9" },
    ...apps.map((app) => ({
      loc: `${developer.siteUrl}/privacy/${app.slug}.html`,
      lastmod: app.lastUpdatedIso || developer.lastUpdatedIso,
      priority: "0.8"
    })),
    { loc: `${developer.siteUrl}/privacy/splitzy.html`, lastmod: "2026-12-11", priority: "0.8" },
    { loc: `${developer.siteUrl}/privacy/universal-projector-remote.html`, lastmod: "2026-12-22", priority: "0.8" },
    { loc: `${developer.siteUrl}/privacy/universal-ac-remote.html`, lastmod: "2026-12-22", priority: "0.8" },
    { loc: `${developer.siteUrl}/privacy/cast-to-tv-screen-mirroring.html`, lastmod: "2026-12-26", priority: "0.8" }
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function renderRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${developer.siteUrl}/sitemap.xml
`;
}

// Write all generated files
const privacyDir = path.join(rootDir, "privacy");
fs.mkdirSync(privacyDir, { recursive: true });

fs.writeFileSync(path.join(rootDir, "index.html"), renderHomePage(), "utf8");
fs.writeFileSync(path.join(privacyDir, "index.html"), renderGeneralPolicyPage(), "utf8");

for (const app of apps) {
  const outFile = path.join(privacyDir, `${app.slug}.html`);
  fs.writeFileSync(outFile, renderAppPolicyPage(app), "utf8");
}

fs.writeFileSync(path.join(rootDir, "sitemap.xml"), renderSitemap(), "utf8");
fs.writeFileSync(path.join(rootDir, "robots.txt"), renderRobots(), "utf8");

console.log(`Generated homepage, general policy, ${apps.length} app policies, sitemap.xml, and robots.txt.`);
