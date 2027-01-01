(() => {
  const GA_ID = "G-01LZGJX8DS";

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
    .pf-site-footer{display:block!important;margin:56px 0 0!important;padding:0!important;width:100%!important;background:#071426!important;border-top:1px solid rgba(148,190,220,.18)!important;color:#aebfd0!important;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif!important;box-sizing:border-box!important}
    .pf-site-footer .pf-footer-inner{max-width:1180px;margin:0 auto;padding:28px 24px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
    .pf-site-footer .pf-footer-brand{color:#f4c66a;font-weight:750}
    .pf-site-footer .pf-footer-links{display:flex;gap:18px;flex-wrap:wrap}
    .pf-site-footer a{color:#c8d8e7;text-decoration:none;font-size:.9rem}
    .pf-site-footer a:hover{color:#69d9e8}
    @media(max-width:640px){.pf-site-header .pf-nav-wrap{align-items:flex-start;flex-direction:column;gap:10px;padding:15px 18px}.pf-site-header .pf-links{justify-content:flex-start;gap:12px 18px}.pf-site-header .pf-links a{font-size:.9rem}.pf-site-footer .pf-footer-inner{padding:24px 18px;flex-direction:column;align-items:flex-start}}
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
    ["/about.html", "About"]
  ];
  const header = document.createElement("header");
  header.className = "pf-site-header";
  header.innerHTML = '<div class="pf-nav-wrap"><a class="pf-brand" href="/">Physics Fiction</a><nav class="pf-links" aria-label="Main navigation">' +
    links.map(([href, label]) => '<a href="' + href + '"' + (current === href ? ' aria-current="page"' : "") + ">" + label + "</a>").join("") +
    "</nav></div>";
  document.body.insertBefore(header, document.body.firstChild);

  const footer = document.createElement("footer");
  footer.className = "pf-site-footer";
  footer.innerHTML = '<div class="pf-footer-inner"><div><div class="pf-footer-brand">Physics Fiction</div><div>Learn Physics · Experiment · Explore the Universe</div></div><nav class="pf-footer-links" aria-label="Footer navigation"><a href="/">Home</a><a href="/blog.html">Blog</a><a href="/lab.html">Physics Lab</a><a href="/about.html">About</a></nav><div>© ' + new Date().getFullYear() + ' Physics Fiction</div></div>';
  document.body.appendChild(footer);
})();