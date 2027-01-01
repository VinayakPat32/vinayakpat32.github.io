(() => {
  const GA_ID = "G-01LZGJX8DS";

  const CLARITY_ID = "zjtfxdwa7v";

  // Add Microsoft Clarity on every page using the shared shell.
  // Pages that already load this project (such as the homepage) are left unchanged.
  const clarityAlreadyPresent = Array.from(document.scripts).some((script) =>
    script.src.includes("clarity.ms/tag/" + CLARITY_ID)
  );
  if (!clarityAlreadyPresent) {
    window.clarity = window.clarity || function () {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    const clarityScript = document.createElement("script");
    clarityScript.async = true;
    clarityScript.src = "https://www.clarity.ms/tag/" + CLARITY_ID;
    document.head.appendChild(clarityScript);
  }


  // Add GA4 only on pages that do not already load this property.
  const gaAlreadyPresent = Array.from(document.scripts).some((script) =>
    script.src.includes("googletagmanager.com/gtag/js?id=" + GA_ID)
  );
  if (!gaAlreadyPresent) {
    const gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(gaScript);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }

  const style = document.createElement("style");
  style.textContent = `
    .pf-site-header{display:block!important;position:sticky!important;top:0!important;z-index:10000;background:#071426!important;border-bottom:1px solid rgba(148,190,220,.18)!important;color:#f2f7fc!important;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif!important;margin:0!important;padding:0!important;width:100%!important;box-sizing:border-box!important}
    .pf-site-header *,.pf-site-footer *{box-sizing:border-box}
    .pf-site-header .pf-nav-wrap{max-width:1180px;margin:0 auto;min-height:72px;padding:12px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px}
    .pf-site-header .pf-brand{color:#f4c66a;text-decoration:none;font-size:1.25rem;font-weight:800;letter-spacing:-.03em;white-space:nowrap}
    .pf-site-header .pf-links{display:flex;align-items:center;justify-content:flex-end;gap:25px;flex-wrap:wrap}
    .pf-site-header .pf-links a{color:#d4e1ed;text-decoration:none;font-size:.95rem;font-weight:600;transition:color .2s}
    .pf-site-header .pf-links a:hover,.pf-site-header .pf-links a:focus-visible{color:#69d9e8}
    .pf-site-header .pf-links a[aria-current=page]{color:#f4c66a}
    .pf-site-header .pf-search-toggle{border:1px solid rgba(105,217,232,.5);border-radius:8px;background:transparent;color:#69d9e8;padding:8px 12px;font:600 .92rem system-ui;cursor:pointer}
    .pf-site-header .pf-search-toggle:hover,.pf-site-header .pf-search-toggle:focus-visible{background:rgba(105,217,232,.1);outline:2px solid #69d9e8;outline-offset:2px}
    .pf-search-panel{max-width:1180px;margin:0 auto;padding:0 24px 16px}
    .pf-search-panel[hidden]{display:none}
    .pf-search-form{display:flex;gap:8px}
    .pf-search-input{flex:1;min-width:0;border:1px solid #496078;border-radius:8px;background:#10243a;color:#f2f7fc;padding:12px 14px;font:inherit}
    .pf-search-input::placeholder{color:#aebfd0}
    .pf-search-results{margin-top:8px;max-height: min(55vh,420px);overflow:auto;border:1px solid rgba(148,190,220,.25);border-radius:10px;background:#0d2035}
    .pf-search-result{display:block;padding:12px 14px;color:#d4e1ed;text-decoration:none;border-bottom:1px solid rgba(148,190,220,.12)}
    .pf-search-result:last-child{border-bottom:0}
    .pf-search-result:hover,.pf-search-result:focus-visible{background:#17324d;outline:none}
    .pf-search-result strong{display:block;color:#f4c66a;margin-bottom:3px}
    .pf-search-result small{display:block;color:#b6c7d7;line-height:1.45}
    .pf-search-status{padding:12px 14px;color:#b6c7d7;font-size:.9rem}
    .pf-site-footer{display:block!important;margin:56px 0 0!important;padding:0!important;width:100%!important;background:#071426!important;border-top:1px solid rgba(148,190,220,.18)!important;color:#aebfd0!important;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif!important;box-sizing:border-box!important}
    .pf-site-footer .pf-footer-inner{max-width:1180px;margin:0 auto;padding:28px 24px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
    .pf-site-footer .pf-footer-brand{color:#f4c66a;font-weight:750}
    .pf-site-footer .pf-footer-links{display:flex;gap:18px;flex-wrap:wrap}
    .pf-site-footer a{color:#c8d8e7;text-decoration:none;font-size:.9rem}
    .pf-site-footer a:hover{color:#69d9e8}
    @media(max-width:640px){.pf-site-header .pf-nav-wrap{align-items:flex-start;flex-direction:column;gap:10px;padding:15px 18px}.pf-site-header .pf-links{justify-content:flex-start;gap:12px 18px}.pf-site-header .pf-links a{font-size:.9rem}.pf-search-panel{padding:0 18px 14px}.pf-site-footer .pf-footer-inner{padding:24px 18px;flex-direction:column;align-items:flex-start}}
  `;
  document.head.appendChild(style);

  // Remove page-specific variants so every page receives the same site shell.
  document.querySelectorAll("body header:not(.pf-site-header), body footer:not(.pf-site-footer), body > nav").forEach((node) => {
    // Keep content headers because they may contain the page H1.
    if (node.matches("header") && node.querySelector("h1")) return;
    node.remove();
  });

  const current = location.pathname.replace(/\/$/, "") || "/";
  const links = [
    ["/", "Home"],
    ["/blog.html", "Blog"],
    ["/lab.html", "Physics Lab"],
    ["/about.html", "About"],
    ["https://youtube.com/@physicsfiction2464?si=EYuWR6_1v2WyHz4R", "YouTube"]
  ];
  const header = document.createElement("header");
  header.className = "pf-site-header";
  header.innerHTML = '<div class="pf-nav-wrap"><a class="pf-brand" href="/">Physics Fiction</a><nav class="pf-links" aria-label="Main navigation">' +
    links.map(([href, label]) => '<a href="' + href + '"' + (href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : (current === href ? ' aria-current="page"' : "")) + ">" + label + "</a>").join("") +
    '<button class="pf-search-toggle" type="button" aria-expanded="false" aria-controls="pf-search-panel">Search</button></nav></div>' +
    '<section class="pf-search-panel" id="pf-search-panel" hidden><form class="pf-search-form" role="search"><input class="pf-search-input" type="search" placeholder="Search physics articles and topics..." aria-label="Search Physics Fiction" autocomplete="off"><button class="pf-search-toggle" type="submit">Find</button></form><div class="pf-search-results" aria-live="polite" hidden></div></section>';
  document.body.insertBefore(header, document.body.firstChild);

  // Build a lightweight search index from the site's sitemap when the visitor searches.
  const searchToggle = header.querySelector(".pf-search-toggle");
  const searchPanel = header.querySelector("#pf-search-panel");
  const searchForm = header.querySelector(".pf-search-form");
  const searchInput = header.querySelector(".pf-search-input");
  const searchResults = header.querySelector(".pf-search-results");
  let searchIndexPromise;
  let searchTimer;
  const loadSearchIndex = () => {
    if (searchIndexPromise) return searchIndexPromise;
    searchIndexPromise = fetch("/sitemap.xml").then((response) => {
      if (!response.ok) throw new Error("Could not load sitemap");
      return response.text();
    }).then(async (xml) => {
      const doc = new DOMParser().parseFromString(xml, "application/xml");
      const urls = Array.from(doc.querySelectorAll("url > loc")).map((node) => node.textContent.trim()).filter((url) => /^https?:/.test(url) && new URL(url).origin === location.origin);
      const pages = new Array(urls.length);
      let next = 0;
      const worker = async () => {
        while (next < urls.length) {
          const index = next++;
          try {
            const response = await fetch(urls[index]);
            if (!response.ok) continue;
            const html = await response.text();
            const page = new DOMParser().parseFromString(html, "text/html");
            const title = (page.querySelector("title")?.textContent || page.querySelector("h1")?.textContent || urls[index]).trim();
            const description = (page.querySelector('meta[name="description"]')?.content || page.querySelector("h1")?.textContent || "").trim();
            const body = (page.querySelector("main")?.textContent || page.body?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 12000);
            pages[index] = { url: urls[index], title, description, text: (title + " " + description + " " + body).toLowerCase() };
          } catch (_) {}
        }
      };
      await Promise.all(Array.from({length: Math.min(6, urls.length)}, worker));
      return pages.filter(Boolean);
    });
    return searchIndexPromise;
  };
  const renderSearch = async () => {
    const query = searchInput.value.trim().toLowerCase();
    if (query.length < 2) {
      searchResults.hidden = false;
      searchResults.innerHTML = '<div class="pf-search-status">Type at least 2 characters to search.</div>';
      return;
    }
    searchResults.hidden = false;
    searchResults.innerHTML = '<div class="pf-search-status">Searching articles...</div>';
    try {
      const pages = await loadSearchIndex();
      const terms = query.split(/\s+/).filter(Boolean);
      const matches = pages.map((page) => {
        const score = terms.reduce((total, term) => total + (page.title.toLowerCase().includes(term) ? 5 : 0) + (page.text.includes(term) ? 1 : 0), 0);
        return { ...page, score };
      }).filter((page) => page.score > 0).sort((a, b) => b.score - a.score).slice(0, 8);
      if (!matches.length) {
        searchResults.innerHTML = '<div class="pf-search-status">No matching articles found. Try another keyword.</div>';
        return;
      }
      searchResults.innerHTML = matches.map((page) => '<a class="pf-search-result" href="' + page.url + '"><strong>' + page.title.replace(/[&<>"]/g, (ch) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch])) + '</strong><small>' + page.description.replace(/[&<>"]/g, (ch) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch])) + '</small></a>').join("");
    } catch (_) {
      searchResults.innerHTML = '<div class="pf-search-status">Search is temporarily unavailable. Please try again.</div>';
    }
  };
  searchToggle.addEventListener("click", () => {
    const opening = searchPanel.hidden;
    searchPanel.hidden = !opening;
    searchToggle.setAttribute("aria-expanded", String(opening));
    if (opening) searchInput.focus();
  });
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderSearch, 250);
  });
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearTimeout(searchTimer);
    renderSearch();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !searchPanel.hidden) {
      searchPanel.hidden = true;
      searchToggle.setAttribute("aria-expanded", "false");
      searchToggle.focus();
    }
  });

  const footer = document.createElement("footer");
  footer.className = "pf-site-footer";
  footer.innerHTML = '<div class="pf-footer-inner"><div><div class="pf-footer-brand">Physics Fiction</div><div>Learn Physics · Experiment · Explore the Universe</div></div><nav class="pf-footer-links" aria-label="Footer navigation"><a href="/">Home</a><a href="/blog.html">Blog</a><a href="/lab.html">Physics Lab</a><a href="/about.html">About</a><a href="/privacy-policy.html">Privacy Policy</a><a href="/contact.html">Contact</a><a href="/terms-disclaimer.html">Terms &amp; Disclaimer</a><a href="https://youtube.com/@physicsfiction2464?si=EYuWR6_1v2WyHz4R" target="_blank" rel="noopener noreferrer">YouTube</a></nav><div>© ' + new Date().getFullYear() + ' Physics Fiction</div></div>';
  document.body.appendChild(footer);
})();