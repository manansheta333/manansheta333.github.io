if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

(() => {
  const STORAGE_KEY = "color-scheme";
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeBtn = document.getElementById("theme-toggle-btn");
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getResolvedScheme() {
    const current = metaScheme ? metaScheme.content : "light dark";
    if (current === "dark" || current === "light") return current;
    return systemDarkQuery.matches ? "dark" : "light";
  }

  function syncThemeButton() {
    if (!themeBtn) return;
    const resolved = getResolvedScheme();
    const nextAction = resolved === "dark" ? "Switch to light theme" : "Switch to dark theme";
    themeBtn.setAttribute("aria-label", nextAction);
    const labelEl = themeBtn.querySelector(".theme-label");
    if (labelEl) labelEl.textContent = nextAction;
  }

  if (themeBtn && metaScheme) {
    syncThemeButton();

    themeBtn.addEventListener("click", () => {
      const currentResolved = getResolvedScheme();
      const target = currentResolved === "dark" ? "light" : "dark";
      const systemResolved = systemDarkQuery.matches ? "dark" : "light";

      try {
        if (target === systemResolved) {
          localStorage.removeItem(STORAGE_KEY);
          metaScheme.content = "light dark";
        } else {
          localStorage.setItem(STORAGE_KEY, target);
          metaScheme.content = target;
        }
      } catch {
        metaScheme.content = target === systemResolved ? "light dark" : target;
      }
      syncThemeButton();
    });

    systemDarkQuery.addEventListener("change", syncThemeButton);

    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      const val = event.newValue;
      metaScheme.content = val === "light" || val === "dark" ? val : "light dark";
      syncThemeButton();
    });
  }

  // Responsive navigation bar measurement (collapses cleanly into native popover when cramped)
  const header = document.querySelector(".site-header");
  const headerInner = document.querySelector(".header-inner");
  const siteMenu = document.getElementById("site-menu");
  const menuBtn = document.querySelector(".menu-button");

  if (header && headerInner && siteMenu) {
    let lastWidth = header.getBoundingClientRect().width;

    if (menuBtn) {
      siteMenu.addEventListener("toggle", (event) => {
        menuBtn.setAttribute("aria-expanded", String(event.newState === "open"));
      });
    }

    const updateNavLayout = () => {
      const wasWide = header.classList.contains("is-wide");
      const wasOpen = !wasWide && siteMenu.matches(":popover-open");

      header.classList.add("is-measuring", "is-wide");
      siteMenu.removeAttribute("popover");

      const fits = headerInner.scrollWidth <= headerInner.clientWidth;

      if (fits) {
        header.classList.add("is-wide");
        if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      } else {
        header.classList.remove("is-wide");
        siteMenu.setAttribute("popover", "auto");
        if (wasOpen && typeof siteMenu.showPopover === "function") {
          try {
            siteMenu.showPopover();
          } catch {
            // Ignore if popover cannot reopen
          }
        }
        if (menuBtn) menuBtn.setAttribute("aria-expanded", String(siteMenu.matches(":popover-open")));
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    updateNavLayout();

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver((entries) => {
        const entryWidth = entries[0]?.contentRect?.width ?? header.getBoundingClientRect().width;
        if (header.classList.contains("is-wide") || entryWidth > lastWidth) {
          updateNavLayout();
        }
        lastWidth = entryWidth;
      });
      ro.observe(header);
      ro.observe(siteMenu);
    } else {
      window.addEventListener("resize", updateNavLayout);
    }
  }

  // Homepage app search & category filter
  const searchInput = document.getElementById("app-search");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const appCards = Array.from(document.querySelectorAll(".app-card"));
  const statusEl = document.getElementById("results-status");
  const emptyEl = document.getElementById("empty-state");

  if (appCards.length > 0 && (searchInput || filterButtons.length > 0)) {
    let activeFilter = "all";

    const applyFilters = () => {
      const query = (searchInput?.value ?? "").trim().toLowerCase();
      let visibleCount = 0;

      for (const card of appCards) {
        const type = card.dataset.type ?? "";
        const searchHaystack = card.dataset.search ?? "";
        const matchesFilter = activeFilter === "all" || type === activeFilter;
        const matchesQuery = query === "" || searchHaystack.includes(query);
        const visible = matchesFilter && matchesQuery;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      }

      if (statusEl) {
        statusEl.textContent =
          visibleCount === appCards.length
            ? `Showing all ${appCards.length} published Android applications`
            : `Showing ${visibleCount} of ${appCards.length} applications`;
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter ?? "all";
        for (const other of filterButtons) {
          other.setAttribute("aria-pressed", String(other === btn));
        }
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }
  }

  // Copy policy URL button on individual app policy pages
  const copyBtn = document.getElementById("copy-policy-url");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const url = copyBtn.dataset.url || window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        if (copyFeedback) {
          copyFeedback.textContent = "Copied URL to clipboard";
          setTimeout(() => {
            copyFeedback.textContent = "";
          }, 2500);
        }
      } catch {
        if (copyFeedback) {
          copyFeedback.textContent = url;
        }
      }
    });
  }
})();
